import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function CursorGlow() {
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (prefersReduced || isTouch) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <div
        style={{
          transform: `translate3d(${pos.x - 220}px, ${pos.y - 220}px, 0)`
        }}
        className="h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.065)_0%,rgba(37,99,235,0.02)_42%,transparent_70%)] transition-transform duration-75 ease-out"
      />
    </div>
  );
}