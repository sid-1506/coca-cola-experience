import { motion } from 'framer-motion';

/* ─── Shared bento card (Framer hover lift + orange border glow) ──── */
const cardBase = {
  position: 'relative',
  background: 'var(--bg-card)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 'var(--radius-lg)',
  overflow: 'hidden',
  cursor: 'default',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
};

const enter = (i) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.9, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] },
});

const hover = {
  whileHover: {
    y: -4,
    borderColor: '#FF5500',
    boxShadow: '0 0 40px rgba(255,85,0,0.08)',
    transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] },
  },
};

function CardNumber({ children, style }) {
  return (
    <div
      style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontVariantNumeric: 'tabular-nums',
        lineHeight: 1,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const cardTitle = {
  fontFamily: 'var(--font-display)',
  fontWeight: 800,
  letterSpacing: '-0.02em',
  color: 'var(--white)',
  lineHeight: 1.05,
};
const cardDesc = {
  fontFamily: 'var(--font-body)',
  fontWeight: 300,
  fontSize: '14px',
  lineHeight: 1.7,
  color: 'var(--muted)',
  letterSpacing: '0.01em',
};
const cardTag = {
  fontFamily: 'var(--font-body)',
  fontWeight: 400,
  fontSize: '10px',
  letterSpacing: '0.25em',
  textTransform: 'uppercase',
  color: 'rgba(245,240,235,0.35)',
};

export default function ProductStorySection() {
  return (
    <section
      style={{
        position: 'relative',
        zIndex: 10,
        padding: '160px 6vw',
        background:
          'linear-gradient(to bottom, transparent 0%, var(--bg) 12%, var(--bg) 88%, transparent 100%)',
      }}
    >
      <style>{`
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          grid-auto-rows: minmax(190px, auto);
          gap: 20px;
        }
        .bento-1     { grid-column: span 7; grid-row: span 2; }
        .bento-2     { grid-column: span 5; }
        .bento-3     { grid-column: span 5; }
        .bento-quote { grid-column: 1 / -1; }
        @media (max-width: 860px) {
          .bento-grid { grid-template-columns: 1fr; grid-auto-rows: auto; }
          .bento-1, .bento-2, .bento-3, .bento-quote {
            grid-column: 1 / -1; grid-row: auto;
          }
        }
      `}</style>

      {/* ── Section header ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        style={{ marginBottom: '72px' }}
      >
        {/* Eyebrow */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--red)' }} />
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: '12px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--red)',
            }}
          >
            The Collection
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '32px',
          }}
        >
          <h2 style={{ margin: 0 }}>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(40px, 6.5vw, 64px)',
                letterSpacing: '-0.02em',
                lineHeight: 1.02,
                color: 'var(--muted)',
              }}
            >
              The Art of
            </span>
            <span
              style={{
                display: 'block',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(40px, 6.5vw, 64px)',
                letterSpacing: '-0.02em',
                lineHeight: 1.02,
                color: 'var(--white)',
              }}
            >
              Refreshment
            </span>
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '14px',
              lineHeight: 1.75,
              color: 'var(--muted)',
              maxWidth: '280px',
              letterSpacing: '0.01em',
            }}
          >
            Three pillars define the Coca-Cola experience — mystery, mastery,
            and the timeless art of creating pure joy.
          </p>
        </div>
      </motion.div>

      {/* ── Bento grid ── */}
      <div className="bento-grid">

        {/* Card 1 — The Secret (large) */}
        <motion.div className="bento-1" style={{ ...cardBase, padding: 'clamp(32px, 3.2vw, 48px)' }} {...enter(0)} {...hover}>
          {/* Orange glow orb */}
          <div
            style={{
              position: 'absolute',
              bottom: '-60px',
              right: '-60px',
              width: '260px',
              height: '260px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,85,0,0.22) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span style={{ ...cardTag, fontStyle: 'italic', color: 'rgba(232,0,29,0.7)', letterSpacing: '0.2em' }}>
              001
            </span>
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <CardNumber style={{ fontSize: 'clamp(56px, 8vw, 104px)', color: 'var(--white)', marginBottom: '20px' }}>
              001
            </CardNumber>
            <h3 style={{ ...cardTitle, fontSize: 'clamp(30px, 3.4vw, 46px)', marginBottom: '16px' }}>
              The Secret
            </h3>
            <p style={{ ...cardDesc, maxWidth: '420px', marginBottom: '24px' }}>
              A formula known to only a handful of people on earth. Perfected in 1886
              and never altered. Mystery, bottled in red.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--orange)', display: 'block' }} />
              <span style={cardTag}>Formula 7X</span>
            </div>
          </div>
        </motion.div>

        {/* Card 2 — The Craft (red accent bar) */}
        <motion.div className="bento-2" style={{ ...cardBase, padding: 'clamp(28px, 2.6vw, 40px)' }} {...enter(1)} {...hover}>
          <div
            style={{
              position: 'absolute',
              left: 0, top: 0, bottom: 0,
              width: '3px',
              background: 'var(--red)',
              boxShadow: '0 0 16px rgba(232,0,29,0.5)',
            }}
          />
          <CardNumber style={{ fontSize: 'clamp(28px, 3vw, 40px)', color: 'rgba(245,240,235,0.18)', marginBottom: '18px' }}>
            002
          </CardNumber>
          <div>
            <h3 style={{ ...cardTitle, fontSize: 'clamp(24px, 2.4vw, 32px)', marginBottom: '12px' }}>
              The Craft
            </h3>
            <p style={cardDesc}>
              Each bottle passes through 40 quality checks before it reaches your hand.
              Precision is not a process — it is a philosophy.
            </p>
          </div>
        </motion.div>

        {/* Card 3 — The Ritual (orange gradient number) */}
        <motion.div className="bento-3" style={{ ...cardBase, padding: 'clamp(28px, 2.6vw, 40px)' }} {...enter(2)} {...hover}>
          <CardNumber
            style={{
              fontSize: 'clamp(28px, 3vw, 40px)',
              marginBottom: '18px',
              background: 'linear-gradient(135deg, #FF8C00 0%, #FF5500 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            003
          </CardNumber>
          <div>
            <h3 style={{ ...cardTitle, fontSize: 'clamp(24px, 2.4vw, 32px)', marginBottom: '12px' }}>
              The Ritual
            </h3>
            <p style={cardDesc}>
              The sound of a cap opening. The cold glass. The first sip. A ritual
              performed two billion times every single day.
            </p>
          </div>
        </motion.div>

        {/* Quote card — full width */}
        <motion.div
          className="bento-quote"
          style={{
            ...cardBase,
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: 'clamp(56px, 8vw, 96px) clamp(24px, 5vw, 64px)',
          }}
          {...enter(3)}
          {...hover}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontStyle: 'italic',
              fontSize: 'clamp(34px, 6vw, 72px)',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
              color: 'var(--white)',
            }}
          >
            “Things go better with Coke.”
          </div>
          <div
            style={{
              width: '120px',
              height: '2px',
              background: 'var(--red)',
              boxShadow: '0 0 12px rgba(232,0,29,0.6)',
              margin: '32px auto 20px',
            }}
          />
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: '12px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
            }}
          >
            — 1963
          </div>
        </motion.div>
      </div>
    </section>
  );
}
