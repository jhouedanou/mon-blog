// Mode de visite : « anime » (mosaïque à l'accueil, scènes en haut des billets) ou
// « classique » (liste et texte seuls). Le HTML généré contient toujours la
// version classique : sans JavaScript, c'est elle qu'on lit.
export const VIEW_MODE_KEY = 'view-mode'

/**
 * Mode à appliquer pour une adresse. Un lien vers un intertitre (#…) mène à un
 * endroit précis du texte : on y va directement, sans oublier le choix du
 * visiteur pour la suite.
 *
 * Écrite sans dépendance : app.vue la recopie dans un script exécuté avant le
 * premier rendu.
 */
export function readViewMode(key, hash) {
  if (hash) return 'classique'
  let choice = null
  try { choice = localStorage.getItem(key) } catch (e) {}
  if (choice === 'anime' || choice === 'classique') return choice
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'classique' : 'anime'
}

export const viewModeScript = `(function(){try{document.documentElement.setAttribute('data-mode',(${readViewMode})('${VIEW_MODE_KEY}',location.hash))}catch(e){}})();`
