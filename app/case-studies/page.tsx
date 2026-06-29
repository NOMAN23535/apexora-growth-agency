import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "In-depth case studies showing how ApexOra drove measurable growth for e-commerce, supplement, and SaaS brands.",
};

const CASES = [
  {
    title: "Vertex Peptides: Rebuilding Trust Through Packaging",
    summary:
      "A full label and packaging overhaul for a peptide research brand, balancing compliance-aware layout with retail-grade polish.",
    metric: "+64% reorder rate",
    tag: "Packaging Design",
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Loomstack: A Dashboard That Cuts Onboarding in Half",
    summary:
      "We redesigned Loomstack's core SaaS dashboard around clarity and task flow, reducing time-to-first-value for new users.",
    metric: "51% faster onboarding",
    tag: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "NordPure: Compounding Organic Growth",
    summary:
      "An eight-month technical SEO and content engine that turned NordPure's blog into its largest acquisition channel.",
    metric: "+212% organic traffic",
    tag: "Digital Marketing",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Orbital Goods: A Headless Storefront Built for Speed",
    summary:
      "A Next.js and Shopify Hydrogen rebuild that prioritized Core Web Vitals without sacrificing merchandising flexibility.",
    metric: "96 Lighthouse score",
    tag: "Web Development",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="The story behind the numbers"
        description="A closer look at how design, engineering, and growth strategy compound into measurable outcomes."
      />

      <section className="relative pb-24">
        <div className="mx-auto max-w-6xl space-y-8 px-6 sm:px-8">
          {CASES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div
                className={`glass grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative h-64 w-full lg:h-full">
                  <Image src={c.image} alt={c.title} fill className="object-cover" />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <span className="text-xs font-semibold uppercase tracking-wide text-accent">{c.tag}</span>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-white">{c.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{c.summary}</p>
                  <div className="mt-5 inline-flex w-fit rounded-full bg-white/8 px-4 py-2 text-sm font-semibold text-accent">
                    {c.metric}
                  </div>
                  <Link
                    href="/portfolio"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 transition-colors hover:text-white"
                  >
                    See related work <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
