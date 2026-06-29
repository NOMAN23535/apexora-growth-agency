import type { Metadata } from "next";
import { Target, Eye, HeartHandshake, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ProcessSection } from "@/components/home/ProcessSection";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "About",
  description:
    "ApexOra Growth Agency's story, mission, and the team behind premium design, development, and growth work for international brands.",
};

const VALUES = [
  { icon: Target, title: "Mission", desc: "Give ambitious brands access to enterprise-grade design and engineering without enterprise overhead." },
  { icon: Eye, title: "Vision", desc: "To be the trusted growth partner for the next generation of global, category-defining brands." },
  { icon: HeartHandshake, title: "Values", desc: "Craft over shortcuts, honesty over hype, and outcomes over output." },
  { icon: ShieldCheck, title: "Standards", desc: "Every project meets international compliance, accessibility, and performance benchmarks." },
];

const TEAM = [
  { name: "Imran Vance", role: "Creative Director" },
  { name: "Hana Whitfield", role: "Head of UI/UX" },
  { name: "Owen Park", role: "Lead Engineer" },
  { name: "Layla Hassan", role: "Growth Strategist" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ApexOra"
        title="A growth partner built for ambitious, international brands"
        description="We started ApexOra to close the gap between scrappy freelance work and bloated agency retainers — premium craft, delivered like a real team."
      />

      <section className="relative pb-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <Reveal>
            <div className="glass rounded-3xl p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-white">Our Story</h2>
              <p className="mt-4 leading-relaxed text-white/60">
                ApexOra began with a simple frustration: brands in fast-moving, often regulated
                categories — supplements, peptides, e-commerce — were stuck choosing between
                generic freelancers and slow, expensive agencies. We built ApexOra to be neither:
                a focused team that moves at startup speed with enterprise-level design and
                engineering discipline. Today we work with e-commerce operators, SaaS companies,
                and Amazon sellers across more than a dozen countries, treating every brand's
                growth metrics as our own scoreboard.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative pb-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.06] to-transparent p-6">
                  <v.icon size={22} className="text-accent" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative pb-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">The Team</span>
            <h2 className="mt-3 font-display text-3xl font-bold">Meet ApexOra</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {TEAM.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <div className="glass rounded-2xl p-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-royal to-accent font-display text-lg font-bold text-white">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <h3 className="mt-4 font-display text-sm font-semibold text-white">{t.name}</h3>
                  <p className="mt-1 text-xs text-white/45">{t.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <FinalCta />
    </>
  );
}
