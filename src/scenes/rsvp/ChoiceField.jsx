export default function ChoiceField({ legend, name, options, required = false, value, onChange }) {
  return (
    <fieldset className="rsvp-field rsvp-choice">
      <legend className="rsvp-field__label">
        {legend}
        {required && (
          <span className="rsvp-field__req" aria-hidden="true">
            {' *'}
          </span>
        )}
      </legend>
      <div className="rsvp-choice__options" role="radiogroup" aria-label={legend}>
        {options.map((option) => {
          const id = `${name}-${option.value}`
          const checked = value === option.value
          return (
            <label
              key={option.value}
              htmlFor={id}
              className={`rsvp-choice__option${checked ? ' is-checked' : ''}`}
            >
              <input
                id={id}
                className="rsvp-choice__input"
                type="radio"
                name={name}
                value={option.value}
                required={required}
                checked={checked}
                onChange={() => onChange(option.value)}
              />
              <span className="rsvp-choice__dot" aria-hidden="true" />
              <span className="rsvp-choice__text">{option.label}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
