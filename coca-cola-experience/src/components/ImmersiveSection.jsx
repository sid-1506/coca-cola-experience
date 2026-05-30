import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ImmersiveSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const glowRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    // Parallax reveal
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, scale: 0.92 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: (x - 0.5) * 60,
        y: (y - 0.5) * 40,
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
        background: 'linear-gradient(to bottom, transparent 0%, rgba(5,5,5,0.92) 15%, rgba(5,5,5,0.92) 85%, transparent 100%)',
      }}
    >
      {/* Background ambient glow */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,0,29,0.12) 0%, rgba(176,0,26,0.06) 40%, transparent 70%)',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
          willChange: 'transform',
        }}
      />

      {/* Grid lines decoration */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(232,0,29,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(232,0,29,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {/* Section label */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '60px',
          }}
        >
          <div style={{ width: '40px', height: '1px', background: '#E8001D' }} />
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '10px',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: 'rgba(232,0,29,0.7)',
            }}
          >
            Immersive Experience
          </span>
        </div>

        {/* Main title */}
        <div ref={titleRef} style={{ opacity: 0 }}>
          <h2
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(56px, 9vw, 128px)',
              letterSpacing: '-0.05em',
              lineHeight: 0.88,
              color: '#F8F4F0',
              marginBottom: '40px',
            }}
          >
            Feel
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #FF4D5E 0%, #E8001D 50%, #9B0015 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Every Sip.
            </span>
          </h2>
        </div>

        {/* Split layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            marginTop: '80px',
            alignItems: 'center',
          }}
        >
          {/* Left: Metrics */}
          <ExperienceMetrics />

          {/* Right: Description */}
          <ExperienceDescription />
        </div>

        {/* Floating panels */}
        <FloatingPanels />
      </div>
    </section>
  );
}

function ExperienceMetrics() {
  const ref = useRef(null);

  useEffect(() => {
    const items = ref.current.querySelectorAll('.metric-item');
    gsap.fromTo(
      items,
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  const metrics = [
    { value: '0.3s', label: 'Time to taste perfection' },
    { value: '23°C', label: 'Optimal serving temperature' },
    { value: '6.5', label: 'Perfect pH balance' },
    { value: '99.7%', label: 'Quality pass rate' },
  ];

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
      {metrics.map((m, i) => (
        <div
          key={i}
          className="metric-item"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px 0',
            borderBottom: '1px solid rgba(255,255,255,0.04)',
            opacity: 0,
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(32px, 4vw, 56px)',
              letterSpacing: '-0.04em',
              color: '#F8F4F0',
            }}
          >
            {m.value}
          </span>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '12px',
              letterSpacing: '0.1em',
              color: 'rgba(248,244,240,0.3)',
              maxWidth: '140px',
              textAlign: 'right',
              lineHeight: 1.5,
            }}
          >
            {m.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function ExperienceDescription() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { opacity: 0, x: 40 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <div ref={ref} style={{ opacity: 0 }}>
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 300,
          fontSize: '16px',
          lineHeight: 1.8,
          color: 'rgba(248,244,240,0.5)',
          marginBottom: '40px',
          letterSpacing: '0.01em',
        }}
      >
        The Coca-Cola experience is engineered to perfection. From the precise carbonation
        level to the distinctive glass contour designed in 1915, every element is crafted
        to create a moment of pure, undeniable pleasure.
      </p>

      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 300,
          fontSize: '16px',
          lineHeight: 1.8,
          color: 'rgba(248,244,240,0.35)',
          marginBottom: '48px',
          letterSpacing: '0.01em',
        }}
      >
        The signature contour bottle, now an icon of industrial design, was created to be
        recognizable even in the dark — the world's most recognized silhouette.
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 400,
            fontSize: '11px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#F8F4F0',
            background: 'transparent',
            border: '1px solid rgba(248,244,240,0.15)',
            padding: '14px 32px',
            cursor: 'pointer',
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'border-color 0.3s, color 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(232,0,29,0.5)';
            e.currentTarget.style.color = '#E8001D';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(248,244,240,0.15)';
            e.currentTarget.style.color = '#F8F4F0';
          }}
        >
          Explore the Craft
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1 6H11M6 1L11 6L6 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}

function FloatingPanels() {
  const ref = useRef(null);

  useEffect(() => {
    const panels = ref.current.querySelectorAll('.float-panel');
    gsap.fromTo(
      panels,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  const panels = [
    { label: 'Carbonation', value: 'Triple filtered CO₂' },
    { label: 'Origin', value: 'Atlanta, Georgia' },
    { label: 'Ingredients', value: '7 Secret Components' },
    { label: 'Bottle Design', value: 'Harold Hirsch, 1915' },
  ];

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        marginTop: '80px',
      }}
    >
      {panels.map((p, i) => (
        <div
          key={i}
          className="float-panel"
          style={{
            padding: '20px 28px',
            background: 'rgba(5,5,5,0.6)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '3px',
            opacity: 0,
            transition: 'border-color 0.3s, transform 0.3s',
            cursor: 'default',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(232,0,29,0.25)';
            e.currentTarget.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '9px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(232,0,29,0.6)',
              marginBottom: '8px',
            }}
          >
            {p.label}
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '14px',
              letterSpacing: '-0.01em',
              color: 'rgba(248,244,240,0.8)',
            }}
          >
            {p.value}
          </div>
        </div>
      ))}
    </div>
  );
}
