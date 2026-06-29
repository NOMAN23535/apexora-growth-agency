"use client";

import { motion } from "framer-motion";
import { ShoppingBag, FlaskConical, TestTube2, Boxes, Users, Cpu, Rocket, Globe } from "lucide-react";
import { INDUSTRIES } from "@/lib/data";
import { Reveal } from "../Reveal";

const ICONS = [ShoppingBag, FlaskConical, TestTube2, Boxes, Users, Cpu, Rocket, Globe];

export function IndustriesSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Who We Serve</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Industries We Serve</h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={ind.title} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -4, borderColor: "rgba(41,163,255,0.5)" }}
                  className="glass rounded-2xl border border-white/8 p-6 text-center transition-colors"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/5">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <h3 className="mt-4 font-display text-sm font-semibold text-white">{ind.title}</h3>
                  <p className="mt-1 text-xs text-white/45">{ind.note}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
