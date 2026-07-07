import { Canvas } from '@react-three/fiber'
import Scene from './components/Scene'
import Overlay from './components/Overlay'
import { useSmoothScroll } from './hooks/useLenis'

export default function App() {
  useSmoothScroll()

  return (
    <div id="scroll-root">
      {/* Canvas is fixed full-screen; it never scrolls itself.
          Scroll distance comes from the tall content below, which
          only exists to drive ScrollTrigger + this fixed canvas. */}
      <div className="canvas-fixed">
        <Canvas
          dpr={[1, 1.75]}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          camera={{ fov: 45, near: 0.1, far: 50, position: [0, 0, 5.5] }}
        >
          <Scene />
        </Canvas>
      </div>

      <main className="scroll-content">
        <Overlay />
      </main>
    </div>
  )
}
