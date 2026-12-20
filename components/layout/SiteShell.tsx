"use client";

import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

function HeaderFallback() {
  return <div className="fixed inset-x-0 top-0 z-40 h-16 bg-ink/80 md:h-20" />;
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-paper focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Suspense fallback={<HeaderFallback />}>
        <Header />
      </Suspense>
      <Suspense fallback={<main id="content">{children}</main>}>
        <Chrome>{children}</Chrome>
      </Suspense>
      <CustomCursor />
    </SmoothScroll>
  );
}

function Chrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const immersive = pathname === "/configurator";

  return (
    <>
      <main id="content">{children}</main>
      <Footer compact={immersive} />
    </>
  );
}
