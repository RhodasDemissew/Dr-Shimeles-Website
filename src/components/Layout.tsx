import { Outlet } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import Footer from './Footer'
import Navbar from './Navbar'

export default function Layout() {
  const { t } = useLanguage()

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        {t.nav.skipToContent}
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
