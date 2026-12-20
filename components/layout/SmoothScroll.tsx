"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { subscribeScrollLock } from "@/lib/scroll-lock";
import { useReducedMotion } from "@/hooks/use-environment";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    const removeLock = subscribeScrollLock((locked) => {
      if (locked) lenis.stop();
      else lenis.start();
    });
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refresh);
      removeLock();
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, [reduced]);

  return children;
}
