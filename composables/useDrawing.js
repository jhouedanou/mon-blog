import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ease, segment } from '~/utils/scene.js'

export const drawingProps = {
  name: { type: String, required: true },
  /** Mots et chiffres écrits dans le dessin. Ils viennent du billet. */
  args: { type: Array, default: () => [] },
  p: { type: Number, default: 1 },
}

/** Outils communs aux dessins de components/animatics/drawings/. */
export function useDrawing(props) {
  const { locale } = useI18n()

  // 10.7 devient « 10,7 » en français ; ailleurs, « 70 % » devient « 70% »,
  // « 33 120 » devient « 33,120 » et « Go » devient « GB ».
  const show = (value) => {
    if (typeof value === 'number') return value.toLocaleString(locale.value === 'fr' ? 'fr-FR' : 'en-US', { maximumFractionDigits: 2 })
    return locale.value === 'fr' ? value : String(value).replace(/\bGo\b/g, 'GB').replace(/\bTo\b/g, 'TB').replace(/\bMo\b/g, 'MB')
      .replace(/(\d) %/g, '$1%').replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2').replace(/(\d) (\d{3})(?!\d)/g, '$1,$2')
  }
  const a = computed(() => props.args.map((arg) => (Array.isArray(arg) ? arg : show(arg))))

  /** Avancement adouci entre deux moments de la scène. */
  const s = (from, to) => ease(segment(props.p, from, to))
  /** Arrivée du i-ème élément sur n. */
  const pop = (i, n) => s(0.08 + (i * 0.7) / n, 0.08 + ((i + 0.7) * 0.7) / n)
  /** Taille de texte qui tient dans `room`, sans dépasser `max`. */
  const fit = (text, room, max, mono = false) => {
    const t = String(text)
    // Une capitale est plus large qu'une minuscule.
    const units = mono ? t.length * 0.61 : (t.length + (t.match(/\p{Lu}/gu) || []).length * 0.35) * 0.6
    return Math.min(max, room / Math.max(units, 0.6)).toFixed(1)
  }
  const typed = (text, from, to) => String(text).slice(0, Math.ceil(String(text).length * segment(props.p, from, to)))
  /** Battement régulier (0 à 1), pour ce qui clignote ou vibre. */
  const beat = (times, shift = 0) => (Math.sin((props.p * times + shift) * Math.PI * 2) + 1) / 2

  return { a, s, pop, fit, typed, beat, show }
}
