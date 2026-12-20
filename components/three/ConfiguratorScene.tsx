"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { getCamera, getEnvironment, getFinish, getInterior, getPaint, getWheel } from "@/data/options";
import { getVehicle, vehicles } from "@/data/vehicles";
import { Effects } from "@/components/three/Effects";
import { Hypercar } from "@/components/three/Hypercar";
import { Studio } from "@/components/three/Studio";
import type { Configuration, Quality } from "@/lib/types";

export function ConfiguratorScene({
  config,
  quality,
  reducedMotion,
  zoomRef,
}: {
  config: Configuration;
  quality: Quality;
  reducedMotion: boolean;
  zoomRef: { current: number };
}) {
  const vehicle = getVehicle(config.vehicle) ?? vehicles[0];
  const preset = getCamera(config.camera);
  const spherical = useRef({ theta: preset.theta, phi: preset.phi, radius: preset.radius });
  const target = useRef({ theta: preset.theta, phi: preset.phi, radius: preset.radius, look: new THREE.Vector3(...preset.target) });
  const look = useRef(new THREE.Vector3(...preset.target));
  const dragging = useRef(false);
  const { camera, gl } = useThree();

  useEffect(() => {
    target.current.theta = preset.theta;
    target.current.phi = preset.phi;
    target.current.radius = preset.radius;
    target.current.look.set(...preset.target);
  }, [preset]);

  useEffect(() => {
    const element = gl.domElement;
    let lastX = 0;
    let lastY = 0;

    const down = (event: PointerEvent) => {
      dragging.current = true;
      lastX = event.clientX;
      lastY = event.clientY;
      element.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!dragging.current) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      spherical.current.theta -= dx * 0.008;
      spherical.current.phi = THREE.MathUtils.clamp(spherical.current.phi + dy * 0.006, 0.28, 1.42);
      target.current.theta = spherical.current.theta;
      target.current.phi = spherical.current.phi;
    };
    const up = (event: PointerEvent) => {
      dragging.current = false;
      if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
    };
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      target.current.radius = THREE.MathUtils.clamp(target.current.radius + event.deltaY * 0.004, 2.5, 9.2);
    };

    element.addEventListener("pointerdown", down);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerup", up);
    element.addEventListener("wheel", wheel, { passive: false });
    return () => {
      element.removeEventListener("pointerdown", down);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("wheel", wheel);
    };
  }, [gl]);

  useFrame((_, delta) => {
    if (zoomRef.current) {
      target.current.radius = THREE.MathUtils.clamp(target.current.radius + zoomRef.current, 2.5, 9.2);
      zoomRef.current = 0;
    }
    const current = spherical.current;
    const next = target.current;
    if (!dragging.current) {
      const blend = 1 - Math.exp(-5.5 * delta);
      current.theta += (next.theta - current.theta) * blend;
      current.phi += (next.phi - current.phi) * blend;
      current.radius += (next.radius - current.radius) * blend;
      look.current.lerp(next.look, blend);
    }
    const sinPhi = Math.sin(current.phi);
    camera.position.set(
      look.current.x + current.radius * sinPhi * Math.sin(current.theta),
      look.current.y + current.radius * Math.cos(current.phi),
      look.current.z + current.radius * sinPhi * Math.cos(current.theta),
    );
    camera.lookAt(look.current);
  });

  return (
    <>
      <Studio environment={getEnvironment(config.environment)} quality={quality} reducedMotion={reducedMotion} />
      <Hypercar
        paint={getPaint(config.paint)}
        wheel={getWheel(config.wheel)}
        finish={getFinish(config.finish)}
        interior={getInterior(config.interior)}
        headlights={config.headlights}
        variant={vehicle.variant}
        quality={quality}
        reducedMotion={reducedMotion}
        glassOpen={config.camera === "interior"}
        showHotspots
      />
      <Effects quality={quality} depthOfField={false} />
    </>
  );
}
