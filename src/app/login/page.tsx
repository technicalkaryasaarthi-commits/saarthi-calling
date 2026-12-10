"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowRight, ArrowLeft, Eye, EyeOff, CheckCircle2, Sparkles, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoBadge, BrandName } from "@/components/layout/logo-badge";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { KARYA_SAARTHI_URL } from "@/lib/site";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState("");
  // Read ?mode=demo / ?reset=success from the URL client-side via an
  // external store (useSearchParams would need a Suspense boundary with
  // cacheComponents on, and setState-in-effect trips the lint rule).
  const search = React.useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const demoMode = params.get("mode") === "demo";
  const resetDone = params.get("reset") === "success";

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work email.");
      return;
    }
    if (password.length < 1) {
      setError("Please enter your password.");
      return;
    }
    router.push("/dashboard");
  }

  const inputCls =
    "w-full pl-10 pr-3 py-2.5 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-sky-400";

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-background px-4 py-10">
      <Link
        href="/"
        className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 text-sm font-bold tracking-wide text-[#0F2C59] dark:text-sky-100 hover:text-[#0D9488] dark:hover:text-sky-300 px-3 py-2 rounded-lg border border-slate-300 dark:border-[#2B4C73] bg-white/80 dark:bg-[#102A43]/80 backdrop-blur transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="max-w-md w-full">
        <div className="flex flex-col items-center mb-8">
          <LogoBadge size={52} className="mb-4" />
          <BrandName align="center" className="[&_span:first-child]:text-2xl" />
        </div>

        <div className="rounded-3xl border border-slate-300/80 dark:border-[#2B4C73] bg-card p-6 sm:p-8 shadow-xl">
          <h2 className="text-xl font-extrabold tracking-wide text-foreground mb-1">Welcome back</h2>
          <p className="text-sm text-muted-foreground mb-5">Sign in to access your Saarthi Calling dashboard.</p>

          {resetDone && (
            <p role="status" className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-300 dark:border-emerald-400/40 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-2.5 text-sm font-semibold text-emerald-800 dark:text-emerald-200 animate-toast-in">
              <CheckCircle2 className="h-4 w-4 shrink-0" /> Password reset successful — sign in with your new password.
            </p>
          )}

          {demoMode && (
            <div className="mb-5 rounded-xl border-2 border-amber-400 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-500/10 dark:to-orange-500/10 p-3.5 animate-toast-in">
              <p className="text-sm font-bold text-amber-800 dark:text-amber-200 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" /> You came from “Start Free” — try the live demo, no card needed.
              </p>
            </div>
          )}

          {error && (
            <p role="alert" className="mb-4 rounded-lg border border-red-300 dark:border-red-400/40 bg-red-50 dark:bg-red-500/10 px-3 py-2.5 text-sm font-semibold text-red-700 dark:text-red-300">
              {error}
            </p>
          )}

          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <div className="space-y-2">
              <label htmlFor="login-email" className="text-sm font-bold text-foreground">Work Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <input
                  id="login-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  className={inputCls}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="login-pw" className="text-sm font-bold text-foreground">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <input
                  id="login-pw"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className={`${inputCls} pr-11`}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-3 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                <input type="checkbox" className="rounded border-input" />
                Remember me
              </label>
              <Link href="/forgot-password" className="text-sm font-bold text-[#0D9488] dark:text-sky-300 hover:underline whitespace-nowrap">
                Forgot password?
              </Link>
            </div>
            <Button type="submit" className="w-full py-3 font-extrabold tracking-wide">
              Sign in <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <Link
            href="/demo"
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-extrabold tracking-wide transition-all ${
              demoMode
                ? "bg-gradient-to-r from-[#F59E0B] via-[#F97316] to-[#EA580C] text-white shadow-lg shadow-orange-500/30 ring-4 ring-amber-300/50 hover:scale-[1.01]"
                : "border-2 border-[#0F2C59] dark:border-sky-300/70 text-[#0F2C59] dark:text-sky-100 hover:bg-[#0F2C59] hover:text-white dark:hover:bg-sky-400 dark:hover:text-[#0B192C]"
            }`}
          >
            <Sparkles className="h-4 w-4" /> Start Free Demo
          </Link>

          <div className="mt-6">
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Or continue with</span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="w-full font-bold transition-all hover:bg-emerald-50 hover:border-emerald-500 hover:text-emerald-700 active:bg-emerald-100 dark:hover:bg-emerald-500/20 dark:hover:border-emerald-400 dark:hover:text-emerald-300 dark:active:bg-emerald-500/30"
                onClick={() => router.push("/dashboard")}
              >
                <WhatsAppIcon className="mr-2 h-4 w-4" /> WhatsApp
              </Button>
              <Button
                variant="outline"
                className="w-full font-bold transition-all hover:bg-sky-50 hover:border-sky-500 hover:text-sky-700 active:bg-sky-100 dark:hover:bg-sky-500/20 dark:hover:border-sky-400 dark:hover:text-sky-200 dark:active:bg-sky-500/30"
                onClick={() => router.push("/dashboard")}
              >
                <KeyRound className="mr-2 h-4 w-4" /> OTP Login
              </Button>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            Powered by{" "}
            <a href={KARYA_SAARTHI_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-[#0D9488] dark:text-sky-300 hover:underline hover:text-emerald-600 dark:hover:text-sky-200 transition-colors">
              Karya Saarthi
            </a>{" "}
            •{" "}
            <Link href="/terms" className="text-[#0D9488] dark:text-sky-300 hover:underline">Terms</Link> •{" "}
            <Link href="/privacy" className="text-[#0D9488] dark:text-sky-300 hover:underline">Privacy</Link>
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New to Saarthi Calling?{" "}
          <Link href="/demo" className="text-[#0D9488] dark:text-sky-300 font-bold hover:underline">
            Start Free Demo
          </Link>
        </p>
      </div>
    </div>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
