import { onBeforeUnmount, onMounted, ref } from 'vue'
import { clamp01 } from '~/utils/scene.js'

/**
 * Pilote une scène au défilement, dans la page ou dans le lecteur plein écran
 * (`[data-scene-root]`).
 *
 * `track` est la piste haute, `stage` le cadre épinglé. La piste reçoit deux
 * variables CSS : --p va de 0 à 1 pendant l'épinglage, --e ouvre et referme le
 * cadre. Avec « réduire les animations », rien ne bouge et `onProgress` n'est
 * jamais appelé : la scène garde son état final.
 */
export function useScrollScene(onProgress) {
  const track = ref(null)
  const stage = ref(null)
  const bleed = ref({})

  let frame = 0
  let observer
  let still = false
  let inPlayer = false

  /** Pleine largeur : la colonne de lecture n'est pas centrée dans la page, et
      elle se décale quand le sommaire arrive, après le montage. */
  function measure() {
    if (inPlayer) return
    const parent = track.value.parentElement.getBoundingClientRect()
    const width = `${document.documentElement.clientWidth}px`
    const marginLeft = `${-parent.left}px`
    if (bleed.value.marginLeft === marginLeft && bleed.value.width === width) return
    bleed.value = { marginLeft, width }
  }

  function draw() {
    frame = 0
    if (!track.value) return
    measure()
    if (still) return
    const box = track.value.getBoundingClientRect()
    // Lecteur pas encore affiché : l'observateur redessinera à l'ouverture.
    if (!box.height) return
    const height = stage.value.offsetHeight
    const run = clamp01(-box.top / (box.height - height))
    // La scène se termine avant la fin de l'épinglage : on a le temps de la lire.
    const p = clamp01(run / 0.82)
    const enter = clamp01((height - box.top) / height)
    const leave = clamp01(box.bottom / height)
    const style = track.value.style
    style.setProperty('--p', p.toFixed(4))
    style.setProperty('--e', Math.min(enter, leave).toFixed(4))
    track.value.classList.toggle('is-pinned', enter > 0.6 && leave > 0.4)
    onProgress(p)
  }

  const request = () => { frame ||= requestAnimationFrame(draw) }
  // `capture` : le défilement du lecteur est celui d'un élément, il ne remonte pas.
  const options = { passive: true, capture: true }

  onMounted(() => {
    still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    inPlayer = Boolean(track.value.closest('[data-scene-root]'))
    window.addEventListener('resize', request)
    draw()
    observer = new IntersectionObserver(([entry]) => {
      window[entry.isIntersecting ? 'addEventListener' : 'removeEventListener']('scroll', request, options)
      request()
    })
    observer.observe(track.value)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', request, options)
    window.removeEventListener('resize', request)
  })

  return { track, stage, bleed }
}
