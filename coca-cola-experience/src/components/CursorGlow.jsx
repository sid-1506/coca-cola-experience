import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CursorGlow() {
  const dotRef   = useRef(null);
  const ringRef  = useRef(null);
  const auraRef  = useRef(null);
  const activeRef = useRef(false);

  useEffect(() => {
    // Only activate on true pointer devices
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    const dot  = dotRef.current;
    const ring = ringRef.current;
    const aura = auraRef.current;
    if (!dot || !ring || !aura) return;

    // Hide system cursor
    document.documentElement.style.cursor = 'none';

    // Start elements offscreen + invisible
    gsap.set([dot, ring, aura], { xPercent: -50, yPercent: -50, opacity: 0 });

    /* ── Pointer tracking ── */
    const onMove = ({ clientX: x, clientY: y }) => {
      gsap.to(dot,  { x, y, duration: 0.05, ease: 'none', opacity: 1 });
      gsap.to(ring, { x, y, duration: 0.38, ease: 'power2.out', opacity: 1 });
      // Aura: very slow follow (lerp ≈ 0.05 feel)
      gsap.to(aura, { x, y, duration: 1.5, ease: 'power2.out', opacity: 1 });
    };

    /* ── Hover states ── */
    const onEnter = () => {
      if (activeRef.current) return;
      activeRef.current = true;
      // 36px → 52px ≈ scale 1.44, fill with soft orange
      gsap.to(ring, {
        scale: 1.44,
        backgroundColor: 'rgba(255,85,0,0.08)',
        borderColor: 'rgba(255,85,0,0.9)',
        duration: 0.3,
        ease: 'power2.out',
      });
      gsap.to(dot, { scale: 0, duration: 0.25 });
    };

    const onLeave = () => {
      activeRef.current = false;
      gsap.to(ring, {
        scale: 1,
        backgroundColor: 'rgba(255,85,0,0)',
        borderColor: 'rgba(255,85,0,0.6)',
        duration: 0.35,
        ease: 'power2.out',
      });
      gsap.to(dot, { scale: 1, duration: 0.3 });
    };

    /* ── Click ripple ── */
    const onClick = () => {
      gsap.timeline()
        .to(ring, { scale: activeRef.current ? 1.7 : 1.4, opacity: 0.4, duration: 0.15 })
        .to(ring, { scale: activeRef.current ? 1.44 : 1, opacity: 1, duration: 0.3, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('click', onClick);

    /* ── Attach hover listeners to all interactive elements ── */
    const attachHovers = () => {
      document.querySelectorAll('a, button, [role="button"], input, textarea, select, label').forEach((el) => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };
    attachHovers();

    // Watch for dynamically added interactives
    const observer = new MutationObserver(attachHovers);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.documentElement.style.cursor = '';
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Main dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          zIndex: 99999,
          pointerEvents: 'none',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: 'var(--red)',
          boxShadow: '0 0 8px rgba(232,0,29,0.9)',
          willChange: 'transform',
        }}
      />
      {/* Following ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          zIndex: 99998,
          pointerEvents: 'none',
          top: 0,
          left: 0,
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: '1.5px solid rgba(255,85,0,0.6)',
          backgroundColor: 'rgba(255,85,0,0)',
          willChange: 'transform',
        }}
      />
      {/* Large slow-follow aura */}
      <div
        ref={auraRef}
        style={{
          position: 'fixed',
          zIndex: 99997,
          pointerEvents: 'none',
          top: 0,
          left: 0,
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,85,0,0.04) 0%, transparent 70%)',
          willChange: 'transform',
        }}
      />
    </>
  );
}
