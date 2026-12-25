import { nextTick } from 'vue'
import { useState } from '#app'
import { READING_VIEW_KEY } from '~/utils/view-mode.js'

/** Dernier élément dont le haut est passé au-dessus du milieu de l'écran. */
const lastPassed = (els) => els.findLastIndex((el) => el && el.getBoundingClientRect().top <= window.innerHeight / 2)

/**
 * Affichage d'un billet qui a des scènes : « texte » ou « animation », jamais les
 * deux ensemble (voir utils/view-mode.js). `null` jusqu'au montage : l'attribut
 * `data-reading` de <html> montre ou cache en attendant.
 */
export function useReadingView() {
  const view = useState('reading-view', () => null)
  const { $lenis } = useNuxtApp()

  function apply(value) {
    view.value = value
    document.documentElement.setAttribute('data-reading', value)
  }

  /** Change d'affichage en restant à la même partie du billet, ou va à la partie
      `at` (son rang, 0 pour l'ouverture ; -1 : ne pas défiler). */
  async function choose(value, at) {
    if (view.value === value) return
    const slots = [...document.querySelectorAll('.article-content .scene-slot')]
    // Juste après chaque scène vient l'intertitre de sa partie.
    const texts = slots.map((slot) => slot.nextElementSibling)
    const part = at ?? lastPassed(view.value === 'animation' ? slots : texts)
    try { localStorage.setItem(READING_VIEW_KEY, value) } catch {}
    apply(value)
    window.gtag?.('event', 'reading_view', { view: value })
    if (part < 0) return
    await nextTick()
    const target = value === 'animation' ? slots[part] : texts[part]
    const offset = value === 'animation' ? 2 : -96
    const go = (y) => {
      $lenis?.resize()
      if ($lenis) $lenis.scrollTo(y, { immediate: true, force: true })
      else window.scrollTo(0, y)
    }
    const place = () => go(Math.round(target.getBoundingClientRect().top + window.scrollY + offset))
    // La page vient de changer de hauteur : le navigateur corrige encore son
    // défilement, et une mesure faite maintenant serait fausse. On repart du haut,
    // et on se replace une fois la page dessinée.
    go(0)
    place()
    requestAnimationFrame(() => requestAnimationFrame(place))
  }

  const swap = () => choose(view.value === 'animation' ? 'texte' : 'animation')

  return { view, apply, choose, swap }
}
