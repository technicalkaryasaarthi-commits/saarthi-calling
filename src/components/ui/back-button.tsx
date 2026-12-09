"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function BackButton({ label = "← Back to Home", className = "" }: { label?: string; className?: string }) {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <button
      onClick={handleBack}
      className={`inline-flex items-center gap-1.5 text-sm font-medium text-[#0F2C59] dark:text-white hover:text-[#0D9488] dark:hover:text-amber-400 transition-colors px-3 py-1.5 rounded-lg border border-transparent hover:bg-slate-100 dark:hover:bg-[#1E293B] ${className}`}
    >
      <ArrowLeft className="h-4 w-4" /> {label}
    </button>
  );
}
