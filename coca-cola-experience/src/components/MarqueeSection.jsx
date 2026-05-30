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
        .marquee-track {
          display: flex;
          align-items: center;
          gap: 52px;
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
          padding: '22px 0',
          background: 'rgba(5,5,5,0.55)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderTop:    '1px solid rgba(255,255,255,0.045)',
          borderBottom: '1px solid rgba(255,255,255,0.045)',
        }}
      >
        <div className="marquee-track">
          {TRACK.map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: item === '·' ? 400 : 200,
                fontSize: '10px',
                letterSpacing: item === '·' ? '0' : '0.32em',
                textTransform: 'uppercase',
                color: item === '·'
                  ? 'rgba(232,0,29,0.7)'
                  : 'rgba(248,244,240,0.22)',
                flexShrink: 0,
                lineHeight: 1,
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
