"use client";

import type { PaintOption } from "@/lib/types";

export function FallbackCar({ paint, label }: { paint: PaintOption; label: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#1a2230,transparent_58%),linear-gradient(#07080b,#07080b)] px-6 text-center">
      <svg viewBox="0 0 640 220" className="w-full max-w-3xl" role="img" aria-label={label}>
        <path
          d="M40 150 L90 142 L140 110 L230 78 L340 70 L430 108 L520 124 L590 138 L600 156 L520 162 L470 150 L400 168 L250 168 L190 150 L110 162 Z"
          fill={paint.color}
        />
        <path d="M230 108 L300 86 L390 84 L450 112" fill="none" stroke="#9ec9ff" strokeWidth="3" />
        <circle cx="190" cy="162" r="28" fill="#0c0e12" />
        <circle cx="470" cy="162" r="28" fill="#0c0e12" />
        <circle cx="190" cy="162" r="12" fill="#c9d2dc" />
        <circle cx="470" cy="162" r="12" fill="#c9d2dc" />
      </svg>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-mist">
        WebGL is unavailable in this browser, so the studio is showing a flat silhouette. Paint changes still apply. Rotation, materials and lighting need WebGL.
      </p>
    </div>
  );
}

export function StudioSkeleton({ label = "Opening the studio" }: { label?: string }) {
  return (
    <div className="grid h-full w-full place-items-center bg-ink">
      <div className="text-center">
        <p className="kicker">{label}</p>
        <div className="mx-auto mt-5 h-px w-24 bg-electric" />
      </div>
    </div>
  );
}
