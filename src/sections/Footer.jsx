import { PROFILE } from '../data/profile';
import { HudRing } from '../components/HudRing';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Footer({ navigate }) {
  const prefersReduced = useReducedMotion();
  const year = new Date().getFullYear();

  const links = [
    { path: '/', label: 'Home' },
    { path: '/skills', label: 'Skills' },
    { path: '/projects', label: 'Projects' },
    { path: '/cv', label: 'CV' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <footer className="relative mt-16 border-t border-slate-200/80 bg-slate-50/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-4 py-12 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-5">
          <HudRing size="sm" prefersReduced={prefersReduced} />
          <div>
            <div className="font-display text-lg font-semibold tracking-wide text-slate-900">
              {PROFILE.name}
            </div>
            <div className="font-mono text-xs font-medium text-sky-700">
              AI/ML Engineer · Data Analyst
            </div>
            <div className="mt-1 font-mono text-xs text-slate-500">
              {PROFILE.location} · &copy; {year}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-slate-600">
          {links.map((item) => (
            <a
              key={item.path}
              href={`#${item.path}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.path);
              }}
              className="transition hover:text-sky-700"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}