"use client";

import React from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { TEAM } from "@/data/seed";

export default function TeamAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Team Analytics</h1>
        <p className="text-muted-foreground">Track telecaller performance and conversion.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((member) => (
          <MemberCard key={member.id} {...member} />
        ))}
      </div>

      <div className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-bold text-foreground mb-4">Call Volume by Team Member</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TEAM}>
              <XAxis dataKey="name" />
              <YAxis />
                <Tooltip />
                <Bar dataKey="calls" fill="#0D9488" radius={[4, 4, 0, 0]} />
                <Bar dataKey="connects" fill="#0F2C59" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border/50 bg-muted/50 text-xs font-semibold text-muted-foreground uppercase">
              <th className="px-6 py-3">Member</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3 text-center">Calls</th>
              <th className="px-6 py-3 text-center">Connects</th>
              <th className="px-6 py-3 text-center">Conversion</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {TEAM.map((m) => (
              <tr key={m.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                      {m.avatar}
                    </div>
                    <div className="font-medium text-foreground">{m.name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{m.role}</td>
                <td className="px-6 py-4 text-center text-sm font-medium text-foreground">{m.calls}</td>
                <td className="px-6 py-4 text-center text-sm font-medium text-foreground">{m.connects}</td>
                <td className="px-6 py-4 text-center text-sm font-medium text-accent">{m.conversion}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MemberCard({ name, role, calls, connects, conversion, avatar }: { name: string; role: string; calls: number; connects: number; conversion: number; avatar: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
            {avatar}
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">{name}</p>
            <p className="text-xs text-muted-foreground">{role}</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <StatMini label="Calls" value={calls} />
        <StatMini label="Connects" value={connects} />
        <StatMini label="Conversion" value={conversion} suffix="%" />
      </div>
    </div>
  );
}

function StatMini({ label, value, suffix }: { label: string; value: number; suffix?: string }) {
  return (
    <div className="p-3 rounded-xl border border-border/50">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="text-xl font-bold text-foreground">{value}{suffix ?? ""}</p>
    </div>
  );
}
