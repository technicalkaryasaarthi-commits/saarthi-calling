"use client";

import React from "react";
import { Phone, MessageCircle, Layout, Tag, Users, BarChart3, Upload, MousePointerClick, BellRing, Trophy, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Phone,
    title: "1-Tap Smart Calling & Call Logs",
    desc: "Click-to-call dialer with automatic call duration tracking, call disposition tags (Interested, Call Back, Site Visit Scheduled, Not Reachable), and quick voice/text notes.",
  },
  {
    icon: MessageCircle,
    title: "Zero-Miss Follow-Up Engine",
    desc: "Automated Today's Follow-Ups, Overdue, and Upcoming reminders with instant WhatsApp template message triggers.",
  },
  {
    icon: Layout,
    title: "Visual Lead & Deal Pipeline",
    desc: "Kanban & list view stages (New Lead → Contacted → Demo/Site Visit → Negotiation → Closed Won).",
  },
  {
    icon: Tag,
    title: "Property / Catalog & Client Matching",
    desc: "Tag client requirements and auto-match with available listings/services.",
  },
  {
    icon: Users,
    title: "Team & Partner Network Sync",
    desc: "Assign leads to telecallers/agents, track team call performance, and monitor conversion analytics.",
  },
  {
    icon: BarChart3,
    title: "Site & Client Visit Tracking",
    desc: "Schedule field visits, geo-verified check-ins, and track visit-to-deal conversion.",
  },
];

const workflow = [
  { n: "01", icon: Upload, title: "Import Leads", desc: "Upload or sync from your CRM in seconds." },
  { n: "02", icon: MousePointerClick, title: "One-Tap Dial", desc: "Click-to-call with auto disposition tags." },
  { n: "03", icon: BellRing, title: "Auto Follow-Up", desc: "WhatsApp reminders so no lead goes cold." },
  { n: "04", icon: Trophy, title: "Close Deals", desc: "Track the pipeline and win more business." },
];

const nodePositions = [
  "top-0 left-1/2 -translate-x-1/2",
  "right-0 top-1/2 -translate-y-1/2 translate-x-2",
  "bottom-0 left-1/2 -translate-x-1/2",
  "left-0 top-1/2 -translate-y-1/2 -translate-x-2",
];

export function Features() {
  return (
    <section className="w-full min-w-0 max-w-full overflow-x-clip bg-muted/40 dark:bg-[#0B192C]">
      <div className="w-full px-4 py-20 sm:px-8 md:py-28 lg:px-12 xl:px-16">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide text-foreground text-balance">Everything a telecaller needs</h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From the first dial to the closed deal — calling, follow-ups, and pipeline in one place.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>

        {/* Circular orbital workflow */}
        <div className="mt-24 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide text-foreground text-balance">Built around your calling workflow</h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Four steps, one loop — import, dial, follow up, close. Watch it turn below.
          </p>
        </div>

        {/* Mobile / tablet: simple 2×2 grid */}
        <div className="mt-10 grid min-w-0 grid-cols-2 gap-3 sm:gap-4 md:hidden">
          {workflow.map((s) => (
            <WorkflowCard key={s.n} step={s} />
          ))}
        </div>

        {/* Desktop: rotating circular orbital flowchart */}
        <div className="relative mx-auto mt-12 hidden aspect-square w-full max-w-[580px] md:block" aria-label="Workflow: Import Leads, One-Tap Dial, Auto Follow-Up, Close Deals">
          <div className="absolute inset-10 rounded-full border-2 border-dashed border-teal-500/40 dark:border-sky-400/35 animate-spin-slow">
            <span aria-hidden="true" className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle at 32% 30%, #ffffff 0%, #7dd3fc 38%, #0284c7 72%, #0c4a6e 100%)", boxShadow: "0 0 14px 3px rgba(56,189,248,0.55)" }} />
            <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-3.5 w-3.5 -translate-x-1/2 translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle at 32% 30%, #fff7ed 0%, #fbbf24 40%, #d97706 74%, #92400e 100%)", boxShadow: "0 0 12px 3px rgba(245,158,11,0.5)" }} />
          </div>
          <div className="absolute inset-24 rounded-full border border-amber-500/30" />
          <div className="absolute top-1/2 left-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#0F2C59] to-[#0D9488] dark:from-[#1E3A5F] dark:to-[#0D9488] text-white shadow-2xl text-center px-3">
            <Phone className="h-6 w-6 mb-1" />
            <span className="text-xs font-extrabold tracking-wide leading-tight">Saarthi Calling Loop</span>
          </div>
          {workflow.map((s, i) => (
            <div key={s.n} className={`absolute ${nodePositions[i]}`}>
              <div className="group w-44 rounded-2xl border border-slate-300/80 dark:border-[#2B4C73] bg-card p-4 shadow-xl text-left transition-transform hover:scale-105">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600/10 dark:bg-sky-400/15 text-teal-700 dark:text-sky-300 group-hover:animate-coin-spin [animation-duration:1.4s]">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-extrabold tracking-widest text-[#0D9488] dark:text-sky-300">STEP {s.n}</span>
                </div>
                <h3 className="mt-2 min-w-0 break-words font-extrabold leading-tight tracking-wide text-foreground">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </div>
          ))}
          <ArrowRight className="absolute right-[13%] top-[18%] h-5 w-5 text-teal-600 dark:text-sky-300 rotate-[35deg]" aria-hidden="true" />
          <ArrowRight className="absolute right-[13%] bottom-[18%] h-5 w-5 text-teal-600 dark:text-sky-300 rotate-[145deg]" aria-hidden="true" />
          <ArrowRight className="absolute left-[13%] bottom-[18%] h-5 w-5 text-teal-600 dark:text-sky-300 rotate-[215deg]" aria-hidden="true" />
          <ArrowRight className="absolute left-[13%] top-[18%] h-5 w-5 text-teal-600 dark:text-sky-300 rotate-[325deg]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function WorkflowCard({ step }: { step: (typeof workflow)[number] }) {
  const Icon = step.icon;
  return (
    <div className="min-w-0 rounded-2xl border border-slate-300/80 dark:border-[#2B4C73] bg-card p-3.5 shadow-sm sm:p-4">
      <span className="text-[11px] font-extrabold tracking-widest text-[#0D9488] dark:text-sky-300">STEP {step.n}</span>
      <div className="mt-2 flex min-w-0 flex-wrap items-center gap-2">
        <Icon className="h-5 w-5 text-teal-700 dark:text-sky-300" />
        <h3 className="font-extrabold tracking-wide text-foreground leading-tight">{step.title}</h3>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{step.desc}</p>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; title: string; desc: string }) {
  return (
    <div className="group relative min-w-0 rounded-2xl border border-slate-300/80 dark:border-[#2B4C73] bg-card p-5 shadow-sm sm:p-6 hover:border-[#0D9488]/60 dark:hover:border-sky-400/60 hover:-translate-y-1 hover:shadow-xl transition-all">
      <div className="w-11 h-11 rounded-xl bg-teal-600/10 dark:bg-sky-400/15 flex items-center justify-center text-teal-700 dark:text-sky-300 group-hover:bg-[#0D9488] group-hover:text-white group-hover:animate-coin-spin [animation-duration:1.4s] transition-colors mb-4">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mb-2 break-words text-lg font-extrabold tracking-wide text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}
