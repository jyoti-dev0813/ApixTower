import Link from "next/link";
import { vehicles } from "@/data/vehicles";
import { DISCLAIMER } from "@/data/content";
import { formatPrice } from "@/lib/configuration";
import { Disclaimer, Shell } from "@/components/ui/Shell";
import { Magnetic } from "@/components/ui/Magnetic";

export function FeaturedVehicle() {
  const vehicle = vehicles[0];
  return (
    <section className="border-t border-white/10 py-24">
      <Shell className="grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="kicker">Featured vehicle</p>
          <h2 className="display mt-4 text-5xl text-paper md:text-7xl">{vehicle.name}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{vehicle.story}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic href={`/vehicles/${vehicle.slug}`} className="rounded-full bg-electric px-5 py-3 text-sm text-white">
              View {vehicle.code}
            </Magnetic>
            <Magnetic href={`/configurator?v=${vehicle.slug}`} className="rounded-full border border-white/15 px-5 py-3 text-sm text-silver">
              Configure this silhouette
            </Magnetic>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
          {[
            ["Power", vehicle.power],
            ["0–100 km/h", vehicle.acceleration],
            ["Top speed", vehicle.topSpeed],
            ["Illustrated price", formatPrice(vehicle.price)],
          ].map(([label, value]) => (
            <div key={label} className="bg-graphite p-6">
              <p className="kicker">{label}</p>
              <p className="mt-3 text-2xl text-paper">{value}</p>
            </div>
          ))}
          <div className="col-span-2 bg-graphite p-6">
            <Disclaimer>{DISCLAIMER}</Disclaimer>
            <Link href="/performance" className="mt-4 inline-block text-sm text-ice">
              Read the performance study
            </Link>
          </div>
        </div>
      </Shell>
    </section>
  );
}
