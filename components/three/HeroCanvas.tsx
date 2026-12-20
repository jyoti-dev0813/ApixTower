"use client";

import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { FallbackCar } from "@/components/three/FallbackCar";
import { HeroScene } from "@/components/three/HeroScene";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";
import { detectQuality, hasWebGL, useReducedMotion } from "@/hooks/use-environment";
import { getPaint } from "@/data/options";
import { MODEL_NOTE } from "@/data/content";

export default function HeroCanvas({
  progressRef,
  active,
}: {
  progressRef: { current: number };
  active: boolean;
}) {
  const [quality] = useState(detectQuality);
  const [webgl] = useState(hasWebGL);
  const reducedMotion = useReducedMotion();

  if (!webgl) {
    return <FallbackCar paint={getPaint("electric")} label={MODEL_NOTE} />;
  }

  return (
    <SceneErrorBoundary fallback={<FallbackCar paint={getPaint("electric")} label={MODEL_NOTE} />}>
      <Canvas
        frameloop={active ? "always" : "never"}
        shadows={quality !== "low"}
        dpr={quality === "high" ? [1, 1.6] : quality === "medium" ? [1, 1.3] : [1, 1.1]}
        camera={{ position: [4.9, 1.75, 5.5], fov: 32, near: 0.1, far: 60 }}
        gl={{ antialias: quality !== "low", alpha: false, powerPreference: "high-performance" }}
        style={{ touchAction: "none" }}
        aria-label="Procedural studio model of a fictional APEX hypercar"
      >
        <HeroScene progressRef={progressRef} quality={quality} reducedMotion={reducedMotion} />
      </Canvas>
    </SceneErrorBoundary>
  );
}
