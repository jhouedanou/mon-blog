// Petits calculs partagés par les scènes pilotées au défilement.
export const clamp01 = (v) => Math.min(1, Math.max(0, v))

/** Avancement (0 à 1) d'un morceau de scène, entre `from` et `to`. */
export const segment = (p, from, to) => clamp01((p - from) / (to - from))

export const lerp = (a, b, t) => a + (b - a) * t

/** Hauteur de la piste d'une scène (en vh), selon son nombre de phrases. */
export const sceneLength = (steps) => 180 + steps * 45

/** Les parties d'une animation, numérotées. L'ouverture n'a ni titre ni numéro. */
export function numberChapters(titles) {
  const total = String(titles.filter(Boolean).length).padStart(2, '0')
  let n = 0
  return titles.map((title) => ({ title, number: title ? String(++n).padStart(2, '0') : '', total }))
}

/** Départ et arrivée en douceur. */
export const ease = (t) => t * t * (3 - 2 * t)
