import { Suspense } from 'react'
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
        {/* Pages load on demand; the header and footer stay while one arrives. */}
        <Suspense fallback={<div className="page-loading" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
