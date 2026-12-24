import { useViewMode } from '~/composables/useViewMode.js'
import { readViewMode, VIEW_MODE_KEY } from '~/utils/view-mode.js'

export default defineNuxtPlugin((nuxtApp) => {
  const { apply } = useViewMode()

  // Après l'hydratation : avant, la page ne correspondrait plus au HTML reçu.
  // `app:mounted` arrive trop tôt, les pages asynchrones ne sont pas encore prêtes.
  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => apply(readViewMode(VIEW_MODE_KEY)))
})
