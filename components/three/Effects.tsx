"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, Vignette } from "@react-three/postprocessing";
import type { DepthOfFieldEffect } from "postprocessing";
import type { Quality } from "@/lib/types";

export function Effects({ quality, depthOfField }: { quality: Quality; depthOfField: boolean }) {
  if (quality === "low") return null;

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom mipmapBlur luminanceThreshold={1.05} intensity={quality === "high" ? 0.72 : 0.45} radius={0.7} />
      {depthOfField && quality === "high" ? <FocusField /> : null}
      <Vignette eskil={false} offset={0.18} darkness={0.72} />
    </EffectComposer>
  );
}

function FocusField() {
  const ref = useRef<DepthOfFieldEffect>(null);
  useFrame(({ camera }) => {
    const material = ref.current?.cocMaterial;
    if (!material) return;
    material.focusDistance = Math.max(2.2, camera.position.length() * 0.92);
  });
  return <DepthOfField ref={ref} focusRange={2.4} bokehScale={1.35} />;
}
