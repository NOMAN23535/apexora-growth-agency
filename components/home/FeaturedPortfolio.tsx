"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { PROJECTS, Project } from "@/lib/data";
import { Reveal } from "../Reveal";

const CATS: { label: string; value: Project["category"] | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Packaging", value: "Packaging" },
  { label: "UI/UX", value: "UI/UX" },
  { label: "Development", value: "Development" },
  { label: "Marketing", value: "Marketing" },
];

export function FeaturedPortfolio() {
  const [filter, setFilter] = useState<Project["category"] | "All">("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    const base = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    return base.slice(0, 8);
  }, [filter]);

  return (
    <section className="relative py-24" id="portfolio">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Selected Work</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Featured Portfolio</h2>
          <p className="mt-4 text-white/55">Real projects, real categories, real results.</p>
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {CATS.map((c) => (
            <button
              key={c.value}
              onClick={() => setFilter(c.value)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                filter === c.value
                  ? "bg-gradient-to-r from-royal to-accent text-white shadow-glow-sm"
                  : "glass text-white/60 hover:text-white"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.button
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -6 }}
                onClick={() => setActive(project)}
                className="group relative overflow-hidden rounded-2xl glass text-left"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-80" />
                  <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur">
                    {project.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-sm font-semibold text-white">{project.title}</h3>
                  <p className="mt-1 text-xs text-accent">{project.result}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative w-full max-w-2xl overflow-hidden rounded-3xl"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white"
              >
                <X size={18} />
              </button>
              <div className="relative h-72 w-full">
                <Image src={active.image} alt={active.title} fill className="object-cover" />
              </div>
              <div className="p-7">
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">{active.category}</span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">{active.title}</h3>
                <p className="mt-1 text-sm text-white/55">Client: {active.client}</p>
                <p className="mt-4 rounded-xl bg-white/5 px-4 py-3 text-sm font-medium text-accent">
                  Result: {active.result}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {active.tech.map((t) => (
                    <span key={t} className="rounded-full bg-white/8 px-3 py-1 text-xs text-white/65">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
