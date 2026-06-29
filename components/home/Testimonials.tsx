"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { Reveal } from "../Reveal";

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);

  const current = TESTIMONIALS[index];

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Client Voices</span>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">What Our Clients Say</h2>
        </Reveal>

        <div className="relative mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="glass-strong rounded-3xl p-8 text-center sm:p-12"
            >
              <Quote className="mx-auto text-accent" size={32} />
              <p className="mt-5 text-lg leading-relaxed text-white/85 sm:text-xl">{current.quote}</p>
              <div className="mt-6 flex justify-center gap-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <div className="mt-4 flex items-center justify-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-royal to-accent font-display text-sm font-bold text-white">
                  {current.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="text-left">
                  <div className="font-display text-sm font-semibold text-white">{current.name}</div>
                  <div className="text-xs text-white/45">{current.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-white/70 hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${i === index ? "w-7 bg-accent" : "w-2 bg-white/20"}`}
                />
              ))}
            </div>
            <button
              onClick={() => setIndex((i) => (i + 1) % TESTIMONIALS.length)}
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-white/70 hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
