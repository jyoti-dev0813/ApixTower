import type { Metadata } from "next";
import { Syne, Outfit } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["500", "600", "700", "800"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "APEX MOTORS — Engineered Beyond Limits",
    template: "%s — APEX MOTORS",
  },
  description:
    "A fictional electric hypercar experience by SHIVONIX. Interactive studio model, configurator and catalogue. Illustrative specifications only.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${syne.variable} ${outfit.variable} h-full`}>
      <body className="min-h-full bg-ink font-sans text-silver antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
