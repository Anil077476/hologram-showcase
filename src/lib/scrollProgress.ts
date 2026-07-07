// Plain mutable object instead of React state: the camera rig reads this
// inside useFrame (runs ~60x/sec), so we deliberately avoid re-renders.
export const scrollProgress = { value: 0 }
