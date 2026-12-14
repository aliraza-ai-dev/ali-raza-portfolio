import { useState, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Download, Eye, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';
import { CV_DATA } from '../data/cv';
import { Section } from '../components/Section';
import { GlassCard } from '../components/GlassCard';
import { PillButton } from '../components/PillButton';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../lib/utils';

export function CV() {
  const prefersReduced = useReducedMotion();
  const timelineRef = useRef(null);
  const [expandedIds, setExpandedIds] = useState(['digital-bhera', 'numl-bsse']);
  const [previewOpen, setPreviewOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%']
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const toggleItem = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const entries = [...CV_DATA.experience, ...CV_DATA.education];

  return (
    <Section
      id="cv"
      eyebrow="CURRICULUM VITAE"
      title="Experience & Academic Foundation"
      subtitle="Expandable career milestones and software engineering education in Bhera, Dubai, and Islamabad."
    >
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5">
        <div>
          <div className="font-display text-base font-semibold text-slate-900">
            {CV_DATA.header.name} — {CV_DATA.header.role}
          </div>
          <div className="font-mono text-xs text-slate-500">{CV_DATA.header.location}</div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <PillButton
            variant="ghost"
            icon={Eye}
            onClick={() => setPreviewOpen((prev) => !prev)}
          >
            {previewOpen ? 'Hide Embedded CV' : 'Preview CV'}
          </PillButton>
          <PillButton
            variant="primary"
            href={CV_DATA.pdfUrl}
            icon={Download}
            download
          >
            Download CV (PDF)
          </PillButton>
        </div>
      </div>

      {previewOpen && (
        <div className="mb-12 overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-xs text-slate-500">
            <span>EMBEDDED DOCUMENT VIEWER // {CV_DATA.pdfUrl}</span>
            <span>Place Ali-Raza-CV.pdf in /public</span>
          </div>
          <iframe
            src={CV_DATA.pdfUrl}
            title="Ali Raza CV Preview"
            className="h-[460px] w-full bg-slate-50"
          />
        </div>
      )}

      <div ref={timelineRef} className="relative pl-8 sm:pl-12">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-3 top-2 w-[2px] bg-slate-200 sm:left-4"
        />
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-gradient-to-b from-sky-500 via-blue-600 to-sky-500 sm:left-4"
          />
        )}

        <div className="space-y-6">
          {entries.map((item) => {
            const isExpanded = expandedIds.includes(item.id);
            const Icon = item.type === 'Education' ? GraduationCap : Briefcase;

            return (
              <div key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-12 sm:h-8 sm:w-8',
                    item.current
                      ? 'border-sky-400 bg-sky-50 text-sky-700 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-500'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>

                <GlassCard className="p-5 sm:p-6">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-sky-700">
                        <span>{item.period}</span>
                        <span>·</span>
                        <span className="text-slate-500">{item.location}</span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 sm:text-xl">
                        {item.role}{' '}
                        <span className="font-normal text-slate-500">
                          @ {item.organization}
                        </span>
                      </h3>
                      {item.badge && (
                        <div className="mt-2 inline-block rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 font-mono text-[11px] font-medium text-sky-700">
                          {item.badge}
                        </div>
                      )}
                    </div>

                    <ChevronDown
                      className={cn(
                        'mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200',
                        isExpanded && 'rotate-180 text-sky-700'
                      )}
                    />
                  </button>

                  {isExpanded && (
                    <ul className="mt-4 space-y-2.5 border-t border-slate-200/70 pt-4 text-sm leading-relaxed text-slate-600">
                      {item.highlights.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" />
                          <span className="text-slate-700">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}