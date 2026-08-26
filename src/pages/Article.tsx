import { Link, Navigate, useParams } from 'react-router-dom'
import { articles, getArticle } from '../data/content'

export default function Article() {
  const { slug } = useParams()
  const article = slug ? getArticle(slug) : undefined

  if (!article) {
    return <Navigate to="/blog" replace />
  }

  const others = articles.filter((item) => item.slug !== article.slug)

  return (
    <article>
      <header className="page-header">
        <div className="container narrow">
          <p className="eyebrow">
            <Link to="/blog">Journal</Link> · {article.date}
          </p>
          <h1>{article.title}</h1>
          <p className="lede">{article.excerpt}</p>
        </div>
      </header>

      <section className="section">
        <div className="container narrow prose">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            <Link className="btn btn-gold" to="/book">
              Request a consultation
            </Link>
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow">More notes</p>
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
