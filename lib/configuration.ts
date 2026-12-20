import {
  CAMERAS,
  ENVIRONMENTS,
  getCamera,
  getEnvironment,
  getFinish,
  getInterior,
  getPaint,
  getWheel,
  INTERIORS,
  PAINTS,
  WHEEL_FINISHES,
  WHEELS,
} from "@/data/options";
import { getVehicle, vehicles } from "@/data/vehicles";
import type { Configuration } from "@/lib/types";

export const STORAGE_KEY = "apex-motors-configuration";
const STORAGE_VERSION = 1;

export function defaultConfiguration(vehicleSlug?: string): Configuration {
  const vehicle = getVehicle(vehicleSlug) ?? vehicles[0];
  return {
    vehicle: vehicle.slug,
    paint: vehicle.defaultPaint,
    wheel: vehicle.defaultWheel,
    finish: "brushed-silver",
    interior: vehicle.defaultInterior,
    headlights: true,
    environment: "midnight",
    camera: "front",
  };
}

function isId(value: unknown, ids: string[]) {
  return typeof value === "string" && ids.includes(value);
}

export function sanitizeConfiguration(input: Partial<Configuration> | null | undefined): Configuration {
  const vehicle = isId(input?.vehicle, vehicles.map((item) => item.slug))
    ? (input?.vehicle as string)
    : vehicles[0].slug;
  const base = defaultConfiguration(vehicle);
  if (isId(input?.paint, PAINTS.map((item) => item.id))) base.paint = input?.paint as string;
  if (isId(input?.wheel, WHEELS.map((item) => item.id))) base.wheel = input?.wheel as string;
  if (isId(input?.finish, WHEEL_FINISHES.map((item) => item.id))) base.finish = input?.finish as string;
  if (isId(input?.interior, INTERIORS.map((item) => item.id))) base.interior = input?.interior as string;
  if (isId(input?.environment, ENVIRONMENTS.map((item) => item.id))) base.environment = input?.environment as string;
  if (isId(input?.camera, CAMERAS.map((item) => item.id))) base.camera = input?.camera as string;
  if (typeof input?.headlights === "boolean") base.headlights = input.headlights;
  return base;
}

export function decodeConfig(search: string): Configuration | null {
  const params = new URLSearchParams(search);
  const keys = ["v", "p", "w", "f", "i", "l", "e", "c"];
  if (!keys.some((key) => params.has(key))) return null;
  const vehicle = getVehicle(params.get("v")) ?? vehicles[0];
  const next = defaultConfiguration(vehicle.slug);
  const paint = params.get("p");
  const wheel = params.get("w");
  const finish = params.get("f");
  const interior = params.get("i");
  const environment = params.get("e");
  const camera = params.get("c");
  const lights = params.get("l");
  if (paint && PAINTS.some((item) => item.id === paint)) next.paint = paint;
  if (wheel && WHEELS.some((item) => item.id === wheel)) next.wheel = wheel;
  if (finish && WHEEL_FINISHES.some((item) => item.id === finish)) next.finish = finish;
  if (interior && INTERIORS.some((item) => item.id === interior)) next.interior = interior;
  if (environment && ENVIRONMENTS.some((item) => item.id === environment)) next.environment = environment;
  if (camera && CAMERAS.some((item) => item.id === camera)) next.camera = camera;
  if (lights === "0" || lights === "1") next.headlights = lights === "1";
  return next;
}

export function encodeConfig(config: Configuration) {
  const params = new URLSearchParams();
  params.set("v", config.vehicle);
  params.set("p", config.paint);
  params.set("w", config.wheel);
  params.set("f", config.finish);
  params.set("i", config.interior);
  params.set("l", config.headlights ? "1" : "0");
  params.set("e", config.environment);
  params.set("c", config.camera);
  return params;
}

export function writeConfigToUrl(config: Configuration) {
  const url = new URL(window.location.href);
  url.search = encodeConfig(config).toString();
  window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
}

export function readStoredConfig(): Configuration | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { version?: number; config?: Partial<Configuration> };
    if (parsed.version !== STORAGE_VERSION || !parsed.config) return null;
    return sanitizeConfiguration(parsed.config);
  } catch {
    return null;
  }
}

export function writeStoredConfig(config: Configuration) {
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ version: STORAGE_VERSION, config }),
  );
}

export function clearStoredConfig() {
  window.localStorage.removeItem(STORAGE_KEY);
}

export function loadInitialConfig() {
  const fromUrl = decodeConfig(window.location.search);
  if (fromUrl) return fromUrl;
  return readStoredConfig() ?? defaultConfiguration();
}

export function priceConfiguration(config: Configuration) {
  const vehicle = getVehicle(config.vehicle) ?? vehicles[0];
  const paint = getPaint(config.paint);
  const wheel = getWheel(config.wheel);
  const finish = getFinish(config.finish);
  const interior = getInterior(config.interior);
  const lines = [
    { label: `${vehicle.name} base`, amount: vehicle.price },
    { label: paint.name, amount: paint.price },
    { label: wheel.name, amount: wheel.price },
    { label: finish.name, amount: finish.price },
    { label: interior.name, amount: interior.price },
  ];
  const total = lines.reduce((sum, line) => sum + line.amount, 0);
  return { lines, total, vehicle, paint, wheel, finish, interior, environment: getEnvironment(config.environment), camera: getCamera(config.camera) };
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function configuratorHref(partial?: Partial<Configuration>) {
  const config = sanitizeConfiguration({ ...defaultConfiguration(partial?.vehicle), ...partial });
  return `/configurator?${encodeConfig(config).toString()}`;
}
