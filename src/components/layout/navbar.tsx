"use client";

import React from "react";
import Link from "next/link";
import { Menu, Phone, User, Moon, Sun } from "lucide-react";
import { LogoBadge, BrandName } from "./logo-badge";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/demo", label: "Live CRM Demo" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl shadow-sm dark:border-slate-800 dark:bg-[#0B1426]/95">
      <div className="flex items-center justify-between px-4 py-3 md:px-8 md:py-4">
        <div className="flex items-center gap-4">
          <LogoBadge size={36} />
          <BrandName className="hidden sm:block" />
        </div>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#0F2C59] dark:text-slate-300 hover:text-[#0D9488] dark:hover:text-amber-400 transition-colors relative group"
            >
              <span className="relative">
                {link.label}
                <span className="absolute -bottom-[2px] left-0 right-0 h-[2px] bg-[#0D9488] dark:bg-amber-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </span>
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle className="hidden sm:flex" />
          <Link href="/login">
            <Button size="sm" className="flex items-center gap-1.5 border-2 border-[#0F2C59] text-[#0F2C59] hover:bg-[#0F2C59] hover:text-white dark:border-amber-400/70 dark:text-amber-300 dark:hover:bg-amber-400 dark:hover:text-slate-950 font-semibold px-4 py-2 rounded-xl transition-all">
              <User className="h-4 w-4" /> Login
            </Button>
          </Link>
          <Link href="/demo">
            <Button size="sm" className="flex items-center gap-1.5 bg-gradient-to-r from-[#F59E0B] via-[#F97316] to-[#EA580C] hover:from-[#0D9488] hover:to-[#0F2C59] text-white font-bold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all">
              Start Free <span className="text-xs">→</span>
            </Button>
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-[#0F2C59] dark:text-slate-300 hover:bg-accent dark:hover:bg-[#1E293B] rounded-md"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0B1426]">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block text-sm font-medium ${'text-[#0F2C59] dark:text-slate-300'} hover:text-[#0D9488] dark:hover:text-amber-400 px-3 py-2.5 rounded-md`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 mt-2">
              <ThemeToggle className="w-full justify-start py-2 px-3" />
              <div className="flex items-center gap-2 px-3 py-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground dark:text-slate-400">support@karyasaarthi.com</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function ThemeToggle({ className }: { className?: string }) {
  const stored = typeof window !== "undefined" ? (localStorage.getItem("saarthi-theme") as "light" | "dark" | null) : null;
  const system = typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const [theme, setTheme] = React.useState<"light" | "dark">(stored ?? system);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("saarthi-theme", theme);
  }, [theme]);

  const toggle = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={`inline-flex items-center justify-center rounded-md p-2 transition-colors ${className} ${theme === "light" ? "text-[#0F2C59] hover:bg-slate-100" : "text-slate-300 dark:text-white hover:bg-[#1E293B]"}`}
    >
      {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
    </button>
  );
}
