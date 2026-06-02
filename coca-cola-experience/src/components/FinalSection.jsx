import { motion } from 'framer-motion';

export default function FinalSection() {
  return (
    <section
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '140px 6vw 120px',
        textAlign: 'center',
        background:
          'linear-gradient(to bottom, transparent 0%, var(--bg) 18%, var(--bg) 100%)',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @keyframes ringExpand {
          0%   { transform: translate(-50%, -50%) scale(0.35); opacity: 0; }
          18%  { opacity: 0.1; }
          100% { transform: translate(-50%, -50%) scale(1.7); opacity: 0; }
        }
        .cta-ring {
          position: absolute;
          top: 50%; left: 50%;
          width: clamp(360px, 60vw, 640px);
          height: clamp(360px, 60vw, 640px);
          border-radius: 50%;
          pointer-events: none;
          will-change: transform, opacity;
        }
        .contact-row { display: flex; gap: 10px; }
        @media (max-width: 480px) {
          .contact-row { flex-direction: column; }
          .contact-row button { width: 100%; justify-content: center; }
        }
      `}</style>

      {/* Animated concentric rings */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[
          { delay: '0s',   color: 'rgba(232,0,29,0.5)' },
          { delay: '2s',   color: 'rgba(255,85,0,0.5)' },
          { delay: '4s',   color: 'rgba(232,0,29,0.4)' },
        ].map((r, i) => (
          <div
            key={i}
            className="cta-ring"
            style={{
              border: `1px solid ${r.color}`,
              animation: `ringExpand 6s ease-out infinite`,
              animationDelay: r.delay,
            }}
          />
        ))}
        {/* Soft center bloom */}
        <div
          style={{
            position: 'absolute',
            top: '50%', left: '50%',
            width: '420px', height: '420px',
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,85,0,0.08) 0%, rgba(232,0,29,0.04) 40%, transparent 70%)',
            filter: 'blur(30px)',
          }}
        />
      </div>

      {/* ── Main content ── */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
        style={{ position: 'relative', zIndex: 2 }}
      >
        {/* Eyebrow */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '36px' }}>
          <span style={{ width: '32px', height: '1px', background: 'rgba(232,0,29,0.5)', display: 'block' }} />
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: '11px',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: 'var(--red)',
            }}
          >
            The Invitation
          </span>
          <span style={{ width: '32px', height: '1px', background: 'rgba(232,0,29,0.5)', display: 'block' }} />
        </div>

        {/* Headline */}
        <h2 style={{ margin: '0 0 28px' }}>
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(52px, 10vw, 100px)',
              letterSpacing: '-0.02em',
              lineHeight: 0.95,
              color: 'var(--white)',
            }}
          >
            Taste the
          </span>
          <span
            style={{
              display: 'block',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(52px, 10vw, 100px)',
              letterSpacing: '-0.02em',
              lineHeight: 0.95,
              color: 'var(--red)',
              textShadow: '0 0 60px rgba(232,0,29,0.25)',
            }}
          >
            Legend.
          </span>
        </h2>

        {/* Subtext */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 300,
            fontSize: '15px',
            lineHeight: 1.8,
            color: 'var(--muted)',
            maxWidth: '440px',
            margin: '0 auto 44px',
            letterSpacing: '0.01em',
          }}
        >
          Join over 2 billion people who choose Coca‑Cola every single day.
          Some experiences are worth repeating — this is one of them.
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '64px' }}>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: '13px',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              background: 'var(--red)',
              border: 'none',
              padding: '16px 36px',
              cursor: 'pointer',
              borderRadius: 'var(--radius-pill)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 0 24px rgba(232,0,29,0.35)',
              transition: 'box-shadow 0.3s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 44px rgba(232,0,29,0.55)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 0 24px rgba(232,0,29,0.35)'; }}
          >
            Order Now
            <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
              <path d="M1 6H11M6 1L11 6L6 11" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>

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
              padding: '16px 36px',
              cursor: 'pointer',
              borderRadius: 'var(--radius-pill)',
              transition: 'border-color 0.3s, background 0.3s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(245,240,235,0.4)'; e.currentTarget.style.background = 'rgba(245,240,235,0.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.background = 'transparent'; }}
          >
            Explore More
          </motion.button>
        </div>

        {/* ── Contact widget ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: '24px',
            maxWidth: '440px',
            margin: '0 auto',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: '16px',
              color: 'var(--white)',
              marginBottom: '4px',
            }}
          >
            Stay in the Loop
          </div>
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '12px',
              color: 'var(--muted)',
              marginBottom: '18px',
            }}
          >
            Get the latest drops, delivered.
          </div>

          <form className="contact-row" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email"
              style={{
                flex: 1,
                minWidth: 0,
                fontFamily: 'var(--font-body)',
                fontWeight: 400,
                fontSize: '14px',
                color: 'var(--white)',
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-pill)',
                padding: '12px 20px',
                outline: 'none',
                transition: 'border-color 0.3s',
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--border-hover)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                fontSize: '13px',
                letterSpacing: '0.04em',
                color: '#FFFFFF',
                background: 'var(--red)',
                border: 'none',
                padding: '12px 24px',
                cursor: 'pointer',
                borderRadius: 'var(--radius-pill)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                whiteSpace: 'nowrap',
                boxShadow: '0 0 16px rgba(232,0,29,0.3)',
              }}
            >
              Subscribe
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 6H11M6 1L11 6L6 11" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.button>
          </form>
        </motion.div>
      </motion.div>

      {/* ── Footer ── */}
      <Footer />
    </section>
  );
}

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 1, ease: 'easeOut' }}
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '24px 6vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        borderTop: '1px solid var(--border)',
        zIndex: 2,
      }}
    >
      {/* Logo */}
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '16px',
          letterSpacing: '-0.02em',
          color: 'var(--white)',
        }}
      >
        Coca‑Cola
      </span>

      {/* Center */}
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
          fontSize: '12px',
          letterSpacing: '0.06em',
          color: 'var(--muted)',
        }}
      >
        © 2024 Coca-Cola. Crafted with passion.
      </span>

      {/* Links */}
      <div style={{ display: 'flex', gap: '24px' }}>
        {['Privacy', 'Terms', 'Contact'].map((item) => (
          <span
            key={item}
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: '12px',
              letterSpacing: '0.06em',
              color: 'var(--muted)',
              cursor: 'pointer',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--white)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted)'; }}
          >
            {item}
          </span>
        ))}
      </div>
    </motion.footer>
  );
}
