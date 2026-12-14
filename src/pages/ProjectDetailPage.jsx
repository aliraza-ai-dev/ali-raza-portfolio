import { useState } from 'react';
import {
  ArrowLeft,
  Github,
  ExternalLink,
  CheckCircle2,
  Terminal,
  Copy,
  Check,
  Image as ImageIcon,
  MonitorPlay
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Eyebrow } from '../components/Eyebrow';
import { GlassCard } from '../components/GlassCard';
import { Tag } from '../components/Tag';
import { PillButton } from '../components/PillButton';
import { cn } from '../lib/utils';

const WORKBENCH_TABS = ['Overview', 'Visual Analytics', 'Tables & Audit', 'Source Code'];

export function ProjectDetailPage({ slug, navigate }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [copied, setCopied] = useState(false);
  const [showLiveFrame, setShowLiveFrame] = useState(false);
  const [failedImages, setFailedImages] = useState({});

  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <Eyebrow>404 // CASE STUDY NOT FOUND</Eyebrow>
        <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900">
          Requested project could not be located
        </h1>
        <div className="mt-8">
          <PillButton variant="primary" onClick={() => navigate('/projects')}>
            Back to All Projects
          </PillButton>
        </div>
      </section>
    );
  }

  const gallery = (project.gallery || (project.previewImage ? [project.previewImage] : [])).filter(
    (src) => !failedImages[src]
  );

  const handleCopy = async () => {
    if (!project.launchCmd) return;
    try {
      await navigator.clipboard.writeText(project.launchCmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navigate('/projects')}
        className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-700 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects
      </button>

      <GlassCard className="p-6 sm:p-10">
        <div className="border-b border-slate-200 pb-6">
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <Eyebrow>{project.category}</Eyebrow>
            <span className="font-mono text-xs text-slate-500">· {project.year}</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            {project.summary}
          </p>
        </div>

        <div className="my-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-center"
            >
              <div className="font-display text-xl font-bold text-sky-700 sm:text-2xl">
                {m.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Live Workbench Preview & Launch Link */}
        {(project.localUrl || project.links?.demo || project.previewImage) && (
          <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-900 p-4 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-sky-300">LIVE WORKBENCH PREVIEW</span>
              {(project.localUrl || project.links?.demo) && (
                <a href={project.localUrl || project.links?.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-400">View Live Project</a>
              )}
            </div>
            {project.previewImage && (
              <a href={project.localUrl || project.links?.demo} target="_blank" rel="noopener noreferrer" className="mt-3 block overflow-hidden rounded-xl border border-white/15 bg-slate-950">
                <img src={project.previewImage} alt={project.title} className="max-h-[520px] w-full object-contain" />
              </a>
            )}
          </div>
        )}

        {/* Workbench Tabs */}
        <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {WORKBENCH_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                'rounded-full px-4 py-1.5 font-mono text-xs transition',
                activeTab === tab
                  ? 'bg-slate-900 font-semibold text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-sky-300 hover:text-slate-900'
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Overview' && (
          <div className="space-y-6 text-sm leading-relaxed sm:text-base">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6">
              <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-sky-700">
                01 // Problem
              </h2>
              <p className="text-slate-800">{project.problem}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6">
              <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-sky-700">
                02 // Solution
              </h2>
              <p className="text-slate-800">{project.solution || project.approach}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6">
              <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-sky-700">
                03 // Process &amp; Dataset
              </h2>
              {project.processSteps && (
                <ul className="mb-3 space-y-2 text-slate-700">
                  {project.processSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-sm text-slate-600">{project.data}</p>
            </div>

            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 sm:p-6">
              <h2 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-700">
                <CheckCircle2 className="h-4 w-4" />
                04 // Results &amp; Stack
              </h2>
              <p className="font-medium text-slate-900">{project.results}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <Tag key={tool} active>
                    {tool}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Visual Analytics' && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-700">
                <ImageIcon className="h-4 w-4" />
                Result Screenshots ({gallery.length} loaded)
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                public/projects/{project.folder}/
              </span>
            </div>

            {gallery.length > 0 ? (
              <div className="grid gap-4">
                {gallery.map((src, idx) => (
                  <div
                    key={src}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-sm"
                  >
                    <img
                      src={src}
                      alt={`${project.title} visual ${idx + 1}`}
                      onError={() => setFailedImages((prev) => ({ ...prev, [src]: true }))}
                      className="w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center font-mono text-xs text-slate-500">
                Save screenshots as <strong className="text-slate-800">result-main.png</strong> (and{' '}
                <strong className="text-slate-800">result-2.png</strong>, etc.) inside{' '}
                <strong className="text-slate-800">public/projects/{project.folder}/</strong>.
              </div>
            )}
          </div>
        )}

        {activeTab === 'Tables & Audit' && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-sky-700">
                Key Metrics Summary
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-slate-200 bg-white p-3.5"
                  >
                    <div className="font-mono text-[11px] text-slate-500">{m.label}</div>
                    <div className="mt-1 font-display text-base font-semibold text-slate-900">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-sky-700">
                Data Quality Audit Snapshot
              </h2>
              <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 font-mono text-xs text-slate-800">
                {JSON.stringify(project.auditSummary || {}, null, 2)}
              </pre>
            </div>
          </div>
        )}

        {activeTab === 'Source Code' && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-sky-700">
              Project Modules &amp; Repository
            </h2>
            <div className="flex flex-wrap gap-2">
              {(project.sourceFiles || ['app.py']).map((file) => (
                <Tag key={file} active>
                  {file}
                </Tag>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Open the full Python implementation on GitHub or run the Streamlit command above to inspect live code inside the Source Code tab.
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-sky-700"
            >
              <Github className="h-3.5 w-3.5" />
              Source Code
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition hover:border-sky-300 hover:bg-sky-50"
            >
              <ExternalLink className="h-3.5 w-3.5 text-sky-600" />
              Open Streamlit App
            </a>
          )}
        </div>
      </GlassCard>
    </article>
  );
}