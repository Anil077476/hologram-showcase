import { Suspense } from 'react'
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'
import HologramObject from './HologramObject'
import ParticleField from './ParticleField'
import CameraRig from './CameraRig'

export default function Scene() {
  return (
    <>
      <color attach="background" args={['#05060a']} />
      <fog attach="fog" args={['#05060a', 6, 14]} />

      <ambientLight intensity={0.15} />
      <pointLight position={[3, 3, 3]} intensity={8} color="#7dd3ff" />
      <pointLight position={[-4, -2, -3]} intensity={4} color="#3a5cff" />

      <Suspense fallback={null}>
        <HologramObject />
        <ParticleField />
      </Suspense>

      <CameraRig />

      <EffectComposer>
        <Bloom
          intensity={1.4}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <Noise opacity={0.025} />
        <Vignette eskil={false} offset={0.15} darkness={0.9} />
      </EffectComposer>
    </>
  )
}
