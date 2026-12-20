import type { Vehicle } from "@/lib/types";

/**
 * Sample catalogue for the fictional APEX MOTORS brand.
 * Kept in a typed module so a Supabase client can replace this file later
 * without rewriting the pages.
 */
export const vehicles: Vehicle[] = [
  {
    slug: "apex-v1",
    name: "APEX V1",
    code: "V1",
    category: "Hypercar",
    tagline: "The flagship silhouette.",
    summary: "A low tri-motor flagship shaped for the studio and the straight.",
    story:
      "V1 is the car the rest of the range is measured against. The studio model uses a long nose, a compact canopy and a restrained wing. Every figure on this page is illustrative and written for the fictional brand.",
    price: 428000,
    power: "1,250 hp",
    acceleration: "2.3 s",
    topSpeed: "368 km/h",
    battery: "98 kWh",
    range: "412 km",
    drivetrain: "Tri-motor all-wheel drive",
    charging: "Illustrative 320 kW DC, 10–80% in 16 minutes",
    seats: "2",
    torque: "1,420 Nm",
    defaultPaint: "electric",
    defaultWheel: "aero-blade",
    defaultInterior: "black-leather",
    variant: { length: 1, width: 1, stance: 1, cabin: 1, wing: 1 },
    highlights: ["Tri-motor torque vectoring", "Active rear wing", "Low canopy"],
  },
  {
    slug: "apex-aera",
    name: "APEX AERA",
    code: "AERA",
    category: "Grand Tourer",
    tagline: "Distance, without raising the voice.",
    summary: "A longer-range grand tourer with a taller cabin and a quieter wing.",
    story:
      "AERA stretches the same prototype language into a calmer proportion. More cabin, more battery, less theatre. The range figure is a fictional illustration, not a certified cycle result.",
    price: 286000,
    power: "890 hp",
    acceleration: "2.9 s",
    topSpeed: "312 km/h",
    battery: "120 kWh",
    range: "640 km",
    drivetrain: "Dual-motor all-wheel drive",
    charging: "Illustrative 280 kW DC, 10–80% in 19 minutes",
    seats: "2+2",
    torque: "980 Nm",
    defaultPaint: "titanium",
    defaultWheel: "monoblock",
    defaultInterior: "ivory",
    variant: { length: 1.05, width: 1.02, stance: 1.06, cabin: 1.12, wing: 0.42 },
    highlights: ["Extended battery pack", "Taller glasshouse", "Touring chassis"],
  },
  {
    slug: "apex-stratos",
    name: "APEX STRATOS",
    code: "STR",
    category: "Track",
    tagline: "Built to live at the edge of the lap.",
    summary: "A lower, wider track car with the largest wing in the range.",
    story:
      "STRATOS drops the ride height and grows the wing. It is still the shared procedural prototype, with proportions shifted for the track brief. Lap claims are not published because none were tested.",
    price: 510000,
    power: "1,420 hp",
    acceleration: "2.1 s",
    topSpeed: "340 km/h",
    battery: "82 kWh",
    range: "280 km",
    drivetrain: "Tri-motor all-wheel drive",
    charging: "Illustrative 350 kW DC, 10–80% in 14 minutes",
    seats: "2",
    torque: "1,560 Nm",
    defaultPaint: "racing",
    defaultWheel: "forged-turbine",
    defaultInterior: "sport-red",
    variant: { length: 0.98, width: 1.06, stance: 0.9, cabin: 0.9, wing: 1.38 },
    highlights: ["Large fixed wing", "Lower stance", "Track cooling ducts"],
  },
  {
    slug: "apex-nova",
    name: "APEX NOVA",
    code: "NOVA",
    category: "Hypercar",
    tagline: "A short-run study in light and mass.",
    summary: "Limited-series hypercar with a brighter cabin and a long electric range for the class.",
    story:
      "NOVA is the collector expression of V1. Same architecture, a calmer nose and a higher illustrative price. It is not a numbered production car.",
    price: 640000,
    power: "1,180 hp",
    acceleration: "2.4 s",
    topSpeed: "355 km/h",
    battery: "104 kWh",
    range: "450 km",
    drivetrain: "Tri-motor all-wheel drive",
    charging: "Illustrative 320 kW DC, 10–80% in 17 minutes",
    seats: "2",
    torque: "1,360 Nm",
    defaultPaint: "arctic",
    defaultWheel: "monoblock",
    defaultInterior: "ivory",
    variant: { length: 1.02, width: 1, stance: 1.01, cabin: 1.04, wing: 0.85 },
    highlights: ["Light canopy", "Collector specification", "Polished aero"],
  },
  {
    slug: "apex-lumen",
    name: "APEX LUMEN",
    code: "LUMEN",
    category: "Grand Tourer",
    tagline: "The quiet long way home.",
    summary: "The most efficient shape in the catalogue, tuned for range rather than lap time.",
    story:
      "LUMEN carries the largest battery illustration in the range and the smallest wing. It is a design study in restraint. The range number is fictional.",
    price: 242000,
    power: "760 hp",
    acceleration: "3.2 s",
    topSpeed: "290 km/h",
    battery: "132 kWh",
    range: "710 km",
    drivetrain: "Dual-motor all-wheel drive",
    charging: "Illustrative 250 kW DC, 10–80% in 22 minutes",
    seats: "4",
    torque: "860 Nm",
    defaultPaint: "emerald",
    defaultWheel: "aero-blade",
    defaultInterior: "charcoal",
    variant: { length: 1.08, width: 1.01, stance: 1.08, cabin: 1.16, wing: 0.28 },
    highlights: ["Largest battery study", "Four seats", "Low drag wing"],
  },
  {
    slug: "apex-vector",
    name: "APEX VECTOR",
    code: "VEC",
    category: "Track",
    tagline: "A coupe with the brakes in mind.",
    summary: "A road-legal track coupe between STRATOS and the grand tourers.",
    story:
      "VECTOR sits between the wing of STRATOS and the cabin of V1. It is the car for someone who wants the configurator to feel mechanical. Specifications remain illustrative.",
    price: 318000,
    power: "1,050 hp",
    acceleration: "2.5 s",
    topSpeed: "325 km/h",
    battery: "90 kWh",
    range: "360 km",
    drivetrain: "Dual-motor all-wheel drive",
    charging: "Illustrative 300 kW DC, 10–80% in 16 minutes",
    seats: "2",
    torque: "1,140 Nm",
    defaultPaint: "obsidian",
    defaultWheel: "forged-turbine",
    defaultInterior: "charcoal",
    variant: { length: 0.99, width: 1.03, stance: 0.96, cabin: 0.96, wing: 1.12 },
    highlights: ["Forged turbine wheels", "Mixed road and track brief", "Carbon-look aero"],
  },
];

export function getVehicle(slug: string | null | undefined) {
  if (!slug) return undefined;
  return vehicles.find((vehicle) => vehicle.slug === slug);
}

export function getRelated(slug: string) {
  const current = getVehicle(slug);
  if (!current) return vehicles.slice(0, 3);
  const same = vehicles.filter((vehicle) => vehicle.slug !== slug && vehicle.category === current.category);
  const rest = vehicles.filter((vehicle) => vehicle.slug !== slug && vehicle.category !== current.category);
  return [...same, ...rest].slice(0, 3);
}
