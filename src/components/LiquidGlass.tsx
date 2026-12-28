import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from '@phosphor-icons/react';
import { EASE_EXPO } from './MotionPrimitives';

declare global {
  interface Window {
    LiquidGlassRefraction?: {
      refresh: () => void;
      supported: () => boolean;
      modeOf: (el: Element) => string | null;
    };
  }
}

export function refreshLiquidGlass() {
  if (typeof window === 'undefined') return;
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      window.LiquidGlassRefraction?.refresh();
    });
  });
}

export function useLiquidGlassRefresh(trigger: unknown) {
  useEffect(() => {
    refreshLiquidGlass();
  }, [trigger]);
}

export function ScrollTopGlassButton() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const hero = document.getElementById('beranda');
    if (!hero) return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.12 }
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  useLiquidGlassRefresh(visible);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#beranda"
          aria-label="Kembali ke atas"
          data-refract="1.25"
          data-refract-bezel="16"
          data-refract-blur="5"
          data-refract-dispersion="0.07"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 10 }}
          transition={{ duration: reduce ? 0.15 : 0.28, ease: EASE_EXPO }}
          className="glass tactile-press fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full text-[#0C1211] hover:text-[#0A5C4B] sm:right-7 sm:bottom-7"
        >
          <ArrowUp size={20} weight="bold" aria-hidden="true" className="relative z-10" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
