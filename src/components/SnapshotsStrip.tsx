import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

function parseMetric(raw: string) {
  const match = raw.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  return { prefix, target: parseFloat(numStr), decimals, suffix };
}

function AnimatedMetric({ value }: { value: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const parsed = parseMetric(value);
    if (reduce || !parsed || !ref.current) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    let rafId = 0;

    const runCount = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const duration = 420;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = parsed.target * eased;
        setDisplay(
          `${parsed.prefix}${current.toFixed(parsed.decimals)}${parsed.suffix}`
        );
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runCount();
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(node);

    return () => {
      obs.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, reduce]);

  return (
    <span
      ref={ref}
      className="tabular-nums text-2xl font-bold tracking-[-0.03em] text-[#0C1211] sm:text-3xl"
    >
      {display}
    </span>
  );
}

export function SnapshotsStrip() {
  return (
    <section
      aria-label="Ringkasan profil terverifikasi"
      className="border-y border-[rgba(12,18,17,0.1)] bg-white/58"
    >
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-2 divide-y divide-[rgba(12,18,17,0.1)] px-5 sm:px-8 md:grid-cols-4 md:divide-x md:divide-y-0 lg:px-12">
        {PROFILE.snapshots.map((item, idx) => (
          <Reveal
            key={item.label}
            delay={idx * 0.06}
            y={14}
            className="flex flex-col justify-between gap-1.5 py-7 pr-4 md:px-6 md:first:pl-0 md:last:pr-0 lg:py-9"
          >
            <AnimatedMetric value={item.value} />
            <span className="text-xs leading-relaxed text-[#434F4C] sm:text-[13px]">
              {item.label}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
