import { Link } from 'react-router-dom'
import BookingForm from '../components/BookingForm'
import FaqList from '../components/FaqList'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { site } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

export default function Contact() {
  const { t, lang } = useLanguage()
  const c = t.contact
  const { doctor, hospitals, hours, hoursNote } = t.content
  const query = encodeURIComponent(site.mapQuery)
  const mapEmbed = `https://maps.google.com/maps?q=${query}&z=15&hl=${lang}&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${query}`

  return (
    <>
      <Seo title={c.seoTitle} description={c.seoDescription} />
      <PageHeader eyebrow={c.eyebrow} title={c.title} intro={c.intro} />

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">{c.locationEyebrow}</p>
            <h2>{doctor.currentHospital}</h2>
            <p>{doctor.city}</p>
            <ul className="hours">
              {hours.map((item) => (
                <li key={item.day}>
                  <span>{item.day}</span>
                  <strong>{item.time}</strong>
                </li>
              ))}
            </ul>
            <p className="muted">{hoursNote}</p>
            {site.phone ? (
              <p>
                {c.phone}: <a href={`tel:${site.phone}`}>{site.phone}</a>
              </p>
            ) : null}
            {site.email ? (
              <p>
                {c.email}: <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            ) : (
              <p className="muted">{c.emailPending}</p>
            )}
            <p>
              <Link className="text-link" to="/book">
                {c.formLink}
              </Link>
            </p>

            <h3 className="group-label">{c.locationsTitle}</h3>
            <ul className="place-list">
              {hospitals
                .filter((item) => item.current)
                .map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </li>
                ))}
            </ul>

            <div className="notice" role="note">
              <strong>{c.emergencyTitle}</strong>
              <p>{c.emergencyText}</p>
            </div>
          </div>
          <BookingForm compact />
        </div>
      </section>

      <section className="section section-alt map-band">
        <div className="container map-grid">
          <div>
            <p className="eyebrow">{c.mapEyebrow}</p>
            <h2>{c.mapTitle}</h2>
            <p>{c.mapText}</p>
            <a className="btn btn-outline" href={mapLink} target="_blank" rel="noopener noreferrer">
              {c.mapOpen}
            </a>
          </div>
          <div className="map-frame">
            <iframe
              title={c.mapFrameTitle}
              src={mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">{c.faqEyebrow}</p>
            <h2>{c.faqTitle}</h2>
          </div>
          <FaqList />
        </div>
      </section>
    </>
  )
}
