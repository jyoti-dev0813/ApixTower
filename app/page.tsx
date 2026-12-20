import { FeaturedVehicle } from "@/components/home/FeaturedVehicle";
import { PerformanceBand } from "@/components/home/PerformanceBand";
import { Philosophy } from "@/components/home/Philosophy";
import { TechnologyShowcase } from "@/components/home/TechnologyShowcase";
import { InteriorPreview } from "@/components/home/InteriorPreview";
import { Testimonials, TestDriveCta } from "@/components/home/Closing";
import { ScrollStory } from "@/components/home/ScrollStory";

export default function HomePage() {
  return (
    <>
      <ScrollStory />
      <FeaturedVehicle />
      <PerformanceBand />
      <Philosophy />
      <TechnologyShowcase />
      <InteriorPreview />
      <Testimonials />
      <TestDriveCta />
    </>
  );
}
