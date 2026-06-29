"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong flex flex-col items-center justify-center rounded-3xl p-12 text-center"
      >
        <CheckCircle2 size={40} className="text-accent" />
        <h3 className="mt-4 font-display text-xl font-semibold text-white">Message sent</h3>
        <p className="mt-2 text-sm text-white/55">We'll get back to you within one business day.</p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="glass-strong space-y-5 rounded-3xl p-8 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="text-xs font-medium text-white/50">Full Name</label>
          <input
            required
            type="text"
            placeholder="Jane Doe"
            className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-accent"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-white/50">Email Address</label>
          <input
            required
            type="email"
            placeholder="jane@company.com"
            className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-accent"
          />
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-white/50">Company</label>
        <input
          type="text"
          placeholder="Your company"
          className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-accent"
        />
      </div>
      <div>
        <label className="text-xs font-medium text-white/50">Service Interested In</label>
        <select className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-accent">
          <option className="bg-ink">Graphic Design</option>
          <option className="bg-ink">Packaging Design</option>
          <option className="bg-ink">UI/UX Design</option>
          <option className="bg-ink">Web Development</option>
          <option className="bg-ink">Digital Marketing</option>
          <option className="bg-ink">Not sure yet</option>
        </select>
      </div>
      <div>
        <label className="text-xs font-medium text-white/50">Project Details</label>
        <textarea
          required
          rows={4}
          placeholder="Tell us about your brand and goals..."
          className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-accent"
        />
      </div>
      <button
        type="submit"
        className="magnetic-btn flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-royal to-accent py-3.5 text-sm font-semibold text-white shadow-glow-sm transition-transform hover:scale-[1.02]"
      >
        Send Message <ArrowRight size={16} />
      </button>
    </form>
  );
}
