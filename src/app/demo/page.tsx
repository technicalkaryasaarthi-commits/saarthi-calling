"use client";

import React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { BackButton } from "@/components/ui/back-button";
import { Phone, MessageCircle, Filter, Clock, CheckCircle2, Search } from "lucide-react";

const LEADS = [
  { id: "L-1001", name: "Rajesh Verma", phone: "+91 98765 43210", status: "contacted", disposition: "callback", city: "Delhi" },
  { id: "L-1002", name: "Priya Sharma", phone: "+91 91234 56789", status: "site-visit", disposition: "site-visit-scheduled", city: "Noida" },
  { id: "L-1003", name: "Amit Singh", phone: "+91 99887 76655", status: "new", disposition: null, city: "Gurgaon" },
  { id: "L-1004", name: "Neha Gupta", phone: "+91 98111 22233", status: "negotiation", disposition: "interested", city: "Delhi" },
  { id: "L-1005", name: "Vikram Joshi", phone: "+91 97766 55443", status: "not-reachable", disposition: "not-reachable", city: "Pune" },
  { id: "L-1006", name: "Sana Malik", phone: "+91 96543 21098", status: "closed-won", disposition: "closed-won", city: "Delhi" },
];

const statusLabels: Record<string, string> = {
  new: "New Lead",
  contacted: "Contacted",
  "site-visit": "Site Visit",
  negotiation: "Negotiation",
  "closed-won": "Closed Won",
  "closed-lost": "Closed Lost",
};
const statusColors: Record<string, string> = {
  new: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  contacted: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "site-visit": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  negotiation: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  "closed-won": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  "closed-lost": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export default function DemoPage() {
  const [search] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [activeCall, setActiveCall] = React.useState<{ id: string; name: string; phone: string } | null>(null);
  const [callSeconds, setCallSeconds] = React.useState(0);
  const [callLog] = React.useState<string[]>([]);

  const filtered = LEADS.filter((l) => {
    const matchSearch = l.name.toLowerCase().includes(search.toLowerCase()) || l.phone.includes(search) || l.city.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || l.status === statusFilter;
    return matchSearch && matchStatus;
  });

  React.useEffect(() => {
    let t: NodeJS.Timeout;
    if (activeCall) {
      t = setInterval(() => setCallSeconds((s) => s + 1), 1000);
    }
    return () => clearInterval(t);
  }, [activeCall]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  const waLink = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-10 px-4 md:px-8 lg:px-12">
        <BackButton className="mb-8" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Live CRM Demo</h1>
              <p className="text-muted-foreground">Try the 1-tap dialer and follow-up engine.</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Search className="mr-2 h-4 w-4" /> Search
              </Button>
              <Button size="sm">Add Lead</Button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid gap-4 md:grid-cols-4 mb-8">
            <KPIStat label="Total Leads" value="6" icon={Phone} />
            <KPIStat label="Calls Today" value="42" icon={Clock} />
            <KPIStat label="Pending Follow-Ups" value="4" icon={MessageCircle} />
            <KPIStat label="Conversion" value="18%" icon={CheckCircle2} />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Lead List */}
            <div className="lg:col-span-2 space-y-3">
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Filter by status</span>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {["all", "new", "contacted", "site-visit", "negotiation", "closed-won"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStatusFilter(s)}
                      className={`whitespace-nowrap px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                        statusFilter === s
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border/50 text-muted-foreground hover:bg-accent/50"
                      }`}
                    >
                      {statusLabels[s]}
                    </button>
                  ))}
                </div>
              </div>
              {filtered.map((lead) => (
                <LeadCard key={lead.id} lead={lead} onCall={() => setActiveCall({ id: lead.id, name: lead.name, phone: lead.phone })} waLink={waLink(lead.phone)} />
              ))}
              {filtered.length === 0 && (
                <div className="rounded-xl border border-dashed border-border/50 bg-muted/30 p-12 text-center text-sm text-muted-foreground">
                  No leads found
                </div>
              )}
            </div>

            {/* Dialer Panel */}
            <div className="lg:col-span-1 space-y-6">
              <DialerPanel activeCall={activeCall} seconds={callSeconds} onEndCall={() => setActiveCall(null)} callLog={callLog} formatTime={formatTime} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function KPIStat({ label, value, icon: Icon }: { label: string; value: string | number; icon: React.ComponentType<React.SVGProps<SVGSVGElement>> }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="text-xl font-bold text-foreground">{value}</p>
        </div>
        <div className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center">
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </div>
  );
}

function LeadCard({ lead, onCall, waLink }: { lead: typeof LEADS[number]; onCall: () => void; waLink: string }) {
  return (
    <div className="group flex items-center justify-between gap-3 p-3 rounded-xl border border-border/50 bg-background hover:border-accent/50 transition-colors cursor-pointer">
      <div className="flex items-center gap-3 overflow-hidden">
        <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
          {lead.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{lead.name}</p>
          <p className="text-xs text-muted-foreground truncate">{lead.phone}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${statusColors[lead.status]}`}>{statusLabels[lead.status]}</span>
        <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); onCall(); }} className="h-8 w-8 p-0">
          <Phone className="h-4 w-4" />
        </Button>
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="p-1.5 text-muted-foreground hover:text-accent transition-colors" title="WhatsApp">
          <MessageCircle className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

function DialerPanel({ activeCall, seconds, onEndCall, callLog, formatTime }: { activeCall: { id: string; name: string; phone: string } | null; seconds: number; onEndCall: () => void; callLog: string[]; formatTime: (s: number) => string }) {
  if (activeCall) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent pointer-events-none" />
        <h2 className="text-lg font-bold text-foreground mb-4">Call in Progress</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Contact</span>
            <span className="font-medium text-foreground">{activeCall.name}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Number</span>
            <span className="text-sm font-mono text-foreground">{activeCall.phone}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Duration</span>
            <span className="text-2xl font-mono font-bold text-primary">{formatTime(seconds)}</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Button size="sm" variant="outline" onClick={() => { onEndCall(); }} className="w-full">Interested</Button>
            <Button size="sm" variant="outline" onClick={() => { onEndCall(); }} className="w-full">Call Back</Button>
            <Button size="sm" variant="outline" onClick={() => { onEndCall(); }} className="w-full">Not Reachable</Button>
          </div>
          <div className="mt-3">
            <a href={`https://wa.me/${activeCall.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center bg-accent text-accent-foreground text-sm font-bold py-2.5 rounded-lg hover:bg-accent/90 transition-colors">
              WhatsApp Follow-Up
            </a>
          </div>
          <div className="mt-2 space-y-1">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Call Log</p>
            {callLog.map((entry, i) => (
              <div key={i} className="text-xs text-muted-foreground truncate">{entry}</div>
            ))}
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <Button variant="destructive" onClick={onEndCall} className="w-full">End Call</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
      <h2 className="text-lg font-bold text-foreground mb-4">Quick Dialer</h2>
      <div className="space-y-4">
        <div className="relative">
          <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="+91 XXXXX XXXXX"
            className="w-full pl-9 pr-3 py-3 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-accent text-lg font-mono"
            maxLength={13}
          />
        </div>
        <Button className="w-full">Place Call</Button>
      </div>
    </div>
  );
}
