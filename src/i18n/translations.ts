import am from '../locales/am.json'
import en from '../locales/en.json'

export type Translations = typeof en
export type Lang = 'en' | 'am'

// Assigning through the shared type makes the build fail if am.json is missing a key.
export const translations: Record<Lang, Translations> = { en, am }

export const languages: { code: Lang; label: string; name: string }[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'am', label: 'አማ', name: 'አማርኛ' },
]
