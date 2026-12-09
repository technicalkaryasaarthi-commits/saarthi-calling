"use client";

import React from "react";
import { Phone, MessageCircle, Layout, Tag, Users, BarChart3 } from "lucide-react";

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

export function Features() {
  return (
    <section className="bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Built around your calling workflow</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything a telecaller needs — from the first dial to the closed deal — in one place.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; title: string; desc: string }) {
  return (
    <div className="group relative p-6 rounded-2xl border border-border bg-card hover:border-accent/50 transition-colors">
      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors mb-4">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}
