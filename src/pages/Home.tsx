import { Link } from 'react-router-dom'
import AnatomyExplorer from '../components/AnatomyExplorer'
import FaqList from '../components/FaqList'
import HomeHero from '../components/HomeHero'
import PatientJourney from '../components/PatientJourney'
import Marquee from '../components/Marquee'
import Seo from '../components/Seo'
import { useLanguage } from '../i18n/LanguageContext'

export default function Home() {
  const { t } = useLanguage()
  const h = t.home
  const { biography, hospitals } = t.content

  return (
    <>
      <Seo />
      <HomeHero />

      <section className="strip strip-full">
        <h2 className="sr-only">{h.stripLabel}</h2>
        <Marquee items={hospitals} variant="names" label={h.stripLabel} />
      </section>

      <AnatomyExplorer />

      <section className="section section-split">
        <div className="container split">
          <div>
            <p className="eyebrow">{h.aboutEyebrow}</p>
            <h2>{biography.lead}</h2>
            <p>{biography.paragraphs[0]}</p>
            <Link className="text-link" to="/about">
              {h.aboutLink}
            </Link>
          </div>
          <blockquote className="pullquote">{h.pullquote}</blockquote>
        </div>
      </section>

      <PatientJourney />

      <section className="review-band">
        <div className="container review-band-inner">
          <div>
            <p className="eyebrow">{h.reviewsEyebrow}</p>
            <h2>{h.reviewsTitle}</h2>
            <p>{h.reviewsText}</p>
          </div>
          <div className="review-band-actions">
            <Link className="btn btn-gold" to="/reviews#write-review">
              {h.reviewsCta}
            </Link>
            <Link className="text-link" to="/reviews">
              {h.reviewsLink}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">{h.faqEyebrow}</p>
            <h2>{h.faqTitle}</h2>
            <p className="muted">{h.faqIntro}</p>
            <Link className="text-link" to="/contact">
              {h.faqLink}
            </Link>
          </div>
          <FaqList limit={3} />
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">{h.ctaEyebrow}</p>
            <h2>{h.ctaTitle}</h2>
            <p>{h.ctaText}</p>
          </div>
          <Link className="btn btn-gold" to="/book">
            {h.ctaButton}
          </Link>
        </div>
      </section>
    </>
  )
}
