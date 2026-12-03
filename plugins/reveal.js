// Directive `v-reveal` : l'élément monte et apparaît quand il entre à l'écran.
// `v-reveal="2"` le décale de deux crans, pour faire entrer une liste en
// cascade. La classe `reveal` n'est posée que dans le navigateur, sur les
// éléments encore sous l'écran : sans JavaScript, tout reste visible.
let observer = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('is-in')
      observer.unobserve(entry.target)
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
  return observer
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    // Rien côté serveur : la classe est posée au montage, dans le navigateur.
    getSSRProps: () => ({}),
    mounted(el, binding) {
      if (typeof IntersectionObserver === 'undefined') return
      // Déjà à l'écran au chargement : on n'y touche pas, pour éviter un
      // clignotement. Seuls les éléments encore sous l'écran seront révélés.
      if (el.getBoundingClientRect().top < window.innerHeight) return
      const step = Math.min(Number(binding.value) || 0, 8)
      if (step) el.style.setProperty('--reveal-delay', `${step * 70}ms`)
      el.classList.add('reveal')
      getObserver().observe(el)
    },
    unmounted(el) {
      observer?.unobserve(el)
    },
  })
})
