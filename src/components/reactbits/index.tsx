import {
  Children,
  Fragment,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Shared prop types                                                   */
/* ------------------------------------------------------------------ */

interface AuroraBackgroundProps {
  className?: string;
  children?: ReactNode;
}

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
}

interface SpotlightCardProps {
  children?: ReactNode;
  className?: string;
  spotlightColor?: string;
}

interface MagneticProps {
  children?: ReactNode;
  className?: string;
  strength?: number;
}

interface ScrollProgressProps {
  className?: string;
}

interface ScrollRevealProps {
  children?: ReactNode;
  className?: string;
  delay?: number;
}

interface MarqueeProps {
  items?: string[];
  className?: string;
  children?: ReactNode;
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

interface DrawRuleProps {
  className?: string;
  delay?: number;
}

/* ------------------------------------------------------------------ */
/* AuroraBackground — decorative aurora blobs                        */
/* ------------------------------------------------------------------ */

interface AuroraBlob {
  className: string;
  background: string;
}

const auroraBlobs: AuroraBlob[] = [
  {
    className: '-top-24 -left-24 h-[34rem] w-[34rem] rounded-full blur-3xl',
    background:
      'radial-gradient(circle at 30% 30%, var(--amber-glow), transparent 65%), ' +
      'radial-gradient(circle at 75% 25%, var(--steel), transparent 65%)',
  },
  {
    className: 'top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full blur-3xl',
    background: 'radial-gradient(circle at 60% 40%, var(--steel), transparent 65%)',
  },
  {
    className: '-bottom-24 left-1/4 h-[30rem] w-[30rem] rounded-full blur-3xl',
    background: 'radial-gradient(circle at 50% 50%, var(--amber-glow), transparent 65%)',
  },
];

export function AuroraBackground({ className, children }: AuroraBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none fixed inset-0 overflow-hidden', className)}
    >
      {auroraBlobs.map((blob, index) => (
        <div
          key={index}
          className={cn('absolute animate-aurora', blob.className)}
          style={{ background: blob.background }}
        />
      ))}
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* BlurText — word-by-word blur-up                                   */
/* ------------------------------------------------------------------ */

export function BlurText({
  text,
  className,
  delay = 0,
  stagger = 0.1,
}: BlurTextProps) {
  const reduce = useReducedMotion() ?? false;
  const words = text.split(/\s+/).filter((word) => word.length > 0);

  return (
    <span className={cn('inline-block', className)}>
      {words.map((word, index) => (
        <Fragment key={`${index}:${word}`}>
          <motion.span
            className="inline-block"
            initial={
              reduce
                ? { opacity: 1, filter: 'blur(0px)', y: 0 }
                : { opacity: 0, filter: 'blur(12px)', y: 14 }
            }
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={
              reduce
                ? undefined
                : { duration: 0.6, delay: delay + index * stagger, ease: 'easeOut' }
            }
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* DecryptedText — scramble, then resolve                          */
/* ------------------------------------------------------------------ */

const DECRYPT_CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&@!?*';

function scrambleTo(text: string, revealed: number): string {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    if (i < revealed) {
      out += text.charAt(i);
    } else {
      out += DECRYPT_CHARS.charAt(Math.floor(Math.random() * DECRYPT_CHARS.length));
    }
  }
  return out;
}

export function DecryptedText({
  text,
  className,
  speed = 40,
}: DecryptedTextProps) {
  const reduce = useReducedMotion() ?? false;
  const [progress, setProgress] = useState(0);
  const [lastText, setLastText] = useState(text);

  // Restart the scramble whenever the text changes.
  if (lastText !== text) {
    setLastText(text);
    setProgress(0);
  }

  useEffect(() => {
    if (reduce || text.length === 0) return;
    let frame = 0;
    const id = window.setInterval(() => {
      frame += 1;
      if (frame >= text.length) {
        window.clearInterval(id);
        setProgress(text.length);
        return;
      }
      setProgress(frame);
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed, reduce]);

  const display = reduce || progress >= text.length ? text : scrambleTo(text, progress);
  return <span className={cn('font-mono', className)}>{display}</span>;
}

/* ------------------------------------------------------------------ */
/* SpotlightCard — mouse-tracked radial glow                       */
/* ------------------------------------------------------------------ */

export function SpotlightCard({
  children,
  className,
  spotlightColor = 'var(--amber-glow)',
}: SpotlightCardProps) {
  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--spotlight-x', `${x}%`);
    el.style.setProperty('--spotlight-y', `${y}%`);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        'relative isolate overflow-hidden rounded-xl border border-border bg-card',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: -1,
          background: `radial-gradient(circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), ${spotlightColor}, transparent 45%)`,
        }}
      />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Magnetic — pointer-follow nudge                                  */
/* ------------------------------------------------------------------ */

export function Magnetic({
  children,
  className,
  strength = 7,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 200, damping: 22, mass: 0.3 });
  const y = useSpring(targetY, { stiffness: 200, damping: 22, mass: 0.3 });

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx =
      (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny =
      (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    targetX.set(nx * strength);
    targetY.set(ny * strength);
  }

  function handleMouseLeave() {
    targetX.set(0);
    targetY.set(0);
  }

  return (
    <div
      ref={ref}
      className={cn('inline-block', className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div style={{ x, y }} className="inline-block will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ScrollProgress — 2px amber bar driven by scroll                   */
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
/* ScrollReveal — whileInView fade + slide-up                       */
/* ------------------------------------------------------------------ */

export function ScrollReveal({
  children,
  className,
  delay = 0,
}: ScrollRevealProps) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.div
      className={cn('will-change-transform', className)}
      initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee — infinite strip, duplicated for a seamless loop         */
/* ------------------------------------------------------------------ */

const marqueeItemClass =
  'shrink-0 select-none px-5 py-1 font-mono text-xs uppercase tracking-[0.2em] text-slate-300';

export function Marquee({ items, className, children }: MarqueeProps) {
  const base: ReactNode[] = items
    ? items.map((item, index) => (
        <span key={`${index}:${item}`} className={marqueeItemClass}>
          {item}
        </span>
      ))
    : Children.toArray(children);

  // When `items` is used the list is duplicated so that the
  // `animate-marquee` loop (translateX: -50%) is seamless. Children are
  // rendered as provided by the caller.
  const content = items ? [...base, ...base] : base;

  return (
    <div className={cn('relative overflow-hidden', className)}>
      <div className="flex w-max animate-marquee">{content}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reveal — simple fade-and-lift for blocks                        */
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
      className={className}
      initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* RevealLines — words rise out of a clipped line                   */
/* ------------------------------------------------------------------ */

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
          <span className={cn('block overflow-hidden pb-[0.06em] -mb-[0.06em]', lineClassName)}>
            {line.split(' ').map((word, wi, words) => (
              <Fragment key={wi}>
                <span className="inline-block will-change-transform">
                  <motion.span
                    className="inline-block"
                    initial={reduce ? undefined : { y: '110%' }}
                    whileInView={reduce ? undefined : { y: '0%' }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.8,
                      ease: 'easeOut',
                      delay: delay + li * stagger + wi * 0.035,
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {wi < words.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </span>
          {li < lines.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* RevealText — a single line revealed word by word                 */
/* ------------------------------------------------------------------ */

export function RevealText({ text, className, delay = 0 }: RevealTextProps) {
  return <RevealLines lines={[text]} className={className} delay={delay} />;
}

/* ------------------------------------------------------------------ */
/* DrawRule — hairline that draws when scrolled into view            */
/* ------------------------------------------------------------------ */

export function DrawRule({ className, delay = 0 }: DrawRuleProps) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.div
      aria-hidden="true"
      className={cn('h-px w-full origin-left bg-border', className)}
      initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, delay, ease: 'easeOut' }}
    />
  );
}
