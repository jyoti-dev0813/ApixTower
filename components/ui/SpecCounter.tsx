"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-environment";

export function SpecCounter({
  value,
  suffix = "",
  label,
  note,
}: {
  value: number;
  suffix?: string;
  label: string;
  note?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(reduced ? value : 0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1100);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, reduced, value]);

  const formatted = Number.isInteger(value) ? Math.round(display).toLocaleString("en-US") : display.toFixed(1);

  return (
    <div ref={ref}>
      <p className="display text-5xl text-paper md:text-6xl">
        {formatted}
        <span className="ml-1 text-2xl text-ice">{suffix}</span>
      </p>
      <p className="mt-3 text-sm uppercase tracking-[0.22em] text-mist">{label}</p>
      {note ? <p className="mt-2 text-xs text-mist">{note}</p> : null}
    </div>
  );
}
