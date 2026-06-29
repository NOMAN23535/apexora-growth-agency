"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-royal via-accent to-white"
    />
  );
}

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed z-[5] hidden lg:block"
      style={{
        left: pos.x - 220,
        top: pos.y - 220,
        width: 440,
        height: 440,
        background:
          "radial-gradient(circle, rgba(41,163,255,0.10) 0%, rgba(13,99,255,0.04) 45%, transparent 70%)",
        transition: "left 0.15s ease-out, top 0.15s ease-out",
      }}
    />
  );
}

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-royal/25 blur-[140px] animate-glowpulse" />
      <div className="absolute -right-40 top-1/3 h-[480px] w-[480px] rounded-full bg-accent/20 blur-[140px] animate-glowpulse" style={{ animationDelay: "1.5s" }} />
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-navy/40 blur-[160px]" />
      <div className="noise absolute inset-0" />
    </div>
  );
}
