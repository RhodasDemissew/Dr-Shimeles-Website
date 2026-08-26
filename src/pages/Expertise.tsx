import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { procedures } from '../data/content'

export default function Expertise() {
  return (
    <>
      <PageHeader
        eyebrow="Surgical care"
        title="Areas of expertise"
        intro="Oral and maxillofacial surgery for the jaws, face, and mouth. Select a procedure to read a plain-language overview."
      />
      <section className="section">
        <div className="container">
          <div className="card-grid card-grid-4">
            {procedures.map((item, index) => (
              <Link className="card" to={`/expertise/${item.slug}`} key={item.slug}>
                <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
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
