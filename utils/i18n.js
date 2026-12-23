// Aides de routage multilingue.
//
// Les articles sont rangés par langue dans content/<locale>/<slug>.md et leur
// `_path` Nuxt Content (/fr/<slug>, /en/<slug>) est aussi leur URL publique.
// Le même slug désigne le même billet dans toutes les langues.
//
// En chinois, un billet récent peut ne pas être encore traduit (liste
// `untranslatedSlugs` d'appConfig), et il n'y a ni tags ni thématiques.

export const LOCALE_CODES = ['fr', 'en']
export const CHINESE_LOCALES = ['zh-cn', 'zh-tw', 'zh-hk']

export function isChineseLocale(locale) {
  return CHINESE_LOCALES.includes(locale)
}

// Attribut `lang` : zh-hk est du cantonais écrit (yue).
const HTML_LANG = { 'zh-cn': 'zh-Hans', 'zh-tw': 'zh-Hant', 'zh-hk': 'yue-Hant-HK' }
export function htmlLang(locale) {
  return HTML_LANG[locale] || locale
}

// hreflang : Google ne lit que les codes ISO 639-1, donc pas `yue`.
export const HREFLANG = { 'zh-cn': 'zh-Hans', 'zh-tw': 'zh-Hant', 'zh-hk': 'zh-HK' }

// Un billet commence toujours par sa date (AAAAMMJJ-slug). Sans cette
// contrainte, /en/themes ou /en/tags passaient pour des billets et le
// sélecteur de langue menait vers /fr/themes, /fr/tags… qui n'existent pas.
const ARTICLE_PATH = /^\/(fr|en|zh-cn|zh-tw|zh-hk)\/(\d{8}-[^/]+)\/?$/

/** Locale portée par un chemin d'article, ou null si ce n'est pas un article. */
export function articleLocaleFromPath(path) {
  const match = ARTICLE_PATH.exec(path || '')
  return match ? match[1] : null
}

/** Vrai si `path` est un billet qui existe aussi en chinois. */
export function isTranslatedToChinese(path, untranslatedSlugs = []) {
  const match = ARTICLE_PATH.exec(path || '')
  return Boolean(match) && !untranslatedSlugs.includes(decodeURIComponent(match[2]).normalize('NFC').toLowerCase())
}

/** Chemin du même article dans une autre langue, ou null si `path` n'est pas un article. */
export function translatedArticlePath(path, targetLocale) {
  const match = ARTICLE_PATH.exec(path || '')
  if (!match || ![...LOCALE_CODES, ...CHINESE_LOCALES].includes(targetLocale)) return null
  return `/${targetLocale}/${match[2]}`
}

// Langue du visiteur : français si son navigateur est en français, chinois si
// son navigateur est en chinois (accueil et billets traduits), anglais sinon.
// Un clic dans le sélecteur est mémorisé et l'emporte.
export const LANG_CHOICE_KEY = 'lang-choice'

/** Mémorise la langue choisie dans le sélecteur (sans effet si le stockage est bloqué). */
export function rememberLanguage(code) {
  try {
    localStorage.setItem(LANG_CHOICE_KEY, code)
  } catch {}
}

// Script inline exécuté dans <head>, avant le rendu : sur la première page de
// la visite, il envoie vers l'autre langue si ce n'est pas celle du visiteur.
// Le site est statique, la redirection ne peut donc se faire que côté client.
// Les robots ne sont jamais redirigés : Google doit continuer à indexer les
// deux langues. « google » couvre les agents qui n'ont pas « bot » dans leur
// nom, dont Google-InspectionTool (le test en direct de la Search Console).
// Les slugs d'articles commencent par une date (AAAAMMJJ) ;
// c'est ce qui distingue /en/<slug> d'une page comme /en/tags.
// Une page chinoise n'est jamais quittée : on y arrive par un lien choisi.
export const languageRedirectScript = (untranslatedSlugs = []) => String.raw`(function(){try{
if(/bot|crawl|spider|slurp|google|mediapartners|lighthouse|headless|preview|facebookexternalhit|embedly|whatsapp|telegram|discord|slack|linkedin|twitter|skype|yandex|baidu|duckduck|semrush|ahrefs/i.test(navigator.userAgent))return;
var s=window.sessionStorage;if(s.getItem('lang-checked'))return;s.setItem('lang-checked','1');
var c=null;try{c=localStorage.getItem('${LANG_CHOICE_KEY}')}catch(e){}
var n=((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();
var p=location.pathname.replace(/\/+$/,'')||'/';
if(/^\/zh-(cn|tw|hk)(\/|$)/.test(p))return;
var z=/^zh-(cn|tw|hk)$/.test(c||'')?c:(c?null:(/^yue|^zh.*-(hk|mo)/.test(n)?'zh-hk':(/^zh.*(-tw|hant)/.test(n)?'zh-tw':(/^zh/.test(n)?'zh-cn':null))));
var w=(c==='fr'||c==='en')?c:(n.indexOf('fr')===0?'fr':'en');
var cur=(p==='/en'||p.indexOf('/en/')===0)?'en':'fr';
var m=/^\/(fr|en)\/(\d{8}[^\/]*)$/.exec(p),t;
if(z&&(p==='/'||p==='/en'||(m&&${JSON.stringify(untranslatedSlugs)}.indexOf(decodeURIComponent(m[2]).toLowerCase())<0))){location.replace('/'+z+(m?'/'+m[2]:'')+location.search+location.hash);return}
if(cur===w)return;
if(m)t='/'+w+'/'+m[2];else if(w==='en')t='/en'+(p==='/'?'':p);else t=p.slice(3)||'/';
location.replace(t+location.search+location.hash);
}catch(e){}})();`

/** Étiquette Intl pour formater les dates dans la langue courante. */
export function dateLocale(locale) {
  return { en: 'en-GB', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW', 'zh-hk': 'zh-HK' }[locale] || 'fr-FR'
}
