"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { WheelFinish, WheelOption } from "@/lib/types";

type WheelProps = {
  design: WheelOption;
  finish: WheelFinish;
  reducedMotion: boolean;
  radius?: number;
};

function InstancedSpokes({
  count,
  length,
  width,
  depth,
  finish,
  orbit,
  z = 0.05,
}: {
  count: number;
  length: number;
  width: number;
  depth: number;
  finish: WheelFinish;
  orbit: number;
  z?: number;
}) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new THREE.BoxGeometry(length, width, depth), [length, width, depth]);
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: finish.color,
        metalness: finish.metalness,
        roughness: finish.roughness,
        clearcoat: 0.6,
        clearcoatRoughness: 0.2,
      }),
    [finish.color, finish.metalness, finish.roughness],
  );

  useEffect(() => {
    const current = mesh.current;
    if (!current) return;
    const dummy = new THREE.Object3D();
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * orbit, Math.sin(angle) * orbit, z);
      dummy.rotation.set(0, 0, angle);
      dummy.updateMatrix();
      current.setMatrixAt(index, dummy.matrix);
    }
    current.instanceMatrix.needsUpdate = true;
  }, [count, orbit, z]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return <instancedMesh ref={mesh} args={[geometry, material, count]} />;
}

export function Wheel({ design, finish, reducedMotion, radius = 0.34 }: WheelProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.z = -state.clock.elapsedTime * 0.45;
  });

  const spoke =
    design.id === "forged-turbine"
      ? { count: 16, length: radius * 0.62, width: 0.016, depth: 0.05 }
      : design.id === "monoblock"
        ? { count: 8, length: 0.05, width: 0.05, depth: 0.03 }
        : { count: 5, length: radius * 0.58, width: 0.055, depth: 0.07 };

  return (
    <group ref={group}>
      <mesh>
        <torusGeometry args={[radius, 0.062, 18, 40]} />
        <meshStandardMaterial color="#1a1c20" roughness={0.9} metalness={0.02} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius * 0.78, radius * 0.78, 0.16, 40]} />
        <meshPhysicalMaterial
          color={finish.color}
          metalness={finish.metalness}
          roughness={finish.roughness}
          clearcoat={finish.roughness < 0.15 ? 1 : 0.45}
          clearcoatRoughness={0.12}
        />
      </mesh>
      {design.id === "monoblock" ? (
        <mesh position={[0, 0, 0.07]}>
          <cylinderGeometry args={[radius * 0.7, radius * 0.7, 0.05, 40]} />
          <meshPhysicalMaterial
            color={finish.color}
            metalness={finish.metalness}
            roughness={Math.max(0.08, finish.roughness - 0.05)}
            clearcoat={0.8}
          />
        </mesh>
      ) : null}
      <InstancedSpokes
        count={spoke.count}
        length={design.id === "monoblock" ? 0.07 : spoke.length}
        width={design.id === "monoblock" ? 0.07 : spoke.width}
        depth={spoke.depth}
        orbit={design.id === "monoblock" ? radius * 0.4 : spoke.length * 0.5}
        finish={design.id === "monoblock" ? { ...finish, color: "#090a0c", metalness: 0.4, roughness: 0.55 } : finish}
        z={design.id === "monoblock" ? 0.1 : 0.06}
      />
      <mesh position={[0, 0, 0.09]}>
        <cylinderGeometry args={[0.06, 0.06, 0.04, 20]} />
        <meshStandardMaterial color="#d7dde8" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius * 0.42, radius * 0.42, 0.03, 28]} />
        <meshStandardMaterial color="#8d98a8" metalness={0.7} roughness={0.35} />
      </mesh>
    </group>
  );
}
