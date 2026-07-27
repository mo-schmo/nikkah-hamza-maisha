# Architecture & Integration Contract

Hamza & Maisha Nikkah invitation — React + Vite (JavaScript) app built as
**full-viewport swap-in scenes** with rich 3D + Framer Motion transitions.

This document is the contract the four parallel scene agents follow. Read the
"Ownership map" before editing anything.

---

## Folder layout

```
index.html                 # Google Fonts + <title> (do not remove font links)
.env.example               # VITE_FORMSPREE_ID=your_form_id_here
src/
  main.jsx                 # entry; imports styles/theme.css, mounts <App/>
  App.jsx                  # transition layer (AnimatePresence) + persistent canvas   [SHARED]
  transitions.js           # shared Framer Motion variants                            [SHARED]
  styles/theme.css         # palette vars, fonts, global reset, utility classes       [SHARED]
  state/
    sceneRouter.jsx        # scene state machine + hash sync (React context)          [SHARED]
    transitionBus.js       # external store bridging DOM <-> r3f + burst signal       [SHARED]
  three/
    SceneCanvas.jsx        # single persistent full-screen r3f canvas + camera rig    [SHARED]
    PetalField.jsx         # drifting petal particle system                           [SHARED]
  scenes/
    Envelope.jsx           # scene stub  -> Envelope agent
    Hub.jsx                # scene stub  -> Hub agent
    Details.jsx            # scene stub  -> Details agent
    Rsvp.jsx               # scene stub  -> RSVP agent
  components/
    BackButton.jsx         # shared "CLICK TO GO BACK" control                        [SHARED]
  assets/
    README.txt             # where to drop background audio + static assets
```

`[SHARED]` = do not modify (see Ownership map).

---

## Scene router API (`src/state/sceneRouter.jsx`)

Wrap-once provider `SceneRouterProvider` (already mounted in `App.jsx`).
Consume via the `useSceneRouter()` hook:

| Field / method       | Type                                   | Notes |
|----------------------|----------------------------------------|-------|
| `activeScene`        | `'envelope' \| 'hub' \| 'details' \| 'rsvp'` | current scene |
| `previousScene`      | same union or `null`                   | scene we came from |
| `direction`          | `'forward' \| 'back' \| 'none'`        | drives transition variants |
| `scenes`             | `string[]`                             | ordered scene ids (`SCENES`) |
| `goTo(scene, dir?)`  | `(string, direction?) => void`         | navigate; updates hash; infers direction unless forced |
| `goBack()`           | `() => void`                           | Details/RSVP -> Hub, Hub -> Envelope (always `'back'`) |
| `endTransition()`    | `() => void`                           | **App-internal**; called on exit-complete. Scenes should not call it. |

- **Hash sync / deep-linking:** `#hub`, `#details`, `#rsvp`; Envelope is default
  (`#`/empty). Loading a hash deep-links to that scene; browser back/forward
  works via `hashchange`.
- **Direction inference** uses scene depth: `envelope(0) -> hub(1) -> details/rsvp(2)`.
  Greater depth = `forward`, lesser = `back`.

---

## Transition system (`src/App.jsx` + `src/transitions.js`)

- `App.jsx` renders `<AnimatePresence mode="wait">` around a keyed
  `<motion.div>` (key = `activeScene`) that applies the shared variants with
  `custom={direction}`. Each scene renders its own `<section className="scene">`
  inside this wrapper — **scenes never set up their own scene-level
  AnimatePresence.**
- Shared exports from `src/transitions.js`:
  - `sceneVariants` — `initial` / `animate` / `exit`; direction-aware
    depth+blur+parallax (forward = rise-in / recede-back, back =
    scale-in-from-depth).
  - `reducedSceneVariants` — instant crossfade.
  - `getSceneVariants(reducedMotion)` — returns the correct set.
  - `contentVariants` + `staggerContainer` — reuse for **in-scene** reveals.
  - `SCENE_TRANSITION` — the shared duration/ease token.
  - `prefersReducedMotion()` — boolean helper.
- All motion is gated behind `prefers-reduced-motion` (both here and in
  `theme.css`).

---

## 3D layer (`src/three/`)

- `SceneCanvas.jsx` — one persistent, `position: fixed`, `pointer-events: none`,
  full-screen `<Canvas>` mounted once in `App.jsx` behind every scene
  (`zIndex: 0`; scenes sit at `zIndex: 1`). Capped `dpr={[1, 1.75]}`. Contains a
  `CameraRig` that dollies the camera via a `@react-spring/three` spring in
  response to transition state. **Do not mount another `<Canvas>` in a scene.**
- `PetalField.jsx` — `THREE.Points` particle field: slow drift + sway, pointer
  parallax, fewer particles on small screens, near-static under reduced motion.
  It polls `transitionBus.get()` inside `useFrame`, so it speeds up while
  `transitioning` and bursts when `burst` increments.

### transitionBus (`src/state/transitionBus.js`)

A module-singleton external store bridging the DOM React tree and the
react-three-fiber reconciler (which does not inherit React context).

| API                    | Use |
|------------------------|-----|
| `transitionBus.get()`  | read `{ activeScene, direction, transitioning, burst }` — poll in `useFrame` |
| `transitionBus.set(patch)` | patch state (router-managed; scenes rarely need this) |
| `transitionBus.burst()`| trigger a one-off petal burst / camera kick |
| `transitionBus.subscribe(fn)` | low-level subscribe |
| `useTransitionState()` | reactive hook for DOM components (uses `useSyncExternalStore`) |

The router already calls `set`/`burst` on every navigation, so a plain
`goTo()`/`goBack()` produces the camera dolly + petal burst for free. For
scene-specific 3D (e.g. the envelope flap/wax-seal), add a component and read
the bus in `useFrame`, driving springs with `@react-spring/three`.

---

## Theme (`src/styles/theme.css`)

CSS custom properties on `:root`:

- Colors: `--color-slate-blue` `#A8546A` (primary dusty rose),
  `--color-slate-blue-deep` `#6F3446`, `--color-powder-blue` `#EAA9B6`,
  `--color-ivory` / `--color-cream` `#F4EFE2`, `--color-gold` `#C7A65A`,
  `--color-ink` `#3F3239`, `--color-page-bg` `#FBF9F4`.
  Semantic aliases: `--bg`, `--surface`, `--text`, `--text-muted`, `--accent`,
  `--accent-soft`.
- Fonts: `--font-script` (Great Vibes / Alex Brush), `--font-script-alt`
  (Alex Brush), `--font-serif` (Cormorant Garamond).
- Tokens: `--radius`, `--shadow-soft`, `--ease-scene`, `--scene-max-width`.

Utility classes: `.font-script` (script display type), `.label-caps`
(letter-spaced serif small-caps label) with modifiers `.label-caps--gold`,
`.label-caps--sm`, and the full-viewport `.scene` / `.scene__inner` layout
helpers.

Body has `overflow: hidden` (scenes are swap-in full-viewport, no page scroll).

---

## Formspree (RSVP)

Form id via env var `VITE_FORMSPREE_ID` (see `.env.example`). Read as
`import.meta.env.VITE_FORMSPREE_ID` and wire with `useForm` from
`@formspree/react`.

---

## Ownership map (avoid conflicts)

| Agent    | May edit                                             | Must NOT modify |
|----------|------------------------------------------------------|-----------------|
| Envelope | `src/scenes/Envelope.jsx` (+ new `src/scenes/envelope/*`, envelope-only 3D in `src/three/`) | any `[SHARED]` file, other scenes |
| Hub      | `src/scenes/Hub.jsx` (+ new `src/scenes/hub/*`), Countdown/MusicPlayer in `src/components/` | any `[SHARED]` file, other scenes |
| Details  | `src/scenes/Details.jsx` (+ new `src/scenes/details/*`), ColorPalette/Timeline/MapEmbed/Registry in `src/components/` | any `[SHARED]` file, other scenes, `BackButton.jsx` |
| RSVP     | `src/scenes/Rsvp.jsx` (+ new `src/scenes/rsvp/*`)    | any `[SHARED]` file, other scenes, `BackButton.jsx` |

Shared, do-not-modify files: `App.jsx`, `transitions.js`, `styles/theme.css`,
`state/sceneRouter.jsx`, `state/transitionBus.js`, `three/SceneCanvas.jsx`,
`three/PetalField.jsx`, `components/BackButton.jsx`, `index.html`.

**New shared components** (Countdown, MusicPlayer, ColorPalette, Timeline,
MapEmbed, Registry) go in `src/components/` — each is a *new* file, so agents
creating them won't collide. Coordinate only if two agents need the same new
component.

---

## Commands

```bash
npm install      # already run during foundation
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the production build
```
