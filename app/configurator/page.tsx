import type { Metadata } from "next";
import { Suspense } from "react";
import { Configurator } from "@/components/configurator/Configurator";
import { StudioSkeleton } from "@/components/three/FallbackCar";

export const metadata: Metadata = {
  title: "Configurator",
  description: "Full-screen configurator for the procedural APEX studio model. Paint, wheels, interior, light and environment.",
};

export default function ConfiguratorPage() {
  return (
    <Suspense fallback={<div className="h-dvh"><StudioSkeleton label="Opening the configurator" /></div>}>
      <Configurator />
    </Suspense>
  );
}
