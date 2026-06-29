"use client";

import { useState } from "react";
import Link from "next/link";
import { Facebook, Instagram, Youtube, Linkedin, MessageCircle, Dribbble, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const SOCIALS = [
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/13025550173" },
  { icon: Dribbble, label: "Behance", href: "https://behance.net" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/10 bg-[#040f29]">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent to-transparent animate-glowpulse" />

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <div className="glass-strong mb-14 flex flex-col items-center justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:p-10">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">Stay ahead of the growth curve</h3>
            <p className="mt-1 text-sm text-white/60">Monthly insights on design, dev, and demand generation. No noise.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="flex w-full max-w-md gap-2 sm:w-auto"
          >
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-royal to-accent px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              {submitted ? "Sent ✓" : "Subscribe"} <ArrowRight size={15} />
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
              ApexOra Growth Agency is a premium design, development, and growth partner for
              e-commerce, supplement, peptide, and SaaS brands building for an international market.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">Quick Links</h4>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/55 transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">Connect</h4>
            <div className="mt-4 flex flex-wrap gap-3">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-white/70 transition-all duration-300 hover:scale-110 hover:text-white hover:shadow-glow-sm"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <p className="mt-5 text-sm text-white/55">hello@apexora.agency</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© 2026 ApexOra Growth Agency. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-white/70">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-white/70">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
