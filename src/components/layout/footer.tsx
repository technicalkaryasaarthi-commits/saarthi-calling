"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Globe } from "lucide-react";
import { LogoBadge, BrandName } from "./logo-badge";
import { SUPPORT_PHONE, SUPPORT_PHONE_HREF, SUPPORT_EMAIL, KARYA_SAARTHI_URL } from "@/lib/site";

const footerLinks = {
  Product: [
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/demo", label: "Live Demo" },
    { href: "/how-it-works", label: "How It Works" },
  ],
  Company: [
    { href: "/contact", label: "Contact" },
    { href: "/about", label: "About Us" },
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ],
};

function LinkedInIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.136.92-2.063 2.063-2.063 1.14 0 2.064.927 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.272V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C8.74 0 5.76 1.48 3.68 3.56C1.6 5.64 0 8.62 0 12C0 15.38 1.6 18.36 3.68 20.44C5.76 22.52 8.74 24 12 24C15.26 24 18.24 22.52 20.32 20.44C22.4 18.36 24 15.38 24 12C24 8.62 22.4 5.64 20.32 3.56C18.24 1.48 15.26 0 12 0ZM12 20.25C8.85 20.25 6.3 17.7 6.3 14.55C6.3 11.4 8.85 8.85 12 8.85C15.15 8.85 17.7 11.4 17.7 14.55C17.7 17.7 15.15 20.25 12 20.25ZM12.75 2.25C7.32 2.25 3.09 5.08 1.65 9.12C0.21 13.16 0.73 18.28 3.63 21.17C6.53 24.05 11.65 24.58 15.69 23.14C19.73 21.7 21.96 17.49 23.4 13.45C24.84 9.41 24 5.18 21.1 2.28C18.2 -0.62 13.97 2.25 12.75 2.25Z" />
    </svg>
  );
}

const socialLinks = [
  { href: "https://www.karyasaarthi.com/", label: "Official Website — Karya Saarthi", icon: <Globe className="h-[18px] w-[18px]" />, hover: "hover:bg-[#0D9488] hover:border-[#0D9488]" },
  { href: "https://in.linkedin.com/company/karya-saarthi", label: "LinkedIn — Karya Saarthi", icon: <LinkedInIcon />, hover: "hover:bg-[#0A66C2] hover:border-[#0A66C2]" },
  { href: "https://x.com/karyasaarthi", label: "X — Karya Saarthi", icon: <XIcon />, hover: "hover:bg-slate-900 hover:border-slate-900 dark:hover:bg-sky-500 dark:hover:border-sky-500" },
  { href: "https://www.instagram.com/karyasaarthi/", label: "Instagram — Karya Saarthi", icon: <InstagramIcon />, hover: "hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-600 hover:to-purple-600 hover:border-pink-500" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-300/80 bg-white text-slate-700 dark:border-[#2B4C73] dark:bg-[#0B192C] dark:text-slate-300">
      <div className="w-full px-4 py-10 sm:px-6 md:py-14 lg:px-10 xl:px-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 space-y-5 md:col-span-1">
            <div className="flex items-center gap-3">
              <LogoBadge size={42} />
              <BrandName />
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xs leading-relaxed">
              India&apos;s smartest 1-tap calling &amp; lead follow-up CRM, powered by Karya Saarthi.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className={`w-9 h-9 rounded-full border border-slate-300 bg-[#F8FAFC] dark:border-[#2B4C73] dark:bg-[#102A43] flex items-center justify-center text-slate-700 dark:text-sky-200 hover:text-white hover:shadow-[0_0_16px_rgba(56,189,248,0.55)] hover:scale-110 transition-all ${s.hover}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] dark:text-white mb-2">Product</h3>
            {footerLinks.Product.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#0D9488] dark:hover:text-sky-300 transition-colors block"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2C59] dark:text-white mb-2">Company &amp; Policies</h3>
            {footerLinks.Company.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#0D9488] dark:hover:text-sky-300 transition-colors block"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="col-span-2 space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-[#0D9488] dark:text-sky-300 shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Phone</p>
                <div className="flex flex-wrap items-center gap-x-1.5">
                  <a href={SUPPORT_PHONE_HREF} aria-label={`Call us at ${SUPPORT_PHONE}`} className="text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-[#0D9488] dark:hover:text-sky-300 transition-colors">
                    {SUPPORT_PHONE}
                  </a>
                  <span className="text-slate-400 dark:text-slate-500" aria-hidden="true">·</span>
                  <Link href="/contact" className="text-sm font-semibold text-[#0D9488] dark:text-sky-300 hover:underline">
                    Contact page
                  </Link>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-[#0D9488] dark:text-sky-300 shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Email</p>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-[#0D9488] dark:hover:text-sky-300 transition-colors break-all">
                  {SUPPORT_EMAIL}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-[#0D9488] dark:text-sky-300 shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Office</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Karya Saarthi HQ, Delhi, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-300/80 dark:border-[#2B4C73] pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-center">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            © 2026 Saarthi Calling • Powered by{" "}
            <a href={KARYA_SAARTHI_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-[#0D9488] dark:text-sky-300 hover:underline">
              Karya Saarthi
            </a>
            . All rights reserved.
          </p>
          <Link href="/" className="text-sm font-semibold text-[#0D9488] dark:text-sky-300 hover:underline">
            saarthicalling.in
          </Link>
        </div>
      </div>
    </footer>
  );
}
