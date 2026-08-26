import { Link, Navigate, useParams } from 'react-router-dom'
import { getProcedure, procedures } from '../data/content'

export default function Procedure() {
  const { slug } = useParams()
  const procedure = slug ? getProcedure(slug) : undefined

  if (!procedure) {
    return <Navigate to="/expertise" replace />
  }

  const related = procedures.filter((item) => item.slug !== procedure.slug).slice(0, 3)

  return (
    <>
      <header className="page-header">
        <div className="container">
          <p className="eyebrow">
            <Link to="/expertise">Expertise</Link>
          </p>
          <h1>{procedure.title}</h1>
          <p className="lede">{procedure.summary}</p>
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
            <p>
              A consultation is the place to decide whether this procedure is appropriate for you.
              Bring any scans or referral letters you already have.
            </p>
            <Link className="btn btn-gold" to="/book">
              Request a consultation
            </Link>
          </div>
          <aside className="aside-card">
            <p className="eyebrow">Also offered</p>
            <ul className="plain-list">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link to={`/expertise/${item.slug}`}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
