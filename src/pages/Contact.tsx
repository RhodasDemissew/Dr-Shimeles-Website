import { Link } from 'react-router-dom'
import BookingForm from '../components/BookingForm'
import FaqList from '../components/FaqList'
import PageHeader from '../components/PageHeader'
import { doctor, hours, hoursNote } from '../data/content'

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="How to reach the practice"
        intro="Consultations are listed for Lancet General Hospital in Addis Ababa. Phone, email, and WhatsApp will be published when Dr. Shimelis confirms them."
      />

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Location</p>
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
            {doctor.phone ? <p>Phone: {doctor.phone}</p> : null}
            {doctor.email ? (
              <p>
                Email: <a href={`mailto:${doctor.email}`}>{doctor.email}</a>
              </p>
            ) : (
              <p className="muted">Direct email to be added.</p>
            )}
            <p>
              <Link className="text-link" to="/book">
                Go to the full appointment form
              </Link>
            </p>
          </div>
          <BookingForm compact />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2>Frequently asked questions</h2>
          </div>
          <FaqList />
        </div>
      </section>
    </>
  )
}
