import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileArrowDown,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolio';
import { EASE_EXPO, MagneticWrap, Reveal } from './MotionPrimitives';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const links = [
    {
      label: 'GitHub',
      value: PROFILE.githubLabel,
      href: PROFILE.githubUrl,
      icon: GithubLogo,
    },
    {
      label: 'LinkedIn',
      value: 'Muhammad Ramadhan',
      href: PROFILE.linkedinUrl,
      icon: LinkedinLogo,
    },
    {
      label: 'WhatsApp',
      value: PROFILE.phone,
      href: PROFILE.whatsappUrl,
      icon: WhatsappLogo,
    },
    {
      label: 'Instagram',
      value: PROFILE.instagramLabel,
      href: PROFILE.instagramUrl,
      icon: InstagramLogo,
    },
  ];

  return (
    <footer
      id="kontak"
      className="border-t border-[rgba(12,18,17,0.1)] bg-[#DCE4E1]/58 pt-24 pb-12 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.04em] text-[#0C1211]">
              Mari berdiskusi tentang{' '}
              <span className="italic font-semibold text-[#0A5C4B]">sistem</span> atau
              kolaborasi berikutnya.
            </h2>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[#434F4C]">
              Terbuka untuk kesempatan magang industri, pengembangan aplikasi web
              produksi, rekayasa backend, maupun kolaborasi riset sistem informasi.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <MagneticWrap>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group tactile-press inline-flex min-h-[54px] items-center gap-4 whitespace-nowrap rounded-full bg-[#0C1211] py-1.5 pr-1.5 pl-6 text-sm font-semibold text-white hover:bg-[#0A5C4B]"
                >
                  <span>Kirim Email</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/14 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </a>
              </MagneticWrap>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Salin alamat email Muhammad Ramadhan"
                data-refract="1.15"
                data-refract-bezel="18"
                data-refract-blur="5"
                data-refract-dispersion="0.06"
                className="glass tactile-press inline-flex min-h-[54px] min-w-[200px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-5 text-sm font-semibold text-[#0C1211] hover:text-[#0A5C4B]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={
                        reduce
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.96, filter: 'blur(2px)' }
                      }
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={
                        reduce
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.96, filter: 'blur(2px)' }
                      }
                      transition={{ duration: reduce ? 0.1 : 0.16, ease: EASE_EXPO }}
                      className="relative z-10 inline-flex items-center gap-2.5"
                    >
                      <Check size={17} weight="bold" className="text-[#0A5C4B]" aria-hidden="true" />
                      <span>Email Tersalin</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={
                        reduce
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.96, filter: 'blur(2px)' }
                      }
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={
                        reduce
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.96, filter: 'blur(2px)' }
                      }
                      transition={{ duration: reduce ? 0.1 : 0.16, ease: EASE_EXPO }}
                      className="relative z-10 inline-flex items-center gap-2.5"
                    >
                      <Copy size={17} weight="regular" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="bezel-shell">
              <div className="bezel-core p-6 sm:p-7">
                <ul className="divide-y divide-[#E6ECE9]">
                  {links.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex min-h-[52px] items-center justify-between gap-4 py-2 text-sm transition-colors hover:text-[#0A5C4B]"
                        >
                          <span className="flex items-center gap-3 font-medium text-[#0C1211] group-hover:text-[#0A5C4B]">
                            <Icon size={18} weight="regular" aria-hidden="true" />
                            <span>{item.label}</span>
                          </span>
                          <span className="flex items-center gap-2 text-xs text-[#434F4C]">
                            <span>{item.value}</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#E6ECE9] pt-5 sm:grid-cols-2">
                  <a
                    href={PROFILE.cvPdfUrl}
                    download
                    className="tactile-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#F1F4F3] px-4 text-xs font-semibold text-[#0C1211] hover:bg-[#0A5C4B] hover:text-white"
                  >
                    <FileArrowDown size={16} aria-hidden="true" />
                    <span>Unduh CV</span>
                  </a>
                  <a
                    href={PROFILE.portfolioPdfUrl}
                    download
                    className="tactile-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#F1F4F3] px-4 text-xs font-semibold text-[#0C1211] hover:bg-[#0A5C4B] hover:text-white"
                  >
                    <FileArrowDown size={16} aria-hidden="true" />
                    <span>Portofolio PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#DCE3E0] pt-8 text-xs text-[#434F4C] sm:flex-row sm:items-center">
          <p>© 2026 {PROFILE.fullName}. {PROFILE.location}.</p>
          <a
            href="#beranda"
            className="font-medium text-[#0C1211] transition-colors hover:text-[#0A5C4B]"
          >
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
