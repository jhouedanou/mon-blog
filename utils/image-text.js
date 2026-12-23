// Nom du site ajouté à l'`alt` et au `title` de toutes les images :
// « <description> - Jean-Luc Houédanou, développeur web freelance à Abidjan »
// sur les pages françaises, « <description> - Jean-Luc Houédanou, freelance
// web developer in Abidjan » sur les pages anglaises.
// articleImageText (images des billets) n'ajoute rien de plus : le nom du site
// contient déjà la phrase, qui n'est jamais doublée.
import { SITE_NAME } from './site.js'

export const IMAGE_BRAND = {
  fr: SITE_NAME,
  en: 'Jean-Luc Houédanou, freelance web developer in Abidjan',
  'zh-cn': 'Jean-Luc Houédanou，阿比让自由网页开发者',
  'zh-tw': 'Jean-Luc Houédanou，阿必尚接案網頁開發者',
  'zh-hk': 'Jean-Luc Houédanou，阿比讓自由身網頁開發者',
}

export const IMAGE_KEYWORD = {
  fr: 'développeur web freelance à Abidjan',
  en: 'freelance web developer in Abidjan',
  'zh-cn': '阿比让自由网页开发者',
  'zh-tw': '阿必尚接案網頁開發者',
  'zh-hk': '阿比讓自由身網頁開發者',
}

/**
 * Ajoute la mention du blog à un texte d'image. Texte vide : la mention seule.
 * La mention n'est pas doublée si le texte la contient déjà.
 */
export function brandImageText(text, locale = 'fr') {
  const brand = IMAGE_BRAND[locale] || IMAGE_BRAND.fr
  const clean = String(text || '').trim()
  if (!clean) return brand
  if (clean.toLowerCase().includes(brand.toLowerCase())) return clean
  return `${clean} - ${brand}`
}

/**
 * Texte des images des billets : la mention du blog, puis
 * « développeur web freelance à Abidjan » (ou sa version anglaise).
 * La phrase n'est pas doublée si le texte la contient déjà.
 */
export function articleImageText(text, locale = 'fr') {
  const branded = brandImageText(text, locale)
  const keyword = IMAGE_KEYWORD[locale] || IMAGE_KEYWORD.fr
  if (branded.toLowerCase().includes(keyword.toLowerCase())) return branded
  return `${branded} - ${keyword}`
}

/** Langue d'un chemin : `/en` et `/en/…` sont en anglais, le reste en français. */
export function localeFromPath(path) {
  return /^\/en(\/|$)/.test(path || '') ? 'en' : 'fr'
}
