import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export function HudRing({
  imageSrc,
  alt = 'AI Neural Bust Visualization',
  offset = { x: 0, y: 0 },
  isTouch = false,
  prefersReduced = false,
  size = 'lg'
}) {
  const [imgError, setImgError] = useState(false);
  const isSmall = size === 'sm';

  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <div
      className={cn(
        'relative mx-auto flex items-center justify-center select-none',
        isSmall ? 'h-40 w-40' : 'h-[310px] w-[310px] sm:h-[380px] sm:w-[380px] lg:h-[420px] lg:w-[420px]'
      )}
    >
      {/* Back ambient soft sky aura */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-6 rounded-full bg-sky-300/25 blur-2xl',
          !prefersReduced && 'animate-pulse-glow'
        )}
      />

      {/* Layer 1: Outer segmented HUD ring */}
      <motion.svg
        viewBox="0 0 400 400"
        fill="none"
        initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
        animate={{
          opacity: 1,
          scale: 1,
          x: prefersReduced || isTouch ? 0 : offset.x * -14,
          y: prefersReduced || isTouch ? 0 : offset.y * -14
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'absolute inset-0 h-full w-full',
          !prefersReduced && 'animate-spin-slow'
        )}
      >
        <circle
          cx="200"
          cy="200"
          r="190"
          stroke="#0284C7"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="48 16 6 16"
        />
        <path
          d="M 200 10 A 190 190 0 0 1 364 105"
          stroke="#0284C7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 200 390 A 190 190 0 0 1 36 295"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {ticks.map((deg) => (
          <line
            key={deg}
            x1="200"
            y1="16"
            x2="200"
            y2={deg % 30 === 0 ? '25' : '21'}
            stroke="#0284C7"
            strokeOpacity={deg % 30 === 0 ? '0.65' : '0.28'}
            strokeWidth={deg % 30 === 0 ? '1.5' : '1'}
            transform={`rotate(${deg} 200 200)`}
          />
        ))}
      </motion.svg>

      {/* Layer 2: Counter-rotating inner telemetry ring */}
      <motion.svg
        viewBox="0 0 400 400"
        fill="none"
        initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
        animate={{
          opacity: 1,
          scale: 1,
          x: prefersReduced || isTouch ? 0 : offset.x * 10,
          y: prefersReduced || isTouch ? 0 : offset.y * 10
        }}
        transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)]',
          !prefersReduced && 'animate-spin-reverse-slower'
        )}
      >
        <circle
          cx="200"
          cy="200"
          r="175"
          stroke="#2563EB"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeDasharray="4 8"
        />
        <circle
          cx="200"
          cy="200"
          r="152"
          stroke="#0284C7"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="90 35 15 35"
        />
      </motion.svg>

      {/* Layer 3: Center Subject */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
        animate={
          prefersReduced
            ? { opacity: 1, scale: 1 }
            : isTouch
            ? { opacity: 1, scale: 1, y: [-5, 5, -5] }
            : {
                opacity: 1,
                scale: 1,
                x: offset.x * 20,
                y: offset.y * 20
              }
        }
        transition={
          isTouch && !prefersReduced
            ? { y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' } }
            : { duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative z-10 flex h-[72%] w-[72%] items-center justify-center overflow-hidden rounded-full border border-sky-200 bg-gradient-to-b from-sky-50 via-white to-slate-100 shadow-[inset_0_2px_18px_rgba(2,132,199,0.10),0_12px_32px_rgba(15,23,42,0.08)]"
      >
        {imageSrc && !imgError ? (
          <img
            src={imageSrc}
            alt={alt}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <svg
            viewBox="0 0 240 240"
            fill="none"
            aria-label="Holographic AI Core Silhouette"
            className="h-[82%] w-[82%]"
          >
            <defs>
              <linearGradient id="bustGradLight" x1="120" y1="24" x2="120" y2="220" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0284C7" stopOpacity="0.9" />
                <stop offset="70%" stopColor="#2563EB" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.1" />
              </linearGradient>
              <radialGradient id="corePulseLight" cx="50%" cy="42%" r="45%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="120" cy="105" r="78" fill="url(#corePulseLight)" />
            <path
              d="M120 34C94 34 76 54 76 82C76 101 84 117 95 127L92 146C65 154 46 174 42 204H198C194 174 175 154 148 146L145 127C156 117 164 101 164 82C164 54 146 34 120 34Z"
              stroke="url(#bustGradLight)"
              strokeWidth="1.8"
              fill="rgba(2,132,199,0.06)"
            />
            <path
              d="M84 82H156M92 66L108 76H132L148 66M96 102L112 94H128L144 102"
              stroke="#0284C7"
              strokeOpacity="0.65"
              strokeWidth="1.3"
            />
            <circle cx="104" cy="82" r="3" fill="#0284C7" />
            <circle cx="136" cy="82" r="3" fill="#0284C7" />
            <circle cx="120" cy="54" r="2.5" fill="#2563EB" />
            <path
              d="M120 34V54M120 112V148M92 146L120 166L148 146"
              stroke="#0284C7"
              strokeOpacity="0.4"
              strokeWidth="1.1"
            />
          </svg>
        )}
      </motion.div>

      {/* Subtle floor shadow glow */}
      {!isSmall && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-7 left-1/2 h-8 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(2,132,199,0.22)_0%,rgba(148,163,184,0.12)_50%,transparent_75%)] blur-md"
        />
      )}
    </div>
  );
}