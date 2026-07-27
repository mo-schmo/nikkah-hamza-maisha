import { useCallback, useEffect, useRef, useState } from 'react'
import { useSceneRouter } from '../state/sceneRouter'
import { transitionBus } from '../state/transitionBus'
import { prefersReducedMotion } from '../transitions'
import './envelope/Envelope.css'

const EW = 460
const EH = 300
const CX = EW / 2
const CY = EH / 2

function scallopedEdge(ax, ay, bx, by, radius, sweep) {
  const dx = bx - ax
  const dy = by - ay
  const len = Math.hypot(dx, dy)
  const count = Math.max(2, Math.round(len / (radius * 2)))
  const step = len / count
  const ux = dx / len
  const uy = dy / len
  let d = `M ${ax.toFixed(1)} ${ay.toFixed(1)}`
  for (let i = 1; i <= count; i += 1) {
    const x = ax + ux * step * i
    const y = ay + uy * step * i
    const r = (step / 2).toFixed(1)
    d += ` A ${r} ${r} 0 0 ${sweep} ${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return d
}

const FLAP_LEFT = scallopedEdge(0, 0, CX, CY, 9, 0)
const FLAP_RIGHT = scallopedEdge(EW, 0, CX, CY, 9, 1)
const BOTTOM_LEFT = scallopedEdge(0, EH, CX, CY, 9, 1)
const BOTTOM_RIGHT = scallopedEdge(EW, EH, CX, CY, 9, 0)

const FLAP_OPEN_MS = 780

export default function Envelope() {
  const { goTo } = useSceneRouter()
  const [opening, setOpening] = useState(false)
  const bodyRef = useRef(null)
  const timerRef = useRef(null)
  const reducedRef = useRef(false)

  useEffect(() => {
    reducedRef.current = prefersReducedMotion()
  }, [])

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    let raf = 0
    const onMove = (event) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = bodyRef.current
        if (!el) return
        const px = event.clientX / window.innerWidth - 0.5
        const py = event.clientY / window.innerHeight - 0.5
        el.style.setProperty('--px', px.toFixed(3))
        el.style.setProperty('--py', py.toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  const open = useCallback(() => {
    if (opening) return
    if (reducedRef.current) {
      goTo('hub')
      return
    }
    setOpening(true)
    transitionBus.burst()
    timerRef.current = setTimeout(() => goTo('hub'), FLAP_OPEN_MS)
  }, [goTo, opening])

  return (
    <section className="scene envelope-scene">
      <div className="scene__inner envelope-scene__inner">
        <header className="envelope-scene__header">
          <p className="label-caps envelope-scene__eyebrow">You have mail from</p>
          <h1 className="font-script envelope-scene__names">
            Hamza <span className="amp">&amp;</span> Maisha
          </h1>
        </header>

        <button
          type="button"
          className={`envelope${opening ? ' is-opening' : ''}`}
          onClick={open}
          aria-label="Open the invitation from Hamza and Maisha"
          aria-disabled={opening || undefined}
        >
          <span className="envelope__float">
            <span className="envelope__body" ref={bodyRef}>
              <span className="envelope__panel envelope__back" aria-hidden="true" />

              <svg
                className="envelope__panel envelope__seams"
                viewBox={`0 0 ${EW} ${EH}`}
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="env-bottom" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#e8dfca" />
                    <stop offset="1" stopColor="#dccfb4" />
                  </linearGradient>
                  <linearGradient id="env-side" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#e2d8c1" />
                    <stop offset="0.5" stopColor="#efe7d6" />
                    <stop offset="1" stopColor="#e2d8c1" />
                  </linearGradient>
                </defs>
                <polygon points={`0,0 0,${EH} ${CX},${CY}`} fill="url(#env-side)" />
                <polygon
                  points={`${EW},0 ${EW},${EH} ${CX},${CY}`}
                  fill="url(#env-side)"
                />
                <polygon
                  points={`0,${EH} ${EW},${EH} ${CX},${CY}`}
                  fill="url(#env-bottom)"
                />
                <path
                  d={BOTTOM_LEFT}
                  fill="none"
                  stroke="#fbfaf6"
                  strokeWidth="2.2"
                  strokeOpacity="0.92"
                />
                <path
                  d={BOTTOM_RIGHT}
                  fill="none"
                  stroke="#fbfaf6"
                  strokeWidth="2.2"
                  strokeOpacity="0.92"
                />
              </svg>

              <svg
                className="envelope__panel envelope__flap"
                viewBox={`0 0 ${EW} ${EH}`}
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="env-flap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#f3ecdc" />
                    <stop offset="1" stopColor="#e4d9c1" />
                  </linearGradient>
                </defs>
                <polygon points={`0,0 ${EW},0 ${CX},${CY}`} fill="url(#env-flap)" />
                <path
                  d={FLAP_LEFT}
                  fill="none"
                  stroke="#fbfaf6"
                  strokeWidth="2.4"
                  strokeOpacity="0.95"
                />
                <path
                  d={FLAP_RIGHT}
                  fill="none"
                  stroke="#fbfaf6"
                  strokeWidth="2.4"
                  strokeOpacity="0.95"
                />
              </svg>

              <svg
                className="envelope__seal"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="wax" cx="38%" cy="34%" r="72%">
                    <stop offset="0" stopColor="#e2c988" />
                    <stop offset="0.45" stopColor="#c7a65a" />
                    <stop offset="1" stopColor="#9d7d38" />
                  </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="45" fill="url(#wax)" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#8c6d2f"
                  strokeWidth="1.4"
                  strokeOpacity="0.55"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="#f0e4c2"
                  strokeWidth="1.4"
                  strokeOpacity="0.6"
                  strokeDasharray="1.5 4"
                />
                <text
                  x="50"
                  y="44"
                  textAnchor="middle"
                  fontFamily='Georgia, "Times New Roman", serif'
                  fontWeight="700"
                  fontSize="25"
                  letterSpacing="1"
                  fill="#6f551f"
                >
                  H
                </text>
                <line
                  x1="33"
                  y1="50"
                  x2="67"
                  y2="50"
                  stroke="#6f551f"
                  strokeWidth="1.3"
                  strokeOpacity="0.5"
                />
                <text
                  x="50"
                  y="75"
                  textAnchor="middle"
                  fontFamily='Georgia, "Times New Roman", serif'
                  fontWeight="700"
                  fontSize="25"
                  letterSpacing="1"
                  fill="#6f551f"
                >
                  M
                </text>
                <path
                  className="envelope__seal-crack"
                  d="M50 6 L46 26 L54 40 L45 56 L52 72 L48 94"
                  fill="none"
                  stroke="#5a4318"
                  strokeWidth="1.6"
                  strokeOpacity="0.8"
                />
              </svg>
            </span>
          </span>
        </button>

        <button
          type="button"
          className="label-caps envelope-scene__cta"
          onClick={open}
          aria-hidden="true"
          tabIndex={-1}
        >
          Click to open&hellip;
        </button>
      </div>
    </section>
  )
}
