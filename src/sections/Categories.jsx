import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, Globe, Smartphone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GlassCard } from '../components/GlassCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

const ICONS = {
  BarChart3,
  BrainCircuit,
  Globe,
  Smartphone
};

export function Categories({ onSelectCategory }) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="categories"
      className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-10 max-w-2xl text-center"
      >
        <h2 className="font-display text-2xl font-semibold tracking-tight text-hud-text sm:text-3xl">
          Engineered Across Four Core Domains
        </h2>
        <p className="mt-1 font-display text-xl font-medium text-hud-muted sm:text-2xl">
          Select a discipline to explore case studies
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROFILE.categories.map((cat, idx) => {
          const IconComponent = ICONS[cat.icon] || BarChart3;
          return (
            <motion.div
              key={cat.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
            >
              <GlassCard
                tilt
                interactive
                onClick={() => onSelectCategory(cat.id)}
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-hud-cyan/25 bg-hud-cyan/10 text-hud-cyan">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-hud-text">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-hud-muted">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-6 font-mono text-[11px] uppercase tracking-widest text-hud-cyan/80">
                  Open {cat.title} -&gt;
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}