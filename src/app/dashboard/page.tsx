"use client";

import React from "react";
import Link from "next/link";
import { Phone, Clock, Users, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FOLLOW_UPS, TEAM } from "@/data/seed";

const kpiCards = [
  { label: "Total Leads", value: "156", change: "+12%", icon: Users, tColor: "text-primary" },
  { label: "Calls Today", value: "42", change: "+8 vs yesterday", icon: Phone, tColor: "text-accent" },
  { label: "Pending Follow-Ups", value: "18", change: "3 overdue", icon: Clock, tColor: "text-highlight" },
  { label: "Pipeline Value", value: "₹2.4 Cr", change: "+24% this month", icon: DollarSign, tColor: "text-primary" },
];

export default function DashboardOverview() {
  const overdueCount = FOLLOW_UPS.filter((f) => f.status === "overdue").length;
  const pendingCount = FOLLOW_UPS.filter((f) => f.status === "pending").length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome back. Here is what happened today.</p>
        </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard/leads">
              <Button variant="outline">
                <Phone className="mr-2 h-4 w-4" /> New Call
              </Button>
            </Link>
            <Button className="shadow-lg shadow-accent/25">Add Lead</Button>
          </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card) => (
          <KPICard key={card.label} {...card} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <QuickPanel overdueCount={overdueCount} pendingCount={pendingCount} />
        </div>
        <div>
          <TeamPanel />
        </div>
      </div>
    </div>
  );
}

function KPICard({ label, value, change, icon: Icon, tColor }: { label: string; value: string; change: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; tColor: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className={`text-xs font-medium ${tColor}`}>{change}</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center">
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    </div>
  );
}

function QuickPanel({ overdueCount, pendingCount }: { overdueCount: number; pendingCount: number }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-bold text-foreground mb-4">Today&apos;s Follow-Ups</h2>
      <div className="grid gap-3 md:grid-cols-2 mb-6">
        <StatMini label="Overdue" value={overdueCount} tColor="text-red-600 dark:text-red-400" />
        <StatMini label="Pending" value={pendingCount} tColor="text-accent" />
      </div>
      <div className="space-y-3">
        {FOLLOW_UPS.slice(0, 5).map((fu) => (
          <FollowUpRow key={fu.id} {...fu} />
        ))}
      </div>
      <div className="mt-4">
        <Link
          href="/dashboard/followups"
          className="text-sm font-medium text-accent hover:underline block"
        >
          View all follow-ups →
        </Link>
      </div>
    </div>
  );
}

function StatMini({ label, value, tColor }: { label: string; value: number; tColor: string }) {
  return (
    <div className="p-3 rounded-xl border border-border/50">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={`text-xl font-bold ${tColor}`}>{value}</p>
    </div>
  );
}

function FollowUpRow({ leadName, dueAt, status, type }: { leadName: string; dueAt: string; status: string; type: string }) {
  const statusColor = status === "overdue" ? "text-red-600 dark:text-red-400" : "text-accent";
  return (
    <div className="flex items-center justify-between gap-2 p-2 rounded-lg border border-border/50 bg-muted/30 text-xs">
      <div className="flex items-center gap-2 overflow-hidden">
        <span className="text-muted-foreground">{type === "whatsapp" ? "💬" : "📞"}</span>
        <span className="font-medium text-foreground truncate max-w-[90px]">{leadName}</span>
      </div>
      <div className="flex items-center gap-1">
        <span className={`font-medium ${statusColor}`}>{status}</span>
        <span className="text-muted-foreground">{dueAt}</span>
      </div>
    </div>
  );
}

function TeamPanel() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-bold text-foreground mb-4">Team Performance</h2>
      <div className="space-y-3">
        {TEAM.map((member) => (
          <TeamRow key={member.id} {...member} />
        ))}
      </div>
    </div>
  );
}

function TeamRow({ name, role, calls, conversion, avatar }: { name: string; role: string; calls: number; conversion: number; avatar: string }) {
  return (
    <div className="flex items-center justify-between gap-3 p-2 rounded-lg border border-border/50 hover:bg-accent/30 transition-colors">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
          {avatar}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
      <div className="text-right hidden sm:block">
        <p className="text-xs font-medium text-foreground">{calls}</p>
        <p className="text-[10px] text-muted-foreground">Calls</p>
      </div>
      <div className="text-right hidden md:block">
        <p className="text-xs font-medium text-foreground">{conversion}%</p>
        <p className="text-[10px] text-muted-foreground">Conversion</p>
      </div>
    </div>
  );
}
