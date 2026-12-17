import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

type SeoProps = {
  /** Page-specific title. The site name is appended automatically. */
  title?: string
  description?: string
  /** Set for pages that should not be indexed, such as the 404 page. */
  noindex?: boolean
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

/**
 * Updates the document title and description/Open Graph tags for the current page.
 * Link-preview crawlers (WhatsApp, Telegram) do not run JavaScript and read the
 * defaults in index.html; this keeps browser tabs and Google results page-specific.
 */
export default function Seo({ title, description, noindex = false }: SeoProps) {
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const { siteName, defaultTitle, defaultDescription, locale } = t.meta

  useEffect(() => {
    const fullTitle = title ? `${title} | ${siteName}` : defaultTitle
    const text = description ?? defaultDescription
    const url = `${window.location.origin}${pathname}`

    document.title = fullTitle
    setMeta('name', 'description', text)
    setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', text)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:locale', locale)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', text)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [title, description, noindex, pathname, siteName, defaultTitle, defaultDescription, locale])

  return null
}
