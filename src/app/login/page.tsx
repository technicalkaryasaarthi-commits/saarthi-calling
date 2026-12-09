"use client";

import React from "react";
import Link from "next/link";
import { Mail, Lock, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoBadge, BrandName } from "@/components/layout/logo-badge";

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full">
        <div className="flex flex-col items-center mb-8">
          <LogoBadge size={48} className="mb-4" />
          <BrandName className="text-center" />
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <h2 className="text-xl font-bold text-foreground mb-1">Welcome back</h2>
          <p className="text-sm text-muted-foreground mb-6">Sign in to access your Saarthi Calling dashboard.</p>

          <form onSubmit={(e) => { e.preventDefault(); }} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Work Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-input bg-background focus:outline-none focus:ring-1 focus:ring-accent text-foreground"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-input bg-background focus:outline-none focus:ring-1 focus:ring-accent text-foreground"
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                <input type="checkbox" className="rounded border-input border" />
                Remember me
              </label>
              <Link href="/forgot-password" className="text-sm text-accent hover:underline">Forgot password?</Link>
            </div>
            <Button type="submit" className="w-full py-3">Sign in</Button>
          </form>

          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase font-bold">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full">
                <Phone className="h-4 w-4 mr-2" /> WhatsApp
              </Button>
              <Button variant="outline" className="w-full">
                <ArrowRight className="h-4 w-4 mr-2" /> OTP Login
              </Button>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            Powered by <Link href="/" className="text-accent hover:underline font-medium">Karya Saarthi</Link> •{" "}
            <Link href="/terms" className="text-accent hover:underline">Terms</Link> •{" "}
            <Link href="/privacy" className="text-accent hover:underline">Privacy</Link>
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New to Saarthi Calling?{" "}
          <Link href="/demo" className="text-accent font-medium hover:underline">
            Start Free Demo
          </Link>
        </p>
      </div>
    </div>
  );
}
