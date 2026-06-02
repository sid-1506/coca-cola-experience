// Luxury infinite-scroll text strip — rendered between sections to add
// cinematic rhythm, like a luxury brand editorial separator.

const ITEMS = [
  'Open Happiness',  '·',
  'Est. 1886',       '·',
  'The Original',    '·',
  'Atlanta, Georgia','·',
  'Formula 7X',      '·',
  'Two Billion Daily','·',
  'Pure Refreshment','·',
  'Since Atlanta',   '·',
];

// Triple-repeat so the seamless loop never shows a gap
const TRACK = [...ITEMS, ...ITEMS, ...ITEMS];

export default function MarqueeSection() {
  return (
    <>
      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.3333%); }
        }
        .marquee-mask {
          -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
        }
        .marquee-track {
          display: flex;
          align-items: center;
          gap: 48px;
          white-space: nowrap;
          animation: marqueeScroll 28s linear infinite;
          will-change: transform;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          overflow: 'hidden',
          padding: '18px 0',
          background: 'var(--bg-surface)',
          borderTop:    '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="marquee-mask">
          <div className="marquee-track">
            {TRACK.map((item, i) => {
              // Phrases sit at even indices; separators at odd. Alternate
              // phrase colors deterministically by phrase number (i / 2).
              const isSep = item === '·';
              const isRed = !isSep && Math.floor(i / 2) % 2 === 1;

              return (
                <span
                  key={i}
                  style={{
                    fontFamily: isSep ? 'var(--font-body)' : 'var(--font-display)',
                    fontWeight: isSep ? 400 : 700,
                    fontSize: isSep ? '14px' : '13px',
                    letterSpacing: isSep ? '0' : '0.15em',
                    textTransform: 'uppercase',
                    color: isSep
                      ? 'rgba(232,0,29,0.5)'
                      : isRed
                        ? 'var(--red)'
                        : 'var(--white)',
                    flexShrink: 0,
                    lineHeight: 1,
                  }}
                >
                  {item}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
