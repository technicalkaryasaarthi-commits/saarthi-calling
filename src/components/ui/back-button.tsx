"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Smart back button:
 * - Header navigation is the primary way around the site, so pages reached
 *   from the Header (or by direct URL) show NO back button at all.
 * - Footer links append `?from=footer`; only then does this render a single
 *   clean "← Back to Home" that returns to `/`.
 * Login has its own always-visible Back to Home link; Forgot Password has
 * its own Back to Login Page link — neither uses this component.
 */
export function BackButton({ label = "Back to Home", href = "/", className = "" }: { label?: string; href?: string; className?: string }) {
  const search = React.useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => "",
  );

  if (new URLSearchParams(search).get("from") !== "footer") return null;

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 text-sm font-extrabold tracking-wide text-[#0F2C59] dark:text-sky-100 hover:text-[#0D9488] dark:hover:text-sky-300 transition-colors px-3 py-1.5 rounded-lg border border-transparent hover:bg-slate-100 dark:hover:bg-[#102A43] animate-toast-in ${className}`}
    >
      <ArrowLeft className="h-4 w-4" /> {label}
    </Link>
  );
}
