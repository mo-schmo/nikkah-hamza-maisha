import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useForm, ValidationError } from '@formspree/react'
import { useSceneRouter } from '../state/sceneRouter'
import { contentVariants, prefersReducedMotion, staggerContainer } from '../transitions'
import BackButton from '../components/BackButton'
import ChoiceField from './rsvp/ChoiceField'
import FloralCorner from './rsvp/FloralCorner'
import './rsvp/rsvp.css'

/**
 * ============================ INTEGRATION CONTRACT ============================
 * Scene id: "rsvp"  (hash "#rsvp"). Reuses the shared <BackButton> and the
 * router's goBack() to return to the Hub. Reveal uses the shared
 * contentVariants / staggerContainer. Formspree form id comes from
 * import.meta.env.VITE_FORMSPREE_ID; when it is missing the form still renders
 * but submissions fall back to a local thank-you (see notice below).
 * =============================================================================
 */

const RAW_FORM_ID = import.meta.env.VITE_FORMSPREE_ID
const FORM_ID =
  RAW_FORM_ID && RAW_FORM_ID !== 'your_form_id_here' ? RAW_FORM_ID : ''

const reducedItem = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
}

export default function Rsvp() {
  const { goBack, direction } = useSceneRouter()
  const reduced = prefersReducedMotion()
  const configured = FORM_ID !== ''

  const [state, handleSubmit] = useForm(FORM_ID || 'rsvp-unconfigured')
  const [localDone, setLocalDone] = useState(false)
  const [choices, setChoices] = useState({
    attending: '',
    guest: '',
  })

  const succeeded = state.succeeded || localDone
  const item = reduced ? reducedItem : contentVariants
  const container = reduced ? undefined : staggerContainer

  const setChoice = (key) => (val) =>
    setChoices((prev) => ({ ...prev, [key]: val }))

  const onSubmit = (event) => {
    if (!configured) {
      event.preventDefault()
      setLocalDone(true)
      return
    }
    handleSubmit(event)
  }

  return (
    <section className="scene rsvp-scene">
      <motion.div
        className="rsvp"
        variants={container}
        initial="initial"
        animate="animate"
        custom={direction}
      >
        <AnimatePresence mode="wait" initial={false}>
          {succeeded ? (
            <motion.div
              key="thanks"
              className="rsvp-thanks"
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
              animate={
                reduced
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.6, 0.05, 0.2, 0.95] } }
              }
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <motion.p
                className="label-caps label-caps--gold rsvp-thanks__mark"
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={reduced ? false : { opacity: 1, y: 0, transition: { delay: 0.15 } }}
              >
                Your RSVP is in
              </motion.p>
              <h2 className="font-script rsvp-thanks__title">Thank you!</h2>
              <p className="rsvp-thanks__message">
                We are so grateful you took the time to respond. Whether near or
                far, your love means the world to us as we begin this journey
                together.
              </p>
              <button
                type="button"
                className="rsvp-thanks__button"
                onClick={goBack}
              >
                <span aria-hidden="true">&larr;</span>
                Back to the celebration
              </button>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0, transition: { duration: 0.2 } }}>
              <motion.header className="rsvp__band" variants={item} custom={direction}>
                <FloralCorner className="rsvp__corner rsvp__corner--tl" />
                <FloralCorner className="rsvp__corner rsvp__corner--tr" />
                <FloralCorner className="rsvp__corner rsvp__corner--bl" />
                <FloralCorner className="rsvp__corner rsvp__corner--br" />
                <h1 className="font-script rsvp__band-title">The Rsvp</h1>
              </motion.header>

              <motion.p className="rsvp__intro" variants={item} custom={direction}>
                Please RSVP by September 20 and kindly let us know if you can join
                us in this celebration of love.
              </motion.p>

              <motion.div className="rsvp__card" variants={item} custom={direction}>
                <h2 className="font-script rsvp__card-heading">Hamza &amp; Maisha</h2>
                <div className="rsvp__card-rule" />

                <form className="rsvp-form" onSubmit={onSubmit}>
                  <div className="rsvp-field">
                    <label className="rsvp-field__label" htmlFor="fullName">
                      Your full name
                      <span className="rsvp-field__req" aria-hidden="true">{' *'}</span>
                    </label>
                    <input
                      id="fullName"
                      className="rsvp-input"
                      type="text"
                      name="Full name"
                      autoComplete="name"
                      required
                      placeholder="First and last name"
                    />
                    <ValidationError
                      className="rsvp-error"
                      prefix="Name"
                      field="Full name"
                      errors={state.errors}
                    />
                  </div>

                  <ChoiceField
                    legend="Will you be attending our wedding celebration?"
                    name="Will you be attending our wedding celebration?"
                    required
                    value={choices.attending}
                    onChange={setChoice('attending')}
                    options={[
                      { value: "Absolutely, wouldn't miss it!", label: "Absolutely, wouldn't miss it!" },
                      { value: 'Sending love from afar.', label: 'Sending love from afar.' },
                    ]}
                  />

                  <ChoiceField
                    legend="Will you be bringing a guest?"
                    name="Will you be bringing a guest?"
                    required
                    value={choices.guest}
                    onChange={setChoice('guest')}
                    options={[
                      { value: 'Yes', label: 'Yes' },
                      { value: 'No', label: 'No' },
                    ]}
                  />

                  <div className="rsvp-field">
                    <label className="rsvp-field__label" htmlFor="guestCount">
                      How many guests will be coming?
                    </label>
                    <input
                      id="guestCount"
                      className="rsvp-input"
                      type="number"
                      inputMode="numeric"
                      min="0"
                      step="1"
                      name="Number of guests"
                      placeholder="e.g. 2"
                    />
                  </div>

                  <div className="rsvp-field">
                    <label className="rsvp-field__label" htmlFor="guestNames">
                      Guest(s) Name
                    </label>
                    <input
                      id="guestNames"
                      className="rsvp-input"
                      type="text"
                      name="Guest(s) name"
                      placeholder="Who will be joining you?"
                    />
                  </div>

                  <div className="rsvp-field">
                    <label className="rsvp-field__label rsvp-field__label--sub" htmlFor="dietary">
                      Your comfort matters to us. If you have any food allergies or
                      dietary restrictions, please share them below.
                    </label>
                    <textarea
                      id="dietary"
                      className="rsvp-textarea"
                      name="Dietary restrictions"
                      rows={3}
                      placeholder="Allergies, dietary needs, anything we should know…"
                    />
                  </div>

                  <div className="rsvp-field">
                    <label className="rsvp-field__label rsvp-field__label--sub" htmlFor="song">
                      Is there a song that would get you on the dance floor? We'd
                      love to hear your suggestion.
                    </label>
                    <textarea
                      id="song"
                      className="rsvp-textarea"
                      name="Song suggestion"
                      rows={3}
                      placeholder="Your dance-floor anthem…"
                    />
                  </div>

                  {!configured && (
                    <p className="rsvp-notice" role="status">
                      <span className="rsvp-notice__mark" aria-hidden="true">&#9670;</span>
                      <span>
                        RSVP submissions aren&rsquo;t set up yet, so this is a
                        preview. Your response won&rsquo;t be sent &mdash; add a
                        Formspree form id via <code>VITE_FORMSPREE_ID</code> to go
                        live.
                      </span>
                    </p>
                  )}

                  {configured && state.errors && (
                    <p className="rsvp-error" role="alert">
                      Something went wrong sending your RSVP. Please try again in a
                      moment.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="rsvp-submit"
                    disabled={state.submitting}
                  >
                    {state.submitting ? 'Sending…' : 'Send my RSVP'}
                  </button>

                  <p className="rsvp-helper">
                    With love, Hamza &amp; Maisha &middot; kindly reply by September 20
                  </p>
                </form>
              </motion.div>

              <div className="rsvp__back">
                <BackButton />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
