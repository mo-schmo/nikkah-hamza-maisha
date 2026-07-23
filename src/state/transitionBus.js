import { useSyncExternalStore } from 'react'

/**
 * transitionBus — a tiny external store shared between the DOM React tree and
 * the react-three-fiber reconciler (which does NOT inherit React context).
 *
 * - DOM components can subscribe reactively via `subscribe` + `get`
 *   (e.g. through the `useTransitionState` hook).
 * - The 3D layer (PetalField, cameras) should poll `get()` inside `useFrame`
 *   instead of subscribing, so it reacts every frame with zero re-renders.
 *
 * State shape:
 *   activeScene   : 'envelope' | 'hub' | 'details' | 'rsvp'
 *   direction     : 'forward' | 'back' | 'none'
 *   transitioning : boolean  (true from goTo/goBack until endTransition)
 *   burst         : number   (monotonic counter; increment => petal burst/speed-up)
 */
const state = {
  activeScene: 'envelope',
  direction: 'none',
  transitioning: false,
  burst: 0,
};

const listeners = new Set();
const emit = () => {
  for (const listener of listeners) listener();
};

export const transitionBus = {
  get: () => state,
  set(patch) {
    Object.assign(state, patch);
    emit();
  },
  /** Trigger a one-off petal burst / camera dolly kick. */
  burst() {
    state.burst += 1;
    emit();
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

/**
 * Reactive read of the shared transition state for DOM components.
 * (The 3D layer should poll `transitionBus.get()` in `useFrame` instead.)
 */
export function useTransitionState() {
  return useSyncExternalStore(
    transitionBus.subscribe,
    transitionBus.get,
    transitionBus.get,
  );
}
