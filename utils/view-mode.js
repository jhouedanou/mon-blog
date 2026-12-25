// Mode du site : « anime » (par défaut) ou « classique ». À l'accueil, la mosaïque
// de miniatures ou la liste. Dans un billet qui a des scènes dans son texte
// (blocs ::scene), les scènes ou le texte seul. Le HTML généré contient toujours
// la version classique : sans JavaScript, c'est elle qu'on lit.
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
