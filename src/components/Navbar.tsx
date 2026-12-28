import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { EASE_DRAWER, EASE_EXPO } from './MotionPrimitives';

const NAV_ITEMS = [
  { id: 'karya', label: 'Karya' },
  { id: 'kapabilitas', label: 'Kapabilitas' },
  { id: 'rekam-jejak', label: 'Rekam Jejak' },
  { id: 'kontak', label: 'Kontak' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('beranda');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 26 });
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 26 });
  const sheenBg = useMotionTemplate`radial-gradient(240px circle at ${smoothX}% ${smoothY}%, rgba(255, 255, 255, 0.55), transparent 65%)`;

  const handleNavPointer = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !navRef.current) return;
    const rect = navRef.current.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  useEffect(() => {
    const sections = ['beranda', ...NAV_ITEMS.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    const sentinel = document.getElementById('nav-sentinel');
    const topObserver = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    if (sentinel) topObserver.observe(sentinel);

    return () => {
      observer.disconnect();
      topObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <div id="nav-sentinel" aria-hidden="true" className="pointer-events-none absolute top-0 h-16 w-px" />

      <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 flex justify-center px-4 pt-4 sm:pt-5">
        <nav
          ref={navRef}
          onPointerMove={handleNavPointer}
          aria-label="Navigasi utama"
          data-scrolled={scrolled ? 'true' : 'false'}
          data-refract="1.25"
          data-refract-bezel="18"
          data-refract-blur="7"
          data-refract-dispersion="0.07"
          className="glass glass-text pointer-events-auto relative flex h-14 w-full max-w-[820px] items-center justify-between rounded-full px-3 pl-5 transition-shadow duration-300 data-[scrolled=true]:shadow-[0_18px_44px_-14px_rgba(12,18,17,0.24)] sm:h-[58px]"
        >
          {!reduce && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
            >
              <motion.span
                className="absolute inset-0 opacity-85"
                style={{ background: sheenBg }}
              />
            </span>
          )}
          <a
            href="#beranda"
            className="relative z-10 flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-bold tracking-[-0.02em] text-[#0C1211]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0C1211] font-mono text-[11px] font-medium text-white">
              MR
            </span>
            <span>Rama</span>
          </a>

          <ul className="relative z-10 hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`relative isolate block whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                      isActive ? 'text-[#0A5C4B]' : 'text-[#434F4C] hover:text-[#0C1211]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="glass-thumb-light absolute inset-0 z-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="relative z-10 flex items-center gap-2">
            <a
              href="/docs/CV-Muhammad-Ramadhan.pdf"
              download
              className="tactile-press hidden h-9 items-center whitespace-nowrap rounded-full bg-[#0C1211] px-4 text-[13px] font-medium text-white hover:bg-[#0A5C4B] md:inline-flex"
            >
              Unduh CV
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="tactile-press relative flex h-11 w-11 items-center justify-center rounded-full text-[#0C1211] hover:bg-[#F1F4F3] md:hidden"
            >
              <span
                className={`absolute h-[1.5px] w-5 bg-[#0C1211] transition-transform duration-300 ${
                  menuOpen ? 'translate-y-0 rotate-45' : '-translate-y-1.5'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.32, 0.72, 0, 1)' }}
              />
              <span
                className={`absolute h-[1.5px] w-5 bg-[#0C1211] transition-transform duration-300 ${
                  menuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1.5'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.32, 0.72, 0, 1)' }}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.28, ease: EASE_DRAWER }}
            className="glass-sheet fixed inset-0 z-30 flex flex-col justify-between px-6 pt-28 pb-10 md:hidden"
          >
            <ul className="space-y-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  transition={{
                    duration: reduce ? 0.15 : 0.45,
                    delay: reduce ? 0 : idx * 0.05,
                    ease: EASE_EXPO,
                  }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[56px] items-center justify-between border-b border-[#DCE3E0] text-3xl font-bold tracking-[-0.03em] ${
                      activeId === item.id ? 'text-[#0A5C4B]' : 'text-[#0C1211]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs font-normal text-[#434F4C] tabular-nums">
                      0{idx + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="space-y-4">
              <a
                href="/docs/CV-Muhammad-Ramadhan.pdf"
                download
                onClick={() => setMenuOpen(false)}
                className="tactile-press flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#0C1211] text-sm font-semibold text-white"
              >
                Unduh CV (PDF)
              </a>
              <p className="text-center text-xs text-[#434F4C]">
                Surabaya, Jawa Timur · muh4rdnn@gmail.com
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
