import { Link } from 'react-router-dom'
import Atlas from '../components/Atlas'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { useLanguage } from '../i18n/LanguageContext'

export default function Blog() {
  const { t } = useLanguage()
  const b = t.blog

  return (
    <>
      <Seo title={b.seoTitle} description={b.seoDescription} />
      <PageHeader eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
      <section className="section">
        <div className="container">
          <div className="card-grid card-grid-3">
            {t.content.articles.map((item) => (
              <Link className="card card-article card-plate" to={`/blog/${item.slug}`} key={item.slug}>
                <div className="plate">
                  <Atlas focus={item.illustration} cropped />
                </div>
                <time>{item.date}</time>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
