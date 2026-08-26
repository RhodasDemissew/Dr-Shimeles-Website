import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { doctor } from '../data/content'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/expertise', label: 'Expertise' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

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
            {doctor.initials}
          </span>
          <span className="brand-text">
            <strong>{doctor.name}</strong>
            <em>Maxillofacial Surgeon</em>
          </span>
        </NavLink>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className={open ? 'burger is-open' : 'burger'} aria-hidden="true" />
        </button>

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
            Book consultation
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
