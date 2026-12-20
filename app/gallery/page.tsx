import type { Metadata } from "next";
import { GalleryExperience } from "@/components/gallery/GalleryExperience";
import { PageIntro, Shell } from "@/components/ui/Shell";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Original studio frames for the fictional APEX MOTORS brand, with a displacement transition.",
};

export default function GalleryPage() {
  return (
    <div className="py-28">
      <Shell>
        <PageIntro
          index="06"
          kicker="Gallery"
          title="Studio frames, not borrowed photographs."
          lede="Each image is drawn in the browser. Open one to view it full screen. Moving between frames runs a GLSL displacement mix."
        />
      </Shell>
      <div className="mt-10">
        <GalleryExperience />
      </div>
    </div>
  );
}
