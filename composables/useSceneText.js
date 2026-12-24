import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { frenchSpacing } from '~/utils/typography.js'

/** Textes d'une animation dans la langue de la page, espaces français compris. */
export function useSceneText(texts) {
  const { locale } = useI18n()
  const space = (value) => {
    if (typeof value === 'string') return frenchSpacing(value, locale.value)
    if (Array.isArray(value)) return value.map(space)
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, space(item)]))
  }
  return computed(() => space(texts[locale.value] || texts.fr))
}
