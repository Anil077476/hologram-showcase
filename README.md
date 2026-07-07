# Hologram Product Showcase

A cinematic, scroll-driven 3D product showcase scaffold — dark background,
glowing fresnel/wireframe "hologram" shell on the product, ambient particles,
bloom post-processing, and a camera that moves along a scripted path as you
scroll.

## Stack

- Vite + React + TypeScript
- React Three Fiber + drei (Three.js)
- Custom GLSL fresnel shader (`src/materials/HologramMaterial.ts`)
- `@react-three/postprocessing` (Bloom, Noise, Vignette)
- GSAP + ScrollTrigger for the scroll-to-camera mapping
- Tailwind CSS v4 for the text overlay

## Run it

```bash
npm install
npm run dev
```

Open the printed localhost URL and scroll.

## How it's wired together

- `App.tsx` renders a **fixed, full-screen `<Canvas>`** behind a tall,
  normally-scrolling `<main>` full of text sections. Scrolling the page
  doesn't move the canvas — it moves the *camera inside* the canvas.
- `CameraRig.tsx` creates a GSAP `ScrollTrigger` spanning the whole page.
  On every scroll update it writes a 0-1 progress value into
  `lib/scrollProgress.ts` (a plain mutable object, not React state — this
  keeps 60fps camera updates from ever triggering a React re-render).
- Each frame, `CameraRig` eases the camera toward that progress value and
  samples two Catmull-Rom splines — one for camera position, one for the
  look-at target — so scrolling glides the camera through a scripted path
  instead of snapping between fixed points.
- `HologramObject.tsx` is a placeholder icosahedron built from three
  layered meshes: a near-invisible dark core, a fresnel-shader shell that
  glows at grazing angles, and a low-poly wireframe overlay for structure.
- `Scene.tsx` adds lighting + the postprocessing stack. Bloom is what turns
  the shader's raw glow values into the soft light-bleed look.

## Swapping in your real product

1. Model or photogrammetry-scan your product, export as `.glb`
   (Blender: File -> Export -> glTF 2.0 Binary).
2. Put it at `public/models/product.glb`.
3. In `HologramObject.tsx`, replace the `<icosahedronGeometry>` mesh(es)
   with:
   ```tsx
   import { useGLTF } from '@react-three/drei'
   const { scene } = useGLTF('/models/product.glb')
   return <primitive object={scene} ref={groupRef} />
   ```
4. To keep the hologram glow effect, either:
   - Duplicate your model's geometry and apply `<hologramMaterial>` to a
     slightly-scaled copy (same technique used here), or
   - Keep your model's real PBR materials for a "product photography"
     look instead of the wireframe/hologram look — both are valid
     directions for this kind of site.
5. Add Draco compression if the file is large (`gltf-transform` or
   Blender's built-in Draco export option) to keep load times fast.

## Customizing the camera path

Edit `CAMERA_POINTS` and `LOOK_POINTS` arrays at the top of
`CameraRig.tsx`. Add more points for more "scenes"; each point is visited
in order as the user scrolls from top to bottom. Keep the number of text
sections in `Overlay.tsx` roughly matched to the number of camera points
so there's enough scroll distance for each camera move to read clearly.

## Customizing the shader

`HologramMaterial.ts` exposes uniforms you can tweak live:
- `uColor` - glow color
- `uFresnelPower` / `uFresnelIntensity` - how tight/bright the edge glow is
- `uScanSpeed` / `uScanDensity` - the drifting scanline effect

## Notes

- `useSmoothScroll` in `hooks/useLenis.ts` is a lightweight eased-scroll
  approximation, not the full Lenis library. If you want Lenis's extra
  touch/trackpad tuning, `npm install lenis` and swap this hook for
  Lenis's own React integration - the ScrollTrigger wiring stays the same.
- The default chunk-size warning on build is expected (three.js is a big
  dependency); code-splitting isn't necessary for a single-page showcase.
