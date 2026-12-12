"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/ui/back-button";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

type Billing = "monthly" | "annual";

const PLANS = [
  {
    name: "Starter",
    tagline: "For individual telecallers",
    monthly: "₹0",
    annual: "₹0",
    period: "forever free",
    features: ["Up to 50 leads", "1-tap calling", "Basic follow-ups", "Call disposition tags"],
    popular: false,
    cta: "Start Free",
    href: "/login?mode=demo",
  },
  {
    name: "Growth",
    tagline: "For growing teams",
    monthly: "₹999",
    annual: "₹799",
    period: "/ month",
    features: ["Unlimited leads", "WhatsApp automation", "Team analytics", "Visit tracking", "Pipeline management"],
    popular: true,
    cta: "Get Started",
    href: "/login?mode=demo",
  },
  {
    name: "Enterprise",
    tagline: "For large organizations",
    monthly: "Custom",
    annual: "Custom",
    period: "tailored quote",
    features: ["Everything in Growth", "API access", "Dedicated support", "Custom roles & permissions"],
    popular: false,
    cta: "Talk to Sales",
    href: "/contact",
  },
];

export default function Pricing() {
  const [billing, setBilling] = React.useState<Billing>("monthly");

  return (
    <div className="flex flex-1 w-full min-w-0 max-w-full flex-col bg-background">
      <main className="w-full max-w-full min-w-0 flex-1 px-3 py-12 sm:px-6 sm:py-16 lg:px-12 xl:px-16">
        <BackButton className="mb-8" />
        <div className="w-full min-w-0 max-w-full">
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide text-foreground text-balance">
              Simple, Transparent Pricing
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Start free. Scale as your team grows. No hidden charges, ever.
            </p>
          </div>

          {/* Monthly / Annual toggle */}
          <div className="mb-12 flex justify-center">
            <div className="relative inline-flex rounded-full border-2 border-slate-300 dark:border-[#2B4C73] bg-card p-1 shadow-sm" role="tablist" aria-label="Billing period">
              {(["monthly", "annual"] as Billing[]).map((b) => (
                <button
                  key={b}
                  role="tab"
                  aria-selected={billing === b}
                  onClick={() => setBilling(b)}
                  className={`relative z-10 rounded-full px-5 py-2 text-sm font-extrabold tracking-wide capitalize transition-colors ${
                    billing === b ? "text-white dark:text-[#0B192C]" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {billing === b && (
                    <motion.span
                      layoutId="billing-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-[#0F2C59] dark:bg-sky-400"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  {b}
                  {b === "annual" && <span className={`ml-1.5 text-[11px] font-extrabold ${billing === "annual" ? "text-amber-300 dark:text-amber-700" : "text-amber-600 dark:text-amber-400"}`}>−20%</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="perspective-1000 grid min-w-0 grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
            {PLANS.map((p) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ rotateX: -4, rotateY: 5, y: -8, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`group preserve-3d relative flex min-w-0 flex-col rounded-3xl border-2 p-5 sm:p-8 ${
                  p.popular
                    ? "border-[#0D9488] dark:border-sky-400 bg-card shadow-[0_24px_60px_-20px_rgba(13,148,136,0.45)] dark:shadow-[0_24px_60px_-20px_rgba(56,189,248,0.4)]"
                    : "border-slate-300/80 dark:border-[#2B4C73] bg-card shadow-sm"
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-lg">
                    <Sparkles className="h-3.5 w-3.5" /> Most Popular
                  </span>
                )}
                <h2 className="text-lg font-extrabold tracking-wide text-foreground">{p.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                <div className="mt-5 flex min-w-0 flex-wrap items-end gap-1.5">
                  <span className="min-w-0 break-words text-4xl font-black tracking-wide text-foreground sm:text-5xl">{billing === "monthly" ? p.monthly : p.annual}</span>
                  <span className="shrink-0 whitespace-nowrap pb-1.5 text-sm font-bold text-muted-foreground">{p.period}</span>
                </div>
                {p.name === "Growth" && billing === "annual" && (
                  <p className="mt-1 text-xs font-bold text-[#0D9488] dark:text-sky-300">Billed annually · save ₹2,400/year</p>
                )}
                <ul className="mt-7 mb-8 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-600/10 dark:bg-sky-400/15 text-teal-700 dark:text-sky-300 group-hover:animate-coin-spin [animation-duration:1.2s]">
                        <Check className="h-3 w-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={p.href} className="block">
                  {p.popular ? (
                    <Button className="w-full py-3 font-extrabold tracking-wide">{p.cta} →</Button>
                  ) : (
                    <Button variant="outline" className="w-full py-3 font-extrabold tracking-wide border-2">
                      {p.cta}
                    </Button>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-muted-foreground">
            Prices in INR, exclusive of GST. Annual plan on Growth = ₹799/month billed once a year (₹9,588/year).
          </p>
        </div>
      </main>
    </div>
  );
}
