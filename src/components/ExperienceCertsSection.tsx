import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  X,
} from '@phosphor-icons/react';
import {
  CERTIFICATIONS,
  COMMITTEES,
  EXPERIENCES,
  EXPERIENCE_GALLERY,
  type CertCategory,
  type CertificationItem,
  type ExperiencePhoto,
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

const INITIAL_CERT_LIMIT = 8;

const CERT_CATEGORIES: CertCategory[] = [
  'Semua',
  'Teknis & Mentoring',
  'Seminar & AI',
  'Bahasa & Manajemen',
  'Organisasi & Panitia',
];

export function ExperienceCertsSection() {
  const [certFilter, setCertFilter] = useState<CertCategory>('Semua');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<ExperiencePhoto | null>(null);
  const reduce = useReducedMotion();
  useLiquidGlassRefresh(`${previewCert?.id ?? ''}|${selectedPhoto?.id ?? ''}`);

  const filteredCerts =
    certFilter === 'Semua'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === certFilter);

  const visibleCerts =
    certFilter === 'Semua' && !showAllCerts
      ? filteredCerts.slice(0, INITIAL_CERT_LIMIT)
      : filteredCerts;

  const openCertById = (certId: string) => {
    const found = CERTIFICATIONS.find((c) => c.id === certId);
    if (found) setPreviewCert(found);
  };

  const prefetchCertById = (certId?: string) => {
    if (!certId) return;
    const found = CERTIFICATIONS.find((c) => c.id === certId);
    prefetchImage(found?.image);
  };

  const handlePhotoSwipe = (_: MouseEvent | PointerEvent | TouchEvent, info: PanInfo) => {
    if (info.offset.x < -48 || info.velocity.x < -300) {
      navigatePhoto(1);
    } else if (info.offset.x > 48 || info.velocity.x > 300) {
      navigatePhoto(-1);
    }
  };

  useEffect(() => {
    if (!previewCert && !selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (previewCert && e.key === 'Escape') {
        setPreviewCert(null);
      } else if (selectedPhoto) {
        if (e.key === 'Escape') {
          setSelectedPhoto(null);
        } else if (e.key === 'ArrowRight') {
          const i = EXPERIENCE_GALLERY.findIndex((p) => p.id === selectedPhoto.id);
          if (i >= 0) setSelectedPhoto(EXPERIENCE_GALLERY[(i + 1) % EXPERIENCE_GALLERY.length]);
        } else if (e.key === 'ArrowLeft') {
          const i = EXPERIENCE_GALLERY.findIndex((p) => p.id === selectedPhoto.id);
          if (i >= 0)
            setSelectedPhoto(
              EXPERIENCE_GALLERY[(i - 1 + EXPERIENCE_GALLERY.length) % EXPERIENCE_GALLERY.length]
            );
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
  }, [previewCert, selectedPhoto]);

  const navigatePhoto = (dir: -1 | 1) => {
    if (!selectedPhoto) return;
    const i = EXPERIENCE_GALLERY.findIndex((p) => p.id === selectedPhoto.id);
    if (i < 0) return;
    setSelectedPhoto(
      EXPERIENCE_GALLERY[(i + dir + EXPERIENCE_GALLERY.length) % EXPERIENCE_GALLERY.length]
    );
  };

  return (
    <section
      id="rekam-jejak"
      className="border-t border-[rgba(12,18,17,0.11)] bg-[#E7EDEA]/48 py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-2xl">
          <h2 className="text-[clamp(2rem,4.2vw,3.3rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[#0C1211]">
            Kepemimpinan, dokumentasi kegiatan, dan sertifikasi.
          </h2>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#434F4C]">
            Pengalaman memimpin organisasi kemahasiswaan, galeri dokumentasi personal,
            serta arsip sertifikat yang hanya dapat ditinjau secara langsung dengan
            watermark identitas.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#E6ECE9] border-t border-[#DCE3E0]">
              {EXPERIENCES.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.05} className="py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold tracking-[-0.02em] text-[#0C1211] sm:text-xl">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs text-[#0A5C4B] tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#434F4C]">
                    {exp.organization} · {exp.location}
                  </p>
                  <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#434F4C]">
                    {exp.description}
                  </p>
                  {(exp.credential || exp.certId) && (
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {exp.credential && (
                        <span className="font-mono text-[11px] text-[#434F4C]">
                          {exp.credential}
                        </span>
                      )}
                      {exp.certId && (
                        <button
                          type="button"
                          onClick={() => openCertById(exp.certId!)}
                          onPointerEnter={() => prefetchCertById(exp.certId)}
                          onFocus={() => prefetchCertById(exp.certId)}
                          className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0A5C4B]/30 bg-[#FAFBFA] px-3.5 text-[11px] font-semibold text-[#0A5C4B] hover:bg-[#0A5C4B] hover:text-white"
                        >
                          <Eye size={13} aria-hidden="true" />
                          <span>Lihat Sertifikat</span>
                        </button>
                      )}
                    </div>
                  )}
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.12} className="border-t border-[#DCE3E0] pt-6">
              <h3 className="text-sm font-semibold text-[#0C1211]">
                Pengalaman Kepanitiaan
              </h3>
              <ul className="mt-4 divide-y divide-[#E6ECE9]">
                {COMMITTEES.map((c) => (
                  <li
                    key={c.event}
                    className="flex flex-col gap-2 py-4 text-sm sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-[#0C1211]">{c.title}</p>
                      <p className="text-xs text-[#434F4C]">{c.event}</p>
                    </div>
                    <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-1">
                      <span className="font-mono text-xs text-[#434F4C] tabular-nums">
                        {c.period}
                      </span>
                      {c.certId && (
                        <button
                          type="button"
                          onClick={() => openCertById(c.certId!)}
                          onPointerEnter={() => prefetchCertById(c.certId)}
                          onFocus={() => prefetchCertById(c.certId)}
                          className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0A5C4B]/25 bg-white/80 px-3 text-[11px] font-semibold text-[#0A5C4B] hover:bg-[#0A5C4B] hover:text-white"
                        >
                          <Eye size={12} aria-hidden="true" />
                          <span>Lihat Sertifikat</span>
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 border-t border-[#DCE3E0] pt-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#0C1211] sm:text-3xl">
                Dokumentasi personal &amp; aktivitas pilihan.
              </h3>
              <p className="mt-2 text-sm text-[#434F4C]">
                {EXPERIENCE_GALLERY.length} foto dokumentasi personal branding, kegiatan
                organisasi, dan observasi lapangan. Klik foto untuk memperbesar.
              </p>
            </div>
            <span className="font-mono text-xs text-[#434F4C] tabular-nums">
              {EXPERIENCE_GALLERY.length} Foto Asli
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCE_GALLERY.map((photo, idx) => {
              const isWide = photo.orientation === 'landscape';
              return (
              <Reveal
                key={photo.id}
                delay={Math.min(idx * 0.04, 0.24)}
                className={isWide ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  onPointerEnter={() => prefetchImage(photo.src)}
                  onFocus={() => prefetchImage(photo.src)}
                  aria-label={`Perbesar foto ${photo.title}`}
                  className="bezel-shell plate-hover group flex h-full w-full flex-col text-left"
                >
                  <div className="bezel-core flex h-full w-full flex-col overflow-hidden">
                    <div
                      className={`relative w-full overflow-hidden bg-[#EEF1F0] ${
                        isWide ? 'aspect-[16/10]' : 'aspect-[4/5]'
                      }`}
                    >
                      <ImageReveal className="h-full w-full" delay={Math.min(idx * 0.04, 0.2)}>
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          width={isWide ? 1200 : 960}
                          height={isWide ? 750 : 1200}
                          loading="lazy"
                          decoding="async"
                          className="plate-img h-full w-full object-cover object-top"
                        />
                      </ImageReveal>
                      <DocumentWatermark label="© Muhammad Ramadhan" />
                    </div>
                    <div className="flex items-baseline justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#0C1211] group-hover:text-[#0A5C4B]">
                          {photo.title}
                        </p>
                        <p className="truncate text-xs text-[#434F4C]">{photo.event}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-[#434F4C] tabular-nums">
                        {photo.period}
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-24 border-t border-[#DCE3E0] pt-16">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#0C1211] sm:text-3xl">
                Sertifikasi, mentoring, dan pelatihan.
              </h3>
              <p className="mt-2 text-sm text-[#434F4C]">
                Seluruh {CERTIFICATIONS.length} arsip sertifikat ditampilkan dalam mode
                pratinjau terlindungi watermark (hanya lihat, tidak untuk diunduh).
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori sertifikasi"
              data-refract="1.0"
              data-refract-bezel="16"
              data-refract-blur="8"
              data-refract-dispersion="0.05"
              className="glass inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {CERT_CATEGORIES.map((cat) => {
                const isActive = certFilter === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setCertFilter(cat)}
                    className={`tactile-press relative isolate z-10 min-h-[38px] whitespace-nowrap rounded-full px-3.5 text-xs font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-white'
                        : 'text-[#434F4C] hover:bg-white/60 hover:text-[#0C1211]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cert-filter-pill"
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
            key={`${certFilter}-${showAllCerts ? 'all' : 'short'}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.12 : 0.22, ease: EASE_EXPO }}
            className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            {visibleCerts.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[rgba(12,18,17,0.08)] bg-white p-5 shadow-[0_1px_2px_rgba(12,18,17,0.04),0_8px_22px_-12px_rgba(12,18,17,0.08)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-sm leading-snug font-semibold text-[#0C1211] sm:text-[15px]">
                      {cert.title}
                    </h4>
                    <span className="shrink-0 font-mono text-xs text-[#434F4C] tabular-nums">
                      {cert.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#434F4C]">{cert.issuer}</p>
                  {cert.detail && (
                    <p className="mt-1 font-mono text-[11px] text-[#434F4C]">
                      {cert.detail}
                    </p>
                  )}
                </div>

                {cert.image && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      onPointerEnter={() => prefetchImage(cert.image)}
                      onFocus={() => prefetchImage(cert.image)}
                      className="tactile-press inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#0A5C4B]/30 bg-white px-4 text-xs font-semibold text-[#0A5C4B] hover:bg-[#0A5C4B] hover:text-white"
                    >
                      <Eye size={14} weight="regular" aria-hidden="true" />
                      <span>Lihat Sertifikat</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </motion.div>

          {certFilter === 'Semua' && filteredCerts.length > INITIAL_CERT_LIMIT && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllCerts((prev) => !prev)}
                className="tactile-press inline-flex min-h-[44px] items-center justify-center rounded-full border border-[rgba(12,18,17,0.16)] bg-white px-6 text-xs font-semibold text-[#0C1211] shadow-[0_1px_2px_rgba(12,18,17,0.04)] hover:border-[#0A5C4B] hover:text-[#0A5C4B]"
              >
                {showAllCerts
                  ? 'Tampilkan lebih ringkas'
                  : `Lihat semua ${filteredCerts.length} sertifikat`}
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Dokumentasi ${selectedPhoto.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.22 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1211]/72 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: reduce ? 0.15 : 0.28, ease: EASE_DRAWER }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92dvh] w-full max-w-4xl overflow-hidden rounded-[1.5rem] border border-[#DCE3E0] bg-white shadow-2xl"
            >
              <div className="glass glass-text flex items-center justify-between gap-4 border-b border-[rgba(12,18,17,0.1)] px-5 py-3.5">
                <div className="relative z-10 min-w-0">
                  <p className="truncate text-sm font-semibold text-[#0C1211]">
                    {selectedPhoto.title}
                  </p>
                  <p className="truncate text-xs text-[#434F4C]">
                    {selectedPhoto.event} · {selectedPhoto.period}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  aria-label="Tutup foto dokumentasi"
                  className="tactile-press flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE3E0] text-[#0C1211] hover:border-[#0C1211]"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <div className="relative flex max-h-[70dvh] items-center justify-center overflow-hidden bg-[#F1F4F3] p-3 touch-pan-y">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedPhoto.id}
                    drag={!reduce ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={handlePhotoSwipe}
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
                    className="flex cursor-grab items-center justify-center active:cursor-grabbing"
                  >
                    <img
                      src={selectedPhoto.src}
                      alt={selectedPhoto.alt}
                      width={1200}
                      height={900}
                      decoding="async"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className="max-h-[66dvh] w-auto rounded-lg object-contain select-none"
                    />
                  </motion.div>
                </AnimatePresence>
                <DocumentWatermark
                  label="© Muhammad Ramadhan · Dokumentasi Asli"
                  dense
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#E6ECE9] bg-white px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => navigatePhoto(-1)}
                  className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCE3E0] px-4 text-xs font-semibold text-[#0C1211] hover:border-[#0A5C4B]"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Sebelumnya</span>
                </button>
                <span className="font-mono text-xs text-[#434F4C] tabular-nums">
                  {EXPERIENCE_GALLERY.findIndex((p) => p.id === selectedPhoto.id) + 1} /{' '}
                  {EXPERIENCE_GALLERY.length}
                </span>
                <button
                  type="button"
                  onClick={() => navigatePhoto(1)}
                  className="tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCE3E0] px-4 text-xs font-semibold text-[#0C1211] hover:border-[#0A5C4B]"
                >
                  <span>Berikutnya</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {previewCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau ${previewCert.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.22 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1211]/68 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: reduce ? 0.15 : 0.28, ease: EASE_DRAWER }}
              onClick={(e) => e.stopPropagation()}
              onContextMenu={(e) => e.preventDefault()}
              className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.5rem] border border-[#DCE3E0] bg-white shadow-2xl select-none"
            >
              <div className="glass glass-text flex items-center justify-between gap-3 border-b border-[rgba(12,18,17,0.1)] px-5 py-3.5">
                <div className="relative z-10 min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#0C1211]">
                    {previewCert.title}
                  </p>
                  <p className="truncate text-xs text-[#434F4C]">
                    {previewCert.issuer} · Hanya pratinjau (dilindungi watermark)
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Tutup pratinjau sertifikat"
                  className="tactile-press relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE3E0] text-[#0C1211] hover:border-[#0C1211]"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div
                onContextMenu={(e) => e.preventDefault()}
                className="relative flex flex-1 items-center justify-center overflow-auto bg-[#F1F4F3] p-4"
              >
                {previewCert.image && (
                  <div
                    onContextMenu={(e) => e.preventDefault()}
                    className="relative mx-auto w-fit overflow-hidden rounded-lg bg-white shadow-sm select-none"
                  >
                    <img
                      src={previewCert.image}
                      alt={previewCert.imageAlt || previewCert.title}
                      width={1200}
                      height={848}
                      decoding="async"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className="pointer-events-none h-auto max-h-[72dvh] w-auto object-contain select-none"
                    />
                    <DocumentWatermark
                      label="© Muhammad Ramadhan · Hanya Pratinjau"
                      protectedCert
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
