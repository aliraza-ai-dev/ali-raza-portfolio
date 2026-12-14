import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function PillButton({
  children,
  variant = 'primary',
  href,
  onClick,
  icon: Icon,
  className,
  type = 'button',
  ...props
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (prefersReduced || variant !== 'primary' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setPos({ x, y });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-white';

  const variants = {
    primary:
      'bg-slate-900 text-white shadow-[0_8px_22px_rgba(15,23,42,0.16)] hover:bg-sky-700 hover:shadow-[0_10px_26px_rgba(2,132,199,0.28)]',
    ghost:
      'border border-slate-200 bg-white/90 text-slate-800 shadow-sm backdrop-blur-md hover:border-sky-300 hover:bg-sky-50/70 hover:text-sky-900'
  };

  const content = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </>
  );

  const TagEl = href ? motion.a : motion.button;

  return (
    <TagEl
      ref={ref}
      href={href}
      type={!href ? type : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 20, mass: 0.4 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {content}
    </TagEl>
  );
}