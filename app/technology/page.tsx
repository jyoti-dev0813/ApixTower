import type { Metadata } from "next";
import { TechnologyView } from "@/components/technology/TechnologyView";

export const metadata: Metadata = {
  title: "Technology",
  description: "Fictional electric powertrain, battery, aero, driver and safety narratives for APEX MOTORS.",
};

export default function TechnologyPage() {
  return <TechnologyView />;
}
