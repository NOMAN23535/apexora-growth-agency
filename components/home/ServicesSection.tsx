"use client";

import { motion } from "framer-motion";
import { Palette, Package, LayoutTemplate, Code2, TrendingUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SERVICES } from "@/lib/data";
import { Reveal } from "../Reveal";

const ICONS = { Palette, Package, LayoutTemplate, Code2, TrendingUp } as const;

export function ServicesSection() {
  return (
    <section className="relative py-24" id="services">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">What We Do</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Five disciplines. <span className="text-gradient">One growth engine.</span>
          </h2>
          <p className="mt-4 text-white/55">
            From the first pixel to the final conversion, every service ties back to one goal — your growth.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon as keyof typeof ICONS];
            return (
              <Reveal key={service.slug} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative h-full overflow-hidden rounded-3xl glass p-7 transition-shadow hover:shadow-glow"
                >
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-royal/20 blur-3xl transition-all duration-500 group-hover:bg-accent/30" />
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-royal to-accent shadow-glow-sm">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{service.short}</p>
                  <ul className="mt-4 space-y-1.5">
                    {service.items.slice(0, 3).map((item) => (
                      <li key={item} className="text-xs text-white/40">• {item}</li>
                    ))}
                  </ul>
                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-transform group-hover:translate-x-1"
                  >
                    Explore <ArrowUpRight size={15} />
                  </Link>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
