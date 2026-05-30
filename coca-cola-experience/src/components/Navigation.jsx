import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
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
        color: 'rgba(248,244,240,0.35)',
        display: 'flex',
        alignItems: 'center',
        transition: 'color 0.3s',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(248,244,240,0.75)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(248,244,240,0.35)'; }}
    >
      {children}
    </motion.a>
  );
}

/* ─── Navigation ──────────────────────────────────────────────────── */
export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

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
          padding: scrolled ? '14px 48px' : '26px 48px',
          transition: 'padding 0.5s cubic-bezier(0.23, 1, 0.32, 1), background 0.5s',
          background: scrolled ? 'rgba(5,5,5,0.72)' : 'transparent',
          backdropFilter: scrolled ? 'blur(28px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(28px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(255,255,255,0.04)'
            : '1px solid transparent',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* ── Logo ── */}
          <motion.div whileHover={{ scale: 1.02 }} style={{ cursor: 'pointer', flexShrink: 0 }}>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 900,
              fontSize: '20px',
              letterSpacing: '-0.04em',
              color: '#E8001D',
              userSelect: 'none',
              lineHeight: 1,
            }}>
              Coca‑Cola
            </div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 200,
              fontSize: '8px',
              letterSpacing: '0.3em',
              color: 'rgba(248,244,240,0.3)',
              textTransform: 'uppercase',
              marginTop: '3px',
            }}>
              Since 1886
            </div>
          </motion.div>

          {/* ── Center nav links ── */}
          <div
            className="nav-links"
            style={{ display: 'flex', alignItems: 'center', gap: '48px' }}
          >
            {NAV_LINKS.map((link) => (
              <div
                key={link}
                onMouseMove={(e) => onLinkMouseMove(e, e.currentTarget)}
                onMouseLeave={(e) => onLinkMouseLeave(e.currentTarget)}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 300,
                  fontSize: '11px',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'rgba(248,244,240,0.5)',
                  cursor: 'pointer',
                  position: 'relative',
                  paddingBottom: '2px',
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
                background: 'rgba(255,255,255,0.1)',
              }}
            />

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '10px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#050505',
                background: '#E8001D',
                border: 'none',
                padding: '10px 22px',
                cursor: 'pointer',
                borderRadius: '2px',
                transition: 'background 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FF1F34';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(232,0,29,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#E8001D';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Order Now
            </motion.button>

            {/* Hamburger (mobile only) */}
            <button className="nav-burger" style={{
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'none', flexDirection: 'column', gap: '5px', padding: '4px',
            }}>
              {[0, 1, 2].map((i) => (
                <span key={i} style={{
                  display: 'block',
                  width: i === 1 ? '18px' : '24px',
                  height: '1px',
                  background: 'rgba(248,244,240,0.7)',
                }} />
              ))}
            </button>
          </div>
        </div>
      </motion.nav>

      <style>{`
        .nav-item:hover { color: rgba(248,244,240,0.9) !important; }
        .nav-underline {
          position: absolute;
          bottom: 0; left: 0;
          width: 0%; height: 1px;
          background: #E8001D;
          transition: width 0.35s cubic-bezier(0.23, 1, 0.32, 1);
          display: block;
        }
        .nav-item:hover .nav-underline { width: 100% !important; }

        @media (max-width: 900px) {
          .nav-links   { display: none !important; }
          .nav-socials { display: none !important; }
          .nav-divider { display: none !important; }
          .nav-burger  { display: flex !important; }
        }
        @media (max-width: 480px) {
          nav { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </>
  );
}
