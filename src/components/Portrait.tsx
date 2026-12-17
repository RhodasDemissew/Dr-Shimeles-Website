import { site } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

export default function Portrait() {
  const name = useLanguage().t.content.doctor.name

  if (site.photoUrl) {
    return (
      <figure className="portrait portrait-photo">
        <img src={site.photoUrl} alt={name} width={781} height={1013} decoding="async" />
      </figure>
    )
  }

  return (
    <figure className="portrait portrait-placeholder" aria-label={name}>
      <span className="portrait-initials">{site.initials}</span>
    </figure>
  )
}
