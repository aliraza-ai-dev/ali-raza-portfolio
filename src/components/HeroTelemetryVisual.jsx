import { useState } from 'react';

const MODES = [
  { id: 'bi', label: 'SQL & BI', metric: '99.4% KPI Clarity', accent: '#0284c7' },
  { id: 'ml', label: 'ML / AI', metric: '0.94 ROC-AUC', accent: '#2563eb' },
  { id: 'forecast', label: 'Forecast', metric: '±1.8% MAPE', accent: '#0d9488' },
];

export default function HeroTelemetryVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = MODES[activeIndex];

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      <button
        type="button"
        onClick={() => setActiveIndex((prev) => (prev + 1) % MODES.length)}
        title="Click to cycle Data & ML mode"
        className="group relative flex h-64 w-64 items-center justify-center rounded-full border border-sky-200/80 bg-gradient-to-b from-sky-50/95 to-white shadow-[0_20px_60px_-15px_rgba(2,132,199,0.22)] transition-all duration-300 hover:scale-[1.03] hover:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
      >
        <span className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-sky-300/70 transition-transform duration-700 group-hover:rotate-45" />
        <svg viewBox="0 0 200 200" className="h-44 w-44 overflow-visible" role="img" aria-label="Interactive Data and ML Telemetry">
          <defs>
            <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <g stroke="#93c5fd" strokeWidth="2" strokeDasharray="4 4">
            <line x1="48" y1="62" x2="100" y2="100" />
            <line x1="48" y1="138" x2="100" y2="100" />
            <line x1="152" y1="62" x2="100" y2="100" />
            <line x1="152" y1="138" x2="100" y2="100" />
            <line x1="48" y1="62" x2="152" y2="62" opacity="0.55" />
          </g>
          <g fill={current.accent} opacity="0.85">
            <rect x="68" y="152" width="8" height="14" rx="2" />
            <rect x="82" y="145" width="8" height="21" rx="2" />
            <rect x="96" y="136" width="8" height="30" rx="2" />
            <rect x="110" y="142" width="8" height="24" rx="2" />
            <rect x="124" y="130" width="8" height="36" rx="2" />
          </g>
          <circle cx="48" cy="62" r="11" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          <circle cx="48" cy="138" r="11" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
          <circle cx="152" cy="62" r="11" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.5" />
          <circle cx="152" cy="138" r="11" fill="#dbeafe" stroke="#2563eb" strokeWidth="2.5" />
          <circle cx="100" cy="96" r="24" fill="url(#nodeGrad)" />
          <circle cx="100" cy="96" r="30" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.5" />
          <text x="100" y="100" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="monospace">AI/ML</text>
        </svg>
      </button>
      <div className="mt-3 flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 p-1 shadow-sm">
        {MODES.map((mode, idx) => (
          <button
            key={mode.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`rounded-full px-2.5 py-1 font-mono text-[11px] transition ${
              idx === activeIndex ? 'bg-slate-900 font-semibold text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {mode.label}
          </button>
        ))}
      </div>
      <p className="mt-1.5 font-mono text-xs font-medium text-slate-600">{current.metric}</p>
    </div>
  );
}
