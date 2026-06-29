import { ArrowRight } from "lucide-react";
import { MagneticButton } from "../MagneticButton";
import { Reveal } from "../Reveal";

export function FinalCta() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-navy via-[#0a2868] to-royal p-12 text-center shadow-glow sm:p-20">
            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-accent/30 blur-[100px]" />
            <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-white/10 blur-[100px]" />
            <h2 className="relative font-display text-3xl font-bold sm:text-5xl">Ready To Scale Your Business?</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/70">
              Let&apos;s build something extraordinary together.
            </p>
            <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton href="/contact">
                Schedule Free Consultation <ArrowRight size={16} />
              </MagneticButton>
              <MagneticButton href="/portfolio" variant="ghost">
                View Portfolio
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
