import { Link } from 'react-router-dom'
import Marquee from '../components/Marquee'
import PageHeader from '../components/PageHeader'
import Portrait from '../components/Portrait'
import Seo from '../components/Seo'
import { useLanguage } from '../i18n/LanguageContext'

export default function About() {
  const { t } = useLanguage()
  const a = t.about
  const { biography, education, hospitals, memberships, procedures } = t.content
  const current = hospitals.filter((item) => item.current)
  const previous = hospitals.filter((item) => !item.current)

  return (
    <>
      <Seo title={a.seoTitle} description={a.seoDescription} />
      <PageHeader eyebrow={a.eyebrow} title={a.title} intro={a.intro} />

      <section className="section">
        <div className="container split split-about">
          <Portrait />
          <div className="prose">
            <p className="about-lead">{biography.lead}</p>
            {biography.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container about-columns">
          <div>
            <p className="eyebrow">{a.trainingEyebrow}</p>
            <h2>{a.educationTitle}</h2>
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

          <div className="about-aside">
            <div className="aside-card">
              <p className="eyebrow">{a.societiesEyebrow}</p>
              <h3>{a.membershipsTitle}</h3>
              <ul className="member-list">
                {memberships.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="aside-card">
              <h3>{a.focusTitle}</h3>
              <ul className="focus-list">
                {procedures.map((item) => (
                  <li key={item.slug}>
                    <Link to={`/expertise/${item.slug}`}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{a.practiceEyebrow}</p>
            <h2>{a.practiceTitle}</h2>
            <p className="muted">{a.practiceIntro}</p>
          </div>
        </div>
        <div className="marquee-group">
          <div className="container">
            <h3 className="group-label">{a.currentLabel}</h3>
          </div>
          <Marquee items={current} label={a.currentLabel} />
          <div className="container">
            <h3 className="group-label">{a.previousLabel}</h3>
          </div>
          <Marquee items={previous} reverse label={a.previousLabel} />
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>{a.ctaTitle}</h2>
            <p>{a.ctaText}</p>
          </div>
          <Link className="btn btn-gold" to="/book">
            {a.ctaButton}
          </Link>
        </div>
      </section>
    </>
  )
}
