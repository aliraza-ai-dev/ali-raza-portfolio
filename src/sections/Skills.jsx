import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, NEURAL_NODES } from '../data/skills';
import { PROJECTS } from '../data/projects';
import { Section } from '../components/Section';
import { GlassCard } from '../components/GlassCard';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../lib/utils';

export function Skills({ hoveredSkill, setHoveredSkill }) {
  const [sectionRef, inView] = useInView({ threshold: 0.15 });
  const prefersReduced = useReducedMotion();
  const [showNeuralMap, setShowNeuralMap] = useState(true);

  const activeSkillObj = useMemo(() => {
    if (!hoveredSkill) return null;
    for (const group of SKILL_CATEGORIES) {
      const found = group.skills.find((s) => s.name === hoveredSkill);
      if (found) return found;
    }
    return null;
  }, [hoveredSkill]);

  const relatedSet = useMemo(() => {
    if (!hoveredSkill) return new Set();
    const set = new Set([hoveredSkill]);
    if (activeSkillObj?.related) {
      activeSkillObj.related.forEach((r) => set.add(r));
    }
    return set;
  }, [hoveredSkill, activeSkillObj]);

  const matchingProjects = useMemo(() => {
    if (!hoveredSkill) return [];
    return PROJECTS.filter((p) =>
      p.tags.some((t) => t.toLowerCase() === hoveredSkill.toLowerCase())
    );
  }, [hoveredSkill]);

  const layerX = { 0: 70, 1: 250, 2: 430 };
  const edges = useMemo(() => {
    const list = [];
    for (const a of NEURAL_NODES) {
      for (const b of NEURAL_NODES) {
        if (a.layer < b.layer) {
          const isLinked =
            hoveredSkill &&
            ((a.id === hoveredSkill && relatedSet.has(b.id)) ||
              (b.id === hoveredSkill && relatedSet.has(a.id)));
          if (a.layer + 1 === b.layer || isLinked) {
            list.push({
              from: a,
              to: b,
              highlighted: Boolean(isLinked)
            });
          }
        }
      }
    }
    return list;
  }, [hoveredSkill, relatedSet]);

  return (
    <Section
      id="skills"
      eyebrow="CAPABILITY MATRIX"
      title="Technical Stack & Architecture"
      subtitle="Hover any skill to inspect connected stack dependencies and matching portfolio case studies."
    >
      <div ref={sectionRef} className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3">
          <div className="font-mono text-xs text-slate-600">
            {hoveredSkill ? (
              <span>
                ACTIVE NODE:{' '}
                <strong className="text-sky-700">{hoveredSkill}</strong> ·{' '}
                <span className="text-slate-900">
                  {matchingProjects.length} linked project
                  {matchingProjects.length === 1 ? '' : 's'}
                </span>
              </span>
            ) : (
              <span>
                HOVER ANY SKILL OR NODE TO HIGHLIGHT DEPENDENCIES · PRIMARY &amp; SECONDARY STACK
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowNeuralMap((prev) => !prev)}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] font-medium text-sky-700 transition hover:border-sky-300 hover:bg-sky-50"
          >
            {showNeuralMap ? 'Hide Topology Map' : 'Show Topology Map'}
          </button>
        </div>

        {showNeuralMap && (
          <GlassCard className="overflow-hidden p-4 sm:p-6">
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-slate-500">
              <span>Data Ingestion -&gt; Modeling &amp; BI -&gt; Serving</span>
              <span className="text-sky-700">Interactive Stack Graph</span>
            </div>
            <svg
              viewBox="0 0 500 190"
              className="h-44 w-full select-none sm:h-52"
              role="img"
              aria-label="Interactive skill topology graph"
            >
              {edges.map((edge, i) => {
                const x1 = layerX[edge.from.layer];
                const y1 = (edge.from.y / 100) * 165 + 12;
                const x2 = layerX[edge.to.layer];
                const y2 = (edge.to.y / 100) * 165 + 12;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={edge.highlighted ? '#0284C7' : '#94A3B8'}
                    strokeOpacity={edge.highlighted ? 0.9 : 0.28}
                    strokeWidth={edge.highlighted ? 1.9 : 1}
                  />
                );
              })}

              {NEURAL_NODES.map((node) => {
                const cx = layerX[node.layer];
                const cy = (node.y / 100) * 165 + 12;
                const isSelected = hoveredSkill === node.id;
                const isRelated = relatedSet.has(node.id);
                const dimmed = Boolean(hoveredSkill) && !isRelated;

                return (
                  <g
                    key={node.id}
                    onMouseEnter={() => setHoveredSkill(node.id)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="cursor-pointer"
                    opacity={dimmed ? 0.3 : 1}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 7 : 5}
                      fill={isSelected || isRelated ? '#0284C7' : '#FFFFFF'}
                      stroke="#0284C7"
                      strokeWidth="1.6"
                    />
                    <text
                      x={node.layer === 0 ? cx - 10 : node.layer === 2 ? cx + 10 : cx}
                      y={node.layer === 1 ? cy - 10 : cy + 4}
                      textAnchor={
                        node.layer === 0 ? 'end' : node.layer === 2 ? 'start' : 'middle'
                      }
                      fill={isSelected ? '#0284C7' : '#0F172A'}
                      fontWeight={isSelected ? '700' : '500'}
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </GlassCard>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((group, gIdx) => (
            <motion.div
              key={group.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: gIdx * 0.08 }}
            >
              <GlassCard className="h-full p-6">
                <div className="mb-5 flex items-center justify-between border-b border-slate-200/80 pb-3">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-700">
                      {group.eyebrow}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold text-slate-900">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-4">
                  {group.skills.map((skill) => {
                    const isHovered = hoveredSkill === skill.name;
                    const isRelated = relatedSet.has(skill.name);
                    const isDimmed = Boolean(hoveredSkill) && !isRelated;

                    return (
                      <div
                        key={skill.name}
                        onMouseEnter={() => setHoveredSkill(skill.name)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className={cn(
                          'rounded-xl border p-3 transition-all duration-200',
                          isHovered
                            ? 'border-sky-300 bg-sky-50/80'
                            : isRelated && hoveredSkill
                            ? 'border-blue-200 bg-slate-50'
                            : 'border-transparent bg-slate-50/50',
                          isDimmed && 'opacity-35'
                        )}
                      >
                        <div className="mb-1.5 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-slate-900">{skill.name}</span>
                            {skill.tier === 'secondary' && (
                              <span className="rounded border border-slate-200 bg-white px-1.5 py-0.2 font-mono text-[10px] text-slate-500">
                                Secondary
                              </span>
                            )}
                          </div>
                          <span className="font-mono font-medium text-sky-700">{skill.level}%</span>
                        </div>

                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                          <div
                            style={{
                              width: inView || prefersReduced ? `${skill.level}%` : '0%',
                              transition: prefersReduced
                                ? 'none'
                                : 'width 900ms cubic-bezier(0.22, 1, 0.36, 1)'
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-500"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}