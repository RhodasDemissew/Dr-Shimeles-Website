import BookingForm from '../components/BookingForm'
import PageHeader from '../components/PageHeader'
import { doctor, hours, hoursNote } from '../data/content'

export default function Book() {
  return (
    <>
      <PageHeader
        eyebrow="Appointments"
        title="Request a consultation"
        intro="Tell us how to reach you and what you would like to discuss. This demo saves the request in your browser until a hospital email or WhatsApp number is connected."
      />

      <section className="section">
        <div className="container split split-book">
          <BookingForm />
          <aside className="aside-card">
            <p className="eyebrow">Lancet General Hospital</p>
            <h2>Consultation hours</h2>
            <ul className="hours">
              {hours.map((item) => (
                <li key={item.day}>
                  <span>{item.day}</span>
                  <strong>{item.time}</strong>
                </li>
              ))}
            </ul>
            <p className="muted">{hoursNote}</p>
            {doctor.whatsapp ? (
              <a
                className="btn btn-outline"
                href={`https://wa.me/${doctor.whatsapp.replace(/\D/g, '')}`}
              >
                WhatsApp
              </a>
            ) : (
              <p className="muted">WhatsApp will appear here once a number is confirmed.</p>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}
