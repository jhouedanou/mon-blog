import { useViewMode } from '~/composables/useViewMode.js'
import { readViewMode, VIEW_MODE_KEY } from '~/utils/view-mode.js'

export default defineNuxtPlugin((nuxtApp) => {
  const { apply } = useViewMode()
  const router = useRouter()

  // Après l'hydratation : avant, la page ne correspondrait plus au HTML reçu.
  // `app:mounted` arrive trop tôt, les pages asynchrones ne sont pas encore prêtes.
  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => apply(readViewMode(VIEW_MODE_KEY, location.hash)))

  // Seulement au changement de page : un clic dans le sommaire ou une recherche
  // ne doit pas faire sauter la page en cours.
  router.afterEach((to, from) => {
    if (!from.matched.length || to.path === from.path) return
    apply(readViewMode(VIEW_MODE_KEY, to.hash))
  })
})
