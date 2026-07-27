import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { transitionBus } from '../state/transitionBus'
import { prefersReducedMotion } from '../transitions'

const FIELD = { x: 16, y: 10, z: 6 }

function makeHeartTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, size, size)
  ctx.fillStyle = '#ffffff'
  ctx.shadowColor = 'rgba(255,255,255,0.85)'
  ctx.shadowBlur = size * 0.06
  const s = size
  ctx.beginPath()
  ctx.moveTo(s * 0.5, s * 0.8)
  ctx.bezierCurveTo(s * 0.04, s * 0.46, s * 0.16, s * 0.1, s * 0.5, s * 0.32)
  ctx.bezierCurveTo(s * 0.84, s * 0.1, s * 0.96, s * 0.46, s * 0.5, s * 0.8)
  ctx.closePath()
  ctx.fill()
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

const HEART_COLORS = ['#d98ea0', '#e6b7c0', '#c7a65a', '#f2c9d3', '#b87d8c']

function petalCount() {
  if (typeof window === 'undefined') return 120
  return window.innerWidth < 768 ? 60 : 150
}

/**
 * Drifting petal / bokeh particle field rendered as THREE.Points.
 * - Slow downward drift + horizontal sway.
 * - Pointer parallax (group offset follows the cursor).
 * - Reacts to the shared transitionBus: a `burst` speeds particles up briefly
 *   and `transitioning` adds sustained lift; both decay back to calm.
 * - `prefers-reduced-motion` => near-static field.
 */
export default function PetalField() {
  const pointsRef = useRef(null)
  const groupRef = useRef(null)
  const boostRef = useRef(0)
  const lastBurstRef = useRef(transitionBus.get().burst)
  const parallax = useRef({ x: 0, y: 0 })
  const reduced = useMemo(() => prefersReducedMotion(), [])
  const { viewport } = useThree()

  const texture = useMemo(makeHeartTexture, [])

  const { positions, seeds, colors } = useMemo(() => {
    const count = petalCount()
    const positions = new Float32Array(count * 3)
    const seeds = new Float32Array(count * 3) // speed, swayFreq, swayPhase
    const colors = new Float32Array(count * 3)
    const palette = HEART_COLORS.map((hex) => new THREE.Color(hex))
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * FIELD.x
      positions[i * 3 + 1] = (Math.random() - 0.5) * FIELD.y
      positions[i * 3 + 2] = (Math.random() - 0.5) * FIELD.z
      seeds[i * 3] = 0.15 + Math.random() * 0.35
      seeds[i * 3 + 1] = 0.4 + Math.random() * 1.2
      seeds[i * 3 + 2] = Math.random() * Math.PI * 2
      const c = palette[(Math.random() * palette.length) | 0]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    return { positions, seeds, colors }
  }, [])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [positions, colors])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const bus = transitionBus.get()

    // Petal burst on scene changes.
    if (bus.burst !== lastBurstRef.current) {
      lastBurstRef.current = bus.burst
      boostRef.current = 1
    }
    boostRef.current *= Math.exp(-dt * 2.4)
    const sustained = bus.transitioning ? 0.6 : 0
    const speedMul = reduced ? 0 : 1 + boostRef.current * 3.5 + sustained

    const posAttr = geometry.getAttribute('position')
    const arr = posAttr.array
    const t = state.clock.elapsedTime
    const half = FIELD.y / 2
    for (let i = 0; i < arr.length; i += 3) {
      const speed = seeds[i]
      const swayFreq = seeds[i + 1]
      const swayPhase = seeds[i + 2]
      arr[i] += Math.sin(t * swayFreq + swayPhase) * 0.004 * (1 + sustained)
      arr[i + 1] -= speed * dt * speedMul
      if (arr[i + 1] < -half) {
        arr[i + 1] = half
        arr[i] = (Math.random() - 0.5) * FIELD.x
      }
    }
    posAttr.needsUpdate = true

    // Pointer parallax on the whole field.
    if (groupRef.current && !reduced) {
      const targetX = state.pointer.x * (viewport.width * 0.04)
      const targetY = state.pointer.y * (viewport.height * 0.04)
      parallax.current.x += (targetX - parallax.current.x) * 0.05
      parallax.current.y += (targetY - parallax.current.y) * 0.05
      groupRef.current.position.x = parallax.current.x
      groupRef.current.position.y = parallax.current.y
    }
  })

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial
          map={texture}
          size={0.5}
          sizeAttenuation
          transparent
          depthWrite={false}
          opacity={0.92}
          vertexColors
          alphaTest={0.02}
        />
      </points>
    </group>
  )
}
