import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── Magnetic CTA button ─────────────────────────────────────────── */
function MagneticButton({ children, primary, onClick }) {
  const btnRef = useRef(null);

  const onMouseMove = (e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    gsap.to(btn, {
      x: (e.clientX - rect.left - rect.width / 2) * 0.25,
      y: (e.clientY - rect.top - rect.height / 2) * 0.25,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const onMouseLeave = () => {
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' });
  };

  return (
    <motion.button
      ref={btnRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        fontFamily: 'Inter, sans-serif',
        fontWeight: primary ? 500 : 300,
        fontSize: '11px',
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: primary ? '#050505' : 'rgba(248,244,240,0.7)',
        background: primary ? '#E8001D' : 'transparent',
        border: primary ? 'none' : '1px solid rgba(248,244,240,0.15)',
        padding: primary ? '14px 36px' : '13px 35px',
        cursor: 'pointer',
        borderRadius: '2px',
        overflow: 'hidden',
        willChange: 'transform',
        flexShrink: 0,
        transition: 'box-shadow 0.3s, border-color 0.3s, color 0.3s',
      }}
      onMouseEnter={(e) => {
        if (primary) {
          e.currentTarget.style.boxShadow =
            '0 0 50px rgba(232,0,29,0.45), 0 0 100px rgba(232,0,29,0.15)';
        } else {
          e.currentTarget.style.borderColor = 'rgba(248,244,240,0.45)';
          e.currentTarget.style.color = 'rgba(248,244,240,0.95)';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
        if (!primary) {
          e.currentTarget.style.borderColor = 'rgba(248,244,240,0.15)';
          e.currentTarget.style.color = 'rgba(248,244,240,0.7)';
        }
      }}
    >
      {children}
      {primary && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M1 6H11M6 1L11 6L6 11"
            stroke="#050505"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </motion.button>
  );
}

/* ─── HeroSection ─────────────────────────────────────────────────── */
export default function HeroSection() {
  const sectionRef   = useRef(null);
  const watermarkRef = useRef(null);
  const contentRef   = useRef(null);
  const floatRef     = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    // Watermark drifts upward on scroll — pure parallax depth
    gsap.to(watermarkRef.current, {
      y: -120,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Bottom content gently lifts and fades as user scrolls past hero
    gsap.to(contentRef.current, {
      y: -80,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: '20% top',
        end: '80% top',
        scrub: 1.5,
      },
    });

    // Ambient glow: slow float
    gsap.to(floatRef.current, {
      y: -24,
      duration: 4.5,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1,
    });

    return () => {
      ScrollTrigger.getAll()
        .filter((t) => t.vars?.trigger === section)
        .forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      <style>{`
        /* ── Shell ─────────────────────────────────────────────── */
        .hero-v2 {
          position: relative;
          z-index: 10;
          height: 100svh;
          min-height: 640px;
          overflow: hidden;
          pointer-events: none;
        }

        /* ── Ambient glow orb ───────────────────────────────────── */
        .hero-v2-ambient {
          position: absolute;
          top: 38%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: clamp(300px, 45vw, 600px);
          height: clamp(300px, 45vw, 600px);
          border-radius: 50%;
          background: radial-gradient(
            circle at center,
            rgba(232, 0, 29, 0.12) 0%,
            rgba(176, 0, 26, 0.06) 40%,
            transparent 70%
          );
          filter: blur(64px);
          pointer-events: none;
          z-index: 1;
          will-change: transform;
        }

        /* ── Watermark ──────────────────────────────────────────── */
        .hero-v2-watermark {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          user-select: none;
          z-index: 1;
        }

        .hero-v2-watermark-text {
          font-family: 'Inter', sans-serif;
          font-weight: 900;
          font-size: clamp(72px, 14vw, 230px);
          letter-spacing: 0.08em;
          color: transparent;
          -webkit-text-stroke: 1px rgba(248, 244, 240, 0.045);
          white-space: nowrap;
          line-height: 1;
          text-transform: uppercase;
        }

        /* ── Vertical right-side label ──────────────────────────── */
        .hero-v2-side-label {
          position: absolute;
          right: clamp(24px, 3.5vw, 56px);
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
          pointer-events: none;
          z-index: 2;
        }
        .hero-v2-side-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          font-family: 'Inter', sans-serif;
          font-weight: 200;
          font-size: 9px;
          letter-spacing: 0.38em;
          text-transform: uppercase;
          color: rgba(248, 244, 240, 0.12);
          white-space: nowrap;
        }
        .hero-v2-side-line {
          width: 1px;
          height: 56px;
          background: linear-gradient(to bottom, transparent, rgba(232, 0, 29, 0.25), transparent);
        }

        /* ── Bottom content ─────────────────────────────────────── */
        .hero-v2-content {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 0 clamp(24px, 6vw, 96px) clamp(48px, 7vh, 84px);
          z-index: 2;
          pointer-events: auto;
        }
        .hero-v2-divider {
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(248, 244, 240, 0.07) 25%,
            rgba(248, 244, 240, 0.07) 75%,
            transparent 100%
          );
          margin-bottom: clamp(22px, 3.5vh, 40px);
        }
        .hero-v2-bottom-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 40px;
          flex-wrap: wrap;
        }

        /* ── Copy block ─────────────────────────────────────────── */
        .hero-v2-copy { flex: 1 1 auto; max-width: 560px; }

        .hero-v2-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: 'Inter', sans-serif;
          font-weight: 300;
          font-size: 10px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: rgba(232, 0, 29, 0.85);
          margin-bottom: clamp(16px, 2.2vh, 24px);
        }
        .hero-v2-eyebrow-line {
          display: block;
          width: 28px;
          height: 1px;
          background: #E8001D;
          flex-shrink: 0;
        }

        .hero-v2-headline-wrap {
          overflow: hidden;
          padding-bottom: 6px;
          margin-bottom: clamp(16px, 2vh, 24px);
        }
        .hero-v2-h1 {
          font-family: 'Inter', sans-serif;
          font-weight: 900;
          font-size: clamp(48px, 7.2vw, 112px);
          letter-spacing: -0.04em;
          line-height: 0.92;
          color: #F8F4F0;
          margin: 0;
          display: block;
        }
        .hero-v2-h1-red {
          font-family: 'Inter', sans-serif;
          font-weight: 900;
          font-size: clamp(48px, 7.2vw, 112px);
          letter-spacing: -0.04em;
          line-height: 0.92;
          background: linear-gradient(135deg, #FF4D5E 0%, #E8001D 50%, #9B0015 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0.05em 0 0;
          display: block;
        }

        .hero-v2-desc {
          font-family: 'Inter', sans-serif;
          font-weight: 300;
          font-size: clamp(13px, 1.05vw, 15px);
          line-height: 1.78;
          color: rgba(248, 244, 240, 0.48);
          max-width: 360px;
          margin: 0 0 clamp(20px, 3vh, 32px);
          letter-spacing: 0.01em;
        }

        .hero-v2-cta {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          align-items: center;
        }

        /* ── Stats block ────────────────────────────────────────── */
        .hero-v2-stats {
          display: flex;
          gap: clamp(24px, 3vw, 48px);
          flex-shrink: 0;
          padding-bottom: 4px;
          align-items: flex-end;
        }
        .hero-v2-stat-num {
          font-family: 'Inter', sans-serif;
          font-weight: 700;
          font-size: clamp(16px, 1.8vw, 24px);
          letter-spacing: -0.03em;
          color: #F8F4F0;
          line-height: 1;
        }
        .hero-v2-stat-lbl {
          font-family: 'Inter', sans-serif;
          font-weight: 300;
          font-size: 9px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(248, 244, 240, 0.28);
          margin-top: 5px;
        }

        /* ── Scroll hint ────────────────────────────────────────── */
        .hero-v2-scroll {
          position: absolute;
          bottom: clamp(28px, 4vh, 48px);
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          pointer-events: none;
          z-index: 3;
        }
        .hero-v2-scroll-lbl {
          font-family: 'Inter', sans-serif;
          font-weight: 300;
          font-size: 9px;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: rgba(248, 244, 240, 0.25);
        }
        .hero-v2-scroll-line {
          width: 1px;
          height: 48px;
          background: linear-gradient(to bottom, rgba(232, 0, 29, 0.6), transparent);
          animation: scrollBounce 2s ease-in-out infinite;
        }

        /* ── Responsive ─────────────────────────────────────────── */
        @media (max-width: 768px) {
          .hero-v2-stats    { display: none; }
          .hero-v2-side-label { display: none; }
          .hero-v2-copy     { max-width: 100%; }
          .hero-v2-desc     { max-width: 100%; }
        }
        @media (max-width: 480px) {
          .hero-v2-cta { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <section ref={sectionRef} className="hero-v2">

        {/* Ambient floating glow */}
        <div ref={floatRef} className="hero-v2-ambient" />

        {/* Giant watermark */}
        <div ref={watermarkRef} className="hero-v2-watermark">
          <span className="hero-v2-watermark-text">COCA·COLA</span>
        </div>

        {/* Vertical right-side label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1.4 }}
          className="hero-v2-side-label"
        >
          <span className="hero-v2-side-text">Since 1886</span>
          <div className="hero-v2-side-line" />
        </motion.div>

        {/* Bottom content */}
        <div ref={contentRef} className="hero-v2-content">
          <div className="hero-v2-divider" />

          <div className="hero-v2-bottom-row">

            {/* ── Left copy ── */}
            <motion.div
              className="hero-v2-copy"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.7 } } }}
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { duration: 0.9 } },
                }}
              >
                <div className="hero-v2-eyebrow">
                  <span className="hero-v2-eyebrow-line" />
                  Est. 1886 — The Original
                </div>
              </motion.div>

              <motion.div
                className="hero-v2-headline-wrap"
                variants={{
                  hidden: { opacity: 0, y: 44 },
                  visible: { opacity: 1, y: 0, transition: { duration: 1.1, ease: [0.23, 1, 0.32, 1] } },
                }}
              >
                <h1 className="hero-v2-h1">Open</h1>
                <h1 className="hero-v2-h1-red">Happiness.</h1>
              </motion.div>

              <motion.p
                className="hero-v2-desc"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.23, 1, 0.32, 1] } },
                }}
              >
                A century of pure refreshment. Crafted with perfection,
                bottled with passion. The taste that defines moments.
              </motion.p>

              <motion.div
                className="hero-v2-cta"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] } },
                }}
              >
                <MagneticButton primary>Discover the Taste</MagneticButton>
                <MagneticButton>Our Story</MagneticButton>
              </motion.div>
            </motion.div>

            {/* ── Right stats ── */}
            <motion.div
              className="hero-v2-stats"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.5, ease: [0.23, 1, 0.32, 1] }}
            >
              {[
                { num: '200+', label: 'Countries' },
                { num: '1886', label: 'Since' },
                { num: '2B+', label: 'Daily' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="hero-v2-stat-num">{num}</div>
                  <div className="hero-v2-stat-lbl">{label}</div>
                </div>
              ))}
            </motion.div>

          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="hero-v2-scroll"
        >
          <span className="hero-v2-scroll-lbl">Scroll</span>
          <div className="hero-v2-scroll-line" />
        </motion.div>

      </section>
    </>
  );
}
