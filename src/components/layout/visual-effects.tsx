"use client";

import React from "react";
import { motion } from "framer-motion";

function OrbitRing({
  className,
  delay,
  duration,
  pearl,
}: {
  className?: string;
  delay: number;
  duration: number;
  pearl?: "sky" | "amber" | "teal";
}) {
  const pearlStyles: Record<NonNullable<typeof pearl>, { bg: string; shadow: string }> = {
    sky: {
      bg: "radial-gradient(circle at 32% 30%, #ffffff 0%, #7dd3fc 38%, #0284c7 72%, #0c4a6e 100%)",
      shadow: "0 0 14px 3px rgba(56,189,248,0.55)",
    },
    amber: {
      bg: "radial-gradient(circle at 32% 30%, #fff7ed 0%, #fbbf24 40%, #d97706 74%, #92400e 100%)",
      shadow: "0 0 14px 3px rgba(245,158,11,0.5)",
    },
    teal: {
      bg: "radial-gradient(circle at 32% 30%, #f0fdfa 0%, #5eead4 38%, #0d9488 72%, #134e4a 100%)",
      shadow: "0 0 14px 3px rgba(20,184,166,0.5)",
    },
  };
  return (
    <motion.div
      animate={{ rotate: [0, 360] }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0D9488]/40 ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {pearl && (
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: pearlStyles[pearl].bg, boxShadow: pearlStyles[pearl].shadow }}
        />
      )}
    </motion.div>
  );
}

function Particle({ x, y, size, color, delay }: { x: string; y: string; size: string; color: string; delay: number }) {
  const colors: Record<string, string> = {
    accent: "bg-teal-500/40",
    highlight: "bg-amber-500/40",
    primary: "bg-sky-500/35",
  };
  return (
    <motion.div
      className={`absolute rounded-full blur-md ${colors[color] ?? colors.accent} ${size} animate-pulse-glow`}
      style={{
        left: x,
        top: y,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

export function VisualEffects() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      {/* 3D Perspective Grid Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,var(--tw-gradient-stops))] from-[#0D9488]/5 via-transparent to-transparent dark:from-[#0D9488]/10" />
      <div
        className="absolute inset-0 -z-10 bg-[conic-gradient(from_180deg_at_50%_50%,transparent_0%,rgba(13,148,136,0.06)_25%,transparent_50%,rgba(245,158,11,0.06)_75%,transparent_100%)] animate-rotate-grid"
        style={{ backgroundSize: "200% 200%" }}
      />

      {/* Rotating Orbital Rings — sized in viewport-relative units so they
          stay crisp on phones and never trigger horizontal scroll. */}
      <OrbitRing className="h-[min(700px,150vw)] w-[min(700px,150vw)] border-t-[#0F766E]/50 border-r-transparent" delay={0} duration={45} pearl="sky" />
      <OrbitRing className="h-[min(520px,115vw)] w-[min(520px,115vw)] border-l-[#F59E0B]/50 border-b-transparent" delay={8} duration={38} pearl="amber" />
      <OrbitRing className="h-[min(340px,80vw)] w-[min(340px,80vw)] border-[#0D9488]/40" delay={15} duration={32} pearl="teal" />

      {/* Glowing Particles */}
      <Particle x="10%" y="20%" size="w-10 h-10" color="accent" delay={0} />
      <Particle x="80%" y="30%" size="w-8 h-8" color="highlight" delay={2} />
      <Particle x="20%" y="70%" size="w-12 h-12" color="primary" delay={4} />
      <Particle x="90%" y="75%" size="w-9 h-9" color="accent" delay={6} />
      <Particle x="50%" y="10%" size="w-7 h-7" color="highlight" delay={8} />
      <Particle x="10%" y="85%" size="w-6 h-6" color="primary" delay={10} />
      <Particle x="85%" y="15%" size="w-11 h-11" color="highlight" delay={12} />
    </div>
  );
}
