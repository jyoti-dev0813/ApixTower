import { GALLERY } from "@/data/content";

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawSilhouette(context: CanvasRenderingContext2D, mode: string, width: number, height: number, accent: string) {
  context.save();
  if (mode === "wheel") {
    const cx = width * 0.52;
    const cy = height * 0.54;
    const radius = Math.min(width, height) * 0.28;
    context.strokeStyle = accent;
    context.lineWidth = Math.max(2, width * 0.008);
    context.beginPath();
    context.arc(cx, cy, radius, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.arc(cx, cy, radius * 0.22, 0, Math.PI * 2);
    context.stroke();
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * Math.PI * 2;
      context.beginPath();
      context.moveTo(cx + Math.cos(angle) * radius * 0.28, cy + Math.sin(angle) * radius * 0.28);
      context.lineTo(cx + Math.cos(angle) * radius * 0.86, cy + Math.sin(angle) * radius * 0.86);
      context.stroke();
    }
    context.restore();
    return;
  }

  if (mode === "cockpit") {
    context.fillStyle = "rgba(230,224,212,0.88)";
    roundRect(context, width * 0.22, height * 0.42, width * 0.22, height * 0.28, 18);
    roundRect(context, width * 0.5, height * 0.42, width * 0.22, height * 0.28, 18);
    context.fillStyle = accent;
    context.fillRect(width * 0.18, height * 0.34, width * 0.64, height * 0.015);
    context.restore();
    return;
  }

  const x = width * 0.16;
  const y = height * (mode === "nose" ? 0.58 : 0.62);
  const carWidth = width * 0.66;
  const carHeight = height * 0.16;
  context.beginPath();
  context.moveTo(x, y);
  context.lineTo(x + carWidth * 0.12, y - carHeight * 0.25);
  context.lineTo(x + carWidth * 0.28, y - carHeight * 0.85);
  context.lineTo(x + carWidth * 0.48, y - carHeight);
  context.lineTo(x + carWidth * 0.66, y - carHeight * 0.72);
  context.lineTo(x + carWidth * 0.84, y - carHeight * 0.32);
  context.lineTo(x + carWidth, y - carHeight * 0.08);
  context.lineTo(x + carWidth * 0.96, y + carHeight * 0.22);
  context.lineTo(x + carWidth * 0.18, y + carHeight * 0.22);
  context.closePath();
  context.fillStyle = mode === "nose" ? accent : "rgba(215,221,232,0.9)";
  context.fill();
  context.fillStyle = "#07080b";
  context.beginPath();
  context.arc(x + carWidth * 0.28, y + carHeight * 0.16, carHeight * 0.28, 0, Math.PI * 2);
  context.arc(x + carWidth * 0.76, y + carHeight * 0.16, carHeight * 0.28, 0, Math.PI * 2);
  context.fill();
  if (mode === "nose") {
    context.strokeStyle = "#f8fbff";
    context.lineWidth = Math.max(2, width * 0.006);
    context.beginPath();
    context.moveTo(x + carWidth * 0.72, y - carHeight * 0.18);
    context.lineTo(x + carWidth * 0.96, y - carHeight * 0.12);
    context.stroke();
  }
  context.restore();
}

function roundRect(context: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
  context.fill();
}

export function paintFrame(context: CanvasRenderingContext2D, id: string, width: number, height: number) {
  const frame = GALLERY.find((item) => item.id === id) ?? GALLERY[0];
  const [background, mid, accent] = frame.palette;
  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, background);
  gradient.addColorStop(0.55, mid);
  gradient.addColorStop(1, "#05060a");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  const glow = context.createRadialGradient(width * 0.62, height * 0.48, 10, width * 0.62, height * 0.5, width * 0.42);
  glow.addColorStop(0, accent);
  glow.addColorStop(1, "rgba(0,0,0,0)");
  context.save();
  context.globalAlpha = 0.35;
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);
  context.restore();

  context.strokeStyle = "rgba(255,255,255,0.08)";
  context.lineWidth = 1;
  for (let index = 1; index < 6; index += 1) {
    const y = (height / 6) * index;
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  drawSilhouette(context, frame.mode, width, height, accent);

  const random = mulberry32(id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0));
  context.fillStyle = "rgba(255,255,255,0.16)";
  for (let index = 0; index < 90; index += 1) {
    context.globalAlpha = random() * 0.35;
    context.fillRect(random() * width, random() * height, 1.2, 1.2);
  }
  context.globalAlpha = 1;

  const vignette = context.createRadialGradient(width / 2, height / 2, width * 0.15, width / 2, height / 2, width * 0.62);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.62)");
  context.fillStyle = vignette;
  context.fillRect(0, 0, width, height);
}

export function frameCanvas(id: string, width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return canvas;
  paintFrame(context, id, width, height);
  return canvas;
}
