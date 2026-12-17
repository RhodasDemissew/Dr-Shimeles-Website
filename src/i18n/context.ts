import { createContext, useContext } from 'react'
import type { Lang, Translations } from './translations'

// Kept apart from the JSON imports so editing a locale file during development
// does not re-create the context and disconnect components from the provider.
export type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: Translations
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }
  return value
}
