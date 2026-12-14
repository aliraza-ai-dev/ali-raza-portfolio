import { useRef, useState } from 'react';
import { cn } from '../lib/utils';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function GlassCard({
  children,
  className,
  tilt = false,
  interactive = false,
  onClick,
  ...props
}) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e) => {
    if (!tilt || prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`
    );
  };

  const handleMouseLeave = () => {
    if (tilt) setTransform('perspective(900px) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tilt ? { transform, transition: 'transform 180ms ease-out' } : undefined}
      className={cn(
        'relative rounded-2xl border border-slate-200/85 bg-white/85 backdrop-blur-md shadow-hud-card transition-all duration-300',
        (interactive || onClick) &&
          'cursor-pointer hover:border-sky-300 hover:bg-white hover:shadow-hud-card-hover',
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/35 to-transparent"
      />
      {children}
    </div>
  );
}