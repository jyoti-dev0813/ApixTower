"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { displacementFragment, displacementVertex } from "@/components/three/shaders";
import { frameCanvas } from "@/components/gallery/paint-frame";
import { useReducedMotion } from "@/hooks/use-environment";

export function DisplacementStage({ fromId, toId, playing }: { fromId: string; toId: string; playing: boolean }) {
  const mount = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const fromTexture = new THREE.CanvasTexture(frameCanvas(fromId, 1280, 720));
    const toTexture = new THREE.CanvasTexture(frameCanvas(toId, 1280, 720));
    fromTexture.colorSpace = THREE.SRGBColorSpace;
    toTexture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: {
        uFrom: { value: fromTexture },
        uTo: { value: toTexture },
        uProgress: { value: playing && !reduced ? 0 : 1 },
      },
      vertexShader: displacementVertex,
      fragmentShader: displacementFragment,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    let frame = 0;
    const started = performance.now();
    const draw = (now: number) => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (renderer.domElement.width !== Math.floor(width * renderer.getPixelRatio())) {
        renderer.setSize(width, height);
      }
      const progress = reduced || !playing ? 1 : Math.min(1, (now - started) / 700);
      material.uniforms.uProgress.value = progress;
      renderer.render(scene, camera);
      if (progress < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      fromTexture.dispose();
      toTexture.dispose();
      material.dispose();
      mesh.geometry.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [fromId, toId, playing, reduced]);

  return <div ref={mount} className="h-full w-full" />;
}
