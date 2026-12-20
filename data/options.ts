import type {
  CameraPreset,
  InteriorOption,
  PaintOption,
  StudioEnvironment,
  WheelFinish,
  WheelOption,
} from "@/lib/types";

export const PAINTS: PaintOption[] = [
  { id: "obsidian", name: "Obsidian Black", color: "#0c0e12", metalness: 0.62, roughness: 0.34, price: 0 },
  { id: "arctic", name: "Arctic White", color: "#f3f5f7", metalness: 0.18, roughness: 0.24, price: 4200 },
  { id: "electric", name: "Electric Blue", color: "#1a4fd0", metalness: 0.58, roughness: 0.2, price: 6800 },
  { id: "titanium", name: "Titanium Silver", color: "#c5ced8", metalness: 0.86, roughness: 0.26, price: 5400 },
  { id: "racing", name: "Racing Red", color: "#9f1239", metalness: 0.48, roughness: 0.2, price: 6100 },
  { id: "emerald", name: "Emerald Green", color: "#0c4a3e", metalness: 0.52, roughness: 0.22, price: 6400 },
];

export const WHEELS: WheelOption[] = [
  {
    id: "aero-blade",
    name: "Aero Blade",
    description: "Five broad spokes shaped to pull air off the brake disc.",
    price: 0,
  },
  {
    id: "forged-turbine",
    name: "Forged Turbine",
    description: "A dense ring of narrow blades. Geometry swaps with the design, not just the colour.",
    price: 4800,
  },
  {
    id: "monoblock",
    name: "Monoblock",
    description: "A closed dish with recessed pockets and a deep outer lip.",
    price: 6200,
  },
];

export const WHEEL_FINISHES: WheelFinish[] = [
  { id: "gloss-black", name: "Gloss Black", color: "#14161a", metalness: 0.72, roughness: 0.22, price: 0 },
  { id: "brushed-silver", name: "Brushed Silver", color: "#c9d2dc", metalness: 0.92, roughness: 0.34, price: 1800 },
  { id: "satin-bronze", name: "Satin Bronze", color: "#8d6a43", metalness: 0.8, roughness: 0.42, price: 2400 },
  { id: "polished-chrome", name: "Polished Chrome", color: "#eef3f8", metalness: 1, roughness: 0.06, price: 3100 },
];

export const INTERIORS: InteriorOption[] = [
  { id: "black-leather", name: "Black leather", color: "#16181d", accent: "#3a4150", price: 0, bolster: 1 },
  { id: "ivory", name: "Ivory", color: "#e6e0d4", accent: "#b7ab96", price: 3600, bolster: 1 },
  { id: "charcoal", name: "Charcoal", color: "#3c424c", accent: "#1b1e24", price: 2200, bolster: 1.04 },
  { id: "sport-red", name: "Sport red", color: "#7f1d2d", accent: "#14080c", price: 4500, bolster: 1.18 },
];

export const ENVIRONMENTS: StudioEnvironment[] = [
  {
    id: "midnight",
    name: "Midnight Studio",
    background: "#07080b",
    fog: "#07080b",
    floor: "#101218",
    key: "#f4f7fb",
    rim: "#8eb6ff",
    accent: "#3d7dff",
    exposure: 1.05,
    lights: [
      { color: "#ffffff", intensity: 5, position: [0, 4.6, 0.4], scale: [7, 2.2, 1], rotation: [-Math.PI / 2, 0, 0] },
      { color: "#d5e4ff", intensity: 3.2, position: [-4.2, 2.2, 2.4], scale: [3.2, 1.6, 1] },
      { color: "#9ec0ff", intensity: 2.4, position: [4.4, 1.6, -2], scale: [2.4, 3.2, 1] },
      { color: "#ffffff", intensity: 1.6, position: [0, 1.2, 5.2], scale: [6, 0.4, 1] },
    ],
  },
  {
    id: "arctic",
    name: "Arctic Hangar",
    background: "#d5dbe3",
    fog: "#c9d1db",
    floor: "#b7c0cb",
    key: "#ffffff",
    rim: "#eef3f8",
    accent: "#7f93ad",
    exposure: 1.15,
    lights: [
      { color: "#ffffff", intensity: 8, position: [0, 5, 1], scale: [8, 3, 1], rotation: [-Math.PI / 2, 0, 0] },
      { color: "#f7fbff", intensity: 3, position: [5, 2, 3], scale: [4, 2, 1] },
      { color: "#d5deea", intensity: 2, position: [-5, 1.5, -2], scale: [3, 2, 1] },
    ],
  },
  {
    id: "neon",
    name: "Neon Grid",
    background: "#060712",
    fog: "#070814",
    floor: "#0c1020",
    key: "#d7e4ff",
    rim: "#67e8f9",
    accent: "#e879f9",
    exposure: 1.08,
    lights: [
      { color: "#67e8f9", intensity: 6, position: [-3.5, 2.4, 2], scale: [0.4, 3.5, 1] },
      { color: "#e879f9", intensity: 5, position: [3.6, 2.2, -1.5], scale: [0.35, 3.2, 1] },
      { color: "#ffffff", intensity: 3, position: [0, 4.5, 0], scale: [5, 1.2, 1], rotation: [-Math.PI / 2, 0, 0] },
    ],
  },
  {
    id: "sunset",
    name: "Sunset Canyon",
    background: "#1a120e",
    fog: "#1c130f",
    floor: "#241812",
    key: "#ffb37a",
    rim: "#ffd7b0",
    accent: "#ff7a45",
    exposure: 1.12,
    lights: [
      { color: "#ffc89a", intensity: 7, position: [4.5, 3.2, 3], scale: [5, 2.4, 1] },
      { color: "#ff8a5b", intensity: 3, position: [-4, 1.4, -2], scale: [3, 1.5, 1] },
      { color: "#fff1df", intensity: 2.2, position: [0, 4.2, -1], scale: [6, 1.4, 1], rotation: [-Math.PI / 2, 0, 0] },
    ],
  },
];

export const CAMERAS: CameraPreset[] = [
  { id: "front", name: "Front three-quarter", theta: 0.62, phi: 1.18, radius: 6.4, target: [0.2, 0.48, 0] },
  { id: "side", name: "Side profile", theta: 1.62, phi: 1.28, radius: 6.8, target: [0, 0.46, 0] },
  { id: "rear", name: "Rear", theta: 2.55, phi: 1.16, radius: 6.5, target: [-0.3, 0.5, 0] },
  { id: "interior", name: "Interior", theta: 0.85, phi: 1.22, radius: 3.15, target: [0.05, 0.72, 0.15] },
  { id: "top", name: "Overhead", theta: 0.4, phi: 0.38, radius: 7.2, target: [0, 0.2, 0] },
];

export function getPaint(id: string) {
  return PAINTS.find((item) => item.id === id) ?? PAINTS[0];
}

export function getWheel(id: string) {
  return WHEELS.find((item) => item.id === id) ?? WHEELS[0];
}

export function getFinish(id: string) {
  return WHEEL_FINISHES.find((item) => item.id === id) ?? WHEEL_FINISHES[1];
}

export function getInterior(id: string) {
  return INTERIORS.find((item) => item.id === id) ?? INTERIORS[0];
}

export function getEnvironment(id: string) {
  return ENVIRONMENTS.find((item) => item.id === id) ?? ENVIRONMENTS[0];
}

export function getCamera(id: string) {
  return CAMERAS.find((item) => item.id === id) ?? CAMERAS[0];
}
