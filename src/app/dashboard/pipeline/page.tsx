"use client";

import React from "react";
import { Plus, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEAL_STAGES, LEADS } from "@/data/seed";

const stageColors: Record<string, string> = {
  new: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  contacted: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "site-visit": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  negotiation: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  "closed-won": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

export default function Pipeline() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Deals Pipeline</h1>
          <p className="text-muted-foreground">Kanban view of leads across deal stages.</p>
        </div>
        <Button variant="outline">Change View</Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:flex-nowrap overflow-x-auto pb-4">
        {DEAL_STAGES.map((stage) => (
          <KanbanColumn key={stage.id} stage={stage} />
        ))}
        <AddColumn />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {LEADS.length} total leads across {DEAL_STAGES.length} stages
        </div>
        <div className="flex gap-2 text-sm text-muted-foreground">
          {DEAL_STAGES.map((s) => (
            <span key={s.id} className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium border ${stageColors[s.id]}`}>
              <span className="w-2 h-2 rounded-full bg-current opacity-60" />
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function KanbanColumn({ stage }: { stage: typeof DEAL_STAGES[number] }) {
  return (
    <div className="flex-none w-72 flex flex-col gap-2">
      <div className="flex items-center justify-between px-3 py-2 rounded-xl border border-border/50 mb-1">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${stageColors[stage.id]}`}>
            {stage.name}
          </span>
          <span className="text-xs font-medium text-muted-foreground">{stage.leads.length}</span>
        </div>
      </div>
      <div className="flex-1 min-h-[300px] bg-muted/30 rounded-xl p-2 space-y-2 overflow-y-auto" role="listbox" aria-label={stage.name}>
        {stage.leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} />
        ))}
        {stage.leads.length === 0 && (
          <div className="py-4 text-center text-xs text-muted-foreground">Empty</div>
        )}
      </div>
    </div>
  );
}

function LeadCard({ lead }: { lead: typeof LEADS[number] }) {
  return (
    <div className="p-3 rounded-lg border border-border bg-card shadow-sm cursor-pointer hover:shadow-md transition-shadow group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold text-muted-foreground uppercase">{lead.id}</span>
        <ChevronRight className="h-3 w-3 text-muted-foreground group-hover:text-accent" />
      </div>
      <p className="text-sm font-medium text-foreground mb-1">{lead.name}</p>
      <p className="text-xs text-muted-foreground mb-3">{lead.phone}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-accent">₹{(lead.value / 100000).toFixed(1)}L</span>
        <span className="text-xs text-muted-foreground">{lead.city}</span>
      </div>
    </div>
  );
}

function AddColumn() {
  return (
    <div className="flex-none w-72 flex flex-col">
      <div className="flex items-center justify-center h-12 rounded-xl border-2 border-dashed border-border/50 bg-muted/50 hover:border-accent transition-colors cursor-pointer">
        <Plus className="h-4 w-4 text-muted-foreground" />
        <span className="ml-1 text-xs font-medium text-muted-foreground">Add Stage</span>
      </div>
    </div>
  );
}
