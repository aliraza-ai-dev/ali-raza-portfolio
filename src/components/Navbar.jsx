import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { cn } from '../lib/utils';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/skills', label: 'Skills' },
  { path: '/projects', label: 'Projects' },
  { path: '/cv', label: 'CV' },
  { path: '/contact', label: 'Contact' }
];

export function Navbar({ currentRoute, navigate, onOpenPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const activePath = currentRoute === 'project-detail' ? '/projects' : currentRoute;

  const handleNavClick = (e, path) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <>
      <header className="sticky top-4 z-40 mx-auto max-w-5xl px-4">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between rounded-full border border-slate-200/90 bg-white/85 px-3 py-2 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:px-4"
        >
          {/* Left: Logo mark + wordmark */}
          <a
            href="#/"
            onClick={(e) => handleNavClick(e, '/')}
            className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-sky-400/50 bg-sky-50">
              <span className="h-2 w-2 rounded-full bg-sky-600 shadow-[0_0_8px_rgba(2,132,199,0.5)]" />
            </span>
            <span className="font-display text-sm font-semibold tracking-[0.14em]">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Center: Desktop links with animated active underline */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activePath === item.path;
              return (
                <li key={item.path}>
                  <a
                    href={`#${item.path}`}
                    onClick={(e) => handleNavClick(e, item.path)}
                    className={cn(
                      'relative rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500',
                      isActive ? 'text-slate-950 font-semibold' : 'text-slate-600 hover:text-slate-950'
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-sky-600"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Search / Ctrl+K pill + Mobile toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette (Ctrl+K)"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd className="hidden rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-200 sm:inline">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-800 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen clean white glass mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-white/95 px-6 pb-10 pt-24 backdrop-blur-2xl md:hidden"
          >
            <ul className="space-y-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.path}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <a
                    href={`#${item.path}`}
                    onClick={(e) => handleNavClick(e, item.path)}
                    className={cn(
                      'flex items-center justify-between rounded-2xl border px-5 py-4 font-display text-xl font-medium',
                      activePath === item.path
                        ? 'border-sky-300 bg-sky-50 text-sky-700'
                        : 'border-slate-200 bg-slate-50/60 text-slate-900'
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-slate-400">0{idx + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="border-t border-slate-200 pt-6 font-mono text-xs text-slate-500">
              {PROFILE.location} · {PROFILE.availability}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}