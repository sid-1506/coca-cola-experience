import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FinalSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const glowRingRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 65%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 80, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1.4, ease: 'power3.out' }
    );

    // Rotating glow ring
    gsap.to(glowRingRef.current, {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: 'none',
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 10,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 6vw',
        textAlign: 'center',
        background: 'linear-gradient(to bottom, transparent 0%, rgba(5,5,5,0.95) 20%, rgba(5,5,5,0.98) 80%, rgba(5,5,5,1) 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow rings */}
      <div
        style={{
          position: 'absolute',
          width: '700px',
          height: '700px',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      >
        <div
          ref={glowRingRef}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: '1px solid rgba(232,0,29,0.08)',
            position: 'absolute',
            top: 0,
            left: 0,
          }}
        >
          {/* Small accent dot on ring */}
          <div
            style={{
              position: 'absolute',
              top: '-3px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#E8001D',
              boxShadow: '0 0 12px rgba(232,0,29,0.8)',
            }}
          />
        </div>
        <div
          style={{
            width: '80%',
            height: '80%',
            borderRadius: '50%',
            border: '1px solid rgba(232,0,29,0.05)',
            position: 'absolute',
            top: '10%',
            left: '10%',
          }}
        />
        <div
          style={{
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232,0,29,0.08) 0%, rgba(176,0,26,0.04) 40%, transparent 70%)',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            filter: 'blur(20px)',
          }}
        />
      </div>

      {/* Content */}
      <div ref={titleRef} style={{ opacity: 0, position: 'relative', zIndex: 2 }}>
        {/* Eyebrow */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '40px',
          }}
        >
          <span style={{ width: '32px', height: '1px', background: 'rgba(232,0,29,0.5)', display: 'block' }} />
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '10px',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: 'rgba(232,0,29,0.6)',
            }}
          >
            The Invitation
          </span>
          <span style={{ width: '32px', height: '1px', background: 'rgba(232,0,29,0.5)', display: 'block' }} />
        </div>

        {/* Massive headline */}
        <h2
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(56px, 10vw, 148px)',
            letterSpacing: '-0.05em',
            lineHeight: 0.88,
            color: '#F8F4F0',
            marginBottom: '16px',
          }}
        >
          Taste the
        </h2>
        <h2
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(56px, 10vw, 148px)',
            letterSpacing: '-0.05em',
            lineHeight: 0.88,
            background: 'linear-gradient(135deg, #FF4D5E 0%, #E8001D 50%, #9B0015 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '60px',
          }}
        >
          Legend.
        </h2>

        {/* Subtext */}
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
            fontSize: '15px',
            lineHeight: 1.8,
            color: 'rgba(248,244,240,0.4)',
            maxWidth: '440px',
            margin: '0 auto 56px',
            letterSpacing: '0.01em',
          }}
        >
          Join over 2 billion people who choose Coca‑Cola every single day. Some experiences
          are worth repeating — this is one of them.
        </p>

        {/* CTA */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 60px rgba(232,0,29,0.5), 0 0 120px rgba(232,0,29,0.15)' }}
            whileTap={{ scale: 0.96 }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 500,
              fontSize: '12px',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#050505',
              background: '#E8001D',
              border: 'none',
              padding: '18px 48px',
              cursor: 'pointer',
              borderRadius: '2px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            Order Now
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7H13M7 1L13 7L7 13" stroke="#050505" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, borderColor: 'rgba(248,244,240,0.4)' }}
            whileTap={{ scale: 0.96 }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '12px',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'rgba(248,244,240,0.6)',
              background: 'transparent',
              border: '1px solid rgba(248,244,240,0.15)',
              padding: '17px 47px',
              cursor: 'pointer',
              borderRadius: '2px',
            }}
          >
            Explore More
          </motion.button>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </section>
  );
}

function Footer() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <footer
      ref={ref}
      style={{
        position: 'absolute',
        bottom: '0',
        left: 0,
        right: 0,
        padding: '40px 6vw',
        opacity: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 900,
            fontSize: '16px',
            letterSpacing: '-0.04em',
            color: '#E8001D',
          }}
        >
          Coca‑Cola
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
            fontSize: '10px',
            letterSpacing: '0.2em',
            color: 'rgba(248,244,240,0.2)',
          }}
        >
          © 2024 The Coca-Cola Company
        </span>
      </div>

      <div style={{ display: 'flex', gap: '32px' }}>
        {['Privacy', 'Terms', 'Accessibility', 'Contact'].map((item) => (
          <span
            key={item}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '10px',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'rgba(248,244,240,0.2)',
              cursor: 'pointer',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(248,244,240,0.6)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(248,244,240,0.2)'; }}
          >
            {item}
          </span>
        ))}
      </div>
    </footer>
  );
}
