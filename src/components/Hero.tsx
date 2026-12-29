import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, FileArrowDown } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolio';
import { EASE_EXPO, MagneticWrap, MaskedLine } from './MotionPrimitives';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    setIsTouch(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const disableParallax = Boolean(reduce || isTouch);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);

  return (
    <section
      id="beranda"
      ref={sectionRef}
      className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1360px] flex-col justify-center px-5 pt-24 pb-14 sm:px-8 lg:px-12 lg:pt-24 lg:pb-16"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.2 : 0.45, ease: EASE_EXPO }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#0A5C4B]/18 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#0C1211] shadow-[0_1px_2px_rgba(12,18,17,0.04)]"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="status-dot-ring absolute inset-0 rounded-full bg-[#0A5C4B]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0A5C4B]" />
            </span>
            <span>Terbuka untuk Magang Industri · Surabaya</span>
          </motion.div>

          <h1 className="text-[clamp(3rem,7.2vw,6.2rem)] leading-[0.98] font-extrabold tracking-[-0.045em] text-[#0C1211]">
            <MaskedLine delay={0.05}>{PROFILE.headlineLine1}</MaskedLine>
            <MaskedLine delay={0.16} className="pb-2">
              <span className="italic font-semibold text-[#0A5C4B]">
                {PROFILE.headlineLine2}
              </span>
            </MaskedLine>
          </h1>

          <motion.p
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.25 : 0.72, delay: 0.34, ease: EASE_EXPO }}
            className="mt-7 max-w-[54ch] text-base leading-[1.68] text-[#434F4C] sm:text-lg"
          >
            {PROFILE.subheadline}
          </motion.p>

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.25 : 0.68, delay: 0.46, ease: EASE_EXPO }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticWrap>
              <a
                href="#karya"
                className="group tactile-press inline-flex min-h-[54px] items-center gap-4 whitespace-nowrap rounded-full bg-[#0C1211] py-1.5 pr-1.5 pl-6 text-sm font-semibold text-white hover:bg-[#0A5C4B]"
              >
                <span>Lihat Karya</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/14 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <ArrowUpRight size={18} weight="regular" aria-hidden="true" />
                </span>
              </a>
            </MagneticWrap>

            <a
              href={PROFILE.cvPdfUrl}
              download
              data-refract="1.15"
              data-refract-bezel="18"
              data-refract-blur="5"
              data-refract-dispersion="0.06"
              className="glass tactile-press inline-flex min-h-[54px] items-center gap-2.5 whitespace-nowrap rounded-full px-6 text-sm font-semibold text-[#0C1211] hover:text-[#0A5C4B]"
            >
              <FileArrowDown size={18} weight="regular" aria-hidden="true" className="relative z-10" />
              <span className="relative z-10">Unduh CV</span>
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-5 lg:justify-self-end lg:w-full lg:max-w-[440px]">
          <motion.figure
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reduce ? 0.3 : 0.9, delay: 0.18, ease: EASE_EXPO }}
            className="bezel-shell"
          >
            <div className="bezel-core relative overflow-hidden">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EEF1F0]">
                <div className="h-full w-full">
                  <motion.img
                    src={PROFILE.portraitUrl}
                    alt="Potret formal Muhammad Ramadhan mengenakan jas hitam dan dasi"
                    width={800}
                    height={1000}
                    fetchPriority="high"
                    decoding="sync"
                    style={disableParallax ? undefined : { y: portraitY, scale: portraitScale }}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="glass-clear-dark absolute right-3 bottom-3 left-3 flex items-end justify-between gap-3 rounded-2xl px-4 py-3 text-white">
                  <div className="relative z-10">
                    <p className="text-sm font-semibold tracking-[-0.01em]">
                      {PROFILE.roleSummary}
                    </p>
                    <p className="mt-0.5 text-xs text-white/90">{PROFILE.location}</p>
                  </div>
                </figcaption>
              </div>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
