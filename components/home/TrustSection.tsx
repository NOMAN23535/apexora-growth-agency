import { ShieldCheck, Gem, Zap, TrendingUp, Headset } from "lucide-react";
import { STATS } from "@/lib/data";
import { Reveal } from "../Reveal";
import { Counter } from "../Counter";

const TRUST = [
  { icon: ShieldCheck, label: "International Standards" },
  { icon: Gem, label: "Premium Quality" },
  { icon: Zap, label: "Fast Delivery" },
  { icon: TrendingUp, label: "Growth Focused" },
  { icon: Headset, label: "Dedicated Support" },
];

export function TrustSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {TRUST.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 text-white/55">
                <Icon size={18} className="text-accent" />
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="glass rounded-2xl px-4 py-8 text-center">
                <Counter value={s.value} suffix={s.suffix} />
                <p className="mt-2 text-sm text-white/55">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
