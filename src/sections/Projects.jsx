import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Section } from '../components/Section';
import { GlassCard } from '../components/GlassCard';
import { Tag } from '../components/Tag';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../lib/utils';

const TABS = ['All', 'Data Analyst', 'Machine Learning', 'Web', 'Apps'];

function TelemetryPreview({ type, previewImage, title }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (previewImage && !imgFailed) {
    return (
      <div className="flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-white p-2">
        <img
          src={previewImage}
          alt={`${title} result preview`}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  if (type === 'bars') {
    const heights = [38, 65, 52, 84, 70, 92, 61, 88];
    return (
      <div className="flex h-48 items-end gap-2 rounded-xl border border-slate-200/80 bg-slate-50/90 px-4 py-3">
        {(heights || []).map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className="flex-1 rounded-t bg-gradient-to-t from-blue-500/75 to-sky-500"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-48 items-center rounded-xl border border-slate-200/80 bg-slate-50/90 px-3">
      <svg viewBox="0 0 240 64" className="h-full w-full" fill="none">
        <defs>
          <linearGradient id="areaFillLight" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 52 L 35 44 L 70 48 L 105 28 L 140 32 L 175 15 L 210 20 L 240 10 L 240 64 L 0 64 Z"
          fill="url(#areaFillLight)"
        />
        <path
          d="M0 52 L 35 44 L 70 48 L 105 28 L 140 32 L 175 15 L 210 20 L 240 10"
          stroke="#0284C7"
          strokeWidth="2.2"
        />
      </svg>
    </div>
  );
}

export function Projects({ activeCategory, setActiveCategory, hoveredSkill, onSelectProject }) {
  const prefersReduced = useReducedMotion();

  const filteredProjects = useMemo(() => {
    const priorityOrder = {
      'Data Analyst': 0,
      'Machine Learning': 1,
      Web: 2,
      Apps: 3
    };

    const list =
      activeCategory === 'All'
        ? [...PROJECTS]
        : PROJECTS.filter((p) => p.category === activeCategory);

    return list.sort((a, b) => {
      const pDiff = (priorityOrder[a.category] ?? 9) - (priorityOrder[b.category] ?? 9);
      if (pDiff !== 0) return pDiff;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [activeCategory]);

  return (
    <Section
      id="projects"
      eyebrow="SELECTED CASE STUDIES"
      title="Analytics, Machine Learning & Systems"
      subtitle="Explore the results, try a live demo or review the source code behind each project."
    >
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="mb-10 flex flex-wrap items-center gap-2"
      >
        {(TABS || []).map((tab) => {
          const active = activeCategory === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(tab)}
              className={cn(
                'rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500',
                active
                  ? 'bg-slate-900 font-semibold text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-slate-900'
              )}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <motion.div layout={!prefersReduced} className="grid grid-cols-1 gap-6 md:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {(filteredProjects || []).map((project) => {
            const isPrimaryDomain =
              project.category === 'Data Analyst' || project.category === 'Machine Learning';
            const colSpanClass =
              isPrimaryDomain && project.featured ? 'md:col-span-2' : 'md:col-span-2 lg:col-span-2';

            const matchesHoveredSkill =
              hoveredSkill &&
              project.tags.some((t) => t.toLowerCase() === hoveredSkill.toLowerCase());

            return (
              <motion.div
                key={project.slug}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className={colSpanClass}
              >
                <GlassCard
                  interactive
                  onClick={() => onSelectProject(project.slug)}
                  className={cn(
                    'group flex h-full flex-col justify-between p-6',
                    matchesHoveredSkill && 'border-sky-400 ring-1 ring-sky-400'
                  )}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-sky-700">
                        <Layers className="h-3.5 w-3.5" />
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-slate-500">{project.year}</span>
                    </div>

                    <TelemetryPreview
                      type={project.chartType}
                      previewImage={project.previewImage}
                      title={project.title}
                    />

                    <h3 className="mt-5 font-display text-xl font-semibold text-slate-900 transition-colors group-hover:text-sky-700">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {(project.metrics || []).map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg border border-slate-200/80 bg-slate-50/80 px-2.5 py-2"
                        >
                          <div className="font-display text-sm font-bold text-sky-700">
                            {m.value}
                          </div>
                          <div className="truncate font-mono text-[10px] text-slate-500">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200/70 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <Tag
                          key={tag}
                          active={
                            hoveredSkill &&
                            tag.toLowerCase() === hoveredSkill.toLowerCase()
                          }
                        >
                          {tag}
                        </Tag>
                      ))}
                    </div>

                    {project.links?.demo?.startsWith('/demos/') && (
                      <a href={project.links.demo} onClick={(e) => e.stopPropagation()}
                        className="shrink-0 text-sm font-semibold text-sky-700 hover:underline">
                        Live demo
                      </a>
                    )}
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-sky-700 transition-transform group-hover:translate-x-0.5">
                      View case study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
