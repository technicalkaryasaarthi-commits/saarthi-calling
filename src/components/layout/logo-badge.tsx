"use client";

import Image from "next/image";
import Link from "next/link";

export function LogoBadge({ className = "", size = 44 }: { className?: string; size?: number }) {
  return (
    <Link href="/" className={`flex items-center justify-center rounded-xl overflow-hidden bg-white p-0.5 border border-amber-400/50 shadow-sm shrink-0 ${className}`}>
      <Image
        src="/saarthi-calling-logo.svg"
        alt="Saarthi Calling"
        width={size}
        height={size}
        priority
        className="object-contain"
      />
    </Link>
  );
}

export function BrandName({ className = "" }: { className?: string }) {
  return (
    <div className={`text-left ${className}`}>
      <span className="text-lg font-extrabold text-[#0F2C59] dark:text-white tracking-tight">Saarthi Calling</span>
      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0D9488] dark:text-amber-400 mt-0.5">
        POWERED BY KARYA SAARTHI
      </span>
    </div>
  );
}
