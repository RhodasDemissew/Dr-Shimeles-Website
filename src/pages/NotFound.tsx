import { Link } from 'react-router-dom'
import RiseText from '../components/RiseText'
import Seo from '../components/Seo'
import { useLanguage } from '../i18n/LanguageContext'

export default function NotFound() {
  const n = useLanguage().t.notFound

  return (
    <>
      <Seo title={n.seoTitle} description={n.seoDescription} noindex />
      <section className="page-header not-found">
        <div className="container narrow">
          <p className="eyebrow">{n.eyebrow}</p>
          <h1>
            <RiseText text={n.title} />
          </h1>
          <p className="lede">{n.intro}</p>
          <div className="hero-actions">
            <Link className="btn btn-gold" to="/">
              {n.home}
            </Link>
            <Link className="btn btn-ghost" to="/expertise">
              {n.expertise}
            </Link>
            <Link className="btn btn-ghost" to="/book">
              {n.book}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
