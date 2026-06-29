import type { Metadata } from "next";
import { Palette, Package, LayoutTemplate, Code2, TrendingUp, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/home/FinalCta";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Graphic design, packaging design, UI/UX design, web development, and digital marketing services from ApexOra Growth Agency.",
};

const ICONS = { Palette, Package, LayoutTemplate, Code2, TrendingUp } as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Every discipline your brand needs to grow"
        description="Five connected services — design, packaging, interface, engineering, and growth — delivered as one coordinated team."
      />

      <section className="relative pb-24">
        <div className="mx-auto max-w-6xl space-y-8 px-6 sm:px-8">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon as keyof typeof ICONS];
            return (
              <Reveal key={service.slug} delay={i * 0.05}>
                <div
                  id={service.slug}
                  className="glass grid grid-cols-1 gap-8 rounded-3xl p-8 sm:p-10 lg:grid-cols-[auto_1fr]"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-royal to-accent shadow-glow-sm">
                    <Icon size={28} className="text-white" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-white">{service.title}</h2>
                    <p className="mt-2 max-w-2xl text-white/60">{service.description}</p>
                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-sm text-white/70">
                          <Check size={15} className="text-accent" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
