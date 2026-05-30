import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 240;

/* ─── Singleton image cache ───────────────────────────────────────── */
const imageCache = new Map();

function getFrameUrl(num) {
  const padded = String(num).padStart(3, '0');
  return `/frames/ezgif-frame-${padded}.jpg`;
}

function getOrLoadImage(num) {
  if (imageCache.has(num)) return imageCache.get(num);
  const img = new Image();
  img.src = getFrameUrl(num);
  imageCache.set(num, img);
  return img;
}

// Kick off eager preload
for (let i = 1; i <= TOTAL_FRAMES; i++) getOrLoadImage(i);

/* ─── CanvasBackground ────────────────────────────────────────────── */
const CanvasBackground = forwardRef(function CanvasBackground(_props, ref) {
  const canvasRef = useRef(null);
  const frameRef  = useRef(1);

  useImperativeHandle(ref, () => ({
    setFrame: (frame) => {
      frameRef.current = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(frame)));
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d', { alpha: false, willReadFrequently: false });

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width  = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width  = window.innerWidth  + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(1, 0, 0, 1, 0, 0); // reset before re-scaling
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    let drawnFrame = 0;
    let rafId;

    const draw = () => {
      rafId = requestAnimationFrame(draw);

      const target = frameRef.current;
      if (target === drawnFrame) return;
      drawnFrame = target;

      const img = getOrLoadImage(target);
      if (!img.complete || img.naturalWidth === 0) return;

      const cw = window.innerWidth;
      const ch = window.innerHeight;
      const iw = img.naturalWidth  || 1920;
      const ih = img.naturalHeight || 1080;

      // Cover-fit: fill the viewport while preserving aspect ratio
      const scale = Math.max(cw / iw, ch / ih);
      const sw = iw * scale;
      const sh = ih * scale;
      const sx = (cw - sw) / 2;
      const sy = (ch - sh) / 2;

      ctx.drawImage(img, sx, sy, sw, sh);
    };

    draw();

    // ScrollTrigger maps full-page scroll → frame index
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        frameRef.current = Math.max(
          1,
          Math.min(TOTAL_FRAMES, Math.round(self.progress * (TOTAL_FRAMES - 1)) + 1),
        );
      },
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      trigger.kill();
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {/* ── Raw canvas ── */}
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      />

      {/* ── Lens-style radial vignette (most prominent layer) ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 25%, rgba(5,5,5,0.55) 75%, rgba(5,5,5,0.85) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Top cinematic bar ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '28%',
          background:
            'linear-gradient(to bottom, rgba(5,5,5,0.75) 0%, rgba(5,5,5,0.25) 60%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Bottom cinematic bar ── */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '38%',
          background:
            'linear-gradient(to top, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.35) 55%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Left atmospheric depth ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          width: '32%',
          background:
            'linear-gradient(to right, rgba(5,5,5,0.6) 0%, rgba(5,5,5,0.15) 60%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Right atmospheric depth ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: '22%',
          background:
            'linear-gradient(to left, rgba(5,5,5,0.4) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Subtle red atmospheric bloom (center-right) ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 60% 45%, rgba(176,0,26,0.08) 0%, transparent 60%)',
          pointerEvents: 'none',
          mixBlendMode: 'screen',
        }}
      />
    </div>
  );
});

export default CanvasBackground;
