import { cn } from '../lib/utils';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function SonarBackground() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Soft sky-blue radial aura behind hero */}
      <div className="absolute left-1/2 top-[38%] h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.10)_0%,rgba(224,242,254,0.35)_45%,transparent_72%)] blur-2xl" />

      {/* Large concentric sonar arcs */}
      <svg
        viewBox="0 0 1440 960"
        fill="none"
        className={cn(
          'absolute left-1/2 top-[38%] h-[1120px] w-[1440px] -translate-x-1/2 -translate-y-1/2 opacity-50',
          !prefersReduced && 'animate-spin-slow'
        )}
      >
        <circle
          cx="720"
          cy="480"
          r="260"
          stroke="#0284C7"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="720"
          cy="480"
          r="390"
          stroke="#2563EB"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="140 40 12 40"
        />
        <circle
          cx="720"
          cy="480"
          r="530"
          stroke="#0284C7"
          strokeOpacity="0.09"
          strokeWidth="1"
          strokeDasharray="240 90"
        />
        <circle
          cx="720"
          cy="480"
          r="680"
          stroke="#94A3B8"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      </svg>

      {/* Subtle perspective floor grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-64 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(2,132,199,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(2,132,199,0.08) 1px, transparent 1px)',
          backgroundSize: '56px 32px',
          maskImage: 'radial-gradient(ellipse 65% 85% at 50% 100%, black 20%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 65% 85% at 50% 100%, black 20%, transparent 80%)',
          transform: 'perspective(480px) rotateX(58deg)',
          transformOrigin: 'bottom center'
        }}
      />
    </div>
  );
}