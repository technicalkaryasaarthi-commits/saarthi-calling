"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Clock,
  Home,
  Briefcase,
  BarChart3,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { LogoBadge } from "./logo-badge";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard Overview", icon: Home },
  { href: "/dashboard/leads", label: "1-Tap Dialer & Leads", icon: Phone },
  { href: "/dashboard/followups", label: "Follow-Ups", icon: Clock },
  { href: "/dashboard/visits", label: "Meetings / Visits", icon: Briefcase },
  { href: "/dashboard/pipeline", label: "Deals Pipeline", icon: KanbanIcon },
  { href: "/dashboard/team", label: "Team Analytics", icon: BarChart3 },
];

function KanbanIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  );
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border transition-all duration-300",
        collapsed ? "translate-x-[-100%]" : "translate-x-0",
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <LogoBadge size={34} className="hidden sm:block" />
            <span className={cn("font-bold text-foreground", collapsed ? "hidden" : "block")}>
              Saarthi Calling
            </span>
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 text-muted-foreground hover:text-accent rounded-md"
            aria-label="Toggle sidebar"
          >
            {collapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="18" y1="18" x2="6" y2="6" />
              </svg>
            )}
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <Icon className={cn("h-5 w-5", active && "text-primary-foreground")} />
                <span className={cn(collapsed ? "hidden" : "block")}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-border">
          <div className="flex items-center gap-3 p-2 rounded-lg border border-border/50 hover:bg-accent/50 transition-colors">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
              DS
            </div>
            <div className="flex flex-col min-w-0">
              <span className={cn("text-sm font-semibold text-foreground", collapsed ? "hidden" : "block")}>
                Demo User
              </span>
              <span className="text-xs text-muted-foreground">saarthi.demo@example.com</span>
            </div>
          </div>
          <Link
            href="/login"
            className="mt-3 block w-full text-center text-sm font-medium text-destructive hover:bg-destructive/50 rounded-lg px-3 py-2 transition-colors"
          >
            <LogOut className="h-4 w-4 mr-2" /> Sign out
          </Link>
        </div>
      </div>
    </aside>
  );
}
