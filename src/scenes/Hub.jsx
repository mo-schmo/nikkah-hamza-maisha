import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useSceneRouter } from '../state/sceneRouter'
import {
  contentVariants,
  prefersReducedMotion,
  staggerContainer,
} from '../transitions'
import Countdown from '../components/Countdown'
import MusicPlayer from '../components/MusicPlayer'
import { FloralBouquet, FloralCorner } from '../components/Flowers'
import { EnvelopeMotif, NikahCouple } from './hub/HubDecor'
import './hub/hub.css'

const usePointerParallax = (enabled) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  useEffect(() => {
    if (!enabled) return undefined
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setOffset({ x, y })
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled])
  return offset
}

export default function Hub() {
  const { goTo } = useSceneRouter()
  const reduced = useMemo(prefersReducedMotion, [])
  const parallax = usePointerParallax(!reduced)
  const targetRef = useRef(new Date(2026, 8, 26, 12, 0, 0).getTime())

  const layer = (depth, base = '') =>
    reduced
      ? undefined
      : {
          transform: `${base} translate3d(${parallax.x * depth}px, ${
            parallax.y * depth
          }px, 0)`.trim(),
        }

  return (
    <section className="scene hub-scene">
      <div className="hub__bg" aria-hidden="true">
        <div className="hub__env-layer" style={layer(-10)}>
          <EnvelopeMotif />
        </div>
        <FloralCorner className="hub__corner hub__corner--tl" />
        <div className="hub__corner hub__corner--tr" style={layer(14, 'scaleX(-1)')}>
          <FloralCorner />
        </div>
        <FloralCorner className="hub__corner hub__corner--bl" />
        <div className="hub__corner hub__corner--br" style={layer(18, 'scale(-1, -1)')}>
          <FloralCorner />
        </div>
      </div>

      <motion.div
        className="scene__inner hub__inner"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <div className="hub__grid">
          <motion.div className="hub__col hub__col--left" variants={contentVariants}>
            <MusicPlayer />
            <Countdown target={targetRef.current} />
          </motion.div>

          <motion.div className="hub__col hub-card-col" variants={contentVariants}>
            <article className="hub-card">
              <p className="label-caps hub-card__eyebrow">
                Join us for the Nikkah of
              </p>
              <h1 className="font-script hub-card__names">Hamza &amp; Maisha</h1>
              <svg
                className="hub-card__flourish"
                viewBox="0 0 140 14"
                aria-hidden="true"
              >
                <path
                  d="M2 7 H 58 M138 7 H 82"
                  stroke="var(--color-gold)"
                  strokeWidth="1.4"
                  fill="none"
                />
                <path
                  d="M70 2 L74 7 L70 12 L66 7 Z"
                  fill="var(--color-gold)"
                />
              </svg>
              <p className="label-caps hub-card__date">26th September 2026</p>
              <p className="hub-card__time">12:00 PM</p>
            </article>

            <div
              style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                className="hub-tag"
                onClick={() => goTo('details')}
              >
                <span className="label-caps label-caps--sm hub-tag__lead">
                  Click for the
                </span>
                <span className="hub-tag__word">Details</span>
              </button>
              <button
                type="button"
                className="hub-tag"
                onClick={() => goTo('rsvp')}
              >
                <span className="label-caps label-caps--sm hub-tag__lead">
                  Kindly
                </span>
                <span className="hub-tag__word">RSVP here</span>
              </button>
            </div>
          </motion.div>

          <motion.div className="hub__col hub__col--right" variants={contentVariants}>
            <div className="hub-decor">
              <NikahCouple />
              <figure className="hub-verse">
                <p className="hub-verse__ar" lang="ar" dir="rtl">
                  وَخَلَقْنَاكُمْ أَزْوَاجًا
                </p>
                <p className="font-script hub-verse__en">
                  &ldquo;And We created you in pairs&rdquo;
                </p>
                <figcaption className="label-caps label-caps--sm hub-verse__ref">
                  Qur&apos;an 78:8
                </figcaption>
              </figure>
            </div>
            <div className="hub-decor" style={layer(6)}>
              <FloralBouquet />
            </div>
          </motion.div>
        </div>

        <motion.footer className="hub-footer" variants={contentVariants}>
          <p className="label-caps label-caps--gold">With love</p>
          <p className="font-script hub-footer__names">Hamza &amp; Maisha</p>
          <p className="label-caps label-caps--sm hub-footer__date">
            26th September 2026
          </p>
        </motion.footer>
      </motion.div>
    </section>
  )
}
