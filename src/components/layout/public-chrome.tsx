"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./navbar";
import { Footer } from "./footer";

/**
 * Global public shell: ONE fixed Header + ONE Footer shared by every
 * public route (Home, Features, Pricing, Demo, Contact, Login,
 * Forgot Password, About, Privacy, Terms). The header is sticky
 * (top-0, z-50) so it stays visible while scrolling in both
 * directions; the footer is a normal flow element (never fixed) —
 * pinned to the viewport bottom on short pages via the flex column
 * + flex-1 page content, and placed after the content on long pages.
 * Dashboard routes keep their own DashboardLayout (sidebar app
 * shell) and are intentionally excluded from the public chrome.
 *
 * Responsiveness: the shell is min-w-0 / max-w-full (never
 * overflow-hidden, which would break sticky children) so no public
 * route can push horizontal overflow; page-level flex/grid children
 * shrink with min-w-0 instead of clipping at 320-414px widths.
 */
export function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith("/dashboard")) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen w-full min-w-0 max-w-full flex-col bg-background">
      <Navbar />
      {/* Navbar + Footer render on every public route, including Login / Sign In / Start Free */}
      <div className="h-16" />
      {children}
      <Footer />
    </div>
  );
}
