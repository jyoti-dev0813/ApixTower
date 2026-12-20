export const floorVertex = /* glsl */ `
  out vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;

  void main() {
    vUv = uv;
    vec3 transformed = position;
    float wave = sin(position.x * 1.4 + uTime * 0.7) * cos(position.y * 1.1 - uTime * 0.5);
    float influence = smoothstep(0.15, 0.0, length(uv - uMouse));
    transformed.z += wave * 0.045 + influence * 0.08;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
  }
`;

export const floorFragment = /* glsl */ `
  in vec2 vUv;
  out vec4 fragColor;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uAccent;

  float grid(vec2 uv) {
    vec2 scale = uv * vec2(28.0, 18.0);
    vec2 g = abs(fract(scale - 0.5) - 0.5) / fwidth(scale);
    return 1.0 - min(min(g.x, g.y), 1.0);
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float vignette = smoothstep(0.72, 0.18, length(centered));
    float lines = grid(vUv) * 0.22;
    float pool = smoothstep(0.42, 0.0, distance(vUv, vec2(0.5, 0.52)));
    float mousePool = smoothstep(0.28, 0.0, distance(vUv, uMouse));
    float sweep = 0.5 + 0.5 * sin(uTime * 0.6 + vUv.x * 8.0);
    vec3 base = vec3(0.035, 0.04, 0.05);
    vec3 color = base + uAccent * (pool * 0.18 + mousePool * 0.45) + vec3(lines);
    color += uAccent * sweep * lines * 0.15;
    fragColor = vec4(color, vignette);
  }
`;

export const ringVertex = /* glsl */ `
  out vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const ringFragment = /* glsl */ `
  in vec2 vUv;
  out vec4 fragColor;
  uniform float uTime;
  uniform vec3 uColor;

  void main() {
    float radius = length(vUv - 0.5);
    float ring = smoothstep(0.018, 0.0, abs(radius - 0.34));
    float inner = smoothstep(0.28, 0.0, radius);
    float pulse = 0.65 + 0.35 * sin(uTime * 1.7);
    float alpha = (ring * 0.85 + inner * 0.08) * pulse;
    fragColor = vec4(uColor, alpha);
  }
`;

export const displacementVertex = /* glsl */ `
  out vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const displacementFragment = /* glsl */ `
  precision highp float;
  in vec2 vUv;
  out vec4 fragColor;
  uniform sampler2D uFrom;
  uniform sampler2D uTo;
  uniform float uProgress;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    float n = hash(floor(vUv * 24.0));
    float shift = (n - 0.5) * 0.08 * sin(uProgress * 3.14159);
    vec2 fromUv = vUv + vec2(shift * uProgress, shift * 0.35);
    vec2 toUv = vUv - vec2(shift * (1.0 - uProgress), shift * 0.2);
    vec4 a = texture(uFrom, clamp(fromUv, 0.0, 1.0));
    vec4 b = texture(uTo, clamp(toUv, 0.0, 1.0));
    float edge = smoothstep(uProgress - 0.18, uProgress + 0.12, vUv.x + (n - 0.5) * 0.18);
    fragColor = mix(a, b, edge);
  }
`;
