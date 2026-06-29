import type { Metadata } from "next";
import { Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free consultation with ApexOra Growth Agency. Reach us by email or WhatsApp to start your design, development, or growth project.",
};

const CARDS = [
  { icon: Mail, title: "Email Us", value: "hello@apexora.agency", href: "mailto:hello@apexora.agency" },
  { icon: MessageCircle, title: "WhatsApp", value: "+1 (302) 555-0173", href: "https://wa.me/13025550173" },
  { icon: Clock, title: "Response Time", value: "Within 1 business day", href: "#" },
  { icon: MapPin, title: "Coverage", value: "Remote-first, worldwide", href: "#" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's talk about your next launch"
        description="Tell us about your brand and goals — we'll follow up with a tailored plan, no pressure, no generic pitch decks."
      />

      <section className="relative pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="space-y-4">
              {CARDS.map((c) => (
                <a
                  key={c.title}
                  href={c.href}
                  className="glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:bg-white/8"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-royal to-accent">
                    <c.icon size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-white/45">{c.title}</div>
                    <div className="text-sm font-medium text-white">{c.value}</div>
                  </div>
                </a>
              ))}

              <div className="glass overflow-hidden rounded-2xl">
                <div className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-navy via-royal/40 to-ink text-sm text-white/40">
                  Map preview — Remote-first, serving clients worldwide
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
