// Static SVG fractal-noise grain — zero runtime cost, pure CSS.
// The background-position animation makes the tile "drift" so it
// never looks static, giving the authentic cinematic grain feel.

const GRAIN_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
  <filter id="g">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
  <rect width="256" height="256" filter="url(#g)" opacity="1"/>
</svg>
`);

const GRAIN_URL = `url("data:image/svg+xml,${GRAIN_SVG}")`;

export default function FilmGrain() {
  return (
    <>
      <style>{`
        @keyframes grainDrift {
          0%   { background-position:   0%   0%; }
          20%  { background-position:  -5%  10%; }
          40%  { background-position:  15%  -8%; }
          60%  { background-position:  -8%  22%; }
          80%  { background-position:  12%  -5%; }
          100% { background-position:   0%   0%; }
        }
      `}</style>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 5,
          pointerEvents: 'none',
          backgroundImage: GRAIN_URL,
          backgroundSize: '256px 256px',
          backgroundRepeat: 'repeat',
          opacity: 0.038,
          mixBlendMode: 'overlay',
          animation: 'grainDrift 0.8s steps(1) infinite',
        }}
      />
    </>
  );
}
