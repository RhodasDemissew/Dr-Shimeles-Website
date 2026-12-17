import { languages, useLanguage } from '../i18n/LanguageContext'

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()

  return (
    <div className="lang-switch" role="group" aria-label={t.nav.languageGroup}>
      {languages.map((item) => (
        <button
          key={item.code}
          type="button"
          lang={item.code}
          className={item.code === lang ? 'lang-option is-active' : 'lang-option'}
          aria-pressed={item.code === lang}
          aria-label={item.name}
          onClick={() => setLang(item.code)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
