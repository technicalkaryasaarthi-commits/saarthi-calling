"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { LogoBadge, BrandName } from "./logo-badge";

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

const socialLinks = [
  { href: "https://github.com/karyasaarthi", label: "GitHub", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.07 2.182 17.77 2.182 17.77 3.564 16.06 5.887 15.55 5.887 15.55 6.787 14.23 8.364 13.52 9.212 13.04 7.878 12.83 6.692 12.1 6.692 12.1c-1.73-.784-.527-2.314.032-2.399 1.523-.475 2.076.279 2.076.279 1.595 1.292 3.736 1.798 4.59 1.357.123-.899.41-1.581.757-1.94-2.682-.332-5.514-1.343-5.514-5.987 0-1.323.47-2.403 1.242-3.254-.129-.314-.55-1.58.123-3.29 0 0 1.008-.322 3.306 1.27.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.296-1.592 3.306-1.27 3.306-1.27.673 1.71.253 2.976.123 3.29.772.851 1.242 1.931 1.242 3.254 0 4.642-2.83 5.65-5.526 5.983.44.386.82 1.132.82 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.3 24 12.296c0-6.627-5.374-12-12-12"/></svg>` },
  { href: "https://linkedin.com/company/karyasaarthi", label: "LinkedIn", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.136.92-2.063 2.063-2.063 1.14 0 2.064.927 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.272V1.729C24 .774 23.2 0 22.225 0z"/></svg>` },
  { href: "https://x.com/karyasaarthi", label: "X", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231z"/></svg>` },
  { href: "https://instagram.com/karyasaarthi", label: "Instagram", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C8.74 0 5.76 1.48 3.68 3.56C1.6 5.64 0 8.62 0 12C0 15.38 1.6 18.36 3.68 20.44C5.76 22.52 8.74 24 12 24C15.26 24 18.24 22.52 20.32 20.44C22.4 18.36 24 15.38 24 12C24 8.62 22.4 5.64 20.32 3.56C18.24 1.48 15.26 0 12 0ZM12 20.25C8.85 20.25 6.3 17.7 6.3 14.55C6.3 11.4 8.85 8.85 12 8.85C15.15 8.85 17.7 11.4 17.7 14.55C17.7 17.7 15.15 20.25 12 20.25ZM12.75 2.25C7.32 2.25 3.09 5.08 1.65 9.12C0.21 13.16 0.73 18.28 3.63 21.17C6.53 24.05 11.65 24.58 15.69 23.14C19.73 21.7 21.96 17.49 23.4 13.45C24.84 9.41 24 5.18 21.1 2.28C18.2 -0.62 13.97 2.25 12.75 2.25Z"/></svg>` },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-[#070D19] dark:text-slate-300">
      <div className="px-4 py-8 md:px-8 md:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="col-span-1 lg:col-span-1 space-y-5">
            <div className="flex flex-col items-start gap-2">
              <div className="flex items-center gap-3">
                <LogoBadge size={40} />
                <BrandName />
              </div>
              <div className="flex items-center gap-3">
                {socialLinks.map((s) => {
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg border border-slate-300/50 dark:border-slate-700/50 bg-white dark:bg-[#0B1426] flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-[#0D9488] hover:text-white transition-all"
                      dangerouslySetInnerHTML={{ __html: s.svg }}
                    />
                  );
                })}
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xs leading-relaxed">
              India&apos;s smartest 1-tap calling &amp; lead follow-up CRM, powered by Karya Saarthi.
            </p>
          </div>

          {/* Column 2: Product */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2C59] dark:text-white mb-2">Product</h3>
            {footerLinks.Product.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-[#0D9488] dark:hover:text-amber-400 transition-colors block"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Column 3: Company & Policies */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2C59] dark:text-white mb-2">Company &amp; Policies</h3>
            {footerLinks.Company.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-[#0D9488] dark:hover:text-amber-400 transition-colors block"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Column 4: Direct Contact & Delhi HQ */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-[#0D9488] dark:text-amber-400 shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Phone</p>
                <a href="tel:+919876543210" className="text-sm text-slate-700 dark:text-slate-300 hover:text-[#0D9488] dark:hover:text-amber-400 transition-colors">
                  +91 98765 43210
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-[#0D9488] dark:text-amber-400 shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Email</p>
                <a href="mailto:support@karyasaarthi.com" className="text-sm text-slate-700 dark:text-slate-300 hover:text-[#0D9488] dark:hover:text-amber-400 transition-colors">
                  support@karyasaarthi.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-[#0D9488] dark:text-amber-400 shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Office</p>
                <p className="text-sm text-slate-700 dark:text-slate-300">Karya Saarthi HQ, Delhi, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-slate-200/80 dark:border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500 dark:text-slate-500">
            © 2026 Saarthi Calling • Powered by Karya Saarthi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
