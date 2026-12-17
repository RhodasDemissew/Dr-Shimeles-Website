import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import RiseText from '../components/RiseText'
import Skull3D from '../components/Skull3D'
import Seo from '../components/Seo'
import { getArticle } from '../i18n/content'
import { useLanguage } from '../i18n/LanguageContext'

export default function Article() {
  const { slug } = useParams()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const article = slug ? getArticle(t.content, slug) : undefined

  if (!article) {
    return <Navigate to="/blog" replace />
  }

  const others = t.content.articles.filter((item) => item.slug !== article.slug)

  return (
    <article>
      <Seo title={article.title} description={article.excerpt} />
      <header className="page-header page-header-plate page-header-article">
        <div className="container header-plate-grid">
          <div>
            <p className="eyebrow">
              <Link to="/blog">{t.article.breadcrumb}</Link> · {article.date}
            </p>
            <h1 key={article.slug}>
              <RiseText text={article.title} />
            </h1>
            <p className="lede">{article.excerpt}</p>
          </div>
          <div className="header-plate header-skull">
            {/* The same turnable skull as the procedure pages, lit on the article's topic.
                Its hotspots open the matching procedure. */}
            <Skull3D
              procedures={t.content.procedures}
              active={article.illustration}
              onSelect={(next) => navigate(`/expertise/${next}`)}
              drawing
              labels={{
                stage: `${t.explorer.stageLabel}: ${article.title}`,
                dragHint: t.explorer.dragHint,
                jaw: t.explorer.jawLabel,
                reset: t.explorer.resetView,
              }}
            />
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container narrow prose">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <Link className="btn btn-gold" to="/book">
              {t.article.cta}
            </Link>
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow">{t.article.more}</p>
          <ul className="plain-list">
            {others.map((item) => (
              <li key={item.slug}>
                <Link to={`/blog/${item.slug}`}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}
