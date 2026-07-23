import { useSceneRouter } from '../state/sceneRouter'

/**
 * Shared back control used by the Details and RSVP scenes.
 * Calls the router's `goBack()` (Details/RSVP -> Hub).
 *
 * Props:
 *   label     - override text (default "CLICK TO GO BACK")
 *   className - extra class names to merge with the base styling
 */
export default function BackButton({ label = 'CLICK TO GO BACK', className = '' }) {
  const { goBack } = useSceneRouter()
  return (
    <button
      type="button"
      onClick={goBack}
      className={`label-caps ${className}`.trim()}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.6em',
        padding: '0.7em 1.4em',
        border: '1px solid var(--accent)',
        borderRadius: '999px',
        color: 'var(--accent)',
        background: 'transparent',
        transition: 'background-color 200ms var(--ease-scene), color 200ms',
      }}
    >
      <span aria-hidden="true">&larr;</span>
      {label}
    </button>
  )
}
