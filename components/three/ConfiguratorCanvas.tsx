"use client";

import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { getPaint } from "@/data/options";
import { FallbackCar } from "@/components/three/FallbackCar";
import { ConfiguratorScene } from "@/components/three/ConfiguratorScene";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";
import { detectQuality, hasWebGL, useReducedMotion } from "@/hooks/use-environment";
import { MODEL_NOTE } from "@/data/content";
import type { Configuration } from "@/lib/types";

export default function ConfiguratorCanvas({
  config,
  active,
  zoomRef,
}: {
  config: Configuration;
  active: boolean;
  zoomRef: { current: number };
}) {
  const [quality] = useState(detectQuality);
  const [webgl] = useState(hasWebGL);
  const reducedMotion = useReducedMotion();
  const paint = getPaint(config.paint);

  if (!webgl) return <FallbackCar paint={paint} label={MODEL_NOTE} />;

  return (
    <SceneErrorBoundary fallback={<FallbackCar paint={paint} label={MODEL_NOTE} />}>
      <Canvas
        frameloop={active ? "always" : "never"}
        shadows={quality !== "low"}
        dpr={quality === "high" ? [1, 1.5] : quality === "medium" ? [1, 1.25] : [1, 1]}
        camera={{ position: [4.2, 1.6, 5.2], fov: 32, near: 0.1, far: 60 }}
        gl={{ antialias: quality !== "low", alpha: false, powerPreference: "high-performance" }}
        style={{ touchAction: "none" }}
        aria-label="Interactive configurator for the procedural APEX studio model"
      >
        <ConfiguratorScene config={config} quality={quality} reducedMotion={reducedMotion} zoomRef={zoomRef} />
      </Canvas>
    </SceneErrorBoundary>
  );
}
