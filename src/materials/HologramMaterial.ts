import * as THREE from 'three'
import { shaderMaterial } from '@react-three/drei'
import { extend } from '@react-three/fiber'

// A fresnel-based "hologram" material: faces stay near-transparent/dark,
// edges (viewed at a grazing angle) glow brightly. Combined with additive
// blending + Bloom postprocessing, this produces the wireframe/scan glow
// look used in cinematic product-reveal sites.

export const HologramMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new THREE.Color('#7dd3ff'),
    uFresnelPower: 2.2,
    uFresnelIntensity: 1.6,
    uScanSpeed: 0.35,
    uScanDensity: 18.0,
    uOpacity: 0.9,
  },
  // vertex shader
  /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying vec2 vUv;
    varying float vElevation;

    void main() {
      vUv = uv;
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vec4 viewPosition = viewMatrix * worldPosition;

      vNormal = normalize(normalMatrix * normal);
      vViewDir = normalize(-viewPosition.xyz);
      vElevation = position.y;

      gl_Position = projectionMatrix * viewPosition;
    }
  `,
  // fragment shader
  /* glsl */ `
    uniform float uTime;
    uniform vec3 uColor;
    uniform float uFresnelPower;
    uniform float uFresnelIntensity;
    uniform float uScanSpeed;
    uniform float uScanDensity;
    uniform float uOpacity;

    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying vec2 vUv;
    varying float vElevation;

    void main() {
      // Fresnel term: 0 facing camera, 1 at grazing edges
      float fresnel = pow(1.0 - clamp(dot(vNormal, vViewDir), 0.0, 1.0), uFresnelPower);
      float rim = fresnel * uFresnelIntensity;

      // Horizontal scanlines drifting upward over time
      float scan = sin((vElevation * uScanDensity) - uTime * uScanSpeed * 10.0);
      scan = smoothstep(0.85, 1.0, scan) * 0.6;

      // Fine surface grid to read as "structured", not just a glow blob
      float grid = smoothstep(0.98, 1.0, sin(vUv.x * 120.0)) + smoothstep(0.98, 1.0, sin(vUv.y * 60.0));
      grid *= 0.25;

      float glow = rim + scan + grid;
      vec3 color = uColor * glow;

      gl_FragColor = vec4(color, glow * uOpacity);
    }
  `
)

extend({ HologramMaterial })

declare module '@react-three/fiber' {
  interface ThreeElements {
    hologramMaterial: any
  }
}
