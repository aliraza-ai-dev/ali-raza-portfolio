import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { Eyebrow } from './Eyebrow';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
  children
}) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id={id}
      className={cn('relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28', className)}
    >
      {(eyebrow || title || subtitle) && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'mb-12 lg:mb-16',
            align === 'center' && 'mx-auto max-w-2xl text-center'
          )}
        >
          {eyebrow && (
            <div className={cn('mb-3', align === 'center' && 'flex justify-center')}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          )}
          {title && (
            <h2 className="font-display text-3xl font-semibold tracking-tight text-hud-text sm:text-4xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-3 text-base leading-relaxed text-hud-muted sm:text-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
      )}
      {children}
    </section>
  );
}
