import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CaretDown } from '@phosphor-icons/react';
import { CAPABILITIES, EDUCATION } from '../data/portfolio';
import { EASE_EXPO, Reveal } from './MotionPrimitives';

export function CapabilitiesSection() {
  const [showCourses, setShowCourses] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section
      id="kapabilitas"
      className="mx-auto w-full max-w-[1360px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 className="text-[clamp(2rem,4vw,3.1rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[#0C1211]">
                Kapabilitas teknis dan fondasi akademik.
              </h2>
              <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#434F4C]">
                Kombinasi rekayasa sistem terdistribusi, pengembangan antarmuka web
                modern, analitik data, dan disiplin tata kelola keamanan informasi.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="bezel-shell mt-10">
              <div className="bezel-core p-6 sm:p-7">
                <p className="font-mono text-xs text-[#0A5C4B]">{EDUCATION.period}</p>
                <h3 className="mt-2 text-lg leading-snug font-bold tracking-[-0.02em] text-[#0C1211]">
                  {EDUCATION.university}
                </h3>
                <p className="mt-1 text-sm text-[#434F4C]">{EDUCATION.degree}</p>

                <div className="mt-5 grid grid-cols-2 gap-4 border-y border-[#E6ECE9] py-4">
                  <div>
                    <p className="tabular-nums text-xl font-bold tracking-[-0.02em] text-[#0C1211]">
                      {EDUCATION.gpa}
                    </p>
                    <p className="text-xs text-[#434F4C]">IPK Sementara</p>
                  </div>
                  <div>
                    <p className="tabular-nums text-xl font-bold tracking-[-0.02em] text-[#0C1211]">
                      {EDUCATION.credits}
                    </p>
                    <p className="text-xs text-[#434F4C]">Des 2026</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowCourses((prev) => !prev)}
                  aria-expanded={showCourses}
                  className="tactile-press mt-4 flex min-h-[44px] w-full items-center justify-between text-sm font-semibold text-[#0C1211] hover:text-[#0A5C4B]"
                >
                  <span>Mata kuliah unggulan (A / A-)</span>
                  <motion.span
                    animate={{ rotate: showCourses ? 180 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.25, ease: EASE_EXPO }}
                  >
                    <CaretDown size={16} aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {showCourses && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: reduce ? 0.1 : 0.3, ease: EASE_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-wrap gap-1.5 pt-2 pb-1">
                        {EDUCATION.courses.map((course) => (
                          <span
                            key={course}
                            className="rounded-full bg-[#F1F4F3] px-3 py-1 text-xs text-[#0C1211]"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-[#DCE3E0] border-y border-[#DCE3E0]">
            {CAPABILITIES.map((domain, idx) => (
              <Reveal key={domain.id} delay={idx * 0.05} className="py-8 sm:py-10">
                <div className="flex flex-col gap-5 sm:flex-row sm:gap-8">
                  <span className="shrink-0 font-mono text-xs text-[#0A5C4B] tabular-nums sm:pt-1.5">
                    {domain.index}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold tracking-[-0.025em] text-[#0C1211] sm:text-2xl">
                      {domain.title}
                    </h3>
                    <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-[#434F4C] sm:text-[15px]">
                      {domain.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {domain.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#DCE3E0] bg-white px-3 py-1 text-xs font-medium text-[#0C1211]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
