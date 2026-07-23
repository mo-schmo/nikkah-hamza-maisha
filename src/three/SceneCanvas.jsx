import { useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useSpring } from '@react-spring/three'
import PetalField from './PetalField'
import { useTransitionState } from '../state/transitionBus'
import { prefersReducedMotion } from '../transitions'

/**
 * CameraRig — subtle dolly tied to the transition state, animated with a
 * @react-spring/three spring. Pushes the camera in on forward transitions and
 * pulls back on `back`, so every scene swap reads as a shared camera move.
 */
function CameraRig() {
  const { transitioning, direction } = useTransitionState()
  const reduced = useMemo(prefersReducedMotion, [])

  const target = transitioning
    ? direction === 'back'
      ? 6.4
      : 4.4
    : 5.5

  const [{ z }] = useSpring(
    () => ({
      z: reduced ? 5.5 : target,
      config: { mass: 1, tension: 170, friction: 26 },
    }),
    [target, reduced],
  )

  useFrame(({ camera }) => {
    if (reduced) return
    camera.position.z = z.get()
  })

  return null
}

/**
 * SceneCanvas — a single persistent, fixed, full-screen react-three-fiber
 * Canvas mounted once behind every scene. It owns the transition camera and the
 * shared petal field so 3D can animate continuously across scene swaps.
 *
 * Rendering: pointer-events are disabled so scenes above stay interactive.
 * Performance: capped devicePixelRatio; PetalField reduces its own count on
 * small screens and honours prefers-reduced-motion.
 */
export default function SceneCanvas() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 5.5], fov: 50 }}
      >
        <CameraRig />
        <ambientLight intensity={0.8} />
        <PetalField />
      </Canvas>
    </div>
  )
}
