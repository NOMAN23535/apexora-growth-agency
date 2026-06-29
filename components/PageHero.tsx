import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative pt-40 pb-16">
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/60 sm:text-lg">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
