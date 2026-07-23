/**
 * Shared Framer Motion transition variants for the full-viewport scene swaps.
 *
 * Every scene's root <motion.div> uses the `sceneVariants` set below and is
 * driven by a `custom` prop equal to the router `direction`
 * ('forward' | 'back' | 'none'). AnimatePresence runs in `mode="wait"`, so the
 * outgoing scene finishes exiting before the incoming one enters.
 *
 * Signature motions (see the plan):
 *  - forward (Envelope -> Hub, Hub -> Details/RSVP): outgoing scene scales back
 *    + blurs into depth, incoming scene rises from below with a soft parallax.
 *  - back (Details/RSVP -> Hub, Hub -> Envelope): incoming scene scales in from
 *    depth while the outgoing one lifts away.
 *
 * All of this is gated behind `prefers-reduced-motion`: when reduced motion is
 * requested, callers should pass `reducedMotion` to `getSceneVariants` to get an
 * instant crossfade instead.
 */

export const SCENE_TRANSITION = {
  duration: 0.7,
  ease: [0.6, 0.05, 0.2, 0.95],
};

const SCENE_TRANSITION_FAST = {
  duration: 0.45,
  ease: [0.4, 0, 0.2, 1],
};

/** Motion variants for full scenes. `custom` = direction string. */
export const sceneVariants = {
  initial: (direction) => ({
    opacity: 0,
    scale: direction === 'back' ? 1.12 : 0.92,
    y: direction === 'back' ? -40 : 60,
    filter: 'blur(12px)',
  }),
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: SCENE_TRANSITION,
  },
  exit: (direction) => ({
    opacity: 0,
    scale: direction === 'back' ? 0.92 : 1.12,
    y: direction === 'back' ? 60 : -40,
    filter: 'blur(12px)',
    transition: SCENE_TRANSITION,
  }),
};

/** Instant crossfade used when the user prefers reduced motion. */
export const reducedSceneVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.18 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

export const getSceneVariants = (reducedMotion) =>
  reducedMotion ? reducedSceneVariants : sceneVariants;

/**
 * Reusable in-scene reveal variants for scene-specific content
 * (cards, floral layers, list items). Scene agents can stagger children with
 * these. `custom` = direction.
 */
export const contentVariants = {
  initial: (direction) => ({
    opacity: 0,
    y: direction === 'back' ? -24 : 24,
  }),
  animate: {
    opacity: 1,
    y: 0,
    transition: SCENE_TRANSITION_FAST,
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: { duration: 0.25 },
  },
};

/** Convenience stagger container for lists of `contentVariants` children. */
export const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

/** Detect the user's reduced-motion preference (safe on SSR). */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
