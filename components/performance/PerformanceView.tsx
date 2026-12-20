import { DISCLAIMER } from "@/data/content";
import { vehicles } from "@/data/vehicles";
import { Disclaimer, Shell } from "@/components/ui/Shell";
import { SpecCounter } from "@/components/ui/SpecCounter";

export function PerformanceView() {
  const flagship = vehicles[0];
  return (
    <Shell className="py-28">
      <p className="kicker">Performance</p>
      <h1 className="display mt-4 max-w-4xl text-5xl text-paper md:text-7xl">Pace, written as fiction.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
        {flagship.name} is the reference study. The counters below animate the same illustrative figures used across the site. They are not instrumented test results.
      </p>
      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <SpecCounter value={2.3} suffix="s" label="Acceleration" note="0–100 km/h, illustrative" />
        <SpecCounter value={368} suffix="km/h" label="Top speed" note="Illustrative" />
        <SpecCounter value={98} suffix="kWh" label="Battery" note="Design study" />
        <SpecCounter value={412} suffix="km" label="Range" note="Not a certified cycle" />
      </div>
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-white/10 p-7">
          <h2 className="display text-3xl text-paper">Charging</h2>
          <p className="mt-4 text-sm leading-relaxed text-mist">{flagship.charging}. The figure is part of the brand fiction and is not a measured charge curve.</p>
        </article>
        <article className="rounded-3xl border border-white/10 p-7">
          <h2 className="display text-3xl text-paper">Engineering</h2>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            The illustrated drivetrain is {flagship.drivetrain.toLowerCase()} with {flagship.torque} of torque. The studio model shows the body, not a mechanical simulation.
          </p>
        </article>
      </div>
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-mist">
            <tr className="border-b border-white/10">
              <th className="py-3 font-normal">Vehicle</th>
              <th className="py-3 font-normal">0–100</th>
              <th className="py-3 font-normal">Top speed</th>
              <th className="py-3 font-normal">Battery</th>
              <th className="py-3 font-normal">Range</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle.slug} className="border-b border-white/10 text-silver">
                <td className="py-3 text-paper">{vehicle.name}</td>
                <td className="py-3">{vehicle.acceleration}</td>
                <td className="py-3">{vehicle.topSpeed}</td>
                <td className="py-3">{vehicle.battery}</td>
                <td className="py-3">{vehicle.range}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8 max-w-2xl">
        <Disclaimer>{DISCLAIMER}</Disclaimer>
      </div>
    </Shell>
  );
}
