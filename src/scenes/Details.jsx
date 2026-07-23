import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useSceneRouter } from '../state/sceneRouter'
import {
  contentVariants,
  staggerContainer,
  prefersReducedMotion,
} from '../transitions'
import BackButton from '../components/BackButton'
import MapEmbed from '../components/MapEmbed'
import ColorPalette from '../components/ColorPalette'
import Timeline from '../components/Timeline'
import Registry from '../components/Registry'
import { FloralCorner } from '../components/Flowers'
import './details/details.css'

const reducedContainer = {
  animate: { transition: { staggerChildren: 0 } },
}

const reducedItem = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.18 } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
}

export default function Details() {
  useSceneRouter()
  const reduced = useMemo(prefersReducedMotion, [])

  const container = reduced ? reducedContainer : staggerContainer
  const item = reduced ? reducedItem : contentVariants

  return (
    <section className="scene details-scene">
      <motion.div
        className="details-inner"
        variants={container}
        initial="initial"
        animate="animate"
      >
        <motion.header className="details-band" variants={item}>
          <FloralCorner className="details-band__corner details-band__corner--tl" />
          <FloralCorner className="details-band__corner details-band__corner--tr" />
          <FloralCorner className="details-band__corner details-band__corner--bl" />
          <FloralCorner className="details-band__corner details-band__corner--br" />
          <h1 className="font-script details-band__title">The Details</h1>
        </motion.header>

        <motion.section
          className="details-section"
          variants={item}
          aria-label="Date and location"
        >
          <h2 className="details-section__heading">Date and Location</h2>
          <div className="details-field">
            <span className="label-caps label-caps--gold label-caps--sm details-field__label">
              Date
            </span>
            <p className="details-field__value">26th September 2026</p>
          </div>
          <div className="details-field">
            <span className="label-caps label-caps--gold label-caps--sm details-field__label">
              Ceremony
            </span>
            <p className="details-field__value">
              Our ceremony will begin at 12:00 PM in Royal Albert Palace (Royal
              Grand Ballroom), 1050 King Georges Post Rd, Fords, NJ 08863.
            </p>
          </div>
        </motion.section>

        <motion.section className="details-section" variants={item}>
          <MapEmbed />
        </motion.section>

        <motion.section
          className="details-section"
          variants={item}
          aria-label="Dress code"
        >
          <h2 className="details-section__heading">Dress Code</h2>
          <p className="details-intro">
            We would love to see you in these shades
          </p>
          <ColorPalette />
        </motion.section>

        <motion.section
          className="details-section"
          variants={item}
          aria-label="Our timeline"
        >
          <h2 className="details-section__heading">Our Timeline</h2>
          <Timeline />
        </motion.section>

        <motion.section
          className="details-section"
          variants={item}
          aria-label="Honeymoon fund"
        >
          <h2 className="details-section__heading">Honeymoon Fund</h2>
          <Registry />
        </motion.section>

        <motion.footer className="details-footer" variants={item}>
          <div className="details-footer__love">
            <p className="label-caps label-caps--sm">With love</p>
            <p className="details-footer__names">Hamza &amp; Maisha</p>
          </div>
          <BackButton className="details-back" />
        </motion.footer>
      </motion.div>
    </section>
  )
}
