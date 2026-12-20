"use client";

import { useEffect, useRef } from "react";
import { paintFrame } from "@/components/gallery/paint-frame";

export function FrameCanvas({ id, title }: { id: string; title: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * ratio));
      canvas.height = Math.max(1, Math.floor(rect.height * ratio));
      const context = canvas.getContext("2d");
      if (!context) return;
      paintFrame(context, id, canvas.width, canvas.height);
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [id]);

  return <canvas ref={ref} className="h-full w-full" role="img" aria-label={title} />;
}
