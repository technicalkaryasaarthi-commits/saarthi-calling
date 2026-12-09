"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const statItems = [
  { label: "Leads Managed", value: "12.4k+" },
  { label: "Calls Connected", value: "48k+" },
  { label: "Follow-Ups Auto", value: "94%" },
  { label: "Deals Closed", value: "₹2.1Cr+" },
];

function OrbitRing({ className, delay }: { className?: string; delay: number }) {
  return (
    <motion.div
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 40 + delay, repeat: Infinity, ease: "linear" }}
      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/40 opacity-60 animate-spin ${className}`}
    />
  );
}

function Particle({ x, y, size, color, delay }: { x: string; y: string; size: string; color: string; delay: number }) {
  return (
    <motion.div
      className={`absolute rounded-full bg-${color}/60 blur-md ${size}`}
      style={{
        left: x,
        top: y,
        animationDelay: `${delay}s`,
        animation: `float ${6 + delay}s ease-in-out infinite alternate`,
      }}
    />
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* 3D Perspective Grid Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent dark:from-accent/10" />
      <div
        className="absolute inset-0 -z-10 bg-[conic-gradient(from_180deg_at_50%_50%,transparent_0%,rgba(13,148,136,0.08)_25%,transparent_50%,rgba(245,158,11,0.08)_75%,transparent_100%)]"
        style={{
          backgroundSize: "200% 200%",
          animation: "rotate-grid 20s linear infinite",
        }}
      />
      <style>
        {`
          @keyframes rotate-grid { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes float { from { transform: translateY(0); } to { transform: translateY(-20px); } }
        `}
      </style>

      {/* Rotating Orbital Rings */}
      <OrbitRing className="w-[600px] h-[600px] border-t-[#0F766E]/60 border-r-transparent" delay={0} />
      <OrbitRing className="w-[450px] h-[450px] border-l-[#F59E0B]/50 border-b-transparent" delay={5} />
      <OrbitRing className="w-[300px] h-[300px] border-[#0D9488]/40" delay={10} />

      {/* Glowing Particles */}
      <Particle x="10%" y="20%" size="w-8 h-8" color="accent" delay={0} />
      <Particle x="80%" y="30%" size="w-6 h-6" color="highlight" delay={2} />
      <Particle x="20%" y="70%" size="w-10 h-10" color="primary" delay={4} />
      <Particle x="90%" y="75%" size="w-7 h-7" color="accent" delay={1} />
      <Particle x="50%" y="10%" size="w-5 h-5" color="highlight" delay={3} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
        <div className="text-center mx-auto max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-accent uppercase tracking-wider mb-6 backdrop-blur-sm border border-primary/20">
            Live CRM Demo Available
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tight text-balance leading-[1.1]">
            India&apos;s Smartest <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-highlight to-primary">
              1-Tap Calling &amp; Lead Follow-Up CRM
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Close more deals with click-to-call dialing, automated WhatsApp follow-ups,
            and a visual deal pipeline — built for telecallers, agents, and field teams.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/demo">
              <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-emerald-500/25">
                Launch Saarthi Calling Free <span className="text-xs">→</span>
              </Button>
            </Link>
            <Link href="/features">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Interactive Demo
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-16 relative mx-auto max-w-5xl">
          <DashboardMockup />
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-border/50 pt-8">
          {statItems.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardMockup() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative w-full aspect-video rounded-2xl border border-border bg-card shadow-2xl overflow-hidden backdrop-blur"
      style={{ perspective: "1000px" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-highlight" />

      <div className="p-4 h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <div className="h-2 w-2 rounded-full bg-yellow-500 animate-pulse" style={{ animationDelay: "0.2s" }} />
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: "0.4s" }} />
          </div>
          <div className="text-xs font-mono text-muted-foreground">saarthi-calling.live</div>
        </div>

        <div className="flex-1 grid grid-cols-3 gap-3">
          <div className="col-span-2 space-y-3">
            <CallRow status="interested" name="Rajesh Verma" time="10:14 AM" />
            <CallRow status="callback" name="Priya Sharma" time="10:02 AM" />
            <CallRow status="not-reachable" name="Amit Singh" time="9:48 AM" />
            <CallRow status="site-visit" name="Neha Gupta" time="9:30 AM" />
            <CallRow status="interested" name="Vikram Joshi" time="9:15 AM" />
          </div>
          <div className="space-y-3">
            <StatTile label="Today&apos;s Calls" value="42" accent="bg-accent/10 text-accent" />
            <StatTile label="Follow-Ups" value="18" accent="bg-highlight/10 text-highlight" />
            <StatTile label="Deals Won" value="6" accent="bg-primary/10 text-primary" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 p-3 rounded-xl border border-border/50 bg-muted/30">
          <Phone className="h-4 w-4 text-accent" />
          <span className="text-xs font-medium text-foreground">+91 98765 43210</span>
          <div className="ml-auto flex items-center gap-1">
            <span className="w-px h-3 bg-muted" />
            <Button size="sm" variant="ghost" className="h-6 px-2 text-[10px]">
              Dial
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CallRow({ status, name, time }: { status: string; name: string; time: string }) {
  const statusColors: Record<string, { dot: string; text: string }> = {
    interested: { dot: "bg-green-500", text: "text-green-600 dark:text-green-400" },
    callback: { dot: "bg-yellow-500", text: "text-yellow-600 dark:text-yellow-400" },
    "not-reachable": { dot: "bg-red-500", text: "text-red-600 dark:text-red-400" },
    "site-visit": { dot: "bg-blue-500", text: "text-blue-600 dark:text-blue-400" },
  };
  const c = statusColors[status] ?? statusColors.interested;

  return (
    <div className="flex items-center justify-between gap-2 p-2 rounded-lg border border-border/50 bg-muted/30">
      <div className="flex items-center gap-2 overflow-hidden">
        <div className={`h-2 w-2 rounded-full ${c.dot}`} />
        <span className="text-xs font-medium text-foreground truncate max-w-[120px]">{name}</span>
      </div>
      <span className={`text-[10px] font-bold uppercase ${c.text}`}>{status.replace("-", " ")}</span>
      <span className="text-[10px] text-muted-foreground">{time}</span>
    </div>
  );
}

function StatTile({ label, value, accent }: { label: string; value: number | string; accent: string }) {
  return (
    <div className={`p-3 rounded-xl border border-border/50 ${accent}`}>
      <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">
        {label}
      </div>
      <div className="text-xl font-bold text-foreground">{value}</div>
    </div>
  );
}
