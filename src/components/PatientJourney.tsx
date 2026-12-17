import { useState, type CSSProperties } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

export default function PatientJourney() {
  const { t } = useLanguage()
  const j = t.journey
  const [step, setStep] = useState(0)
  const last = j.steps.length - 1
  const current = j.steps[step]

  return (
    <section className="section journey" aria-labelledby="journey-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{j.eyebrow}</p>
          <h2 id="journey-title">{j.title}</h2>
          <p className="muted">{j.intro}</p>
        </div>

        <ol className="journey-track" style={{ '--progress': step / last } as CSSProperties}>
          {j.steps.map((item, index) => (
            <li key={item.title}>
              <button
                type="button"
                className={[
                  'journey-step',
                  index === step ? 'is-active' : '',
                  index < step ? 'is-done' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-current={index === step ? 'step' : undefined}
                onClick={() => setStep(index)}
              >
                <span className="journey-dot">{index + 1}</span>
                <span className="journey-label">{item.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="journey-panel" aria-live="polite" key={step}>
          <p className="journey-count">
            {step + 1} / {j.steps.length}
          </p>
          <h3>{current.title}</h3>
          <p>{current.text}</p>
          <div className="journey-actions">
            <button
              type="button"
              className="btn btn-outline"
              disabled={step === 0}
              onClick={() => setStep((value) => Math.max(0, value - 1))}
            >
              {j.prev}
            </button>
            <button
              type="button"
              className="btn btn-gold"
              disabled={step === last}
              onClick={() => setStep((value) => Math.min(last, value + 1))}
            >
              {j.next}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
