import { useState } from 'react'
import { Link } from 'react-router-dom'
import { atlasRegions } from '../data/atlas'
import { useInView } from '../hooks/useInView'
import { useLanguage } from '../i18n/LanguageContext'
import Skull3D from './Skull3D'

export default function AnatomyExplorer() {
  const { t } = useLanguage()
  const e = t.explorer
  const procedures = t.content.procedures.filter((item) => atlasRegions[item.slug])
  const [active, setActive] = useState(procedures[0].slug)
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  const current = procedures.find((item) => item.slug === active) ?? procedures[0]

  /**
   * Choosing from the list highlights an area on the skull. On phones the skull sits above
   * the list, often off screen, so bring it into view when most of it is hidden.
   */
  function choose(slug: string) {
    setActive(slug)
    const plate = ref.current
    if (!plate) return
    const rect = plate.getBoundingClientRect()
    const header = document.querySelector('.nav')?.getBoundingClientRect().bottom ?? 0
    const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, header)
    if (visible >= rect.height * 0.6) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    plate.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section className="section explorer" aria-labelledby="explorer-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{e.eyebrow}</p>
          <h2 id="explorer-title">{e.title}</h2>
          <p className="muted">{e.intro}</p>
        </div>

        <div className="explorer-grid">
          <div ref={ref} className={inView ? 'explorer-plate is-visible' : 'explorer-plate'}>
            <Skull3D
              procedures={procedures}
              active={active}
              onSelect={setActive}
              drawing={inView}
              labels={{ stage: e.stageLabel, dragHint: e.dragHint, jaw: e.jawLabel, reset: e.resetView }}
            />
          </div>

          <div className="explorer-side">
            <p className="explorer-hint">{e.hint}</p>
            <ul className="explorer-list" aria-label={e.listLabel}>
              {procedures.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    className={item.slug === active ? 'explorer-chip is-active' : 'explorer-chip'}
                    aria-pressed={item.slug === active}
                    onClick={() => choose(item.slug)}
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
            <div className="explorer-detail" aria-live="polite" key={current.slug}>
              <h3>{current.title}</h3>
              <p>{current.summary}</p>
              <Link className="text-link" to={`/expertise/${current.slug}`}>
                {e.readMore}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
