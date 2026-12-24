import COVER_TONES from '~/data/cover-tones.json'
import { tileImage } from '~/utils/tile-image.js'

// Rythme de la grille, sur 4 colonnes : une grande tuile, des larges, des
// carrées. `top` : une carrée avec le titre en haut et la photo en bas.
const RHYTHM = ['big', 'photo', 'top', 'wide', 'top', 'wide', 'photo', 'photo', 'top', 'big', 'wide', 'top', 'photo', 'top', 'photo']
const CELLS = { big: 4, wide: 2 }

// Couverture faite de texte : toujours en tuile carrée, où elle est peu rognée.
const TEXT_COVERS = ['20261222-retrospective-2026-wrapped-vue-mastery-en-panne']
// Deux tuiles de suite n'ont pas le même fond.
const NEIGHBOUR = { marine: 'cuivre', nuit: 'marine', creme: 'peche', cuivre: 'nuit', peche: 'creme' }

/** Une forme par billet. Les derniers carrés s'élargissent pour finir la dernière
    rangée de 4 : pas de trou en bas, quel que soit le nombre de billets. */
function shapesFor(articles) {
  const count = articles.length
  const shapes = articles.map((_, i) => RHYTHM[i % RHYTHM.length])
  // Une grande tuile en toute fin laisserait un vide à côté d'elle.
  for (let i = Math.max(1, count - 4); i < count; i++) if (shapes[i] === 'big') shapes[i] = 'photo'
  let missing = (4 - (shapes.reduce((sum, shape) => sum + (CELLS[shape] || 1), 0) % 4)) % 4
  for (let i = count - 1; i > 0 && missing; i--) if (!CELLS[shapes[i]]) { shapes[i] = 'wide'; missing-- }

  articles.forEach((article, i) => {
    if (!CELLS[shapes[i]] || !TEXT_COVERS.includes(article._path.split('/').pop())) return
    const square = shapes.findIndex((shape, j) => j > i && !CELLS[shape])
    if (square > 0) [shapes[i], shapes[square]] = [shapes[square], shapes[i]]
  })
  return shapes
}

/** Tuiles de l'accueil, dans l'ordre des billets. */
export function buildTiles(articles) {
  const shapes = shapesFor(articles)
  let last = ''
  let wides = 0
  return articles.map((article, i) => {
    // Une couverture absente du fichier n'a pas encore sa miniature.
    const small = COVER_TONES[article.image] ? tileImage(article.image) : null
    let tone = COVER_TONES[article.image] || 'marine'
    if (tone === last) tone = NEIGHBOUR[tone]
    last = tone
    return { article, small, shape: shapes[i], tone, flip: shapes[i] === 'wide' && Boolean(wides++ % 2) }
  })
}
