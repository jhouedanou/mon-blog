import { useViewMode } from '~/composables/useViewMode.js'
import { useReadingView } from '~/composables/useReadingView.js'
import { readReadingView, readViewMode, READING_VIEW_KEY, VIEW_MODE_KEY } from '~/utils/view-mode.js'

export default defineNuxtPlugin((nuxtApp) => {
  const { apply } = useViewMode()
  const { apply: applyReading } = useReadingView()

  // Après l'hydratation : avant, la page ne correspondrait plus au HTML reçu.
  // `app:mounted` arrive trop tôt, les pages asynchrones ne sont pas encore prêtes.
  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
    apply(readViewMode(VIEW_MODE_KEY))
    applyReading(readReadingView(READING_VIEW_KEY))
  })
})
