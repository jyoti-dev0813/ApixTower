import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getVehicle, vehicles } from "@/data/vehicles";
import { VehicleDetail } from "@/components/vehicles/VehicleDetail";

export function generateStaticParams() {
  return vehicles.map((vehicle) => ({ slug: vehicle.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) return { title: "Vehicle" };
  return {
    title: vehicle.name,
    description: `${vehicle.summary} Illustrative specifications for a fictional vehicle.`,
  };
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();
  return <VehicleDetail vehicle={vehicle} />;
}
