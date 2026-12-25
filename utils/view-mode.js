// Mode du site : « anime » (par défaut, la grille) ou « classique ». Il change
// l'en-tête, le pied de page et l'accueil. Dans un billet, le lecteur choisit à
// part entre le texte et l'animation (plus bas). Le HTML généré contient toujours
// la version classique : sans JavaScript, c'est elle qu'on lit.
export const VIEW_MODE_KEY = 'view-mode'

export function readViewMode(key) {
  let choice = null
  try { choice = localStorage.getItem(key) } catch (e) {}
  if (choice === 'anime' || choice === 'classique') return choice
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'classique' : 'anime'
}

// Affichage d'un billet : « texte » (par défaut) ou « animation » (ses blocs
// ::scene). Les deux ne se mélangent pas. Un lien vers un intertitre ouvre le texte.
export const READING_VIEW_KEY = 'reading-view'

export function readReadingView(key) {
  let choice = null
  try { choice = localStorage.getItem(key) } catch (e) {}
  return choice === 'animation' && !window.location.hash ? 'animation' : 'texte'
}

// Les mêmes règles, avant le premier rendu. En texte : à la construction, Nuxt remplace
// `window` par `undefined` dans le code du serveur, donc on ne peut pas recopier les
// fonctions ci-dessus.
export const viewModeScript = `(function(){var c=null;try{c=localStorage.getItem('${VIEW_MODE_KEY}')}catch(e){}
if(c!=='anime'&&c!=='classique')c=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'classique':'anime';
document.documentElement.setAttribute('data-mode',c);
var r=null;try{r=localStorage.getItem('${READING_VIEW_KEY}')}catch(e){}
document.documentElement.setAttribute('data-reading',r==='animation'&&!location.hash?'animation':'texte')})();`
