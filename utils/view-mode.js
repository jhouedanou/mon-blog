// Mode de visite : « anime » (mosaïque à l'accueil, scènes en haut des billets) ou
// « classique » (liste et texte seuls). Le HTML généré contient toujours la
// version classique : sans JavaScript, c'est elle qu'on lit.
export const VIEW_MODE_KEY = 'view-mode'

/**
 * Mode à appliquer pour une adresse. Un lien vers un intertitre (#…) mène à un
 * endroit précis du texte : on y va directement, sans oublier le choix du
 * visiteur pour la suite.
 */
export function readViewMode(key, hash) {
  if (hash) return 'classique'
  let choice = null
  try { choice = localStorage.getItem(key) } catch (e) {}
  if (choice === 'anime' || choice === 'classique') return choice
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'classique' : 'anime'
}

// La même règle, avant le premier rendu. En texte : à la construction, Nuxt remplace
// `window` par `undefined` dans le code du serveur, donc on ne peut pas recopier la
// fonction ci-dessus.
export const viewModeScript = `(function(){var c=null;try{c=localStorage.getItem('${VIEW_MODE_KEY}')}catch(e){}
if(location.hash)c='classique';else if(c!=='anime'&&c!=='classique')c=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'classique':'anime';
document.documentElement.setAttribute('data-mode',c)})();`
