"use client";

import Link from "next/link";
import { GALLERY } from "@/data/content";
import { FrameCanvas } from "@/components/gallery/FrameCanvas";
import { Shell } from "@/components/ui/Shell";

export function InteriorPreview() {
  const frames = GALLERY.filter((frame) => ["cockpit", "wheel", "light"].includes(frame.id));
  return (
    <section className="border-t border-white/10 py-24">
      <Shell>
        <p className="kicker">Interior gallery</p>
        <h2 className="display mt-4 max-w-3xl text-4xl text-paper md:text-6xl">Cabin, wheel, light.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {frames.map((frame) => (
            <figure key={frame.id} className="overflow-hidden rounded-3xl border border-white/10 bg-graphite">
              <div className="aspect-[4/5]">
                <FrameCanvas id={frame.id} title={frame.title} />
              </div>
              <figcaption className="p-5">
                <p className="text-lg text-paper">{frame.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-mist">{frame.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link href="/gallery" className="mt-8 inline-block text-sm uppercase tracking-[0.18em] text-ice">
          Enter the gallery
        </Link>
      </Shell>
    </section>
  );
}
