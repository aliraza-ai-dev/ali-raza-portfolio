import { cn } from '../lib/utils';

export function Eyebrow({ children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-hud-cyan',
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-hud-cyan shadow-[0_0_8px_#5EE7FF]" />
      {children}
    </span>
  );
}
