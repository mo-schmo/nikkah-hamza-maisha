import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SceneRouterProvider, useSceneRouter } from './state/sceneRouter'
import SceneCanvas from './three/SceneCanvas'
import { getSceneVariants, prefersReducedMotion } from './transitions'
import Envelope from './scenes/Envelope'
import Hub from './scenes/Hub'
import Details from './scenes/Details'
import Rsvp from './scenes/Rsvp'
import MusicPlayer from './components/MusicPlayer'

const SCENE_COMPONENTS = {
  envelope: Envelope,
  hub: Hub,
  details: Details,
  rsvp: Rsvp,
}

function SceneLayer() {
  const { activeScene, direction, endTransition } = useSceneRouter()
  const reduced = useMemo(prefersReducedMotion, [])
  const variants = getSceneVariants(reduced)
  const ActiveScene = SCENE_COMPONENTS[activeScene] ?? Envelope

  return (
    <AnimatePresence mode="wait" custom={direction} onExitComplete={endTransition}>
      <motion.div
        key={activeScene}
        custom={direction}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{
          position: 'absolute',
          inset: 0,
          willChange: 'transform, opacity, filter',
        }}
      >
        <ActiveScene />
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <SceneRouterProvider>
      <SceneCanvas />
      <main style={{ position: 'fixed', inset: 0, zIndex: 1 }}>
        <SceneLayer />
      </main>
      <MusicPlayer />
    </SceneRouterProvider>
  )
}
