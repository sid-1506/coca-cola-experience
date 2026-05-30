import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    number: '001',
    title: 'The Secret',
    description:
      'A formula known to only a handful of people on earth. Perfected in 1886 and never altered. Mystery bottled in red.',
    accent: 'Formula 7X',
  },
  {
    number: '002',
    title: 'The Craft',
    description:
      'Each bottle passes through 40 quality checks before it reaches your hand. Precision is not a process—it is a philosophy.',
    accent: 'Precision Made',
  },
  {
    number: '003',
    title: 'The Ritual',
    description:
      'The sound of a cap opening. The cold glass. The first sip. A ritual performed two billion times every single day.',
    accent: 'Two Billion Moments',
  },
];

function StoryCard({ card, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    gsap.fromTo(
      el,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: index * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, [index]);

  return (
    <div
      ref={cardRef}
      style={{
        position: 'relative',
        padding: '48px 40px',
        background: 'rgba(5,5,5,0.5)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '4px',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'border-color 0.4s, transform 0.4s cubic-bezier(0.23,1,0.32,1)',
        opacity: 0,
        willChange: 'transform',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(232,0,29,0.3)';
        e.currentTarget.style.transform = 'translateY(-6px)';
        gsap.to(e.currentTarget.querySelector('.card-glow'), {
          opacity: 1,
          duration: 0.4,
        });
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
        e.currentTarget.style.transform = 'translateY(0)';
        gsap.to(e.currentTarget.querySelector('.card-glow'), {
          opacity: 0,
          duration: 0.4,
        });
      }}
    >
      {/* Glow effect */}
      <div
        className="card-glow"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(232,0,29,0.8), transparent)',
          opacity: 0,
        }}
      />
      <div
        className="card-glow"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 0%, rgba(232,0,29,0.06) 0%, transparent 60%)',
          opacity: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Number */}
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 700,
          fontSize: '11px',
          letterSpacing: '0.25em',
          color: 'rgba(232,0,29,0.5)',
          marginBottom: '32px',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {card.number}
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 800,
          fontSize: 'clamp(28px, 3vw, 40px)',
          letterSpacing: '-0.04em',
          color: '#F8F4F0',
          marginBottom: '20px',
          lineHeight: 1.1,
        }}
      >
        {card.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 300,
          fontSize: '14px',
          lineHeight: 1.75,
          color: 'rgba(248,244,240,0.45)',
          marginBottom: '32px',
          letterSpacing: '0.01em',
        }}
      >
        {card.description}
      </p>

      {/* Accent tag */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span
          style={{
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: '#E8001D',
            display: 'block',
          }}
        />
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
            fontSize: '10px',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(248,244,240,0.3)',
          }}
        >
          {card.accent}
        </span>
      </div>
    </div>
  );
}

export default function ProductStorySection() {
  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start center'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [80, 0]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 10,
        padding: '160px 6vw',
        background: 'linear-gradient(to bottom, transparent 0%, rgba(5,5,5,0.9) 20%, rgba(5,5,5,0.95) 80%, transparent 100%)',
      }}
    >
      {/* Section header */}
      <motion.div
        ref={headRef}
        style={{ opacity, y, marginBottom: '100px' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '24px',
          }}
        >
          <div
            style={{
              width: '40px',
              height: '1px',
              background: '#E8001D',
            }}
          />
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
            Product Story
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '32px' }}>
          <h2
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(48px, 7vw, 96px)',
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
              color: '#F8F4F0',
              maxWidth: '600px',
            }}
          >
            The Art of{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF4D5E 0%, #E8001D 50%, #9B0015 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Refreshment
            </span>
          </h2>

          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '14px',
              lineHeight: 1.75,
              color: 'rgba(248,244,240,0.4)',
              maxWidth: '280px',
              letterSpacing: '0.01em',
            }}
          >
            Three pillars define the Coca-Cola experience — mystery, mastery, and the timeless art of creating pure joy.
          </p>
        </div>
      </motion.div>

      {/* Red separator */}
      <div
        style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(232,0,29,0.5) 30%, rgba(232,0,29,0.5) 70%, transparent 100%)',
          marginBottom: '80px',
        }}
      />

      {/* Cards grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
        }}
      >
        {cards.map((card, i) => (
          <StoryCard key={card.number} card={card} index={i} />
        ))}
      </div>

      {/* Large quote */}
      <LargeQuote />
    </section>
  );
}

function LargeQuote() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <div
      ref={ref}
      style={{
        marginTop: '120px',
        textAlign: 'center',
        padding: '80px 0',
        opacity: 0,
      }}
    >
      <div
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 900,
          fontSize: 'clamp(32px, 5vw, 64px)',
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          color: 'rgba(248,244,240,0.08)',
          position: 'relative',
          display: 'inline-block',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(32px, 5vw, 64px)',
            letterSpacing: '-0.03em',
            background: 'linear-gradient(135deg, rgba(255,77,94,0.6) 0%, rgba(232,0,29,0.9) 50%, rgba(155,0,21,0.6) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          "Things go better with Coke."
        </span>
        <div
          style={{
            marginTop: '24px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 200,
            fontSize: '11px',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'rgba(248,244,240,0.2)',
            WebkitTextFillColor: 'rgba(248,244,240,0.2)',
          }}
        >
          — Coca-Cola, 1963
        </div>
      </div>
    </div>
  );
}
