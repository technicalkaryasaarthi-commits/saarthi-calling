"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/ui/back-button";
import { motion } from "framer-motion";

export default function Pricing() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-20 px-4 md:px-8">
        <BackButton className="mb-8" />
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Simple, Transparent Pricing
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Start free. Scale as your team grows.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Starter",
                price: "₹0",
                desc: "For individual telecallers",
                features: ["Up to 50 leads", "1-tap calling", "Basic follow-ups"],
                popular: false,
              },
              {
                name: "Growth",
                price: "₹999/mo",
                desc: "For growing teams",
                features: ["Unlimited leads", "WhatsApp automation", "Team analytics", "Visit tracking"],
                popular: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                desc: "For large organizations",
                features: ["Everything in Growth", "API access", "Dedicated support", "Custom roles"],
                popular: false,
              },
            ].map((p) => (
              <motion.div
                key={p.name}
                whileHover={{ y: -8 }}
                className={`relative rounded-2xl border p-8 flex flex-col ${p.popular ? "border-accent bg-accent/5 shadow-[0_0_40px_rgba(13,148,136,0.15)]" : "border-border bg-card shadow-sm"}`}
              >
                {p.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider shadow-lg shadow-accent/40">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                <h3 className="font-bold text-foreground">{p.name}</h3>
                <p className="text-3xl font-bold text-foreground mt-2 mb-4">{p.price}</p>
                <p className="text-sm text-muted-foreground mb-8">{p.desc}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="text-sm text-muted-foreground flex items-center gap-2.5">
                      <span className="text-accent">✓</span> {f}
                    </li>
                  ))}
                </ul>
                {p.popular ? (
                  <Button className="w-full">Get Started →</Button>
                ) : (
                  <Button variant="outline" className="w-full">Choose</Button>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
