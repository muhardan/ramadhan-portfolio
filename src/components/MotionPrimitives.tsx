import { useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export const EASE_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

const prefetchedUrls = new Set<string>();

export function prefetchImage(src?: string) {
  if (typeof window === 'undefined' || !src || prefetchedUrls.has(src)) return;
  prefetchedUrls.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#0A5C4B]"
      style={{ scaleX }}
    />
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = '', delay = 0, y = 16 }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: reduce ? 0.2 : 0.48,
        delay,
        ease: EASE_EXPO,
      }}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ImageReveal({ children, className = '', delay = 0 }: ImageRevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduce
          ? { opacity: 0 }
          : { clipPath: 'inset(7% 0% 0% 0%)', opacity: 0.4, scale: 1.03 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{
        duration: reduce ? 0.2 : 0.52,
        delay,
        ease: EASE_EXPO,
      }}
    >
      {children}
    </motion.div>
  );
}

interface MaskedTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function MaskedLine({ children, className = '', delay = 0 }: MaskedTextProps) {
  const reduce = useReducedMotion();

  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={reduce ? { opacity: 0 } : { y: '108%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: reduce ? 0.25 : 0.85,
          delay,
          ease: EASE_EXPO,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface MagneticWrapProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrap({
  children,
  className = '',
  strength = 0.22,
}: MagneticWrapProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
}
