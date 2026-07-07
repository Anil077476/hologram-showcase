import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { scrollProgress } from '../lib/scrollProgress'

gsap.registerPlugin(ScrollTrigger)

// Camera keyframes: [x, y, z] positions the camera visits as the user
// scrolls from 0% to 100%, plus where it looks at each point.
// Add/remove points here to add more "scenes" — just keep NUM_SECTIONS
// in App.tsx in sync so there's scroll distance for each keyframe span.
const CAMERA_POINTS: [number, number, number][] = [
  [0, 0, 5.5], // hero: straight-on
  [3.2, 0.6, 3.0], // orbit right
  [-3.0, 1.4, 2.2], // orbit left + rise
  [0, 3.2, 4.5], // top-down reveal
  [0, 0.2, 2.4], // final close-up
]

const LOOK_POINTS: [number, number, number][] = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0.2, 0],
  [0, 0, 0],
  [0, 0, 0],
]

export default function CameraRig() {
  const { camera } = useThree()
  const scrollRef = useRef(0)

  const positionCurve = useMemo(
    () => new THREE.CatmullRomCurve3(CAMERA_POINTS.map((p) => new THREE.Vector3(...p))),
    []
  )
  const lookCurve = useMemo(
    () => new THREE.CatmullRomCurve3(LOOK_POINTS.map((p) => new THREE.Vector3(...p))),
    []
  )

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: '#scroll-root',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        scrollProgress.value = self.progress
      },
    })

    return () => trigger.kill()
  }, [])

  useFrame(() => {
    // Smoothly ease toward the true scroll value for extra cinematic lag
    scrollRef.current += (scrollProgress.value - scrollRef.current) * 0.08

    const t = THREE.MathUtils.clamp(scrollRef.current, 0, 1)
    const pos = positionCurve.getPoint(t)
    const look = lookCurve.getPoint(t)

    camera.position.copy(pos)
    camera.lookAt(look)
  })

  return null
}
