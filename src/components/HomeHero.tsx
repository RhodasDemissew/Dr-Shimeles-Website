import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * Home page hero, laid out like a magazine cover: the first name set huge across the page,
 * the cut-out portrait standing in front of it on gold contour rings, and small details in
 * the corners. On load the letters rise into place; with a mouse, the name and portrait
 * drift apart slightly to give depth.
 */
export default function HomeHero() {
  const { t } = useLanguage()
  const h = t.home
  const { doctor, hours } = t.content
  const heroRef = useRef<HTMLElement>(null)

  // "Dr. Shimelis Megersa" / "ዶ/ር ሽመልስ መገርሳ" → title, first name, family name.
  const [title, first, ...rest] = doctor.name.split(' ')
  const family = rest.join(' ')
  const city = doctor.city.split(/[,،፣]/)[0]

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        hero.style.setProperty('--mx', x.toFixed(3))
        hero.style.setProperty('--my', y.toFixed(3))
      })
    }
    const onLeave = () => {
      hero.style.setProperty('--mx', '0')
      hero.style.setProperty('--my', '0')
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  // Keep the portrait's head below the big first name: measure where the name ends and
  // cap the portrait's height to the space between there and the bottom of the cover.
  useEffect(() => {
    const hero = heroRef.current
    const name = hero?.querySelector<HTMLElement>('.cover-first')
    if (!hero || !name) return
    const wide = window.matchMedia('(min-width: 900px)')

    const fit = () => {
      if (!wide.matches) {
        hero.style.removeProperty('--portrait-max')
        return
      }
      const gap = 12
      const room = hero.getBoundingClientRect().bottom - name.getBoundingClientRect().bottom - gap
      hero.style.setProperty('--portrait-max', `${Math.max(260, Math.round(room))}px`)
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(hero)
    observer.observe(name)
    // Web fonts change the name's height once they load.
    document.fonts?.ready.then(fit)
    wide.addEventListener('change', fit)
    return () => {
      observer.disconnect()
      wide.removeEventListener('change', fit)
    }
  }, [doctor.name])

  return (
    <section className="cover" ref={heroRef} aria-labelledby="cover-title">
      <div className="cover-rings" aria-hidden="true" />

      <h1 id="cover-title" className="cover-name">
        <span className="sr-only">{doctor.name}</span>
        <span className="cover-first" aria-hidden="true">
          <span className="cover-title-word">{title}</span>
          {Array.from(first).map((letter, index) => (
            <span key={index} className="cover-letter" style={{ '--i': index } as CSSProperties}>
              {letter}
            </span>
          ))}
        </span>
        <span className="cover-family" aria-hidden="true">
          {family}
        </span>
      </h1>

      {site.heroPhotoUrl ? (
        <img
          className="cover-portrait"
          src={site.heroPhotoUrl}
          srcSet={`${site.heroPhotoSmallUrl} 560w, ${site.heroPhotoUrl} 821w`}
          sizes="(max-width: 899px) min(78vw, 26rem), 24rem"
          alt=""
          width={821}
          height={1436}
          decoding="async"
          fetchPriority="high"
        />
      ) : null}

      <p className="cover-corner cover-corner-tl">{doctor.specialty}</p>
      <p className="cover-corner cover-corner-tr">
        {city}
        <br />
        {doctor.currentHospital}
      </p>

      <div className="cover-intro">
        <p className="cover-tagline">{h.heroTagline}</p>
        <p className="cover-lede">{h.lede}</p>
        <div className="cover-actions">
          <Link className="btn btn-gold" to="/book">
            {h.ctaPrimary}
          </Link>
          <Link className="btn btn-ghost" to="/expertise">
            {h.ctaSecondary}
          </Link>
        </div>
      </div>

      <dl className="cover-hours">
        <dt>{h.metaConsultations}</dt>
        {hours.map((item) => (
          <dd key={item.day}>
            <span>{item.day}</span>
            {item.time}
          </dd>
        ))}
      </dl>

      <Link className="cover-badge" to="/book">
        <span className="sr-only">{h.ctaPrimary}</span>
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path id="cover-badge-path" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
          </defs>
          <text>
            <textPath href="#cover-badge-path" textLength="286" lengthAdjust="spacingAndGlyphs">
              {`${h.ctaPrimary} · ${h.ctaPrimary} · `}
            </textPath>
          </text>
        </svg>
        <span className="cover-badge-arrow" aria-hidden="true">
          ↗
        </span>
      </Link>
    </section>
  )
}
