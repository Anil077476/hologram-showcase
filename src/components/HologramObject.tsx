import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import '../materials/HologramMaterial'

/**
 * Placeholder "product" object.
 *
 * This is an icosahedron stand-in so the scene, shader, camera path, and
 * scroll timeline all work end-to-end before your real model exists.
 *
 * To swap in your own product:
 *   1. Export your model as .glb (Blender > File > Export > glTF 2.0 Binary)
 *   2. Drop it in /public/models/product.glb
 *   3. Replace the <icosahedronGeometry> below with:
 *
 *      const { scene } = useGLTF('/models/product.glb')
 *      return <primitive object={scene} ref={groupRef} />
 *
 *   4. Apply the hologram material to its meshes by traversing scene.children,
 *      or keep the model's real materials and only use the wireframe overlay
 *      technique (see the <mesh> with wireframe geometry below) for the glow.
 */
export default function HologramObject() {
  const materialRef = useRef<any>(null)
  const groupRef = useRef<THREE.Group>(null)
  const wireRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uTime += delta
    }
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.0002) * 0.08
    }
  })

  return (
    <group ref={groupRef}>
      {/* Solid core: dark, near-invisible, gives the glow something to sit on */}
      <mesh>
        <icosahedronGeometry args={[1.4, 4]} />
        <meshBasicMaterial color="#03050a" transparent opacity={0.55} />
      </mesh>

      {/* Fresnel hologram shell */}
      <mesh scale={1.002}>
        <icosahedronGeometry args={[1.4, 4]} />
        {/* @ts-ignore - custom shader material registered via extend() */}
        <hologramMaterial
          ref={materialRef}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Crisp wireframe edges for structure at any distance */}
      <mesh ref={wireRef} scale={1.004}>
        <icosahedronGeometry args={[1.4, 2]} />
        <meshBasicMaterial
          color="#7dd3ff"
          wireframe
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
