"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY } from "@/data/content";
import { DisplacementStage } from "@/components/gallery/DisplacementStage";
import { FrameCanvas } from "@/components/gallery/FrameCanvas";
import { Shell } from "@/components/ui/Shell";
import { setScrollLocked } from "@/lib/scroll-lock";

export function GalleryExperience() {
  const [open, setOpen] = useState<number | null>(null);
  const [from, setFrom] = useState(0);
  const [token, setToken] = useState(0);

  useEffect(() => {
    if (open === null) return;
    setScrollLocked(true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") shift(1);
      if (event.key === "ArrowLeft") shift(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      setScrollLocked(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const shift = (direction: number) => {
    setOpen((current) => {
      if (current === null) return current;
      setFrom(current);
      const next = (current + direction + GALLERY.length) % GALLERY.length;
      setToken((value) => value + 1);
      return next;
    });
  };

  const active = open === null ? null : GALLERY[open];

  return (
    <>
      <Shell>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY.map((frame, index) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => {
                setFrom(index);
                setOpen(index);
                setToken((value) => value + 1);
              }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-graphite text-left"
            >
              <div className="aspect-[4/5]">
                <FrameCanvas id={frame.id} title={frame.title} />
              </div>
              <span className="block p-4">
                <span className="block text-paper">{frame.title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-mist">{frame.caption}</span>
              </span>
            </button>
          ))}
        </div>
      </Shell>

      {active && open !== null ? (
        <div className="fixed inset-0 z-[70] flex flex-col bg-ink" role="dialog" aria-modal="true" aria-label={active.title}>
          <div className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="kicker">Studio frame {String(open + 1).padStart(2, "0")}</p>
              <p className="mt-1 text-paper">{active.title}</p>
            </div>
            <button type="button" onClick={() => setOpen(null)} className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em]" aria-label="Close gallery">
              <X size={16} />
              Close
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <DisplacementStage key={`${token}-${active.id}`} fromId={GALLERY[from].id} toId={active.id} playing={from !== open} />
            <button type="button" className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/70" onClick={() => shift(-1)} aria-label="Previous frame">
              <ChevronLeft />
            </button>
            <button type="button" className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/70" onClick={() => shift(1)} aria-label="Next frame">
              <ChevronRight />
            </button>
          </div>
          <p className="px-5 py-4 text-sm text-mist">{active.caption}</p>
        </div>
      ) : null}
    </>
  );
}
