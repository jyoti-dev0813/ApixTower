"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef } from "react";
import Link from "next/link";
import { DISCLAIMER, MODEL_NOTE } from "@/data/content";
import { defaultConfiguration, formatPrice } from "@/lib/configuration";
import { getRelated } from "@/data/vehicles";
import type { Vehicle } from "@/lib/types";
import { StudioSkeleton } from "@/components/three/FallbackCar";
import { Disclaimer } from "@/components/ui/Shell";
import { Magnetic } from "@/components/ui/Magnetic";

const ConfiguratorCanvas = dynamic(() => import("@/components/three/ConfiguratorCanvas"), {
  ssr: false,
  loading: () => <StudioSkeleton label="Loading the studio model" />,
});

export function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const zoomRef = useRef(0);
  const config = useMemo(() => defaultConfiguration(vehicle.slug), [vehicle.slug]);
  const related = getRelated(vehicle.slug);
  const specs = [
    ["Power", vehicle.power],
    ["Torque", vehicle.torque],
    ["0–100 km/h", vehicle.acceleration],
    ["Top speed", vehicle.topSpeed],
    ["Battery", vehicle.battery],
    ["Range", vehicle.range],
    ["Drivetrain", vehicle.drivetrain],
    ["Charging", vehicle.charging],
    ["Seats", vehicle.seats],
    ["Illustrated price", formatPrice(vehicle.price)],
  ];

  return (
    <div>
      <div className="relative h-[68vh] overflow-hidden border-b border-white/10">
        <ConfiguratorCanvas config={config} active zoomRef={zoomRef} />
        <p className="pointer-events-none absolute bottom-5 left-5 max-w-sm text-[11px] leading-relaxed text-mist">{MODEL_NOTE}</p>
      </div>
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="kicker">{vehicle.category}</p>
          <h1 className="display mt-3 text-5xl text-paper md:text-7xl">{vehicle.name}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{vehicle.story}</p>
          <ul className="mt-6 space-y-2 text-sm text-silver">
            {vehicle.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-8">
            <Magnetic href={`/configurator?v=${vehicle.slug}&p=${vehicle.defaultPaint}&w=${vehicle.defaultWheel}&i=${vehicle.defaultInterior}`} className="rounded-full bg-electric px-5 py-3 text-sm text-white">
              Configure {vehicle.code}
            </Magnetic>
          </div>
        </div>
        <div>
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {specs.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[0.8fr_1.2fr] gap-4 py-4 text-sm">
                <dt className="text-mist">{label}</dt>
                <dd className="text-paper">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4">
            <Disclaimer>{DISCLAIMER}</Disclaimer>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10">
        <p className="kicker">Related studies</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Link key={item.slug} href={`/vehicles/${item.slug}`} className="rounded-3xl border border-white/10 p-5">
              <p className="kicker">{item.category}</p>
              <p className="display mt-3 text-3xl text-paper">{item.name}</p>
              <p className="mt-2 text-sm text-mist">{item.tagline}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
