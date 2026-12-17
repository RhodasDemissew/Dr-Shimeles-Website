import { Link } from 'react-router-dom'
import Atlas from '../components/Atlas'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { useLanguage } from '../i18n/LanguageContext'

export default function Expertise() {
  const { t } = useLanguage()
  const e = t.expertise

  return (
    <>
      <Seo title={e.seoTitle} description={e.seoDescription} />
      <PageHeader eyebrow={e.eyebrow} title={e.title} intro={e.intro} />
      <section className="section">
        <div className="container">
          <div className="card-grid card-grid-4">
            {t.content.procedures.map((item) => (
              <Link className="card card-plate" to={`/expertise/${item.slug}`} key={item.slug}>
                <div className="plate">
                  <Atlas focus={item.slug} cropped />
                </div>
                <h3>{item.title}</h3>
                <p>{item.short}</p>
                <span className="card-more" aria-hidden="true">
                  {e.cardLink}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>{e.servicesTitle}</h2>
            <p className="muted">{e.servicesIntro}</p>
          </div>
          <div className="service-groups">
            {e.serviceGroups.map((group) => (
              <div key={group.title} className="service-group">
                <h3>{group.title}</h3>
                <ul className="check-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
