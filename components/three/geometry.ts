import * as THREE from "three";

export function disposeObject(object: { dispose: () => void } | null | undefined) {
  object?.dispose();
}

function roundedRect(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);
  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

export function createBodyGeometry(length = 4.55, width = 1.78) {
  const shape = roundedRect(length, width, 0.46);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.12,
    bevelSegments: 4,
    curveSegments: 20,
  });

  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  if (!box) return geometry;

  const minX = box.min.x;
  const maxX = box.max.x;
  const minZ = box.min.z;
  const maxZ = box.max.z;
  const midY = (box.min.y + box.max.y) / 2;
  const position = geometry.attributes.position;

  for (let index = 0; index < position.count; index += 1) {
    const x = position.getX(index);
    let y = position.getY(index);
    let z = position.getZ(index);
    const along = THREE.MathUtils.clamp((x - minX) / (maxX - minX), 0, 1);
    const xn = x / (length / 2);
    const across = (y - midY) / (width / 2);
    const topness = (z - minZ) / Math.max(0.001, maxZ - minZ);

    let pinch = 1;
    if (xn > 0.58) pinch *= 1 - Math.pow((xn - 0.58) / 0.42, 1.25) * 0.62;
    if (xn < -0.82) pinch *= 1 - ((-0.82 - xn) / 0.18) * 0.16;
    y = midY + (y - midY) * pinch;

    if (topness > 0.45) {
      const influence = THREE.MathUtils.smoothstep(topness, 0.45, 0.86);
      let delta = 0.02 * (1 - across * across);
      if (xn > 0.12) delta -= 0.18 * Math.pow((xn - 0.12) / 0.88, 1.05);
      if (xn < -0.62) delta -= 0.05 * ((-0.62 - xn) / 0.38);
      if (along > 0.42 && along < 0.7) delta += 0.015;
      z += delta * influence;
    }

    position.setXYZ(index, x, y, z);
  }

  geometry.computeVertexNormals();
  geometry.rotateX(-Math.PI / 2);
  geometry.computeBoundingBox();
  geometry.translate(0, -geometry.boundingBox!.min.y + 0.2, 0);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}
