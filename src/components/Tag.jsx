import { cn } from '../lib/utils';

export function Tag({ children, active = false, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] tracking-wide transition-colors',
        active
          ? 'border-sky-300 bg-sky-50 text-sky-700 font-medium'
          : 'border-slate-200 bg-slate-50 text-slate-600',
        className
      )}
    >
      {children}
    </span>
  );
}