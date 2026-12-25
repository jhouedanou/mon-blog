import { useState } from '#app'
import { VIEW_MODE_KEY } from '~/utils/view-mode.js'

/**
 * Mode du site (voir utils/view-mode.js), tenu à jour par plugins/view-mode.client.js. `null` jusqu'au
 * montage : le HTML généré ne connaît pas le choix du visiteur, et c'est
 * l'attribut `data-mode` de <html> qui montre ou cache en attendant.
 */
export function useViewMode() {
  const mode = useState('view-mode', () => null)
  const { $lenis } = useNuxtApp()

  function apply(value) {
    mode.value = value
    document.documentElement.setAttribute('data-mode', value)
  }

  function toggle() {
    const next = mode.value === 'anime' ? 'classique' : 'anime'
    try { localStorage.setItem(VIEW_MODE_KEY, next) } catch {}
    apply(next)
    window.gtag?.('event', 'view_mode', { mode: next })
    // La hauteur de la page change : on repart du haut.
    if ($lenis) $lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }

  return { mode, apply, toggle }
}
