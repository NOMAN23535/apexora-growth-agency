import { Gem, TrendingUp, Zap, Headset, ShieldCheck, Layers } from "lucide-react";
import { Reveal } from "../Reveal";

const REASONS = [
  { icon: Gem, title: "Premium Quality", desc: "Every deliverable meets a standard we'd put our own name on." },
  { icon: TrendingUp, title: "Growth Focused", desc: "Design and dev decisions are made against your growth metrics." },
  { icon: Zap, title: "Fast Delivery", desc: "Structured sprints mean you see progress in days, not months." },
  { icon: Headset, title: "Dedicated Support", desc: "A real point of contact, not a ticket queue." },
  { icon: ShieldCheck, title: "International Standards", desc: "Built for global compliance, accessibility, and audiences." },
  { icon: Layers, title: "Complete Solutions", desc: "Design, development, and marketing under one roof." },
];

export function WhyChoose() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Why ApexOra</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Why Brands Choose Us</h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.06] to-transparent p-6">
                <r.icon size={22} className="text-accent" />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{r.title}</h3>
                <p className="mt-2 text-sm text-white/55">{r.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
