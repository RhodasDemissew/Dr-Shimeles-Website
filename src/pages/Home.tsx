import { Link } from 'react-router-dom'
import FaqList from '../components/FaqList'
import Portrait from '../components/Portrait'
import {
  biography,
  doctor,
  hospitals,
  hours,
  signatureProcedures,
} from '../data/content'

export default function Home() {
  const featured = signatureProcedures()

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Addis Ababa · {doctor.currentHospital}</p>
            <h1>
              {doctor.name}
              <span>Oral &amp; maxillofacial surgery, practiced with care.</span>
            </h1>
            <p className="lede">
              Consultant surgeon for the jaws, face, and mouth — orthognathic surgery, implants,
              trauma, TMJ, and oral pathology.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-gold" to="/book">
                Request a consultation
              </Link>
              <Link className="btn btn-ghost" to="/expertise">
                View expertise
              </Link>
            </div>
          </div>
          <div className="hero-aside">
            <Portrait />
            <dl className="hero-meta">
              <div>
                <dt>Practice</dt>
                <dd>{doctor.currentHospital}</dd>
              </div>
              <div>
                <dt>Consultations</dt>
                <dd>
                  {hours.map((item) => (
                    <span key={item.day}>
                      {item.day} {item.time}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="strip">
        <div className="container strip-row">
          <p className="strip-label">Hospitals &amp; clinics</p>
          <ul className="strip-list">
            {hospitals.map((item) => (
              <li key={item.name}>{item.name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Signature care</p>
            <h2>Surgery of the face, jaws, and mouth</h2>
            <p className="muted">
              A focused surgical practice — not a general dental menu. Each procedure is explained
              in plain language.
            </p>
          </div>
          <div className="card-grid card-grid-4">
            {featured.map((item, index) => (
              <Link className="card" to={`/expertise/${item.slug}`} key={item.slug}>
                <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.short}</p>
              </Link>
            ))}
          </div>
          <p className="section-more">
            <Link to="/expertise">All procedures</Link>
          </p>
        </div>
      </section>

      <section className="section section-split">
        <div className="container split">
          <div>
            <p className="eyebrow">About</p>
            <h2>{biography.lead}</h2>
            <p>{biography.paragraphs[0]}</p>
            <Link className="text-link" to="/about">
              Education, hospitals, and memberships
            </Link>
          </div>
          <blockquote className="pullquote">
            Individualized treatment plans, from evaluation through recovery — at Lancet General
            Hospital and affiliated facilities in Addis Ababa.
          </blockquote>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Questions</p>
            <h2>Before you book</h2>
            <p className="muted">
              Common questions about expertise, location, recovery, and how to request a visit.
            </p>
            <Link className="text-link" to="/contact">
              Contact and hours
            </Link>
          </div>
          <FaqList limit={3} />
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">Consultations</p>
            <h2>Ready to be seen at Lancet?</h2>
            <p>Monday and Wednesday consultation hours, with other locations by appointment.</p>
          </div>
          <Link className="btn btn-gold" to="/book">
            Book consultation
          </Link>
        </div>
      </section>
    </>
  )
}
