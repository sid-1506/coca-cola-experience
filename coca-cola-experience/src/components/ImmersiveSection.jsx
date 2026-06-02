import { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const METRICS = [
  { value: '0.3s',  label: 'Opening time',    red: false },
  { value: '23°C',  label: 'Ideal serve temp', red: true },
  { value: '6.5 pH', label: 'Perfect balance', red: false },
  { value: '99.7%', label: 'Purity',          red: false },
];

const BADGES = [
  { text: 'Carbonation', top: '8%',  left: '6%' },
  { text: 'Origin',      top: '18%', right: '8%' },
  { text: 'Ingredients', bottom: '20%', left: '9%' },
  { text: 'Bottle Design', bottom: '9%', right: '7%' },
];

export default function ImmersiveSection() {
  const sectionRef = useRef(null);
  const glowRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: (x - 0.5) * 120,
        y: (y - 0.5) * 100,
        duration: 0.8,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        zIndex: 10,
        padding: '160px 6vw',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
        background:
          'linear-gradient(to bottom, transparent 0%, var(--bg) 14%, var(--bg) 86%, transparent 100%)',
      }}
    >
      <style>{`
        .immersive-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(40px, 5vw, 80px);
          align-items: center;
          max-width: 1240px;
          margin: 0 auto;
          width: 100%;
        }
        .imm-metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 44px;
        }
        .imm-right {
          position: relative;
          min-height: clamp(440px, 56vh, 600px);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        @media (max-width: 860px) {
          .immersive-split { grid-template-columns: 1fr; }
          .imm-right { min-height: 420px; margin-top: 24px; }
        }
        @media (max-width: 420px) {
          .imm-metrics { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Faint orange grid lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,85,0,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,85,0,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
        }}
      />

      <div className="immersive-split">

        {/* ── LEFT panel ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Label */}
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: '12px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
              marginBottom: '28px',
            }}
          >
            — Why Choose Us
          </div>

          {/* Headline */}
          <h2 style={{ margin: '0 0 28px' }}>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(48px, 7vw, 80px)',
                letterSpacing: '-0.02em',
                lineHeight: 0.98,
                color: 'var(--white)',
              }}
            >
              Feel Every
            </span>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(48px, 7vw, 80px)',
                letterSpacing: '-0.02em',
                lineHeight: 0.98,
                color: 'var(--red)',
              }}
            >
              Sip.
            </span>
          </h2>

          {/* Description */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '15px',
              lineHeight: 1.8,
              color: 'var(--muted)',
              maxWidth: '420px',
              marginBottom: '36px',
              letterSpacing: '0.01em',
            }}
          >
            The Coca-Cola experience is engineered to perfection. From the precise
            carbonation to the iconic contour bottle designed in 1915, every element
            creates a moment of pure, undeniable pleasure.
          </p>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: '13px',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--white)',
              background: 'transparent',
              border: '1px solid var(--border-hover)',
              padding: '14px 28px',
              cursor: 'pointer',
              borderRadius: 'var(--radius-pill)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              transition: 'border-color 0.3s, background 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--orange)';
              e.currentTarget.style.background = 'rgba(255,85,0,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-hover)';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            Explore the Craft
            <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
              <path d="M1 6H11M6 1L11 6L6 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>

          {/* Metric cards (2×2) */}
          <div className="imm-metrics">
            {METRICS.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ y: -3 }}
                style={{
                  background: m.red ? 'var(--red)' : 'var(--bg-card)',
                  border: m.red ? '1px solid var(--red)' : '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '22px 24px',
                  boxShadow: m.red ? '0 0 30px rgba(232,0,29,0.25)' : 'none',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 'clamp(28px, 3.4vw, 40px)',
                    letterSpacing: '-0.01em',
                    color: m.red ? '#FFFFFF' : 'var(--white)',
                    lineHeight: 1,
                  }}
                >
                  {m.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 300,
                    fontSize: '12px',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: m.red ? 'rgba(255,255,255,0.8)' : 'var(--muted)',
                    marginTop: '10px',
                  }}
                >
                  {m.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── RIGHT panel (framed editorial area) ── */}
        <motion.div
          className="imm-right"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Inner depth gradient so the canvas reads as a contained image */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 40%, transparent 30%, rgba(8,8,8,0.55) 100%), linear-gradient(to bottom, rgba(8,8,8,0.2), rgba(8,8,8,0.5))',
              pointerEvents: 'none',
            }}
          />

          {/* Mouse-follow orange glow (reduced opacity) */}
          <div
            ref={glowRef}
            style={{
              position: 'absolute',
              width: '420px',
              height: '420px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,85,0,0.3) 0%, rgba(255,85,0,0.1) 40%, transparent 70%)',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
              filter: 'blur(30px)',
              willChange: 'transform',
            }}
          />

          {/* Floating glass badges */}
          {BADGES.map((b, i) => (
            <motion.div
              key={b.text}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: b.top, left: b.left, right: b.right, bottom: b.bottom,
                padding: '10px 18px',
                borderRadius: 'var(--radius-pill)',
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid var(--border-hover)',
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: '12px',
                letterSpacing: '0.04em',
                color: 'var(--white)',
                whiteSpace: 'nowrap',
              }}
            >
              {b.text}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
