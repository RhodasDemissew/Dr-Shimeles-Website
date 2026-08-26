import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { articles } from '../data/content'

export default function Blog() {
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Notes for patients"
        intro="Short, plain-language articles on common maxillofacial questions. These are educational — they are not personal medical advice."
      />
      <section className="section">
        <div className="container">
          <div className="card-grid card-grid-3">
            {articles.map((item) => (
              <Link className="card card-article" to={`/blog/${item.slug}`} key={item.slug}>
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
