import type { Chapter, EnquiryInterest, GalleryFrame } from "@/lib/types";

export const BRAND = {
  name: "APEX MOTORS",
  tagline: "ENGINEERED BEYOND LIMITS.",
  heroTitle: "POWER HAS A NEW DIMENSION.",
  heroBody: "Precision engineering. Electric performance. An entirely new driving experience.",
};

export const DISCLAIMER =
  "Illustrative figures created for the fictional APEX MOTORS brand. They are not certified test results, official range ratings, or production specifications.";

export const PRICE_NOTE =
  "Illustrative configuration pricing for this demonstration. Not an offer of sale.";

export const MODEL_NOTE =
  "Procedural studio model built from geometry in the browser. It is not a photorealistic scan of a production car.";

export const NAV = [
  { href: "/vehicles", label: "Vehicles" },
  { href: "/configurator", label: "Configurator" },
  { href: "/performance", label: "Performance" },
  { href: "/technology", label: "Technology" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const CHAPTERS: Chapter[] = [
  {
    id: "hero",
    from: 0,
    to: 0.14,
    kicker: "APEX V1",
    title: BRAND.heroTitle,
    body: BRAND.heroBody,
    showActions: true,
  },
  {
    id: "reveal",
    from: 0.14,
    to: 0.32,
    kicker: "01  Reveal",
    title: "Drawn out of the dark.",
    body: "Scroll lifts the key light and walks the camera around a low, wide electric silhouette.",
  },
  {
    id: "light",
    from: 0.32,
    to: 0.48,
    kicker: "02  Light",
    title: "A signature you can see coming.",
    body: "The nose light blade is an animated emissive on this prototype, with bloom reserved for the lamp, not the whole scene.",
  },
  {
    id: "cockpit",
    from: 0.48,
    to: 0.64,
    kicker: "03  Cockpit",
    title: "The cabin is a quiet instrument.",
    body: "Interior themes change the seat material and, for Sport red, the bolster geometry.",
  },
  {
    id: "pace",
    from: 0.64,
    to: 0.8,
    kicker: "04  Pace",
    title: "Illustrative pace, clearly labelled.",
    body: "2.3 s to 100 km/h. 368 km/h. 1,250 hp. Fictional figures for a fictional flagship.",
  },
  {
    id: "aero",
    from: 0.8,
    to: 0.9,
    kicker: "05  Aero",
    title: "Air is treated as a component.",
    body: "Splitter, diffuser fins and a wing that scales with the selected vehicle brief.",
  },
  {
    id: "mark",
    from: 0.9,
    to: 1,
    kicker: "APEX MOTORS",
    title: BRAND.tagline,
    body: "A study in electric performance, designed and developed by SHIVONIX.",
    showActions: true,
  },
];

export function chapterIndex(progress: number) {
  const index = CHAPTERS.findIndex((chapter, position) => {
    return progress >= chapter.from && (progress < chapter.to || position === CHAPTERS.length - 1);
  });
  return Math.max(0, index);
}

export const PRINCIPLES = [
  {
    index: "01",
    title: "Mass, then drama",
    body: "The proportion comes first. Light, wing and wheel are added only where they explain the car.",
  },
  {
    index: "02",
    title: "Electric, not decorated",
    body: "The powertrain is the architecture. There is no grille pretending to feed an engine that is not there.",
  },
  {
    index: "03",
    title: "Honest fiction",
    body: "APEX MOTORS is a portfolio brand. Performance numbers, prices and studio frames are labelled as illustrations.",
  },
];

export const TECHNOLOGIES = [
  {
    id: "powertrain",
    index: "01",
    title: "Electric powertrain",
    body: "A fictional tri-motor layout with torque sent per wheel. The studio model does not simulate drivetrain physics.",
    points: ["Front axle motor", "Twin rear motors", "Illustrated torque vectoring"],
  },
  {
    id: "battery",
    index: "02",
    title: "Battery technology",
    body: "Pack sizes in the catalogue are design fiction, from 82 kWh on STRATOS to 132 kWh on LUMEN.",
    points: ["Structural pack illustration", "Illustrated DC rates", "No certified cycle"],
  },
  {
    id: "aero",
    index: "03",
    title: "Aerodynamics",
    body: "Splitter, floor and wing are modeled as geometry. Drag numbers are not published because they were not measured.",
    points: ["Front splitter", "Instanced diffuser fins", "Wing scaled by vehicle"],
  },
  {
    id: "smart",
    index: "04",
    title: "Smart driving systems",
    body: "A conceptual driver display and stability logic. This site does not claim an autonomous driving product.",
    points: ["Studio driver display", "Illustrated stability control", "No autonomy claim"],
  },
  {
    id: "safety",
    index: "05",
    title: "Safety systems",
    body: "A design narrative for structure, lighting and braking. Not a crash-test or regulatory submission.",
    points: ["Light signature", "Illustrated brake study", "Structural narrative only"],
  },
];

export const TESTIMONIALS = [
  {
    quote: "It feels like the car was designed in the same room as the interface.",
    name: "Mara Ellison",
    role: "Fictional design director",
  },
  {
    quote: "The configurator changes the metal, not a swatch sitting beside the picture.",
    name: "Julian Park",
    role: "Fictional studio lead",
  },
  {
    quote: "Quiet, exacting, and unwilling to pretend the numbers are certified.",
    name: "Helen Voss",
    role: "Fictional editor",
  },
];

export const GALLERY: GalleryFrame[] = [
  {
    id: "reveal",
    title: "Midnight reveal",
    caption: "Original studio frame. Not a photograph of a production vehicle.",
    palette: ["#07080b", "#152033", "#3d7dff"],
    mode: "side",
  },
  {
    id: "light",
    title: "Light blade",
    caption: "The nose signature, drawn as light rather than a photographed lamp.",
    palette: ["#05070d", "#101828", "#dbeafe"],
    mode: "nose",
  },
  {
    id: "cockpit",
    title: "Cockpit study",
    caption: "Interior illustration used alongside the modeled seats.",
    palette: ["#12100e", "#2a2118", "#e6e0d4"],
    mode: "cockpit",
  },
  {
    id: "wheel",
    title: "Wheel study",
    caption: "A graphic study of the forged turbine design.",
    palette: ["#0c0d10", "#1c2128", "#c9d2dc"],
    mode: "wheel",
  },
  {
    id: "aero",
    title: "Aero line",
    caption: "Splitter and wing reduced to a single profile.",
    palette: ["#08110f", "#12352c", "#34d399"],
    mode: "side",
  },
  {
    id: "hangar",
    title: "Arctic hangar",
    caption: "A pale studio grade matching the Arctic environment.",
    palette: ["#d5dbe3", "#eef2f6", "#1a4fd0"],
    mode: "side",
  },
  {
    id: "charge",
    title: "Charge study",
    caption: "An illustrated charging moment. Rates on this site are fictional.",
    palette: ["#0b1020", "#172554", "#67e8f9"],
    mode: "nose",
  },
  {
    id: "tail",
    title: "Tail lamp",
    caption: "Rear light bar, drawn as a continuous stroke.",
    palette: ["#14080c", "#3f0d18", "#fb7185"],
    mode: "nose",
  },
];

export const INTERESTS: { id: EnquiryInterest; label: string; detail: string }[] = [
  { id: "test-drive", label: "Test drive enquiry", detail: "Ask about a fictional studio drive." },
  { id: "dealer", label: "Dealer enquiry", detail: "Ask about a fictional studio location." },
  { id: "general", label: "Brand contact", detail: "A general note to the fictional brand." },
];

export const CONTACT = {
  studio: "Studio 04, Harbour Circuit",
  district: "Fictional design district",
  email: "enquiry@apex-motors.example",
  phone: "+00 000 000 000",
};
