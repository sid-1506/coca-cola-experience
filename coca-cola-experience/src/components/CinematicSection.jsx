import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const phrases = [
  {
    number: '01',
    text: 'Born from Perfection',
    sub: 'Every drop distilled from decades of mastery and a secret formula the world still chases.',
  },
  {
    number: '02',
    text: 'The Original Formula',
    sub: 'A recipe known to only a handful of people on Earth. Protected since 1886.',
  },
  {
    number: '03',
    text: 'Crafted for Moments',
    sub: 'When life deserves something extraordinary, there is only one answer.',
  },
  {
    number: '04',
    text: 'Pure Refreshment',
    sub: 'The gold standard of taste. Unchanged. Unmatched. Unforgettable.',
  },
];

export default function CinematicSection() {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const phraseRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const totalPhrases = phrases.length;

    // Animate each phrase in/out based on scroll position within the section
    phraseRefs.current.forEach((el, i) => {
      if (!el) return;

      const segmentSize = 1 / totalPhrases;
      const start = i * segmentSize;
      const mid = start + segmentSize * 0.4;
      const end = start + segmentSize;

      // Fade in
      gsap.fromTo(
        el,
        { opacity: 0, y: 50, filter: 'blur(8px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: `${start * 100}% top`,
            end: `${mid * 100}% top`,
            scrub: 1.2,
          },
        }
      );

      // Fade out (not for last phrase)
      if (i < totalPhrases - 1) {
        gsap.fromTo(
          el,
          { opacity: 1, y: 0, filter: 'blur(0px)' },
          {
            opacity: 0,
            y: -40,
            filter: 'blur(6px)',
            ease: 'power2.in',
            scrollTrigger: {
              trigger: section,
              start: `${(end - segmentSize * 0.2) * 100}% top`,
              end: `${end * 100}% top`,
              scrub: 1,
            },
          }
        );
      }
    });

    // Progress bar
    ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${self.progress * 100}%`;
        }
      },
    });

    return () => {
      ScrollTrigger.getAll()
        .filter((t) => t.vars?.trigger === section)
        .forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 10,
        height: `${phrases.length * 150}vh`,
      }}
    >
      {/* Sticky viewport */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {/* All phrases stacked on top of each other */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            padding: '0 6vw',
          }}
        >
          {phrases.map((phrase, i) => (
            <div
              key={i}
              ref={(el) => (phraseRefs.current[i] = el)}
              style={{
                position: i === 0 ? 'relative' : 'absolute',
                top: i === 0 ? 'auto' : '50%',
                left: i === 0 ? 'auto' : '6vw',
                right: i === 0 ? 'auto' : '6vw',
                transform: i === 0 ? 'none' : 'translateY(-50%)',
                opacity: 0,
                maxWidth: '660px',
              }}
            >
              {/* Number */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '28px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontStyle: 'italic',
                    fontSize: '18px',
                    letterSpacing: '0.04em',
                    color: 'rgba(232,0,29,0.6)',
                  }}
                >
                  {phrase.number}
                </span>
                <span
                  style={{
                    flex: 1,
                    height: '1px',
                    background: 'linear-gradient(90deg, rgba(232,0,29,0.4), transparent)',
                    maxWidth: '120px',
                    display: 'block',
                  }}
                />
              </div>

              {/* Headline */}
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 'clamp(44px, 6.5vw, 92px)',
                  letterSpacing: '-0.02em',
                  lineHeight: 0.98,
                  color: 'var(--white)',
                  marginBottom: '28px',
                  textShadow: '0 0 60px rgba(232,0,29,0.2)',
                }}
              >
                {phrase.text}
              </h2>

              {/* Sub */}
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 300,
                  fontSize: '15px',
                  lineHeight: 1.8,
                  color: 'rgba(248,244,240,0.45)',
                  maxWidth: '380px',
                  letterSpacing: '0.01em',
                }}
              >
                {phrase.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Side decoration */}
        <div
          style={{
            position: 'absolute',
            right: '6vw',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          {phrases.map((_, i) => (
            <div
              key={i}
              style={{
                width: '1px',
                height: '40px',
                background: 'rgba(232,0,29,0.15)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: '#E8001D',
                  transform: 'translateY(-100%)',
                }}
                className={`side-line-${i}`}
              />
            </div>
          ))}
          <div
            style={{
              writingMode: 'vertical-rl',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '9px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(248,244,240,0.15)',
              marginTop: '8px',
            }}
          >
            Scroll
          </div>
        </div>

        {/* Bottom progress */}
        <div
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '6vw',
            right: '6vw',
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '9px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'rgba(248,244,240,0.2)',
              whiteSpace: 'nowrap',
            }}
          >
            The Story
          </div>
          <div
            style={{
              flex: 1,
              height: '1px',
              background: 'rgba(255,255,255,0.05)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              ref={progressBarRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '100%',
                width: '0%',
                background: 'var(--red)',
                boxShadow: '0 0 10px var(--red)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
