import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { t } = useLanguage()

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/expertise', label: t.nav.expertise },
    { to: '/blog', label: t.nav.blog },
    { to: '/reviews', label: t.nav.reviews },
    { to: '/contact', label: t.nav.contact },
  ]

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="nav">
      <div className="nav-inner">
        <NavLink className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            {site.initials}
          </span>
          <span className="brand-text">
            <strong>{t.content.doctor.name}</strong>
            <em>{t.nav.tagline}</em>
          </span>
        </NavLink>

        <div className="nav-tools">
          <LanguageSwitcher />
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? t.nav.closeMenu : t.nav.openMenu}</span>
            <span className={open ? 'burger is-open' : 'burger'} aria-hidden="true" />
          </button>
        </div>

        <nav id="site-nav" className={open ? 'nav-links is-open' : 'nav-links'}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink className="btn btn-gold nav-cta" to="/book">
            {t.nav.book}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
