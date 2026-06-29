"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Layers, Globe2 } from "lucide-react";
import { MagneticButton } from "../MagneticButton";

export function Hero() {
  return (
    <section className="relative flex min-h-[100vh] items-center overflow-hidden pt-32 pb-20">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white/75"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-glowpulse" />
            Premium Design &amp; Growth Agency
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-[2.6rem] font-bold leading-[1.08] tracking-tight sm:text-6xl"
          >
            Scale Your Brand With{" "}
            <span className="text-gradient">Creative Design, Development</span> &amp; Digital Growth
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg"
          >
            ApexOra Growth Agency helps brands grow through premium design,
            development, and marketing solutions — built for international,
            high-stakes categories.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="/portfolio">
              View Portfolio <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="/contact" variant="ghost">
              Book Free Consultation
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 flex flex-wrap items-center gap-8 text-white/40"
          >
            {["Vertex Peptides", "NordPure", "Loomstack", "SynthLabs"].map((c) => (
              <span key={c} className="font-display text-sm font-semibold tracking-wide">
                {c}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="relative hidden h-[560px] lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="glass-strong absolute left-0 top-6 w-64 rounded-2xl p-4 shadow-glow animate-float"
          >
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>Revenue Growth</span>
              <TrendingUp size={14} className="text-accent" />
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-white">+212%</div>
            <div className="mt-3 flex h-12 items-end gap-1">
              {[40, 55, 35, 70, 60, 90, 100].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-royal to-accent" style={{ height: `${h}%` }} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="glass-strong absolute right-2 top-32 w-56 rounded-2xl p-4 shadow-glow animate-float"
            style={{ animationDelay: "1.2s" }}
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-royal to-accent" />
              <div>
                <div className="font-display text-sm font-semibold text-white">SaaS Dashboard</div>
                <div className="text-xs text-white/45">UI/UX Design</div>
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="h-2 w-full rounded-full bg-white/10" />
              <div className="h-2 w-3/4 rounded-full bg-white/10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="glass-strong absolute left-6 bottom-28 w-48 rounded-2xl p-4 shadow-glow animate-float"
            style={{ animationDelay: "2s" }}
          >
            <div className="aspect-square w-full rounded-xl bg-gradient-to-br from-navy via-royal to-accent" />
            <div className="mt-2 text-xs font-medium text-white/60">Supplement Packaging</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="glass-strong absolute right-0 bottom-6 w-60 rounded-2xl p-4 shadow-glow animate-float"
            style={{ animationDelay: "0.6s" }}
          >
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>Global Reach</span>
              <Globe2 size={14} className="text-accent" />
            </div>
            <div className="mt-2 font-display text-2xl font-bold text-white">38 Countries</div>
            <div className="mt-1 text-xs text-white/45">Clients served worldwide</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="glass absolute left-32 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full shadow-glow-sm animate-float"
            style={{ animationDelay: "0.3s" }}
          >
            <Layers size={18} className="text-accent" />
          </motion.div>

          <div className="absolute inset-0 -z-10 rounded-full bg-royal/30 blur-[120px]" />
        </div>
      </div>
    </section>
  );
}
