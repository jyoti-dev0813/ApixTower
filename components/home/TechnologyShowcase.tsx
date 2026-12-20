"use client";

import Link from "next/link";
import { TECHNOLOGIES } from "@/data/content";
import { Shell } from "@/components/ui/Shell";
import { TiltCard } from "@/components/ui/TiltCard";

export function TechnologyShowcase() {
  return (
    <section className="border-t border-white/10 py-24">
      <Shell>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker">Technology</p>
            <h2 className="display mt-4 text-4xl text-paper md:text-6xl">Systems, described as systems.</h2>
          </div>
          <Link href="/technology" className="text-sm uppercase tracking-[0.18em] text-ice">
            Open the technology index
          </Link>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {TECHNOLOGIES.slice(0, 4).map((item) => (
            <TiltCard key={item.id} className="h-full rounded-3xl border border-white/10 bg-graphite p-7">
              <p className="kicker">{item.index}</p>
              <h3 className="display mt-4 text-3xl text-paper">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-mist">{item.body}</p>
            </TiltCard>
          ))}
        </div>
      </Shell>
    </section>
  );
}
