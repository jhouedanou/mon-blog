// Aides de routage multilingue.
//
// Les articles sont rangés par langue dans content/<locale>/<slug>.md et leur
// `_path` Nuxt Content (/fr/<slug>, /en/<slug>) est aussi leur URL publique.
// Le même slug désigne le même billet dans toutes les langues.
//
// En chinois, un billet récent peut ne pas être encore traduit (liste
// `untranslatedSlugs` d'appConfig). Les autres pages existent dans les trois
// variantes ; /a-propos, /cv et /confidentialite existent en français et en chinois.

export const LOCALE_CODES = ['fr', 'en']
export const CHINESE_LOCALES = ['zh-cn', 'zh-tw', 'zh-hk']

export function isChineseLocale(locale) {
  return CHINESE_LOCALES.includes(locale)
}

/** Chemin d'une page écrite en français et en chinois, mais pas en anglais. */
export function servicePath(path, locale) {
  return isChineseLocale(locale) ? `/${locale}${path === '/' ? '' : path}` : path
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

// Provenance du visiteur (Google, LinkedIn…), gardée le temps du changement de
// langue. Sans cela, Google Analytics ne voit que houedanou.com et range la
// visite en « Direct ». nuxt.config.js la relit puis l'efface.
export const ENTRY_REFERRER_KEY = 'entry-referrer'

// Script inline exécuté dans <head>, avant le rendu : sur la première page de
// la visite, il envoie vers l'autre langue si ce n'est pas celle du visiteur.
// Le site est statique, la redirection ne peut donc se faire que côté client.
// Les robots ne sont jamais redirigés : Google doit continuer à indexer les
// deux langues. « google » couvre les agents qui n'ont pas « bot » dans leur
// nom, dont Google-InspectionTool (le test en direct de la Search Console).
// Les slugs d'articles commencent par une date (AAAAMMJJ) ;
// c'est ce qui distingue /en/<slug> d'une page comme /en/tags.
// Une page chinoise n'est jamais quittée : on y arrive par un lien choisi.
// Chinois : la langue du navigateur d'abord, puis le fuseau horaire de l'appareil
// (Chine, Hong Kong, Macao, Taïwan) si le navigateur n'est pas en français. Le
// site est statique, il ne connaît pas le pays de l'adresse IP. Un choix fait
// dans le sélecteur de langue passe toujours avant.
export const languageRedirectScript = (untranslatedSlugs = []) => String.raw`(function(){try{
if(/bot|crawl|spider|slurp|google|mediapartners|lighthouse|headless|preview|facebookexternalhit|embedly|whatsapp|telegram|discord|slack|linkedin|twitter|skype|yandex|baidu|duckduck|semrush|ahrefs/i.test(navigator.userAgent))return;
var s=window.sessionStorage;if(s.getItem('lang-checked'))return;s.setItem('lang-checked','1');
var c=null;try{c=localStorage.getItem('${LANG_CHOICE_KEY}')}catch(e){}
var n=((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();
var p=location.pathname.replace(/\/+$/,'')||'/';
function go(u){window.__langRedirect=true;try{var r=document.referrer;if(r&&new URL(r).origin!==location.origin)s.setItem('${ENTRY_REFERRER_KEY}',r)}catch(e){}
location.replace(u)}
if(/^\/zh-(cn|tw|hk)(\/|$)/.test(p))return;
var z=/^zh-(cn|tw|hk)$/.test(c||'')?c:(c?null:(/^yue|^zh.*-(hk|mo)/.test(n)?'zh-hk':(/^zh.*(-tw|hant)/.test(n)?'zh-tw':(/^zh/.test(n)?'zh-cn':null))));
if(!z&&!c&&n.indexOf('fr')!==0){var h='';try{h=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
z=/^(Asia\/(Shanghai|Urumqi|Chongqing|Chungking|Harbin|Kashgar)|PRC)$/.test(h)?'zh-cn':(/^(Asia\/(Hong_Kong|Macau|Macao)|Hongkong)$/.test(h)?'zh-hk':(/^(Asia\/Taipei|ROC)$/.test(h)?'zh-tw':null))}
var w=(c==='fr'||c==='en')?c:(n.indexOf('fr')===0?'fr':'en');
var cur=(p==='/en'||p.indexOf('/en/')===0)?'en':'fr';
var m=/^\/(fr|en)\/(\d{8}[^\/]*)$/.exec(p),t;
var b=p==='/en'?'/':(p.indexOf('/en/')===0?p.slice(3):p),g=/^\/(tags|themes|themes\/[^\/]+|a-propos|cv|confidentialite|vr|blogvision)$/.test(b)?b:(b.indexOf('/tags/')===0?'/tags':(b==='/'?'':null));
if(z&&((!m&&g!==null)||(m&&${JSON.stringify(untranslatedSlugs)}.indexOf(decodeURIComponent(m[2]).toLowerCase())<0))){go('/'+z+(m?'/'+m[2]:g)+location.search+location.hash);return}
if(cur===w)return;
if(m)t='/'+w+'/'+m[2];else if(w==='en')t='/en'+(p==='/'?'':p);else t=p.slice(3)||'/';
go(t+location.search+location.hash);
}catch(e){}})();`

/** Étiquette Intl pour formater les dates dans la langue courante. */
export function dateLocale(locale) {
  return { en: 'en-GB', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW', 'zh-hk': 'zh-HK' }[locale] || 'fr-FR'
}
