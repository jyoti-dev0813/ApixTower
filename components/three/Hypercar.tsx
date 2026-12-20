"use client";

import { useEffect, useMemo, useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createBodyGeometry } from "@/components/three/geometry";
import { Wheel } from "@/components/three/Wheel";
import type { InteriorOption, PaintOption, Quality, VariantProfile, WheelFinish, WheelOption } from "@/lib/types";

type HypercarProps = {
  paint: PaintOption;
  wheel: WheelOption;
  finish: WheelFinish;
  interior: InteriorOption;
  headlights: boolean;
  variant: VariantProfile;
  quality: Quality;
  reducedMotion: boolean;
  glassOpen?: boolean;
  showHotspots?: boolean;
};

const HOTSPOTS = [
  { id: "power", position: [1.55, 0.62, 0] as [number, number, number], title: "Powertrain", body: "Illustrated tri-motor layout. The studio model does not simulate torque." },
  { id: "aero", position: [-1.85, 0.95, 0] as [number, number, number], title: "Aero", body: "Splitter, instanced diffuser fins and a wing scaled to the vehicle brief." },
  { id: "wheel", position: [1.35, 0.4, 1.05] as [number, number, number], title: "Wheel", body: "Design and finish change the rim geometry and the metal material." },
];

export function Hypercar({
  paint,
  wheel,
  finish,
  interior,
  headlights,
  variant,
  quality,
  reducedMotion,
  glassOpen = false,
  showHotspots = false,
}: HypercarProps) {
  const root = useRef<THREE.Group>(null);
  const headlamp = useRef<THREE.MeshStandardMaterial>(null);
  const bodyGeometry = useMemo(() => createBodyGeometry(4.55 * variant.length, 1.78 * variant.width), [variant.length, variant.width]);

  const paintMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: paint.color,
        metalness: paint.metalness,
        roughness: paint.roughness,
        clearcoat: quality === "low" ? 0.35 : 1,
        clearcoatRoughness: 0.1,
        envMapIntensity: quality === "low" ? 0.7 : 1.4,
      }),
    [quality, paint.color, paint.metalness, paint.roughness],
  );

  const skirtMaterial = useMemo(() => {
    const material = paintMaterial.clone();
    material.color.multiplyScalar(0.32);
    material.roughness = Math.min(1, paint.roughness + 0.25);
    material.clearcoat = 0.2;
    return material;
  }, [paintMaterial, paint.roughness]);

  useEffect(() => {
    return () => {
      bodyGeometry.dispose();
      paintMaterial.dispose();
      skirtMaterial.dispose();
    };
  }, [bodyGeometry, paintMaterial, skirtMaterial]);

  useFrame((state) => {
    if (root.current && !reducedMotion) {
      root.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.012;
    }
    if (headlamp.current) {
      const pulse = reducedMotion ? 1 : 0.85 + Math.sin(state.clock.elapsedTime * 3.2) * 0.15;
      headlamp.current.emissiveIntensity = headlights ? 2.1 * pulse : 0.08;
    }
  });

  const wheelPositions: [number, number, number][] = [
    [1.32, 0.34, 0.86],
    [1.32, 0.34, -0.86],
    [-1.34, 0.34, 0.86],
    [-1.34, 0.34, -0.86],
  ];

  return (
    <group ref={root} scale={[1, variant.stance, 1]}>
      <mesh geometry={bodyGeometry} material={paintMaterial} castShadow={quality !== "low"} />

      <mesh position={[2.05, 0.28, 0]} material={paintMaterial} castShadow={quality !== "low"}>
        <boxGeometry args={[0.55, 0.12, 1.15]} />
      </mesh>
      <mesh position={[2.28, 0.22, 0]} material={skirtMaterial}>
        <boxGeometry args={[0.28, 0.04, 1.55]} />
      </mesh>
      <mesh position={[-2.05, 0.34, 0]} material={paintMaterial} castShadow={quality !== "low"}>
        <boxGeometry args={[0.42, 0.22, 1.45]} />
      </mesh>
      <mesh position={[0.15, 0.32, 0.9]} material={skirtMaterial}>
        <boxGeometry args={[2.2, 0.08, 0.08]} />
      </mesh>
      <mesh position={[0.15, 0.32, -0.9]} material={skirtMaterial}>
        <boxGeometry args={[2.2, 0.08, 0.08]} />
      </mesh>

      <group position={[-1.95, 0.22, 0]}>
        <DiffuserFins />
      </group>

      <group position={[-1.92, 0.62 + variant.wing * 0.16, 0]} scale={[Math.max(0.35, variant.wing), Math.max(0.35, variant.wing), 1]}>
        <mesh material={paintMaterial} castShadow={quality !== "low"}>
          <boxGeometry args={[0.42, 0.045, 1.55]} />
        </mesh>
        <mesh position={[-0.02, -0.16, 0.42]} material={skirtMaterial}>
          <boxGeometry args={[0.04, 0.28, 0.04]} />
        </mesh>
        <mesh position={[-0.02, -0.16, -0.42]} material={skirtMaterial}>
          <boxGeometry args={[0.04, 0.28, 0.04]} />
        </mesh>
      </group>

      <Canopy
        cabin={variant.cabin}
        quality={quality}
        glassOpen={glassOpen}
        interior={interior}
      />

      <mesh position={[1.95, 0.42, 0]}>
        <boxGeometry args={[0.06, 0.035, 1.42]} />
        <meshStandardMaterial
          ref={headlamp}
          color={headlights ? "#f4f8ff" : "#8ea0b8"}
          emissive={headlights ? "#e7f1ff" : "#101820"}
          emissiveIntensity={headlights ? 2.1 : 0.08}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[-2.18, 0.42, 0]}>
        <boxGeometry args={[0.04, 0.028, 1.35]} />
        <meshStandardMaterial
          color={headlights ? "#ffd0d8" : "#6e4048"}
          emissive={headlights ? "#ff4d6d" : "#2a1016"}
          emissiveIntensity={headlights ? 2.4 : 0.05}
          toneMapped={false}
        />
      </mesh>
      {headlights ? <HeadlightBeam quality={quality} /> : null}

      {wheelPositions.map((position) => (
        <mesh key={`fender-${position.join("-")}`} position={[position[0], 0.5, position[2] * 0.78]} scale={[0.62, 0.28, 0.38]} material={paintMaterial}>
          <sphereGeometry args={[0.5, 28, 18]} />
        </mesh>
      ))}

      {wheelPositions.map((position) => (
        <group key={position.join("-")} position={position}>
          <Wheel design={wheel} finish={finish} reducedMotion={reducedMotion} />
        </group>
      ))}

      <mesh position={[1.42, 0.62, 0.78]}>
        <boxGeometry args={[0.12, 0.05, 0.08]} />
        <meshStandardMaterial color="#1b1e24" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[1.42, 0.62, -0.78]}>
        <boxGeometry args={[0.12, 0.05, 0.08]} />
        <meshStandardMaterial color="#1b1e24" metalness={0.4} roughness={0.4} />
      </mesh>

      {showHotspots
        ? HOTSPOTS.map((hotspot) => (
            <Html key={hotspot.id} position={hotspot.position} center distanceFactor={7} zIndexRange={[30, 0]}>
              <div className="group relative">
                <button
                  type="button"
                  className="grid h-5 w-5 place-items-center rounded-full border border-white/70 bg-ink/70"
                  aria-label={hotspot.title}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                </button>
                <div className="pointer-events-none absolute left-7 top-1/2 hidden w-52 -translate-y-1/2 rounded-2xl border border-white/10 bg-ink/90 p-3 text-left group-hover:block group-focus-within:block">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-ice">{hotspot.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-silver">{hotspot.body}</p>
                </div>
              </div>
            </Html>
          ))
        : null}
    </group>
  );
}

function HeadlightBeam({ quality }: { quality: Quality }) {
  const target = useMemo(() => {
    const object = new THREE.Object3D();
    object.position.set(8, 0.15, 0);
    return object;
  }, []);

  return (
    <>
      <primitive object={target} />
      <spotLight
        position={[2.2, 0.5, 0]}
        angle={0.5}
        penumbra={0.75}
        intensity={quality === "low" ? 4 : 10}
        distance={16}
        color="#eef5ff"
        target={target}
      />
    </>
  );
}

function DiffuserFins() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new THREE.BoxGeometry(0.26, 0.1, 0.018), []);
  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#12141a", metalness: 0.55, roughness: 0.4 }),
    [],
  );

  useEffect(() => {
    const current = mesh.current;
    if (!current) return;
    const dummy = new THREE.Object3D();
    for (let index = 0; index < 6; index += 1) {
      dummy.position.set(0, 0, -0.42 + index * 0.168);
      dummy.updateMatrix();
      current.setMatrixAt(index, dummy.matrix);
    }
    current.instanceMatrix.needsUpdate = true;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return <instancedMesh ref={mesh} args={[geometry, material, 6]} />;
}

function Canopy({
  cabin,
  quality,
  glassOpen,
  interior,
}: {
  cabin: number;
  quality: Quality;
  glassOpen: boolean;
  interior: InteriorOption;
}) {
  const transmission = quality === "low" || glassOpen ? 0 : 0.86;
  const opacity = glassOpen ? 0.12 : quality === "low" ? 0.38 : 1;

  return (
    <group position={[0.05, 0.5, 0]} scale={[1, cabin, 0.9]}>
      <mesh position={[0.58, 0.14, 0]} rotation={[0, 0, -0.68]}>
        <boxGeometry args={[0.78, 0.012, 0.78]} />
        <meshPhysicalMaterial color="#071018" roughness={0.05} metalness={0.04} transmission={transmission} thickness={0.2} transparent opacity={opacity} />
      </mesh>
      <mesh position={[-0.02, 0.3, 0]}>
        <boxGeometry args={[0.72, 0.012, 0.74]} />
        <meshPhysicalMaterial color="#0a121c" roughness={0.08} metalness={0.08} transparent opacity={Math.min(0.85, opacity)} />
      </mesh>
      <mesh position={[-0.48, 0.16, 0]} rotation={[0, 0, 0.72]}>
        <boxGeometry args={[0.42, 0.012, 0.72]} />
        <meshPhysicalMaterial color="#071018" roughness={0.05} transmission={transmission} thickness={0.2} transparent opacity={opacity} />
      </mesh>
      <mesh position={[0.02, 0.14, 0.39]}>
        <boxGeometry args={[0.78, 0.16, 0.012]} />
        <meshPhysicalMaterial color="#071018" roughness={0.05} transmission={transmission} thickness={0.15} transparent opacity={opacity} />
      </mesh>
      <mesh position={[0.02, 0.14, -0.39]}>
        <boxGeometry args={[0.78, 0.16, 0.012]} />
        <meshPhysicalMaterial color="#071018" roughness={0.05} transmission={transmission} thickness={0.15} transparent opacity={opacity} />
      </mesh>

      <mesh position={[0.28, 0.05, 0]}>
        <boxGeometry args={[0.55, 0.04, 0.62]} />
        <meshStandardMaterial color={interior.accent} roughness={0.8} />
      </mesh>
      <Seat position={[-0.12, 0.08, 0.16]} interior={interior} />
      <Seat position={[-0.12, 0.08, -0.16]} interior={interior} />
      <mesh position={[0.36, 0.12, 0]} rotation={[0.4, 0, 0]}>
        <torusGeometry args={[0.07, 0.01, 8, 16]} />
        <meshStandardMaterial color="#d7dde8" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Seat({ position, interior }: { position: [number, number, number]; interior: InteriorOption }) {
  return (
    <group position={position} scale={[1, 1, interior.bolster]}>
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.32, 0.08, 0.28]} />
        <meshStandardMaterial color={interior.color} roughness={0.74} />
      </mesh>
      <mesh position={[-0.12, 0.16, 0]}>
        <boxGeometry args={[0.08, 0.22, 0.26]} />
        <meshStandardMaterial color={interior.color} roughness={0.74} />
      </mesh>
      {interior.bolster > 1.05 ? (
        <mesh position={[0.02, 0.08, 0]}>
          <boxGeometry args={[0.16, 0.04, 0.16]} />
          <meshStandardMaterial color="#ef4444" roughness={0.5} />
        </mesh>
      ) : null}
    </group>
  );
}
