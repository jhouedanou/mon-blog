/** Va à un élément de la page et y place le focus. Saut direct : un glissé ferait
    défiler toutes les scènes. `offset` laisse la place d'une barre fixe. */
export function useJump(target, offset = 0) {
  const { $lenis } = useNuxtApp()
  return () => {
    const el = target.value
    if (!el) return
    const top = Math.round(el.getBoundingClientRect().top + window.scrollY - offset)
    if ($lenis) $lenis.scrollTo(top, { immediate: true, force: true })
    else window.scrollTo(0, top)
    el.focus({ preventScroll: true })
  }
}
