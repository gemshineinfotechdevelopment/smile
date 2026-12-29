import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  DURATION,
  EASE_CALM,
  EASE_SNAPPY,
  STAGGER_CONTAINER,
  STAGGER_ITEM,
  VIEWPORT_ONCE,
} from '../motion/tokens';

/**
 * Subtle page-level transition wrapper for routed views.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.24, ease: EASE_CALM }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial masked upward reveal for hero and page display headings.
 * Moves cleanly inside an overflow-hidden frame with zero bounce.
 */
export function MaskedHeading({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '105%', opacity: 0 }}
        {...(immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : {
              whileInView: { y: '0%', opacity: 1 },
              viewport: VIEWPORT_ONCE,
            })}
        transition={{ duration: DURATION.editorial, delay, ease: EASE_CALM }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Hairline horizontal divider that draws from left to right once in view.
 */
export function HairlineRule({
  className = '',
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.65, delay, ease: EASE_CALM }}
      className={`h-px origin-left ${className}`}
    />
  );
}

/**
 * Refined photographic curtain reveal using GPU-composited clip-path and settle scale.
 */
export function ImageCurtain({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(0% 0% 8% 0% round 0px)', opacity: 0.85 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION.curtain, delay, ease: EASE_CALM }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.045 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.85, delay, ease: EASE_CALM }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Selective scroll-triggered reveal for editorial callouts.
 */
export function RevealSection({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION.editorial, delay, ease: EASE_CALM }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container that reveals child StaggerItem elements smoothly once in view.
 */
export function StaggerGroup({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={STAGGER_CONTAINER}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={STAGGER_ITEM} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Dual-layer directional arrow glide on parent `.group` hover.
 */
export function GlideArrow({
  children,
  className = 'h-4 w-4',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-flex overflow-hidden ${className}`}>
      <span
        className="inline-flex h-full w-full items-center justify-center transition-transform duration-300 group-hover:translate-x-full"
        style={{ transitionTimingFunction: `cubic-bezier(${EASE_SNAPPY.join(',')})` }}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-flex h-full w-full -translate-x-full items-center justify-center transition-transform duration-300 group-hover:translate-x-0"
        style={{ transitionTimingFunction: `cubic-bezier(${EASE_SNAPPY.join(',')})` }}
      >
        {children}
      </span>
    </span>
  );
}
