import { signatureSlugs } from '../data/site'
import type { Translations } from './LanguageContext'

type Content = Translations['content']

export function getProcedure(content: Content, slug: string) {
  return content.procedures.find((item) => item.slug === slug)
}

export function getArticle(content: Content, slug: string) {
  return content.articles.find((item) => item.slug === slug)
}

export function signatureProcedures(content: Content) {
  return content.procedures.filter((item) => signatureSlugs.includes(item.slug))
}
