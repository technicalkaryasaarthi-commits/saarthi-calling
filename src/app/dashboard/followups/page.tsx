"use client";

import React from "react";
import { Clock, Phone, MessageCircle, MapPin, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FOLLOW_UPS, LEADS } from "@/data/seed";

type Tab = "today" | "overdue" | "upcoming";

const tabs: { id: Tab; label: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>> }[] = [
  { id: "today", label: "Today", icon: Clock },
  { id: "overdue", label: "Overdue", icon: X },
  { id: "upcoming", label: "Upcoming", icon: MapPin },
];

export default function FollowUps() {
  const [tab, setTab] = React.useState<Tab>("today");

  const filtered = FOLLOW_UPS.filter((fu) => {
    if (tab === "overdue") return fu.status === "overdue";
    if (tab === "upcoming") return fu.status === "pending";
    return fu.status === "pending";
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Follow-Ups</h1>
          <p className="text-muted-foreground">Never miss a lead. Automated reminders with WhatsApp triggers.</p>
        </div>
        <Button className="shadow-lg shadow-accent/25">Log Follow-Up</Button>
      </div>

      <div className="flex gap-2 rounded-xl border border-border bg-background p-1">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border/50 bg-muted/50 text-xs font-semibold text-muted-foreground uppercase">
              <th className="px-6 py-3">Lead</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Due</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {filtered.map((fu) => {
              const lead = LEADS.find((l) => l.id === fu.leadId);
              return (
                <tr key={fu.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-foreground">{fu.leadName}</div>
                    <div className="text-xs text-muted-foreground">{lead?.phone ?? fu.phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1 text-xs">
                      {fu.type === "whatsapp" ? <MessageCircle className="h-3 w-3" /> : <Phone className="h-3 w-3" />}
                      {fu.type === "visit" ? "Visit" : fu.type === "whatsapp" ? "WhatsApp" : "Call"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{fu.dueAt}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                      fu.status === "overdue"
                        ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                        : "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                    }`}>
                      {fu.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button size="sm" variant="outline" className="w-full">
                      Mark {fu.status === "done" ? "Pending" : "Done"}
                    </Button>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                  No follow-ups {tab === "overdue" ? "overdue" : tab === "upcoming" ? "upcoming" : "for today"}.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
