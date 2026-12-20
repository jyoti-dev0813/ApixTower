"use client";

import { useState } from "react";
import { TECHNOLOGIES } from "@/data/content";
import { Shell } from "@/components/ui/Shell";

export function TechnologyView() {
  const [active, setActive] = useState(TECHNOLOGIES[0].id);
  const current = TECHNOLOGIES.find((item) => item.id === active) ?? TECHNOLOGIES[0];

  return (
    <Shell className="py-28">
      <p className="kicker">Technology</p>
      <h1 className="display mt-4 max-w-4xl text-5xl text-paper md:text-7xl">Five systems. No borrowed claims.</h1>
      <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-2" role="tablist" aria-label="Technology systems">
          {TECHNOLOGIES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === active}
              onClick={() => setActive(item.id)}
              className={`block w-full rounded-2xl border px-4 py-4 text-left ${item.id === active ? "border-electric bg-graphite" : "border-white/10"}`}
            >
              <span className="kicker">{item.index}</span>
              <span className="mt-1 block text-lg text-paper">{item.title}</span>
            </button>
          ))}
        </div>
        <article className="rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,#152033,transparent_50%),linear-gradient(#10131a,#07080b)] p-8">
          <p className="kicker">Hotspot</p>
          <h2 className="display mt-3 text-4xl text-paper">{current.title}</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mist">{current.body}</p>
          <ul className="mt-8 space-y-3">
            {current.points.map((point) => (
              <li key={point} className="border-t border-white/10 pt-3 text-sm text-silver">
                {point}
              </li>
            ))}
          </ul>
          <Diagram active={current.id} />
        </article>
      </div>
    </Shell>
  );
}

function Diagram({ active }: { active: string }) {
  const hot = (id: string) => (active === id ? "#3d7dff" : "rgba(215,221,232,0.35)");
  return (
    <svg viewBox="0 0 640 180" className="mt-10 w-full" role="img" aria-label="Schematic of the fictional APEX silhouette">
      <path d="M40 120 L110 112 L180 78 L300 62 L420 92 L540 108 L600 124 L560 140 L120 140 Z" fill="none" stroke="#d7dde8" strokeWidth="2" />
      <circle cx="180" cy="132" r="18" fill="none" stroke={hot("aero")} />
      <circle cx="470" cy="132" r="18" fill="none" stroke={hot("powertrain")} />
      <rect x="250" y="70" width="120" height="28" fill="none" stroke={hot("smart")} />
      <rect x="300" y="118" width="90" height="14" fill="none" stroke={hot("battery")} />
      <path d="M70 124 H150" stroke={hot("safety")} strokeWidth="3" />
    </svg>
  );
}
