import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── Magnetic pill CTA ───────────────────────────────────────────── */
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

  const onMouseLeave = (e) => {
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' });
    if (!primary) {
      e.currentTarget.style.background = 'transparent';
      e.currentTarget.style.borderColor = 'var(--border-hover)';
      e.currentTarget.style.color = 'var(--white)';
    } else {
      e.currentTarget.style.boxShadow = '0 0 20px rgba(232,0,29,0.28)';
    }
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
        fontFamily: 'var(--font-body)',
        fontWeight: primary ? 600 : 500,
        fontSize: '13px',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        color: primary ? '#FFFFFF' : 'var(--white)',
        background: primary ? 'var(--red)' : 'transparent',
        border: primary ? 'none' : '1px solid var(--border-hover)',
        padding: '14px 28px',
        cursor: 'pointer',
        borderRadius: 'var(--radius-pill)',
        overflow: 'hidden',
        willChange: 'transform',
        flexShrink: 0,
        boxShadow: primary ? '0 0 20px rgba(232,0,29,0.28)' : 'none',
        transition: 'box-shadow 0.3s, border-color 0.3s, color 0.3s, background 0.3s',
      }}
      onMouseEnter={(e) => {
        if (primary) {
          e.currentTarget.style.boxShadow =
            '0 0 36px rgba(232,0,29,0.5), 0 0 80px rgba(232,0,29,0.16)';
        } else {
          e.currentTarget.style.background = 'rgba(245,240,235,0.06)';
          e.currentTarget.style.borderColor = 'rgba(245,240,235,0.35)';
          e.currentTarget.style.color = '#FFFFFF';
        }
      }}
    >
      {children}
      {primary && (
        <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
          <path
            d="M1 6H11M6 1L11 6L6 11"
            stroke="#FFFFFF"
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

    // Left content gently lifts and fades as user scrolls past hero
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

    // Ambient amber glow: slow float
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
          min-height: 100svh;
          height: 100svh;
          overflow: hidden;
          pointer-events: none;
          display: flex;
          align-items: center;
        }

        /* ── Left legibility scrim ─────────────────────────────── */
        .hero-scrim {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: linear-gradient(
            to right,
            var(--bg) 0%,
            rgba(8,8,8,0.74) 32%,
            rgba(8,8,8,0.18) 60%,
            transparent 80%
          );
        }

        /* ── Warm amber glow behind the canvas subject (right) ─── */
        .hero-amber-glow {
          position: absolute;
          top: 48%;
          left: 70%;
          transform: translate(-50%, -50%);
          width: clamp(420px, 52vw, 800px);
          height: clamp(420px, 52vw, 800px);
          border-radius: 50%;
          background: radial-gradient(
            circle at center,
            rgba(255, 85, 0, 0.16) 0%,
            rgba(255, 140, 0, 0.07) 38%,
            transparent 70%
          );
          pointer-events: none;
          z-index: 1;
          will-change: transform;
        }

        /* ── Faint watermark ────────────────────────────────────── */
        .hero-watermark {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          user-select: none;
          z-index: 1;
        }
        .hero-watermark-text {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: clamp(72px, 14vw, 230px);
          letter-spacing: 0.04em;
          color: transparent;
          -webkit-text-stroke: 1px rgba(245, 240, 235, 0.04);
          white-space: nowrap;
          line-height: 1;
          text-transform: uppercase;
        }

        /* ── Two-column grid ────────────────────────────────────── */
        .hero-grid {
          position: relative;
          z-index: 3;
          width: 100%;
          display: grid;
          grid-template-columns: 1.18fr 0.82fr;
          align-items: center;
          gap: 40px;
          padding: 104px clamp(24px, 6vw, 96px) 0;
        }
        .hero-left {
          max-width: 620px;
          pointer-events: auto;
        }
        .hero-right { min-height: 1px; }

        /* ── Badge ──────────────────────────────────────────────── */
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 15px;
          border-radius: var(--radius-pill);
          background: rgba(232, 0, 29, 0.15);
          border: 1px solid rgba(232, 0, 29, 0.4);
          color: var(--red);
          font-family: var(--font-body);
          font-weight: 500;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: clamp(20px, 3vh, 30px);
        }
        .hero-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--red);
          box-shadow: 0 0 8px rgba(232,0,29,0.9);
          animation: liquidPulse 2.6s ease-out infinite;
        }

        /* ── Headline ───────────────────────────────────────────── */
        .hero-headline { margin-bottom: clamp(10px, 1.6vh, 18px); }
        .hero-h1 {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: clamp(54px, 8vw, 104px);
          letter-spacing: -0.02em;
          line-height: 0.96;
          color: var(--white);
          margin: 0;
          display: block;
        }
        .hero-h1-red { color: var(--red); }
        .hero-dot {
          color: var(--red);
          text-shadow: 0 0 32px rgba(232,0,29,0.6);
        }
        .hero-sub-italic {
          font-family: var(--font-display);
          font-weight: 400;
          font-style: italic;
          font-size: clamp(20px, 3vw, 32px);
          letter-spacing: -0.01em;
          color: var(--muted);
          margin: 0 0 clamp(20px, 3vh, 30px);
        }

        /* ── Description ────────────────────────────────────────── */
        .hero-desc {
          font-family: var(--font-body);
          font-weight: 300;
          font-size: 16px;
          line-height: 1.8;
          color: var(--muted);
          max-width: 380px;
          margin: 0 0 clamp(24px, 3.5vh, 36px);
          letter-spacing: 0.01em;
        }

        /* ── CTA row ────────────────────────────────────────────── */
        .hero-cta {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          align-items: center;
          margin-bottom: clamp(28px, 4vh, 44px);
        }

        /* ── Stat chips ─────────────────────────────────────────── */
        .hero-chips {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .hero-chip {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 12px 20px;
          transition: border-color 0.3s ease, transform 0.3s ease;
          will-change: transform;
        }
        .hero-chip:hover {
          border-color: var(--border-hover);
          transform: translateY(-2px);
        }
        .hero-chip-num {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(18px, 2vw, 24px);
          letter-spacing: -0.01em;
          color: var(--white);
          line-height: 1;
        }
        .hero-chip-lbl {
          font-family: var(--font-body);
          font-weight: 400;
          font-size: 10px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--muted);
          margin-top: 6px;
        }

        /* ── Scroll hint ────────────────────────────────────────── */
        .hero-scroll {
          position: absolute;
          bottom: clamp(24px, 4vh, 44px);
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          pointer-events: none;
          z-index: 3;
        }
        .hero-scroll-lbl {
          font-family: var(--font-body);
          font-weight: 400;
          font-size: 9px;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .hero-scroll-line {
          width: 1px;
          height: 46px;
          background: linear-gradient(to bottom, var(--orange), transparent);
          animation: scrollBounce 2s ease-in-out infinite;
        }

        /* ── Responsive ─────────────────────────────────────────── */
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr; }
          .hero-right { display: none; }
        }
        @media (max-width: 768px) {
          .hero-scrim {
            background: linear-gradient(
              to bottom,
              rgba(8,8,8,0.55) 0%,
              rgba(8,8,8,0.72) 60%,
              rgba(8,8,8,0.9) 100%
            );
          }
          .hero-amber-glow { top: 32%; left: 50%; }
          .hero-left { max-width: 100%; }
          .hero-desc { max-width: 100%; }
        }
        @media (max-width: 480px) {
          .hero-cta { flex-direction: column; align-items: flex-start; }
          .hero-cta button { width: 100%; justify-content: center; }
        }
      `}</style>

      <section ref={sectionRef} className="hero-v2">

        {/* Left legibility scrim */}
        <div className="hero-scrim" />

        {/* Faint watermark */}
        <div ref={watermarkRef} className="hero-watermark">
          <span className="hero-watermark-text">COCA·COLA</span>
        </div>

        {/* Warm amber glow (floats) */}
        <div ref={floatRef} className="hero-amber-glow" />

        {/* Two-column grid */}
        <div className="hero-grid">

          {/* ── Left column ── */}
          <div ref={contentRef} className="hero-left">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.7 } } }}
            >
              {/* Badge */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
                }}
              >
                <span className="hero-badge">
                  <span className="hero-badge-dot" />
                  Est. 1886
                </span>
              </motion.div>

              {/* Headline */}
              <motion.div
                className="hero-headline"
                variants={{
                  hidden: { opacity: 0, y: 44 },
                  visible: { opacity: 1, y: 0, transition: { duration: 1.1, ease: [0.23, 1, 0.32, 1] } },
                }}
              >
                <h1 className="hero-h1">Open</h1>
                <h1 className="hero-h1 hero-h1-red">Happiness<span className="hero-dot">.</span></h1>
              </motion.div>

              {/* Italic sub-line */}
              <motion.p
                className="hero-sub-italic"
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.23, 1, 0.32, 1] } },
                }}
              >
                Since Atlanta, 1886
              </motion.p>

              {/* Description */}
              <motion.p
                className="hero-desc"
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.23, 1, 0.32, 1] } },
                }}
              >
                A century of pure refreshment. Crafted with perfection,
                bottled with passion — the taste that defines moments.
              </motion.p>

              {/* CTA */}
              <motion.div
                className="hero-cta"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] } },
                }}
              >
                <MagneticButton primary>Discover the Taste</MagneticButton>
                <MagneticButton>Our Story</MagneticButton>
              </motion.div>

              {/* Stat chips */}
              <motion.div
                className="hero-chips"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] } },
                }}
              >
                {[
                  { num: '200+', label: 'Countries' },
                  { num: '1886', label: 'Since' },
                  { num: '2B+', label: 'Daily' },
                ].map(({ num, label }) => (
                  <div key={label} className="hero-chip">
                    <div className="hero-chip-num">{num}</div>
                    <div className="hero-chip-lbl">{label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* ── Right column (canvas + glow show through) ── */}
          <div className="hero-right" aria-hidden="true" />
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="hero-scroll"
        >
          <span className="hero-scroll-lbl">Scroll</span>
          <div className="hero-scroll-line" />
        </motion.div>

      </section>
    </>
  );
}
