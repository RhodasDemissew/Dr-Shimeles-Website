import BookingForm from '../components/BookingForm'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { site } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

export default function Book() {
  const { t } = useLanguage()
  const b = t.book
  const { doctor, hours, hoursNote } = t.content

  return (
    <>
      <Seo title={b.seoTitle} description={b.seoDescription} />
      <PageHeader eyebrow={b.eyebrow} title={b.title} intro={b.intro} />

      <section className="section">
        <div className="container split split-book">
          <BookingForm />
          <aside className="aside-card">
            <p className="eyebrow">{doctor.currentHospital}</p>
            <h2>{b.hoursTitle}</h2>
            <ul className="hours">
              {hours.map((item) => (
                <li key={item.day}>
                  <span>{item.day}</span>
                  <strong>{item.time}</strong>
                </li>
              ))}
            </ul>
            <p className="muted">{hoursNote}</p>
            {site.whatsapp ? (
              <a className="btn btn-outline" href={`https://wa.me/${site.whatsapp.replace(/\D/g, '')}`}>
                {b.whatsapp}
              </a>
            ) : (
              <p className="muted">{b.whatsappPending}</p>
            )}
            <div className="aside-divider" />
            <h3>{b.bringTitle}</h3>
            <ul className="check-list">
              {b.bringItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
