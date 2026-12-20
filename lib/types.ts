export type Quality = "high" | "medium" | "low";

export type Category = "Hypercar" | "Grand Tourer" | "Track";

export type SortKey = "featured" | "name" | "price" | "range";

export type VariantProfile = {
  length: number;
  width: number;
  stance: number;
  cabin: number;
  wing: number;
};

export type Vehicle = {
  slug: string;
  name: string;
  code: string;
  category: Category;
  tagline: string;
  summary: string;
  story: string;
  price: number;
  power: string;
  acceleration: string;
  topSpeed: string;
  battery: string;
  range: string;
  drivetrain: string;
  charging: string;
  seats: string;
  torque: string;
  defaultPaint: string;
  defaultWheel: string;
  defaultInterior: string;
  variant: VariantProfile;
  highlights: string[];
};

export type PaintOption = {
  id: string;
  name: string;
  color: string;
  metalness: number;
  roughness: number;
  price: number;
};

export type WheelOption = {
  id: string;
  name: string;
  description: string;
  price: number;
};

export type WheelFinish = {
  id: string;
  name: string;
  color: string;
  metalness: number;
  roughness: number;
  price: number;
};

export type InteriorOption = {
  id: string;
  name: string;
  color: string;
  accent: string;
  price: number;
  bolster: number;
};

export type StudioLight = {
  color: string;
  intensity: number;
  position: [number, number, number];
  scale: [number, number, number];
  rotation?: [number, number, number];
};

export type StudioEnvironment = {
  id: string;
  name: string;
  background: string;
  fog: string;
  floor: string;
  key: string;
  rim: string;
  accent: string;
  exposure: number;
  lights: StudioLight[];
};

export type CameraPreset = {
  id: string;
  name: string;
  theta: number;
  phi: number;
  radius: number;
  target: [number, number, number];
};

export type Configuration = {
  vehicle: string;
  paint: string;
  wheel: string;
  finish: string;
  interior: string;
  headlights: boolean;
  environment: string;
  camera: string;
};

export type EnquiryInterest = "test-drive" | "dealer" | "general";

export type GalleryFrame = {
  id: string;
  title: string;
  caption: string;
  palette: [string, string, string];
  mode: "side" | "nose" | "cockpit" | "wheel";
};

export type Chapter = {
  id: string;
  from: number;
  to: number;
  kicker: string;
  title: string;
  body: string;
  showActions?: boolean;
};
