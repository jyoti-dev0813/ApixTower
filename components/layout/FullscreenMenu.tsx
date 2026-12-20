"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV } from "@/data/content";
import { setScrollLocked } from "@/lib/scroll-lock";
import { useReducedMotion } from "@/hooks/use-environment";

export function FullscreenMenu({
  open,
  pathname,
  onClose,
}: {
  open: boolean;
  pathname: string;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      setScrollLocked(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col bg-ink/96 px-6 py-6 backdrop-blur-md md:px-12"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex items-center justify-between">
            <p className="kicker">Index</p>
            <button type="button" onClick={onClose} className="text-sm uppercase tracking-[0.22em] text-silver">
              Close
            </button>
          </div>
          <nav className="mt-16 flex flex-1 flex-col justify-center gap-3" aria-label="Fullscreen">
            <Link href="/" onClick={onClose} className="display text-4xl text-paper md:text-6xl">
              Home
            </Link>
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`display text-4xl md:text-6xl ${active ? "text-electric" : "text-paper"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
