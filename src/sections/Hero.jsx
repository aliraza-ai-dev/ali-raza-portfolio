import HeroTelemetryVisual from '../components/HeroTelemetryVisual';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Eyebrow } from '../components/Eyebrow';
import { PillButton } from '../components/PillButton';
import { HudRing } from '../components/HudRing';
import { SonarBackground } from '../components/SonarBackground';
import { useMouseParallax } from '../hooks/useMouseParallax';
import { useInView } from '../hooks/useInView';

function StatCounter({ stat, animate }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) {
      setCount(stat.value);
      return;
    }

    let frame = 0;
    const totalFrames = 32;
    const timer = setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setCount(Math.round(stat.value * progress));
      if (frame >= totalFrames) {
        clearInterval(timer);
        setCount(stat.value);
      }
    }, 22);

    return () => clearInterval(timer);
  }, [animate, stat.value]);

  return (
    <div className="rounded-2xl border border-hud-border bg-white/[0.025] px-4 py-3.5 backdrop-blur-md">
      <div className="font-display text-2xl font-bold text-hud-text sm:text-3xl">
        {stat.prefix || ''}
        {count}
        <span className="text-hud-cyan">{stat.suffix || ''}</span>
      </div>
      <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-hud-muted">
        {stat.label}
      </div>
    </div>
  );
}

export function Hero({ navigate }) {
  const { offset, isTouch, prefersReduced } = useMouseParallax();
  const [statsRef, statsInView] = useInView({ threshold: 0.2 });

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(PROFILE.typingRoles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setTypedText(PROFILE.typingRoles[roleIndex]);
      return;
    }

    const currentRole = PROFILE.typingRoles[roleIndex];
    const speed = deleting ? 45 : 85;

    const timeout = setTimeout(() => {
      if (!deleting && typedText.length < currentRole.length) {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      } else if (!deleting && typedText.length === currentRole.length) {
        setTimeout(() => setDeleting(true), 1500);
      } else if (deleting && typedText.length > 0) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.typingRoles.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [typedText, deleting, roleIndex, prefersReduced]);

  const headlineWords = PROFILE.headline.split(' ');

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-14 pt-8 sm:pt-12 lg:pb-20 lg:pt-14"
    >
      <SonarBackground />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Eyebrow>{PROFILE.eyebrow}</Eyebrow>
            </motion.div>

            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-hud-text sm:text-5xl">
              {headlineWords.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.12 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="mr-[0.26em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <div className="mt-3 flex items-center gap-2 font-mono text-xs text-hud-cyan sm:text-sm">
              <span className="text-hud-muted">&gt;_</span>
              <span>{typedText}</span>
              {!prefersReduced && (
                <span className="inline-block h-4 w-[2px] animate-pulse bg-hud-cyan" />
              )}
            </div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-4 text-sm leading-relaxed text-hud-muted sm:text-base"
            >
              {PROFILE.subheadline}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <PillButton
                variant="primary"
                href="#/projects"
                icon={ChevronRight}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/projects');
                }}
              >
                {PROFILE.primaryCta.label}
              </PillButton>

              <PillButton
                variant="ghost"
                href={PROFILE.secondaryCta.href}
                icon={Download}
                download
              >
                {PROFILE.secondaryCta.label}
              </PillButton>
            </motion.div>
          </div>

          {/* Center Column */}
          <div className="lg:col-span-4">
            <HeroTelemetryVisual />
          </div>

          {/* Right Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-8 lg:col-span-4 lg:pl-4"
          >
            {PROFILE.heroPillars.map((pillar) => (
              <div
                key={pillar.eyebrow}
                className="border-l border-hud-cyan/30 pl-4 transition-colors hover:border-hud-cyan"
              >
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-hud-cyan">
                  {pillar.eyebrow}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-hud-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Stats Row */}
        <div
          ref={statsRef}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:mt-16"
        >
          {PROFILE.stats.map((stat) => (
            <StatCounter
              key={stat.label}
              stat={stat}
              animate={statsInView && !prefersReduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}