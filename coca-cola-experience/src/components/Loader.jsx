import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TOTAL_FRAMES = 240;

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [, setLoaded] = useState(false);
  const [show, setShow] = useState(true);
  const loadedCount = useRef(0);

  useEffect(() => {
    let cancelled = false;

    // Preload all frames
    const batchSize = 20;
    const batches = [];
    for (let i = 0; i < TOTAL_FRAMES; i += batchSize) {
      batches.push(
        Array.from({ length: Math.min(batchSize, TOTAL_FRAMES - i) }, (_, j) => i + j + 1)
      );
    }

    const loadBatch = (batch) => {
      return Promise.all(
        batch.map(
          (num) =>
            new Promise((resolve) => {
              const img = new Image();
              const padded = String(num).padStart(3, '0');
              img.src = `/frames/ezgif-frame-${padded}.jpg`;
              img.onload = img.onerror = () => {
                if (!cancelled) {
                  loadedCount.current++;
                  setProgress(Math.round((loadedCount.current / TOTAL_FRAMES) * 100));
                }
                resolve();
              };
            })
        )
      );
    };

    const loadAll = async () => {
      for (const batch of batches) {
        if (cancelled) break;
        await loadBatch(batch);
      }
      if (!cancelled) {
        setLoaded(true);
        setTimeout(() => {
          setShow(false);
          setTimeout(() => onComplete?.(), 700);
        }, 500);
      }
    };

    loadAll();

    return () => { cancelled = true; };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#080808' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Logo mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="mb-12 text-center"
          >
            <div className="text-5xl mb-1" style={{ color: 'var(--white)', fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-0.02em' }}>
              Coca‑Cola
            </div>
            <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(232,0,29,0.6), transparent)', marginTop: '8px' }} />
            <div className="text-xs tracking-widest mt-3" style={{ color: 'rgba(248,244,240,0.3)', fontWeight: 300, letterSpacing: '0.35em' }}>
              LOADING EXPERIENCE
            </div>
          </motion.div>

          {/* Progress bar */}
          <div className="w-64 relative">
            {/* Orange glow behind the bar */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: '-12px',
                bottom: '-12px',
                background: 'radial-gradient(ellipse at center, rgba(255,85,0,0.2) 0%, transparent 70%)',
                filter: 'blur(8px)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                width: '100%',
                height: '2px',
                background: 'rgba(255,255,255,0.08)',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '999px',
              }}
            >
              <motion.div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--red), var(--orange))',
                  boxShadow: '0 0 16px rgba(255,85,0,0.7)',
                  borderRadius: '999px',
                }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: 'linear' }}
              />
            </div>

            <div className="flex justify-between mt-3">
              <span style={{ fontSize: '10px', color: 'rgba(248,244,240,0.3)', fontWeight: 300, letterSpacing: '0.2em' }}>
                LOADING
              </span>
              <span style={{ fontSize: '10px', color: 'rgba(232,0,29,0.7)', fontWeight: 600, fontFamily: 'monospace' }}>
                {progress}%
              </span>
            </div>
          </div>

          {/* Subtle pulsing dot */}
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-16 w-1 h-1 rounded-full"
            style={{ background: '#E8001D' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
