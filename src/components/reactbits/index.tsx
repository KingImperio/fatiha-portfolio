import { Fragment, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* ReactBits-style motion primitives, tuned to the dossier system.    */
/* ------------------------------------------------------------------ */

interface ScrollProgressProps {
  className?: string;
}

interface RevealProps {
  children?: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

interface RevealLinesProps {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/* ------------------------------------------------------------------ */
/* ScrollProgress — 2px signal bar driven by scroll                    */
/* ------------------------------------------------------------------ */

export function ScrollProgress({ className }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div
      id="scroll-progress"
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-signal',
        className,
      )}
      style={{ scaleX }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Reveal — simple fade-and-lift for blocks                            */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 12,
}: RevealProps) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.div
      data-reveal
      className={className}
      initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* RevealLines — words rise out of a clipped line                      */
/* ------------------------------------------------------------------ */

const lineVariants = {
  hidden: {},
  visible: (custom: { delay: number; stagger: number }) => ({
    transition: {
      delayChildren: custom.delay,
      staggerChildren: custom.stagger,
    },
  }),
};

const wordVariants = {
  hidden: { y: '110%' },
  visible: {
    y: '0%',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function RevealLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.07,
}: RevealLinesProps) {
  const reduce = useReducedMotion() ?? false;

  return (
    <span className={cn('block', className)}>
      {lines.map((line, li) => (
        <Fragment key={li}>
          <span className={cn('block overflow-hidden pb-[0.08em] -mb-[0.08em]', lineClassName)}>
            {/* The in-view trigger sits on the untransformed line wrapper so the
                translated words inside the clip can never fail to be observed. */}
            <motion.span
              data-reveal
              className="block"
              initial={reduce ? false : 'hidden'}
              whileInView={reduce ? undefined : 'visible'}
              viewport={{ once: true, amount: 0.25 }}
              variants={lineVariants}
              custom={{ delay: delay + li * stagger, stagger: 0.035 }}
            >
              {line.split(' ').map((word, wi, words) => (
                <Fragment key={wi}>
                  <motion.span
                    className="inline-block will-change-transform"
                    variants={reduce ? undefined : wordVariants}
                  >
                    {word}
                  </motion.span>
                  {wi < words.length - 1 ? ' ' : null}
                </Fragment>
              ))}
            </motion.span>
          </span>
          {li < lines.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* RevealText — a single line revealed word by word                    */
/* ------------------------------------------------------------------ */

export function RevealText({ text, className, delay = 0 }: RevealTextProps) {
  return <RevealLines lines={[text]} className={className} delay={delay} />;
}
