import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CursorGlow() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const activeRef = useRef(false);

  useEffect(() => {
    // Only activate on true pointer devices
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Hide system cursor
    document.documentElement.style.cursor = 'none';

    // Start both elements offscreen + invisible
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    /* ── Pointer tracking ── */
    const onMove = ({ clientX: x, clientY: y }) => {
      gsap.to(dot, {
        x,
        y,
        duration: 0.05,
        ease: 'none',
        opacity: 1,
      });
      gsap.to(ring, {
        x,
        y,
        duration: 0.38,
        ease: 'power2.out',
        opacity: 1,
      });
    };

    /* ── Hover states ── */
    const onEnter = () => {
      if (activeRef.current) return;
      activeRef.current = true;
      gsap.to(ring, { scale: 2.4, borderColor: 'rgba(232,0,29,0.9)', duration: 0.3, ease: 'power2.out' });
      gsap.to(dot,  { scale: 0,   duration: 0.25 });
    };

    const onLeave = () => {
      activeRef.current = false;
      gsap.to(ring, { scale: 1, borderColor: 'rgba(232,0,29,0.55)', duration: 0.35, ease: 'power2.out' });
      gsap.to(dot,  { scale: 1, duration: 0.3 });
    };

    /* ── Click ripple ── */
    const onClick = () => {
      gsap.timeline()
        .to(ring, { scale: 1.8, opacity: 0.4, duration: 0.15 })
        .to(ring, { scale: activeRef.current ? 2.4 : 1, opacity: 1, duration: 0.3, ease: 'power2.out' });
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
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: '#E8001D',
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
          border: '1px solid rgba(232,0,29,0.55)',
          willChange: 'transform',
        }}
      />
    </>
  );
}
