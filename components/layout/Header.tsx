"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NAV } from "@/data/content";
import { FullscreenMenu } from "@/components/layout/FullscreenMenu";
import { Magnetic } from "@/components/ui/Magnetic";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const immersive = pathname === "/configurator";
  const solid = pathname !== "/";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 ${
          solid || immersive ? "border-b border-white/10 bg-ink/80 backdrop-blur-md" : "bg-gradient-to-b from-ink/80 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
          <Link href="/" className="display text-lg tracking-normal text-paper">
            APEX
            <span className="ml-2 text-[10px] tracking-[0.28em] text-mist">MOTORS</span>
          </Link>
          <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[11px] uppercase tracking-[0.2em] ${active ? "text-paper" : "text-mist"}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <Magnetic
              href="/configurator"
              className="hidden rounded-full bg-electric px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-white sm:inline-flex"
            >
              Configure
            </Magnetic>
            <button
              type="button"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-silver"
              aria-expanded={open}
              aria-controls="fullscreen-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={16} />
              Menu
            </button>
          </div>
        </div>
      </header>
      <div id="fullscreen-menu">
        <FullscreenMenu open={open} pathname={pathname} onClose={() => setOpen(false)} />
      </div>
    </>
  );
}
