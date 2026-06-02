import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

const NAV_LINKS = ['Story', 'Craft', 'Experience', 'Limited'];

/* ─── Minimal SVG social icons ────────────────────────────────────── */
function IconInstagram() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconX() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.23H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.629L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

/* ─── SocialLink ──────────────────────────────────────────────────── */
function SocialLink({ href, children }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      style={{
        color: 'rgba(245,240,235,0.4)',
        display: 'flex',
        alignItems: 'center',
        transition: 'color 0.3s',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(245,240,235,0.85)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(245,240,235,0.4)'; }}
    >
      {children}
    </motion.a>
  );
}

/* ─── Navigation ──────────────────────────────────────────────────── */
export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Magnetic link hover */
  const onLinkMouseMove = (e, el) => {
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width  / 2) * 0.3;
    const dy = (e.clientY - rect.top  - rect.height / 2) * 0.3;
    gsap.to(el, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
  };

  const onLinkMouseLeave = (el) => {
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? '14px 48px' : '24px 48px',
          transition: 'padding 0.5s cubic-bezier(0.23, 1, 0.32, 1), background 0.5s',
          background: scrolled ? 'rgba(8,8,8,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled
            ? '1px solid var(--border)'
            : '1px solid transparent',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* ── Logo ── */}
          <motion.div whileHover={{ scale: 1.02 }} style={{ cursor: 'pointer', flexShrink: 0 }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '21px',
              letterSpacing: '-0.02em',
              color: 'var(--white)',
              userSelect: 'none',
              lineHeight: 1,
            }}>
              Coca‑Cola
            </div>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: '8px',
              letterSpacing: '0.34em',
              color: 'var(--muted)',
              textTransform: 'uppercase',
              marginTop: '4px',
            }}>
              Since 1886
            </div>
          </motion.div>

          {/* ── Center nav links ── */}
          <div
            className="nav-links"
            style={{ display: 'flex', alignItems: 'center', gap: '44px' }}
          >
            {NAV_LINKS.map((link) => (
              <div
                key={link}
                onMouseMove={(e) => onLinkMouseMove(e, e.currentTarget)}
                onMouseLeave={(e) => onLinkMouseLeave(e.currentTarget)}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  fontSize: '13px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  cursor: 'pointer',
                  position: 'relative',
                  paddingBottom: '3px',
                  transition: 'color 0.3s',
                }}
                className="nav-item"
              >
                {link}
                <span className="nav-underline" />
              </div>
            ))}
          </div>

          {/* ── Right: social icons + CTA ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexShrink: 0 }}>
            {/* Social icons */}
            <div className="nav-socials" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <SocialLink href="#">
                <IconInstagram />
              </SocialLink>
              <SocialLink href="#">
                <IconX />
              </SocialLink>
            </div>

            {/* Divider */}
            <div
              className="nav-divider"
              style={{
                width: '1px',
                height: '18px',
                background: 'var(--border-hover)',
              }}
            />

            {/* CTA pill */}
            <motion.button
              className="nav-cta"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                fontSize: '12px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--white)',
                background: 'var(--red)',
                border: 'none',
                padding: '12px 26px',
                cursor: 'pointer',
                borderRadius: 'var(--radius-pill)',
                boxShadow: '0 0 20px rgba(232,0,29,0.3)',
                transition: 'box-shadow 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(232,0,29,0.55)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 20px rgba(232,0,29,0.3)';
              }}
            >
              Order Now
            </motion.button>

            {/* Hamburger (mobile only) */}
            <button
              className="nav-burger"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'none', flexDirection: 'column', gap: '5px', padding: '4px',
              }}
            >
              {[0, 1, 2].map((i) => (
                <span key={i} style={{
                  display: 'block',
                  width: i === 1 ? '18px' : '24px',
                  height: '1.5px',
                  background: 'var(--white)',
                }} />
              ))}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile full-screen overlay ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 200,
              background: 'rgba(8,8,8,0.97)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              display: 'flex',
              flexDirection: 'column',
              padding: '32px',
            }}
          >
            {/* Close */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--white)', fontSize: '32px', lineHeight: 1,
                  fontFamily: 'var(--font-body)', fontWeight: 300, padding: '4px 12px',
                }}
              >
                ×
              </button>
            </div>

            {/* Links */}
            <div style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '8px',
            }}>
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.07, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: 'clamp(40px, 12vw, 64px)',
                    letterSpacing: '-0.02em',
                    color: 'var(--white)',
                    lineHeight: 1.1,
                    cursor: 'pointer',
                  }}
                >
                  {link}
                </motion.div>
              ))}
            </div>

            {/* Footer row inside overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <div style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 400,
                fontSize: '11px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
              }}>
                Est. 1886
              </div>
              <div style={{ display: 'flex', gap: '20px', color: 'var(--white)' }}>
                <SocialLink href="#"><IconInstagram /></SocialLink>
                <SocialLink href="#"><IconX /></SocialLink>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-item:hover { color: var(--white) !important; }
        .nav-underline {
          position: absolute;
          bottom: 0; left: 0;
          width: 100%; height: 1.5px;
          background: var(--red);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.35s cubic-bezier(0.23, 1, 0.32, 1);
          display: block;
          will-change: transform;
        }
        .nav-item:hover .nav-underline { transform: scaleX(1); }

        @media (max-width: 900px) {
          .nav-links   { display: none !important; }
          .nav-socials { display: none !important; }
          .nav-divider { display: none !important; }
          .nav-cta     { display: none !important; }
          .nav-burger  { display: flex !important; }
        }
        @media (max-width: 480px) {
          nav { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </>
  );
}
