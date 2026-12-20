"use client";

import type { ReactNode } from "react";
import { CAMERAS, ENVIRONMENTS, INTERIORS, PAINTS, WHEEL_FINISHES, WHEELS } from "@/data/options";
import { vehicles } from "@/data/vehicles";
import { MODEL_NOTE, PRICE_NOTE } from "@/data/content";
import { formatPrice, priceConfiguration } from "@/lib/configuration";
import type { Configuration } from "@/lib/types";

export function ConfigPanel({
  config,
  onChange,
  onReset,
  onSave,
  onShare,
  onZoom,
  savedMessage,
  shareMessage,
}: {
  config: Configuration;
  onChange: (patch: Partial<Configuration>) => void;
  onReset: () => void;
  onSave: () => void;
  onShare: () => void;
  onZoom: (delta: number) => void;
  savedMessage: string | null;
  shareMessage: string | null;
}) {
  const priced = priceConfiguration(config);

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 space-y-6 overflow-auto pr-1">
        <div>
          <p className="kicker">Configurator</p>
          <h1 className="display mt-2 text-3xl text-paper">Build the study.</h1>
          <p className="mt-2 text-xs leading-relaxed text-mist">{MODEL_NOTE} All models share this prototype. Proportions change with the vehicle.</p>
        </div>

        <label className="block">
          <span className="kicker">Vehicle</span>
          <select
            value={config.vehicle}
            onChange={(event) => onChange({ vehicle: event.target.value })}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-ink px-3 py-3 text-sm text-silver"
          >
            {vehicles.map((vehicle) => (
              <option key={vehicle.slug} value={vehicle.slug}>
                {vehicle.name}
              </option>
            ))}
          </select>
        </label>

        <OptionGroup label="Paint">
          <div className="grid grid-cols-3 gap-2">
            {PAINTS.map((paint) => (
              <button
                key={paint.id}
                type="button"
                aria-pressed={config.paint === paint.id}
                onClick={() => onChange({ paint: paint.id })}
                className={`rounded-2xl border p-2 text-left ${config.paint === paint.id ? "border-electric" : "border-white/10"}`}
              >
                <span className="block h-8 rounded-xl" style={{ background: paint.color }} />
                <span className="mt-2 block text-[11px] leading-tight text-silver">{paint.name}</span>
              </button>
            ))}
          </div>
        </OptionGroup>

        <OptionGroup label="Wheels">
          <div className="space-y-2">
            {WHEELS.map((wheel) => (
              <button
                key={wheel.id}
                type="button"
                aria-pressed={config.wheel === wheel.id}
                onClick={() => onChange({ wheel: wheel.id })}
                className={`w-full rounded-2xl border px-3 py-3 text-left ${config.wheel === wheel.id ? "border-electric" : "border-white/10"}`}
              >
                <span className="block text-sm text-paper">{wheel.name}</span>
                <span className="mt-1 block text-xs text-mist">{wheel.description}</span>
              </button>
            ))}
          </div>
        </OptionGroup>

        <OptionGroup label="Wheel finish">
          <div className="grid grid-cols-2 gap-2">
            {WHEEL_FINISHES.map((finish) => (
              <button
                key={finish.id}
                type="button"
                aria-pressed={config.finish === finish.id}
                onClick={() => onChange({ finish: finish.id })}
                className={`rounded-2xl border px-3 py-3 text-left text-sm ${config.finish === finish.id ? "border-electric text-paper" : "border-white/10 text-silver"}`}
              >
                <span className="mr-2 inline-block h-3 w-3 rounded-full align-middle" style={{ background: finish.color }} />
                {finish.name}
              </button>
            ))}
          </div>
        </OptionGroup>

        <OptionGroup label="Interior">
          <div className="grid grid-cols-2 gap-2">
            {INTERIORS.map((interior) => (
              <button
                key={interior.id}
                type="button"
                aria-pressed={config.interior === interior.id}
                onClick={() => onChange({ interior: interior.id })}
                className={`rounded-2xl border px-3 py-3 text-left text-sm ${config.interior === interior.id ? "border-electric text-paper" : "border-white/10 text-silver"}`}
              >
                <span className="mr-2 inline-block h-3 w-3 rounded-full align-middle" style={{ background: interior.color }} />
                {interior.name}
              </button>
            ))}
          </div>
        </OptionGroup>

        <OptionGroup label="Light and environment">
          <button
            type="button"
            aria-pressed={config.headlights}
            onClick={() => onChange({ headlights: !config.headlights })}
            className={`mb-3 w-full rounded-2xl border px-3 py-3 text-left text-sm ${config.headlights ? "border-electric text-paper" : "border-white/10 text-silver"}`}
          >
            Headlights {config.headlights ? "on" : "off"}
          </button>
          <div className="grid grid-cols-2 gap-2">
            {ENVIRONMENTS.map((environment) => (
              <button
                key={environment.id}
                type="button"
                aria-pressed={config.environment === environment.id}
                onClick={() => onChange({ environment: environment.id })}
                className={`rounded-2xl border px-3 py-3 text-left text-sm ${config.environment === environment.id ? "border-electric text-paper" : "border-white/10 text-silver"}`}
              >
                <span className="mb-2 block h-2 rounded-full" style={{ background: environment.accent }} />
                {environment.name}
              </button>
            ))}
          </div>
        </OptionGroup>

        <OptionGroup label="Camera">
          <div className="flex flex-wrap gap-2">
            {CAMERAS.map((camera) => (
              <button
                key={camera.id}
                type="button"
                aria-pressed={config.camera === camera.id}
                onClick={() => onChange({ camera: camera.id })}
                className={`rounded-full border px-3 py-2 text-xs uppercase tracking-[0.14em] ${config.camera === camera.id ? "border-electric text-paper" : "border-white/10 text-mist"}`}
              >
                {camera.name}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => onZoom(-0.6)} className="rounded-full border border-white/15 px-4 py-2 text-sm">
              Zoom in
            </button>
            <button type="button" onClick={() => onZoom(0.6)} className="rounded-full border border-white/15 px-4 py-2 text-sm">
              Zoom out
            </button>
          </div>
          <p className="mt-2 text-xs text-mist">Drag to rotate. Scroll or pinch is supported on the model. These buttons stay available on touch screens.</p>
        </OptionGroup>
      </div>

      <div className="mt-4 border-t border-white/10 pt-4">
        <p className="kicker">Configuration summary</p>
        <ul className="mt-3 space-y-1 text-sm text-silver">
          {priced.lines.map((line) => (
            <li key={line.label} className="flex justify-between gap-4">
              <span>{line.label}</span>
              <span>{line.amount === 0 ? "Included" : formatPrice(line.amount)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex justify-between text-base text-paper">
          <span>Illustrated total</span>
          <span>{formatPrice(priced.total)}</span>
        </p>
        <p className="mt-2 text-[11px] leading-relaxed text-mist">{PRICE_NOTE}</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <button type="button" onClick={onSave} className="rounded-full bg-paper px-3 py-2 text-xs text-ink">
            Save
          </button>
          <button type="button" onClick={onShare} className="rounded-full border border-white/15 px-3 py-2 text-xs">
            Share
          </button>
          <button type="button" onClick={onReset} className="rounded-full border border-white/15 px-3 py-2 text-xs">
            Reset
          </button>
        </div>
        {savedMessage ? <p className="mt-2 text-xs text-ice">{savedMessage}</p> : null}
        {shareMessage ? <p className="mt-2 break-all text-xs text-ice">{shareMessage}</p> : null}
        <p className="sr-only" aria-live="polite">
          {priced.vehicle.name}, {priced.paint.name}, {priced.wheel.name}, {priced.finish.name}, {priced.interior.name}, {formatPrice(priced.total)}
        </p>
      </div>
    </div>
  );
}

function OptionGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="kicker mb-2">{label}</legend>
      {children}
    </fieldset>
  );
}
