import { useEffect, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
} from '@phosphor-icons/react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import {
  EASE_DRAWER,
  EASE_EXPO,
  ImageReveal,
  Reveal,
  prefetchImage,
} from './MotionPrimitives';
import { DocumentWatermark } from './WatermarkOverlay';
import { useLiquidGlassRefresh } from './LiquidGlass';

const CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Cloud & Sistem',
  'Web & Real-Time',
  'AI & Data',
  'IoT & 3D',
  'IT GRC & Riset',
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [mediaIndex, setMediaIndex] = useState(0);
  const reduce = useReducedMotion();
  useLiquidGlassRefresh(selected?.id ?? null);

  const filtered =
    activeCategory === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const openProject = (project: ProjectItem) => {
    setSelected(project);
    setMediaIndex(0);
  };

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filtered.findIndex((p) => p.id === selected.id);
        if (idx >= 0) {
          setSelected(filtered[(idx + 1) % filtered.length]);
          setMediaIndex(0);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filtered.findIndex((p) => p.id === selected.id);
        if (idx >= 0) {
          setSelected(filtered[(idx - 1 + filtered.length) % filtered.length]);
          setMediaIndex(0);
        }
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected, filtered]);

  const navigateSelected = (dir: -1 | 1) => {
    if (!selected || filtered.length === 0) return;
    const idx = filtered.findIndex((p) => p.id === selected.id);
    if (idx < 0) return;
    setSelected(filtered[(idx + dir + filtered.length) % filtered.length]);
    setMediaIndex(0);
  };

  const activeMediaList = selected?.gallery?.length
    ? selected.gallery
    : selected
      ? [{ src: selected.image, alt: selected.imageAlt, caption: selected.summary }]
      : [];
  const activeMedia = activeMediaList[mediaIndex] ?? activeMediaList[0];
  const selectedIdx = selected ? filtered.findIndex((p) => p.id === selected.id) : -1;

  const prefetchProjectMedia = (project: ProjectItem) => {
    prefetchImage(project.image);
    project.gallery?.forEach((m) => prefetchImage(m.src));
  };

  const handleCardPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const spot = e.currentTarget.querySelector<HTMLDivElement>('[data-spotlight]');
    if (!spot) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spot.style.background = `radial-gradient(360px circle at ${x}px ${y}px, rgba(10, 92, 75, 0.085), transparent 62%)`;
    spot.style.opacity = '1';
  };

  const handleCardPointerLeave = (e: PointerEvent<HTMLButtonElement>) => {
    const spot = e.currentTarget.querySelector<HTMLDivElement>('[data-spotlight]');
    if (spot) spot.style.opacity = '0';
  };

  const handleModalSwipe = (_: MouseEvent | globalThis.PointerEvent | TouchEvent, info: PanInfo) => {
    if (activeMediaList.length <= 1) return;
    if (info.offset.x < -48 || info.velocity.x < -300) {
      setMediaIndex((prev) => (prev + 1) % activeMediaList.length);
    } else if (info.offset.x > 48 || info.velocity.x > 300) {
      setMediaIndex((prev) => (prev - 1 + activeMediaList.length) % activeMediaList.length);
    }
  };

  return (
    <section
      id="karya"
      className="mx-auto w-full max-w-[1360px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <Reveal className="max-w-2xl">
        <h2 className="text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[#0C1211]">
          Karya pilihan lintas sistem, web, data, dan tata kelola TI.
        </h2>
        <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#434F4C]">
          Menampilkan dokumentasi asli: tangkapan layar aplikasi, diagram arsitektur,
          kertas kerja audit, grafik evaluasi model, dan foto lapangan. Klik karya untuk
          membuka galeri dokumentasi lengkap.
        </p>
      </Reveal>

      <div className="mt-10 border-b border-[rgba(12,18,17,0.12)] pb-6">
        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          data-refract="1.0"
          data-refract-bezel="16"
          data-refract-blur="8"
          data-refract-dispersion="0.05"
          className="glass inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`tactile-press relative isolate z-10 min-h-[40px] whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#434F4C] hover:bg-white/60 hover:text-[#0C1211]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="glass-thumb-dark absolute inset-0 z-0 rounded-full"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={activeCategory}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0.12 : 0.24, ease: EASE_EXPO }}
        className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-8"
      >
        {filtered.map((project, idx) => {
          const isHeroRowFirst = activeCategory === 'Semua' && idx === 0;
          const isHeroRowSecond = activeCategory === 'Semua' && idx === 1;
          const isThirdWide = activeCategory === 'Semua' && idx === 2;

          let colClass = 'md:col-span-1 lg:col-span-6';
          let aspectClass = 'aspect-[16/10]';

          if (isHeroRowFirst) {
            colClass = 'md:col-span-2 lg:col-span-7';
            aspectClass = 'aspect-[16/10]';
          } else if (isHeroRowSecond) {
            colClass = 'md:col-span-2 lg:col-span-5';
            aspectClass = 'aspect-[16/10] lg:aspect-[5/4]';
          } else if (isThirdWide) {
            colClass = 'md:col-span-2 lg:col-span-12';
            aspectClass = 'aspect-[16/10] lg:aspect-[21/9]';
          }

          const fitClass =
            project.imageFit === 'contain'
              ? 'object-contain p-3 sm:p-4'
              : 'object-cover object-top';

          return (
            <article key={project.id} className={colClass}>
              <button
                type="button"
                onClick={() => openProject(project)}
                onPointerEnter={() => prefetchProjectMedia(project)}
                onFocus={() => prefetchProjectMedia(project)}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
                aria-label={`Buka detail proyek ${project.title}`}
                className="bezel-shell plate-hover group relative flex h-full w-full flex-col text-left"
              >
                <div
                  className={`bezel-core relative flex h-full w-full flex-col overflow-hidden ${
                    isThirdWide ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div
                    data-spotlight
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
                  />
                  <div
                    className={`relative overflow-hidden border-b border-[#E6ECE9] bg-[#F4F6F5] ${
                      isThirdWide
                        ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[360px] lg:border-r lg:border-b-0'
                        : `${aspectClass} w-full`
                    }`}
                  >
                    <ImageReveal className="h-full w-full" delay={Math.min(idx * 0.04, 0.2)}>
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className={`plate-img h-full w-full ${fitClass}`}
                      />
                    </ImageReveal>
                    <DocumentWatermark
                      label={project.watermarkLabel || '© Muhammad Ramadhan'}
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                      isThirdWide ? 'lg:col-span-5 lg:p-9' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 font-mono text-xs text-[#434F4C] tabular-nums">
                        <span>
                          {project.index} / {project.category}
                        </span>
                        <span>{project.period}</span>
                      </div>

                      <h3 className="mt-4 text-xl leading-[1.2] font-bold tracking-[-0.025em] text-[#0C1211] transition-colors duration-200 group-hover:text-[#0A5C4B] sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#434F4C] sm:text-[15px]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#E6ECE9] pt-5">
                      <p className="text-xs font-medium text-[#0A5C4B]">
                        {project.metricsLabel || project.stack.slice(0, 3).join(' · ')}
                        {project.gallery && project.gallery.length > 1
                          ? ` · ${project.gallery.length} dokumentasi`
                          : ''}
                      </p>
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE3E0] text-[#0C1211] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#0A5C4B] group-hover:bg-[#0A5C4B] group-hover:text-white"
                      >
                        <ArrowUpRight size={16} weight="regular" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </motion.div>

      <AnimatePresence>
        {selected && activeMedia && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.24 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1211]/55 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: reduce ? 0.15 : 0.34, ease: EASE_DRAWER }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-[1.75rem] border border-[#DCE3E0] bg-white shadow-[0_36px_80px_-28px_rgba(12,18,17,0.45)]"
            >
              <div className="glass glass-text sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[rgba(12,18,17,0.1)] px-6 py-4">
                <div className="relative z-10 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-xs text-[#434F4C] tabular-nums">
                  <span>
                    {selected.index} / {selected.category} · {selected.period}
                  </span>
                  {selectedIdx >= 0 && (
                    <span className="text-[#0A5C4B]">
                      Proyek {selectedIdx + 1} / {filtered.length}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup detail proyek"
                  className="tactile-press relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(12,18,17,0.14)] bg-white/70 text-[#0C1211] hover:border-[#0C1211]"
                >
                  <X size={18} weight="regular" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E6ECE9] bg-[#F1F4F3] touch-pan-y">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeMedia.src}
                    drag={!reduce && activeMediaList.length > 1 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={handleModalSwipe}
                    initial={
                      reduce
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.985, filter: 'blur(2px)' }
                    }
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={
                      reduce
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.985, filter: 'blur(2px)' }
                    }
                    transition={{ duration: reduce ? 0.1 : 0.18, ease: EASE_EXPO }}
                    className={`h-full w-full ${
                      activeMediaList.length > 1 ? 'cursor-grab active:cursor-grabbing' : ''
                    }`}
                  >
                    <img
                      src={activeMedia.src}
                      alt={activeMedia.alt}
                      width={1200}
                      height={675}
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-contain p-2 sm:p-4 select-none"
                    />
                  </motion.div>
                </AnimatePresence>
                <DocumentWatermark
                  label={selected.watermarkLabel || '© Muhammad Ramadhan · Dokumentasi Asli'}
                  dense
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6ECE9] bg-[#FAFBFA] px-6 py-3 text-xs text-[#434F4C]">
                <span>{activeMedia.caption}</span>
                {activeMediaList.length > 1 && (
                  <span className="shrink-0 font-mono text-[11px] font-medium text-[#0A5C4B] tabular-nums">
                    Foto {mediaIndex + 1} / {activeMediaList.length}
                  </span>
                )}
              </div>

              {activeMediaList.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto border-b border-[#E6ECE9] bg-white px-6 py-4">
                  {activeMediaList.map((m, i) => (
                    <button
                      key={m.src}
                      type="button"
                      onClick={() => setMediaIndex(i)}
                      aria-label={`Tampilkan dokumentasi ${i + 1}: ${m.alt}`}
                      className={`tactile-press relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-[#F4F6F5] ${
                        i === mediaIndex
                          ? 'border-[#0A5C4B]'
                          : 'border-[#DCE3E0] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={m.src}
                        alt=""
                        width={96}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#0A5C4B]">{selected.role}</p>
                <h3
                  id="modal-project-title"
                  className="mt-2 text-2xl leading-[1.16] font-bold tracking-[-0.03em] text-[#0C1211] sm:text-3xl"
                >
                  {selected.title}
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-[#434F4C]">
                  {selected.context}
                </p>

                <div className="mt-7 border-t border-[#E6ECE9] pt-6">
                  <h4 className="text-sm font-semibold text-[#0C1211]">
                    Rincian Implementasi
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#434F4C]">
                    {selected.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A5C4B]"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#F1F4F3] px-3 py-1.5 font-mono text-xs text-[#0C1211]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6ECE9] pt-6">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigateSelected(-1)}
                      className="tactile-press inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DCE3E0] px-4 text-xs font-semibold text-[#0C1211] hover:border-[#0A5C4B]"
                    >
                      <ArrowLeft size={14} aria-hidden="true" />
                      <span>Sebelumnya</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateSelected(1)}
                      className="tactile-press inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DCE3E0] px-4 text-xs font-semibold text-[#0C1211] hover:border-[#0A5C4B]"
                    >
                      <span>Berikutnya</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>

                  {selected.repoUrl && (
                    <a
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="tactile-press inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0C1211] px-5 text-xs font-semibold text-white hover:bg-[#0A5C4B]"
                    >
                      <span>Repositori GitHub</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
