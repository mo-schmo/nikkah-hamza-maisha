import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { prefersReducedMotion } from '../transitions'

export default function Registry() {
  const [open, setOpen] = useState(false)
  const reduced = prefersReducedMotion()

  return (
    <div className="registry">
      <svg
        className="registry__frame"
        viewBox="0 0 400 240"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="6"
          width="388"
          height="228"
          rx="16"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="1.5"
        />
        <rect
          x="14"
          y="14"
          width="372"
          height="212"
          rx="10"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.75"
          opacity="0.6"
        />
        <path
          d="M14 40 C 34 40, 34 14, 54 14"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.75"
          opacity="0.7"
        />
        <path
          d="M386 40 C 366 40, 366 14, 346 14"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.75"
          opacity="0.7"
        />
        <path
          d="M14 200 C 34 200, 34 226, 54 226"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.75"
          opacity="0.7"
        />
        <path
          d="M386 200 C 366 200, 366 226, 346 226"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.75"
          opacity="0.7"
        />
      </svg>

      <div className="registry__content">
        <p className="registry__lead">
          Your presence is the greatest gift of all.
        </p>
        <p className="registry__note">
          Truly, gifts are <strong>not necessary or expected</strong>. Sharing
          this day with you &mdash; in person or in prayer &mdash; is more than
          enough for us.
        </p>

        <button
          type="button"
          className="registry__toggle"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          <span>{open ? 'Hide gift details' : 'If you\u2019d still like to give'}</span>
          <span className="registry__toggle-icon" aria-hidden="true">
            {open ? '\u2212' : '+'}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="reveal"
              className="registry__reveal"
              initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={reduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.6, 0.05, 0.2, 0.95] }}
              style={{ overflow: 'hidden' }}
            >
              <p className="registry__body">
                Should you wish to, you are welcome to send a gift toward our
                next chapter via Zelle.
              </p>
              <p className="registry__numbers">
                <a href="tel:+19734778222">973.477.8222</a>
                <span className="registry__or">or</span>
                <a href="tel:+15863447906">586.344.7906</a>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
