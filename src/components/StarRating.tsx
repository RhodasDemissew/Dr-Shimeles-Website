import { useId } from 'react'

type StarRatingInputProps = {
  legend: string
  names: string[]
  value: number
  onChange: (value: number) => void
  error?: string
}

/** Five radio buttons drawn as stars: keyboard and screen-reader friendly. */
export function StarRatingInput({ legend, names, value, onChange, error }: StarRatingInputProps) {
  const name = useId()
  const errorId = `${name}-error`

  return (
    <fieldset className="star-input" aria-describedby={error ? errorId : undefined}>
      <legend>{legend}</legend>
      <div className="star-row">
        {names.map((label, index) => {
          const starValue = index + 1
          return (
            <label key={starValue} className={starValue <= value ? 'star is-on' : 'star'} title={label}>
              <input
                type="radio"
                name={name}
                value={starValue}
                checked={value === starValue}
                onChange={() => onChange(starValue)}
              />
              <span className="sr-only">
                {starValue} – {label}
              </span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" />
              </svg>
            </label>
          )
        })}
        <span className="star-caption" aria-hidden="true">
          {value ? names[value - 1] : ''}
        </span>
      </div>
      {error ? (
        <p className="field-error" id={errorId}>
          {error}
        </p>
      ) : null}
    </fieldset>
  )
}

/** Read-only stars for a published review. */
export function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className="stars" role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 24 24" className={n <= value ? 'is-on' : ''} aria-hidden="true">
          <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" />
        </svg>
      ))}
    </span>
  )
}
