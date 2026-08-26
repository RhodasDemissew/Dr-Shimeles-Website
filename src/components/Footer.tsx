import { Link } from 'react-router-dom'
import { doctor, memberships } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">Oral &amp; Maxillofacial Surgery</p>
          <p className="footer-name">{doctor.name}</p>
          <p className="muted">
            {doctor.specialty}
            <br />
            {doctor.city}
          </p>
        </div>

        <div>
          <p className="footer-label">Visit</p>
          <ul className="plain-list">
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/expertise">Expertise</Link>
            </li>
            <li>
              <Link to="/blog">Journal</Link>
            </li>
            <li>
              <Link to="/book">Request an appointment</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-label">Memberships</p>
          <ul className="plain-list muted">
            {memberships.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-base">
        <p className="disclaimer">
          This website is for information only and does not replace a clinical consultation,
          diagnosis, or emergency care.
        </p>
        <p className="copyright">
          © {new Date().getFullYear()} {doctor.name}. Addis Ababa, Ethiopia.
        </p>
      </div>
    </footer>
  )
}
