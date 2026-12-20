"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CHAPTERS, chapterIndex, MODEL_NOTE } from "@/data/content";
import { StudioSkeleton } from "@/components/three/FallbackCar";
import { Magnetic } from "@/components/ui/Magnetic";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useInView, useReducedMotion } from "@/hooks/use-environment";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
  loading: () => <StudioSkeleton label="Opening the studio" />,
});

export function ScrollStory() {
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const progressRef = useRef(0);
  const { ref: viewRef, inView } = useInView<HTMLDivElement>(0);
  const reduced = useReducedMotion();
  const [chapter, setChapter] = useState(0);
  const active = CHAPTERS[chapter];

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const next = chapterIndex(self.progress);
        setChapter((current) => (current === next ? current : next));
      },
    });
    return () => trigger.kill();
  }, []);

  useEffect(() => {
    if (!title.current || reduced) return;
    const tween = gsap.fromTo(title.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" });
    return () => {
      tween.kill();
    };
  }, [chapter, reduced]);

  return (
    <section ref={section} className="relative h-[340vh] bg-ink">
      <div ref={viewRef} className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0">
          <HeroCanvas progressRef={progressRef} active={inView} />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(7,8,11,0.55)_78%)]" />
        <div className="relative flex h-full flex-col justify-end px-5 pb-16 md:justify-center md:px-12 md:pb-0">
          <div className="pointer-events-auto max-w-xl">
            <p className="kicker">{active.kicker}</p>
            <h1 ref={title} className="display mt-4 text-4xl text-paper sm:text-6xl md:text-7xl">
              {active.title}
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-silver md:text-base">{active.body}</p>
            {active.showActions ? (
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic href="/vehicles" className="rounded-full bg-paper px-5 py-3 text-sm text-ink">
                  Explore APEX
                  <ArrowUpRight size={16} />
                </Magnetic>
                <Magnetic href="/configurator" className="rounded-full border border-white/20 px-5 py-3 text-sm text-silver">
                  Configure Your Car
                </Magnetic>
              </div>
            ) : null}
            <p className="mt-6 max-w-sm text-[11px] leading-relaxed text-mist">{MODEL_NOTE}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
