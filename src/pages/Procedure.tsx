import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import Atlas from '../components/Atlas'
import PatientJourney from '../components/PatientJourney'
import RiseText from '../components/RiseText'
import Seo from '../components/Seo'
import Skull3D from '../components/Skull3D'
import { getProcedure } from '../i18n/content'
import { useLanguage } from '../i18n/LanguageContext'

export default function Procedure() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const p = t.procedure
  const procedure = slug ? getProcedure(t.content, slug) : undefined

  if (!procedure) {
    return <Navigate to="/expertise" replace />
  }

  const related = t.content.procedures.filter((item) => item.slug !== procedure.slug).slice(0, 3)

  return (
    <>
      <Seo title={procedure.title} description={procedure.summary} />
      <header className="page-header page-header-plate">
        <div className="container header-plate-grid">
          <div>
            <p className="eyebrow">
              <Link to="/expertise">{p.breadcrumb}</Link>
            </p>
            <h1 key={procedure.slug}>
              <RiseText text={procedure.title} />
            </h1>
            <p className="lede">{procedure.summary}</p>
          </div>
          <div className="header-plate header-skull">
            <Skull3D
              procedures={t.content.procedures}
              active={procedure.slug}
              onSelect={(next) => navigate(`/expertise/${next}`)}
              drawing
              labels={{
                stage: `${t.explorer.stageLabel}: ${procedure.title}`,
                dragHint: t.explorer.dragHint,
                jaw: t.explorer.jawLabel,
                reset: t.explorer.resetView,
              }}
            />
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container split">
          <div className="prose">
            <ul className="detail-list">
              {procedure.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{p.consultNote}</p>
            <Link className="btn btn-gold" to="/book">
              {p.cta}
            </Link>
          </div>
          <aside className="aside-card">
            <h2 className="aside-title">{t.book.bringTitle}</h2>
            <ul className="check-list">
              {t.book.bringItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <PatientJourney />

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>{p.relatedTitle}</h2>
          </div>
          <div className="card-grid card-grid-3">
            {related.map((item) => (
              <Link className="card card-plate" to={`/expertise/${item.slug}`} key={item.slug}>
                <div className="plate">
                  <Atlas focus={item.slug} cropped />
                </div>
                <h3>{item.title}</h3>
                <p>{item.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
