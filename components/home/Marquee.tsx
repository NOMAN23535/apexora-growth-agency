import { MARQUEE_ITEMS } from "@/lib/data";

export function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="relative z-10 w-full overflow-hidden border-y border-white/10 glass" style={{ height: 70 }}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="group flex h-full items-center">
        <div className="flex animate-marquee items-center gap-10 whitespace-nowrap group-hover:[animation-play-state:paused]">
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-3 text-sm font-medium text-white/70">
              <span className="text-accent drop-shadow-[0_0_6px_rgba(41,163,255,0.8)]">◆</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
