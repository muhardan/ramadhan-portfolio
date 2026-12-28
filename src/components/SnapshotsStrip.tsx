import { PROFILE } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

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
            <span className="tabular-nums text-2xl font-bold tracking-[-0.03em] text-[#0C1211] sm:text-3xl">
              {item.value}
            </span>
            <span className="text-xs leading-relaxed text-[#434F4C] sm:text-[13px]">
              {item.label}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
