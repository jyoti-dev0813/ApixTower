import type { Metadata } from "next";
import { PerformanceView } from "@/components/performance/PerformanceView";

export const metadata: Metadata = {
  title: "Performance",
  description: "Illustrative acceleration, speed, battery and range figures for the fictional APEX range.",
};

export default function PerformancePage() {
  return <PerformanceView />;
}
