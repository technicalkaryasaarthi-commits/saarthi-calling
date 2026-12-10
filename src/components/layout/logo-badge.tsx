"use client";

import Image from "next/image";
import Link from "next/link";

export function LogoBadge({ className = "", size = 44 }: { className?: string; size?: number }) {
  return (
    <Link
      href="/"
      aria-label="Saarthi Calling — Home"
      className={`flex items-center justify-center rounded-full overflow-hidden shrink-0 shadow-md shadow-sky-900/10 ${className}`}
    >
      <Image
        src="/saarthi-calling-logo.png"
        alt="Saarthi Calling | Karya Saarthi — Your Trusted Work Companion"
        width={size}
        height={size}
        priority
        className="rounded-full object-contain"
      />
    </Link>
  );
}

/**
 * Stacked brand lockup: title on top, POWERED BY underneath with a
 * generous gap and wide tracking so the two lines never touch.
 */
export function BrandName({ className = "", align = "left" }: { className?: string; align?: "left" | "center" }) {
  const centered = align === "center";
  return (
    <span className={`flex flex-col ${centered ? "items-center text-center" : "items-start text-left"} min-w-0 ${className}`}>
      <span className="whitespace-nowrap text-base sm:text-lg font-extrabold tracking-wide leading-tight bg-gradient-to-r from-[#0F2C59] to-[#0D9488] bg-clip-text text-transparent dark:from-white dark:via-sky-100 dark:to-sky-300">
        Saarthi Calling
      </span>
      <span className="whitespace-nowrap text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.22em] leading-tight mt-1.5 text-[#0D9488] dark:text-sky-300">
        Powered by Karya Saarthi
      </span>
    </span>
  );
}
