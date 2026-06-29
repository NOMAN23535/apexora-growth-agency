"use client";

import { motion } from "framer-motion";
import { PROCESS } from "@/lib/data";
import { Reveal } from "../Reveal";

export function ProcessSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">How We Work</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Our Process</h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block" />
          <div className="space-y-10 lg:space-y-0">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08}>
                <div
                  className={`relative flex flex-col items-start gap-4 lg:mb-2 lg:flex-row lg:items-center ${
                    i % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={`w-full lg:w-1/2 ${i % 2 === 1 ? "lg:pl-12 lg:text-left" : "lg:pr-12 lg:text-right"}`}>
                    <div className="glass inline-block rounded-2xl px-6 py-5">
                      <h3 className="font-display text-lg font-semibold text-white">{p.step}</h3>
                      <p className="mt-1 text-sm text-white/55">{p.desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 lg:left-1/2 lg:block lg:-translate-x-1/2">
                    <motion.div
                      whileInView={{ scale: [0.6, 1.15, 1] }}
                      viewport={{ once: true }}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-royal to-accent text-sm font-bold text-white shadow-glow-sm"
                    >
                      {i + 1}
                    </motion.div>
                  </div>
                  <div className="hidden w-1/2 lg:block" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
