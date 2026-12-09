"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/ui/back-button";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-20 px-4 md:px-8">
        <BackButton className="mb-8" />
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Get in Touch
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have questions about Saarthi Calling? Reach out to our team.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <h3 className="text-lg font-bold text-foreground mb-6">Contact Details</h3>
              <div className="space-y-6">
                <ContactInfo icon={<Mail className="h-5 w-5 text-accent" />} label="Email" value="support@karyasaarthi.com" href="mailto:support@karyasaarthi.com" />
                <ContactInfo icon={<Phone className="h-5 w-5 text-accent" />} label="Phone" value="+91 98765 43210" href="tel:+919876543210" />
                <ContactInfo icon={<MapPin className="h-5 w-5 text-accent" />} label="Office" value="Karya Saarthi HQ, Delhi, India" />
              </div>
            </div>
            <form className="space-y-4 rounded-2xl border border-border bg-card p-8 shadow-sm" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <h3 className="text-lg font-bold text-foreground mb-6">Send us a message</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Name</label>
                  <input className="w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-1 focus:ring-accent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                  <input type="email" className="w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-1 focus:ring-accent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Message</label>
                  <textarea className="w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-1 focus:ring-accent" rows={4} />
                </div>
                <Button type="submit" className="w-full">
                  {submitted ? <><CheckCircle2 className="mr-2 h-4 w-4" /> Message Sent</> : <>Send Message →</>}
                </Button>
              </div>
              {submitted && (
                <div className="mt-4 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/30">
                  <p className="text-sm text-green-700 dark:text-green-400 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" /> Thank you! We&apos;ll get back to you soon.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

import React from "react";

function ContactInfo({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const Comp = href ? "a" : "div";
  return (
    <Comp
      href={href}
      className="flex items-center gap-3 p-3 rounded-lg border border-border/50 hover:bg-accent/50 transition-colors"
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
    >
      <span className="shrink-0">{icon}</span>
      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="text-sm text-foreground">{value}</p>
      </div>
    </Comp>
  );
}
