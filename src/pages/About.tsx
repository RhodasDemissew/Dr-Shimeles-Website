import PageHeader from '../components/PageHeader'
import Portrait from '../components/Portrait'
import { biography, education, hospitals, memberships } from '../data/content'

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="The surgeon"
        title="About Dr. Shimelis Megersa"
        intro="Consultant oral and maxillofacial surgeon in Addis Ababa, with training at Jimma University and St. Paul’s Hospital Millennium Medical College."
      />

      <section className="section">
        <div className="container split split-about">
          <Portrait />
          <div className="prose">
            {biography.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Training</p>
            <h2>Education</h2>
          </div>
          <ol className="timeline">
            {education.map((item, index) => (
              <li key={item.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.place}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Where he practices</p>
            <h2>Hospitals and clinics</h2>
            <p className="muted">
              Current consultant role at Lancet General Hospital, with prior and affiliated
              practice at other facilities in Addis Ababa.
            </p>
          </div>
          <ul className="affiliation-list">
            {hospitals.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow">Professional societies</p>
          <h2>Memberships</h2>
          <ul className="chip-list">
            {memberships.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
