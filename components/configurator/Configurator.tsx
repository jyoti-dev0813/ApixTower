"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  clearStoredConfig,
  defaultConfiguration,
  loadInitialConfig,
  writeConfigToUrl,
  writeStoredConfig,
} from "@/lib/configuration";
import { setScrollLocked } from "@/lib/scroll-lock";
import { StudioSkeleton } from "@/components/three/FallbackCar";
import { ConfigPanel } from "@/components/configurator/ConfigPanel";
import type { Configuration } from "@/lib/types";

const ConfiguratorCanvas = dynamic(() => import("@/components/three/ConfiguratorCanvas"), {
  ssr: false,
  loading: () => <StudioSkeleton label="Preparing the configurator" />,
});

export function Configurator() {
  const [config, setConfig] = useState<Configuration>(() => defaultConfiguration());
  const [ready, setReady] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);
  const [shareMessage, setShareMessage] = useState<string | null>(null);
  const zoomRef = useRef(0);

  useEffect(() => {
    setConfig(loadInitialConfig());
    setReady(true);
    setScrollLocked(true);
    return () => setScrollLocked(false);
  }, []);

  useEffect(() => {
    if (!ready) return;
    writeConfigToUrl(config);
  }, [config, ready]);

  const update = (patch: Partial<Configuration>) => {
    setSavedMessage(null);
    setConfig((current) => ({ ...current, ...patch }));
  };

  const save = () => {
    writeStoredConfig(config);
    setSavedMessage("Saved on this device. It will load the next time you open the configurator without a shared link.");
  };

  const share = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setShareMessage("Link copied. Opening it restores this configuration.");
    } catch {
      setShareMessage(url);
    }
  };

  const reset = () => {
    clearStoredConfig();
    setConfig(defaultConfiguration(config.vehicle));
    setSavedMessage("Configuration reset for this vehicle.");
    setShareMessage(null);
  };

  return (
    <div className="relative h-dvh overflow-hidden bg-ink">
      <div className="absolute inset-x-0 bottom-8 top-0 md:right-[400px]">
        {ready ? (
          <ConfiguratorCanvas config={config} active zoomRef={zoomRef} />
        ) : (
          <StudioSkeleton label="Reading your configuration" />
        )}
      </div>
      <aside className="absolute bottom-8 left-0 right-0 z-20 max-h-[48dvh] overflow-hidden border-t border-white/10 bg-ink/88 p-4 backdrop-blur-md md:bottom-8 md:left-auto md:top-24 md:max-h-[calc(100dvh-8rem)] md:w-[400px] md:border-l md:border-t-0 md:bg-ink/75">
        <ConfigPanel
          config={config}
          onChange={update}
          onReset={reset}
          onSave={save}
          onShare={() => void share()}
          onZoom={(delta) => {
            zoomRef.current += delta;
          }}
          savedMessage={savedMessage}
          shareMessage={shareMessage}
        />
      </aside>
    </div>
  );
}
