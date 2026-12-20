"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Environment, Lightformer, Text } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { floorFragment, floorVertex, ringFragment, ringVertex } from "@/components/three/shaders";
import { SceneErrorBoundary } from "@/components/three/SceneErrorBoundary";
import type { Quality, StudioEnvironment } from "@/lib/types";

type StudioProps = {
  environment: StudioEnvironment;
  quality: Quality;
  reducedMotion: boolean;
  mouseLight?: boolean;
};

export function Studio({ environment, quality, reducedMotion, mouseLight = true }: StudioProps) {
  const gl = useThree((state) => state.gl);

  useMemo(() => {
    gl.toneMappingExposure = environment.exposure;
  }, [gl, environment.exposure]);

  return (
    <>
      <color attach="background" args={[environment.background]} />
      <fog attach="fog" args={[environment.fog, 12, 28]} />
      <ambientLight intensity={quality === "low" ? 0.35 : 0.18} />
      <directionalLight
        position={[4.5, 6.5, 3.5]}
        intensity={quality === "low" ? 1.4 : 2.4}
        color={environment.key}
        castShadow={quality !== "low"}
        shadow-mapSize={[quality === "high" ? 1024 : 512, quality === "high" ? 1024 : 512]}
        shadow-camera-near={1}
        shadow-camera-far={18}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-4, 2.5, -3]} intensity={1.1} color={environment.rim} />
      {mouseLight ? <MouseLight color={environment.accent} enabled={!reducedMotion} /> : null}

      <Environment resolution={quality === "low" ? 64 : quality === "medium" ? 128 : 256} environmentIntensity={quality === "low" ? 0.55 : 1}>
        {environment.lights.map((light) => (
          <Lightformer
            key={`${light.color}-${light.position.join(",")}`}
            form="rect"
            color={light.color}
            intensity={quality === "low" ? light.intensity * 0.55 : light.intensity}
            position={light.position}
            scale={light.scale}
            rotation={light.rotation}
          />
        ))}
      </Environment>

      <Floor environment={environment} quality={quality} />
      <EnergyRing color={environment.accent} paused={reducedMotion || quality === "low"} />
      {quality === "low" ? <BlobShadow /> : null}
      {quality !== "low" && !reducedMotion ? <Particles count={quality === "high" ? 140 : 70} color={environment.accent} /> : null}

      <SceneErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <Text
            position={[0, 1.35, -3.4]}
            fontSize={1.35}
            color="#d7dde8"
            fillOpacity={0.09}
            anchorX="center"
            anchorY="middle"
          >
            APEX
          </Text>
        </Suspense>
      </SceneErrorBoundary>
    </>
  );
}

function MouseLight({ color, enabled }: { color: string; enabled: boolean }) {
  const light = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (!light.current) return;
    const x = enabled ? state.pointer.x * 3.2 : 0;
    const y = 1.4 + (enabled ? state.pointer.y * 0.8 : 0);
    light.current.position.set(x, y, 2.4);
  });
  return <pointLight ref={light} intensity={10} distance={9} color={color} />;
}

function Floor({ environment, quality }: { environment: StudioEnvironment; quality: Quality }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uAccent: { value: new THREE.Color(environment.accent) },
        },
        vertexShader: floorVertex,
        fragmentShader: floorFragment,
      }),
    [environment.accent],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uMouse.value.set(state.pointer.x * 0.5 + 0.5, state.pointer.y * 0.5 + 0.5);
    material.uniforms.uAccent.value.set(environment.accent);
  });

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[14, quality === "low" ? 24 : 64]} />
        <meshStandardMaterial color={environment.floor} roughness={0.92} metalness={0.04} />
      </mesh>
      {quality !== "low" ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <planeGeometry args={[16, 16, 48, 48]} />
          <primitive object={material} attach="material" />
        </mesh>
      ) : null}
    </group>
  );
}

function EnergyRing({ color, paused }: { color: string; paused: boolean }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color(color) },
        },
        vertexShader: ringVertex,
        fragmentShader: ringFragment,
      }),
    [color],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame((state) => {
    if (!paused) material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uColor.value.set(color);
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
      <planeGeometry args={[4.8, 4.8]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function BlobShadow() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
      <circleGeometry args={[1.7, 32]} />
      <meshBasicMaterial color="#000000" transparent opacity={0.38} depthWrite={false} />
    </mesh>
  );
}

function Particles({ count, color }: { count: number; color: string }) {
  const points = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (Math.random() - 0.5) * 12;
      positions[index * 3 + 1] = Math.random() * 4.2;
      positions[index * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color={color} size={0.028} transparent opacity={0.55} depthWrite={false} sizeAttenuation />
    </points>
  );
}
