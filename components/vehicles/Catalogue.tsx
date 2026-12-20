"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { vehicles } from "@/data/vehicles";
import { DISCLAIMER } from "@/data/content";
import { filterVehicles } from "@/lib/filters";
import { formatPrice } from "@/lib/configuration";
import type { Category, SortKey } from "@/lib/types";
import { Disclaimer } from "@/components/ui/Shell";

const CATEGORIES: Array<Category | "All"> = ["All", "Hypercar", "Grand Tourer", "Track"];

export function Catalogue() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [sort, setSort] = useState<SortKey>("featured");
  const results = useMemo(() => filterVehicles(vehicles, { q, category, sort }), [q, category, sort]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <label className="block flex-1">
          <span className="kicker">Search</span>
          <input
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search by name or brief"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-ink px-4 py-3 text-sm text-silver outline-none"
          />
        </label>
        <label className="block">
          <span className="kicker">Sort</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className="mt-2 rounded-2xl border border-white/10 bg-ink px-4 py-3 text-sm text-silver"
          >
            <option value="featured">Featured</option>
            <option value="name">Name</option>
            <option value="price">Illustrative price</option>
            <option value="range">Illustrative range</option>
          </select>
        </label>
      </div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Categories">
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.16em] ${category === item ? "border-electric text-paper" : "border-white/10 text-mist"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm text-mist" data-count={results.length}>
        {results.length === 1 ? "1 vehicle" : `${results.length} vehicles`}
      </p>
      {results.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-white/10 p-8">
          <p className="text-paper">No vehicles match that search.</p>
          <button type="button" className="mt-4 text-sm text-ice" onClick={() => { setQ(""); setCategory("All"); }}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {results.map((vehicle) => (
            <article key={vehicle.slug} className="rounded-3xl border border-white/10 bg-graphite p-6">
              <p className="kicker">{vehicle.category}</p>
              <h2 className="display mt-3 text-4xl text-paper">{vehicle.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist">{vehicle.summary}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-mist">Power</dt>
                  <dd className="text-paper">{vehicle.power}</dd>
                </div>
                <div>
                  <dt className="text-mist">0–100</dt>
                  <dd className="text-paper">{vehicle.acceleration}</dd>
                </div>
                <div>
                  <dt className="text-mist">Range</dt>
                  <dd className="text-paper">{vehicle.range}</dd>
                </div>
                <div>
                  <dt className="text-mist">From</dt>
                  <dd className="text-paper">{formatPrice(vehicle.price)}</dd>
                </div>
              </dl>
              <div className="mt-6 flex gap-4 text-sm">
                <Link href={`/vehicles/${vehicle.slug}`} className="text-ice">
                  Specifications
                </Link>
                <Link href={`/configurator?v=${vehicle.slug}`} className="text-silver">
                  Configure
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
      <div className="mt-8 max-w-2xl">
        <Disclaimer>{DISCLAIMER}</Disclaimer>
      </div>
    </div>
  );
}
