// @ts-expect-error — module JS sans types, résolu par l'alias srcDir de Nitro.
import { getReadingStats } from '~/utils/reading.js'

/**
 * Fige le temps de lecture dans le document, au parse, pour que les listes
 * n'aient pas à charger `body`.
 *
 * Le hook appartient à Nitro (`nitroApp.hooks`) et non à Nuxt : le déclarer dans
 * `nuxt.config.js > hooks` ne le déclenche jamais.
 */
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('content:file:afterParse', (file: any) => {
    if (file._id?.endsWith('.md')) {
      file.readingTime = getReadingStats(file.body).minutes
    }
  })
})
