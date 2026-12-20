"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { getEnvironment, getFinish, getInterior, getPaint, getWheel } from "@/data/options";
import { vehicles } from "@/data/vehicles";
import { Effects } from "@/components/three/Effects";
import { Hypercar } from "@/components/three/Hypercar";
import { Studio } from "@/components/three/Studio";
import type { Quality } from "@/lib/types";

const curve = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(4.9, 1.75, 5.5),
    new THREE.Vector3(3.5, 1.25, 4.3),
    new THREE.Vector3(2.15, 0.82, 2.35),
    new THREE.Vector3(0.35, 1.2, 2.55),
    new THREE.Vector3(5.1, 1.15, 0.35),
    new THREE.Vector3(3.2, 2.15, 4.6),
  ],
  false,
  "catmullrom",
  0.4,
);

export function HeroScene({
  progressRef,
  quality,
  reducedMotion,
}: {
  progressRef: { current: number };
  quality: Quality;
  reducedMotion: boolean;
}) {
  const yaw = useRef(0);
  const pitch = useRef(0);
  const car = useRef<THREE.Group>(null);
  const point = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const { gl, camera } = useThree();
  const vehicle = vehicles[0];
  const environment = getEnvironment("midnight");

  useEffect(() => {
    const element = gl.domElement;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      yaw.current += (event.clientX - lastX) * 0.005;
      pitch.current = THREE.MathUtils.clamp(pitch.current + (event.clientY - lastY) * 0.003, -0.35, 0.4);
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const up = () => {
      dragging = false;
    };

    element.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      element.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [gl]);

  useFrame((state) => {
    const progress = progressRef.current ?? 0;
    curve.getPoint(progress, point);
    const parallaxX = reducedMotion ? 0 : state.pointer.x * 0.35;
    const parallaxY = reducedMotion ? 0 : state.pointer.y * 0.18;
    const cos = Math.cos(yaw.current);
    const sin = Math.sin(yaw.current);
    const x = point.x + parallaxX;
    const z = point.z;
    camera.position.set(x * cos - z * sin, point.y + pitch.current + parallaxY, x * sin + z * cos);

    if (progress < 0.32) look.set(0.1, 0.48, 0);
    else if (progress < 0.48) look.set(1.5, 0.46, 0);
    else if (progress < 0.64) look.set(0.1, 0.78, 0);
    else if (progress < 0.82) look.set(0, 0.45, 0);
    else look.set(-1.3, 0.62, 0);
    camera.lookAt(look);

    if (car.current) {
      const idle = reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.35) * 0.04;
      car.current.rotation.y = progress * Math.PI * 0.55 + idle;
    }
  });

  return (
    <>
      <Studio environment={environment} quality={quality} reducedMotion={reducedMotion} />
      <group ref={car}>
        <Hypercar
          paint={getPaint(vehicle.defaultPaint)}
          wheel={getWheel(vehicle.defaultWheel)}
          finish={getFinish("brushed-silver")}
          interior={getInterior(vehicle.defaultInterior)}
          headlights
          variant={vehicle.variant}
          quality={quality}
          reducedMotion={reducedMotion}
          showHotspots
        />
      </group>
      <Effects quality={quality} depthOfField />
    </>
  );
}
