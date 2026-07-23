# Hamza & Maisha — Nikkah Invitation

A custom digital wedding invitation for the Nikkah of **Hamza & Maisha**
(26th September 2026). Built as a set of full-viewport **swap-in scenes** with
rich 3D + motion transitions instead of a scrolling page:

**Envelope** → (click to open) → **Hub** → **The Details** / **The RSVP**

Every scene swap is tied together by a persistent Three.js petal field and a
subtle camera dolly, all gated behind `prefers-reduced-motion`.

## Features

- Animated envelope open (3D flap + wax-seal crack) that zooms through into the Hub
- Live countdown to the ceremony
- Background music toggle (spinning vinyl)
- The Details: date & location + embedded map, dress-code palette, timeline, honeymoon fund
- The RSVP: Formspree-backed form with an animated thank-you state
- Deep-linkable scenes via URL hash (`#hub`, `#details`, `#rsvp`) with working browser back/forward
- Responsive (mobile → desktop) and reduced-motion friendly

## Tech stack

- [React](https://react.dev/) + [Vite](https://vite.dev/) (JavaScript)
- [Three.js](https://threejs.org/) via [@react-three/fiber](https://r3f.docs.pmnd.rs/),
  [@react-three/drei](https://github.com/pmndrs/drei) and
  [@react-spring/three](https://www.react-spring.dev/) — persistent 3D layer + transition camera
- [Framer Motion](https://www.framer.com/motion/) — scene enter/exit + in-scene reveals
- [@formspree/react](https://formspree.io/) — RSVP form handling
- Google Fonts — Great Vibes / Alex Brush (script) + Cormorant Garamond (serif)

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (20+ recommended) and npm

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Configuration

### 1. RSVP (Formspree)

The RSVP form posts to [Formspree](https://formspree.io/). Until you configure
a form id, the form still renders but runs in **preview mode** — it shows a
notice and won't send submissions.

1. Create a free form at [formspree.io](https://formspree.io/).
2. Copy its endpoint id — from `https://formspree.io/f/XXXXXXXX`, the id is `XXXXXXXX`.
3. Copy the example env file and set the id:

   ```bash
   cp .env.example .env.local
   ```

   ```env
   VITE_FORMSPREE_ID=XXXXXXXX
   ```

4. Restart `npm run dev` (Vite only reads env files at startup).

`.env.local` is git-ignored, so your form id stays out of version control.

### 2. Background music

Drop an audio file into `src/assets/` named `music` — any of
`.mp3`, `.ogg`, `.wav`, `.m4a`, or `.aac` works (`src/assets/music.mp3` is the
expected default):

```
src/assets/music.mp3
```

`MusicPlayer` auto-detects it (via `import.meta.glob`), so **no import changes
are needed**. If no audio file is present, the vinyl toggle shows
"Music coming soon" and stays inert. Playback starts muted and only begins on a
user tap (browser autoplay policy).

## Customizing content

- **Countdown / ceremony date:** the target is `26 Sep 2026, 12:00 PM` local
  time, set in `src/scenes/Hub.jsx` (`new Date(2026, 8, 26, 12, 0, 0)`; note the
  month is 0-indexed, so `8` = September). The `Countdown` component in
  `src/components/Countdown.jsx` has the same default.
- **Venue / map:** the address lives in `src/components/MapEmbed.jsx`
  (`DEFAULT_QUERY`) and is also written out in `src/scenes/Details.jsx`. Update
  both to change the venue; the map iframe re-geocodes automatically.
- **Dress-code palette:** edit `BRIDE_SIDE` / `GROOM_SIDE` in
  `src/components/ColorPalette.jsx`.
- **Timeline:** edit the `EVENTS` array in `src/components/Timeline.jsx`.
- **Registry / Zelle numbers:** edit `src/components/Registry.jsx`.
- **RSVP questions:** edit `src/scenes/Rsvp.jsx`.
- **Theme colors & fonts:** all palette variables and utility classes live in
  `src/styles/theme.css`; font links are in `index.html`.

## Project structure

```
src/
  main.jsx                 # entry; mounts <App/>
  App.jsx                  # transition layer (AnimatePresence) + persistent canvas
  transitions.js           # shared Framer Motion variants
  styles/theme.css         # palette vars, fonts, global reset, utilities
  state/
    sceneRouter.jsx        # scene state machine + hash sync
    transitionBus.js       # DOM <-> react-three-fiber bridge + burst signal
  three/
    SceneCanvas.jsx        # single persistent full-screen r3f canvas + camera rig
    PetalField.jsx         # drifting petal particle system
  scenes/                  # Envelope, Hub, Details, Rsvp (+ per-scene assets)
  components/              # Countdown, MusicPlayer, MapEmbed, ColorPalette,
                           # Timeline, Registry, BackButton
  assets/                  # drop background music + static assets here
```

## Deploying

`npm run build` outputs a static site to `dist/` — host it anywhere that serves
static files:

- **Netlify / Vercel:** build command `npm run build`, publish directory `dist`.
  Set the `VITE_FORMSPREE_ID` env var in the project settings.
- **GitHub Pages:** deploy the contents of `dist/`. If serving from a
  sub-path (e.g. `user.github.io/repo/`), set `base: '/repo/'` in
  `vite.config.js` before building.

Remember to add `VITE_FORMSPREE_ID` to your host's environment variables so the
production RSVP form goes live.
