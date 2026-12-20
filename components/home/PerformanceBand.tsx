"use client";

import { DISCLAIMER } from "@/data/content";
import { Disclaimer, Shell } from "@/components/ui/Shell";
import { SpecCounter } from "@/components/ui/SpecCounter";

const STATS = [
  { value: 2.3, suffix: "s", label: "0–100 km/h", note: "Illustrative" },
  { value: 368, suffix: "km/h", label: "Top speed", note: "Illustrative" },
  { value: 1250, suffix: "hp", label: "Peak output", note: "Illustrative" },
  { value: 98, suffix: "kWh", label: "Battery study", note: "Not a rated pack" },
];

export function PerformanceBand() {
  return (
    <section className="border-t border-white/10 py-24">
      <Shell>
        <p className="kicker">Flagship illustration</p>
        <h2 className="display mt-4 max-w-3xl text-4xl text-paper md:text-6xl">Numbers with the fine print attached.</h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <SpecCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} note={stat.note} />
          ))}
        </div>
        <div className="mt-10 max-w-2xl">
          <Disclaimer>{DISCLAIMER}</Disclaimer>
        </div>
      </Shell>
    </section>
  );
}
