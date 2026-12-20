import type { Metadata } from "next";
import { Catalogue } from "@/components/vehicles/Catalogue";
import { PageIntro, Shell } from "@/components/ui/Shell";

export const metadata: Metadata = {
  title: "Vehicles",
  description: "Fictional APEX MOTORS catalogue with search, categories and illustrative specifications.",
};

export default function VehiclesPage() {
  return (
    <Shell className="py-28">
      <PageIntro
        index="02"
        kicker="Catalogue"
        title="Six studies. One silhouette language."
        lede="Filter the fictional range, then open a vehicle for its illustrative specification and the shared studio model."
      />
      <div className="mt-10">
        <Catalogue />
      </div>
    </Shell>
  );
}
