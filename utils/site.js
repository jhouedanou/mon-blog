// L'origine canonique du site. C'est la SEULE littérale `houedanou.com` du dépôt :
// nuxt.config.js, les routes serveur et les pages importent toutes d'ici.
//
// On n'utilise volontairement pas `useSiteConfig()` (présent en transitive via
// @nuxtjs/sitemap) : son implémentation retourne `{}` si le plugin d'init n'a pas
// tourné, ce qui ferait émettre des canonicals relatifs.
export const SITE_URL = 'https://houedanou.com'
export const SITE_NAME = 'Jean-Luc Houédanou, développeur web freelance à Abidjan'
export const SITE_LANG = 'fr'
export const OG_LOCALE = 'fr_FR'
// og:locale par langue de page : les billets EN ne doivent pas se déclarer en français.
export const OG_LOCALES = { fr: 'fr_FR', en: 'en_US' }
export const OG_LOCALES_ZH = { 'zh-cn': 'zh_CN', 'zh-tw': 'zh_TW', 'zh-hk': 'zh_HK' }
export const TWITTER = '@afrowebdesigner'
export const AUTHOR_NAME = 'Jean-Luc Houédanou'
// Intitulé du schéma Person, identique au sous-titre visible de /a-propos.
// Une seule source : app.vue et /cv déclarent la même Person (même @id),
// deux intitulés différents se cumuleraient.
export const AUTHOR_JOB_TITLE = {
  fr: 'Développeur web freelance & Administrateur systèmes',
  en: 'Freelance web developer & Systems administrator',
}

// Le CV en ligne (portfolio), dont le blog reprend l'identité visuelle. Il renvoie
// lui-même vers le blog (« Lire le blog ») : le lien est réciproque.
export const CV_URL = 'https://portfolio.houedanou.com/'

// Les cartes sociales doivent être en JPEG : X et LinkedIn ne rendent pas le WebP.
export const DEFAULT_OG_IMAGE = '/og/default.jpg'

// Identifiants du graphe d'entité. Un `@id` qui diffère d'un slash suffit à créer
// deux entités distinctes aux yeux de Google : ils vivent ici, pas en dur.
export const PERSON_ID = `${SITE_URL}/#person`
// URL de la Person : la page de profil (ProfilePage de /a-propos), celle que vise
// la signature « Par Jean-Luc Houédanou » des billets. Une seule valeur pour tous
// les nœuds au même @id (app.vue, billets, /cv), sinon Google cumule deux URL.
export const PERSON_URL = `${SITE_URL}/a-propos`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const BLOG_ID = `${SITE_URL}/#blog`

// Profils de la même personne (propriété `sameAs`). Une seule liste : le nœud
// Person global et l'auteur de chaque billet la lisent ici. Chaque URL doit
// aussi figurer en lien visible sur /a-propos. URLs canoniques, sans redirection.
export const SAME_AS = [
  'https://github.com/jhouedanou',
  'https://www.linkedin.com/in/jlhouedanou',
  'https://www.youtube.com/@JeanLucHouedanou',
  'https://www.facebook.com/bloghouedanou/',
  'https://www.slideshare.net/jhouedanou',
  'https://www.quora.com/profile/Jean-Luc-Houedanou',
  'https://x.com/afrowebdesigner',
  'https://www.instagram.com/jlhouedanou/',
  'https://portfolio.houedanou.com/',
]

/** Absolutise un chemin ; laisse passer une URL déjà absolue. */
export function absoluteUrl(path) {
  if (!path) return SITE_URL
  if (/^https?:\/\//i.test(path)) return path
  return new URL(path, SITE_URL).href
}

/**
 * Une seule forme canonique : origine + chemin sans slash final, sauf l'accueil.
 * Query et fragment sont retirés — `/?q=nuxt` se consolide donc sur `/`.
 */
export function canonicalUrl(path = '/') {
  const clean = String(path || '/').split('?')[0].split('#')[0]
  if (clean === '/' || clean === '') return `${SITE_URL}/`
  return SITE_URL + clean.replace(/\/+$/, '')
}
