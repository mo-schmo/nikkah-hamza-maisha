import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { transitionBus } from './transitionBus'

/** Ordered scene ids. Envelope is the default (hash: `#` / empty). */
export const SCENES = ['envelope', 'hub', 'details', 'rsvp']

/** "Depth" of each scene, used to infer transition direction. */
const DEPTH = { envelope: 0, hub: 1, details: 2, rsvp: 2 }

/** Where `goBack()` lands from each scene. */
const PARENT = { hub: 'envelope', details: 'hub', rsvp: 'hub' }

const DEFAULT_SCENE = 'envelope'

const sceneToHash = (scene) => (scene === DEFAULT_SCENE ? '#' : `#${scene}`)

const readHash = () => {
  if (typeof window === 'undefined') return DEFAULT_SCENE
  const raw = window.location.hash.replace('#', '').trim()
  return SCENES.includes(raw) ? raw : DEFAULT_SCENE
}

const directionBetween = (from, to) => {
  const delta = (DEPTH[to] ?? 0) - (DEPTH[from] ?? 0)
  if (delta > 0) return 'forward'
  if (delta < 0) return 'back'
  return 'forward'
}

const SceneRouterContext = createContext(null)

export function SceneRouterProvider({ children }) {
  const [activeScene, setActiveScene] = useState(readHash)
  const [previousScene, setPreviousScene] = useState(null)
  const [direction, setDirection] = useState('none')
  const activeRef = useRef(activeScene)
  activeRef.current = activeScene

  // Keep the shared bus in sync with the initial scene.
  useEffect(() => {
    transitionBus.set({ activeScene, direction: 'none', transitioning: false })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const commit = useCallback((next, forcedDirection) => {
    const current = activeRef.current
    if (!SCENES.includes(next) || next === current) return
    const dir = forcedDirection ?? directionBetween(current, next)
    setPreviousScene(current)
    setDirection(dir)
    setActiveScene(next)
    transitionBus.set({ activeScene: next, direction: dir, transitioning: true })
    transitionBus.burst()
  }, [])

  // React to hash changes: deep-link on load + browser back/forward.
  useEffect(() => {
    const onHashChange = () => commit(readHash())
    window.addEventListener('hashchange', onHashChange)
    // Reconcile any hash present at mount (deep link).
    const initial = readHash()
    if (initial !== activeRef.current) commit(initial)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [commit])

  const goTo = useCallback((scene, forcedDirection) => {
    if (!SCENES.includes(scene) || scene === activeRef.current) return
    // Commit immediately for a snappy UI, then reflect in the URL hash.
    commit(scene, forcedDirection)
    if (typeof window !== 'undefined') {
      const hash = sceneToHash(scene)
      if (window.location.hash !== hash) window.location.hash = hash
    }
  }, [commit])

  const goBack = useCallback(() => {
    const parent = PARENT[activeRef.current] ?? DEFAULT_SCENE
    goTo(parent, 'back')
  }, [goTo])

  /** Called by the transition layer once the exit animation completes. */
  const endTransition = useCallback(() => {
    setDirection('none')
    transitionBus.set({ transitioning: false, direction: 'none' })
  }, [])

  const value = useMemo(
    () => ({
      activeScene,
      previousScene,
      direction,
      scenes: SCENES,
      goTo,
      goBack,
      endTransition,
    }),
    [activeScene, previousScene, direction, goTo, goBack, endTransition],
  )

  return (
    <SceneRouterContext.Provider value={value}>
      {children}
    </SceneRouterContext.Provider>
  )
}

export function useSceneRouter() {
  const ctx = useContext(SceneRouterContext)
  if (!ctx) {
    throw new Error('useSceneRouter must be used within a <SceneRouterProvider>')
  }
  return ctx
}
