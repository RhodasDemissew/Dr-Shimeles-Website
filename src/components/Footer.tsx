import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const { doctor, memberships } = t.content

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">{t.footer.eyebrow}</p>
          <p className="footer-name">{doctor.name}</p>
          <p className="muted">
            {doctor.specialty}
            <br />
            {doctor.city}
          </p>
        </div>

        <div>
          <p className="footer-label">{t.footer.visit}</p>
          <ul className="plain-list">
            <li>
              <Link to="/about">{t.footer.about}</Link>
            </li>
            <li>
              <Link to="/expertise">{t.footer.expertise}</Link>
            </li>
            <li>
              <Link to="/blog">{t.footer.journal}</Link>
            </li>
            <li>
              <Link to="/reviews">{t.footer.reviews}</Link>
            </li>
            <li>
              <Link to="/book">{t.footer.book}</Link>
            </li>
            <li>
              <Link to="/contact">{t.footer.contact}</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-label">{t.footer.memberships}</p>
          <ul className="plain-list muted">
            {memberships.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-base">
        <p className="disclaimer">{t.footer.disclaimer}</p>
        <p className="copyright">
          © {new Date().getFullYear()} {doctor.name}. {t.footer.location}
        </p>
      </div>
    </footer>
  )
}
