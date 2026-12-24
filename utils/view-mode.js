// Mode de l'accueil : « anime » (mosaïque de miniatures, par défaut) ou « classique »
// (à la une, cartes et liste). Le HTML généré contient toujours la version
// classique : sans JavaScript, c'est elle qu'on lit. Un billet s'ouvre toujours
// sur son texte, quel que soit le mode.
export const VIEW_MODE_KEY = 'view-mode'

export function readViewMode(key) {
  let choice = null
  try { choice = localStorage.getItem(key) } catch (e) {}
  if (choice === 'anime' || choice === 'classique') return choice
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'classique' : 'anime'
}

// La même règle, avant le premier rendu. En texte : à la construction, Nuxt remplace
// `window` par `undefined` dans le code du serveur, donc on ne peut pas recopier la
// fonction ci-dessus.
export const viewModeScript = `(function(){var c=null;try{c=localStorage.getItem('${VIEW_MODE_KEY}')}catch(e){}
if(c!=='anime'&&c!=='classique')c=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'classique':'anime';
document.documentElement.setAttribute('data-mode',c)})();`
