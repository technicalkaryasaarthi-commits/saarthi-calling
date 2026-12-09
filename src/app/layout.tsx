import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { VisualEffects } from "@/components/layout/visual-effects";

const inter = Inter({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Saarthi Calling — 1-Tap Calling & Lead CRM",
  description: "India's smartest 1-tap calling & lead follow-up CRM, powered by Karya Saarthi.",
  metadataBase: new URL("https://saarthicalling.in"),
  openGraph: {
    siteName: "Saarthi Calling",
    title: "Saarthi Calling — Powered by Karya Saarthi",
    description: "1-tap calling, lead management, follow-up reminders, and deal pipeline CRM.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className={`min-h-full flex flex-col font-sans ${inter.variable}`}>
        <VisualEffects />
        {children}
      </body>
    </html>
  );
}
