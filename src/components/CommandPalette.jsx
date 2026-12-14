import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUpRight, Compass, FolderKanban, FileText } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { PROFILE } from '../data/profile';

export function CommandPalette({ open, onClose, navigate }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  const items = useMemo(() => {
    const pages = [
      { id: 'pg-home', type: 'Page', title: 'Home — Overview & Domains', action: () => navigate('/') },
      { id: 'pg-skills', type: 'Page', title: 'Skills — Interactive Stack & Topology', action: () => navigate('/skills') },
      { id: 'pg-projects', type: 'Page', title: 'Projects — Case Studies & Filter Grid', action: () => navigate('/projects') },
      { id: 'pg-cv', type: 'Page', title: 'CV — Experience & Education Timeline', action: () => navigate('/cv') },
      { id: 'pg-contact', type: 'Page', title: 'Contact — Project Inquiry & Channels', action: () => navigate('/contact') },
      {
        id: 'dl-cv',
        type: 'Document',
        title: 'Download Ali Raza CV (PDF)',
        action: () => window.open(PROFILE.secondaryCta.href, '_blank', 'noopener')
      }
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      type: p.category,
      title: p.title,
      subtitle: (p.tags || []).join(' · '),
      action: () => navigate(`/projects/${p.slug}`)
    }));

    const all = [...pages, ...projectItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q))
    );
  }, [query, navigate]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-[0_24px_70px_rgba(15,23,42,0.18)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
              <Search className="h-4 w-4 text-sky-600" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to page, project, or technology (e.g., Power BI, FastAPI)..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 hover:text-slate-900"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {items.length === 0 ? (
                <p className="py-10 text-center font-mono text-xs text-slate-500">
                  No matching pages or case studies found.
                </p>
              ) : (
                items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      item.action();
                    }}
                    className="group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition hover:bg-sky-50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {item.type === 'Page' ? (
                        <Compass className="h-4 w-4 shrink-0 text-sky-600" />
                      ) : item.type === 'Document' ? (
                        <FileText className="h-4 w-4 shrink-0 text-blue-600" />
                      ) : (
                        <FolderKanban className="h-4 w-4 shrink-0 text-sky-600" />
                      )}
                      <div className="truncate">
                        <div className="truncate text-sm font-medium text-slate-900">
                          {item.title}
                        </div>
                        {item.subtitle && (
                          <div className="truncate font-mono text-[11px] text-slate-500">
                            {item.subtitle}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="ml-3 flex shrink-0 items-center gap-2">
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-600">
                        {item.type}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-sky-600" />
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}