import { onBeforeUnmount, ref } from 'vue'
import { ease, lerp } from '~/utils/scene.js'

// Vitesse de la lecture automatique, en écrans par seconde : une phrase courte
// reste environ deux secondes et demie à l'écran.
const SCREENS_PER_SECOND = 0.2
// Durée du saut d'une scène à la suivante, par-dessus le texte (ms).
const HOP = 900

/**
 * Lecture automatique des scènes d'un billet (blocs ::scene) : la page défile
 * seule dans chaque scène, puis saute à la suivante. Elle ne démarre qu'au clic,
 * et s'arrête dès que le lecteur reprend la main (molette, doigt, clavier).
 */
export function useScenePlayer() {
  const playing = ref(false)
  const { $lenis } = useNuxtApp()
  let frame = 0
  let last = 0
  let pos = 0
  let hop = null
  let stopped = 0

  /** Début et fin de l'épinglage de chaque scène, en pixels de page. */
  function tracks() {
    return [...document.querySelectorAll('.scene-slot .scene')].map((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY
      return { top, end: top + el.offsetHeight - window.innerHeight }
    })
  }

  function move(y) {
    pos = y
    if ($lenis) $lenis.scrollTo(y, { immediate: true, force: true })
    else window.scrollTo(0, y)
  }

  function tick(now) {
    frame = requestAnimationFrame(tick)
    const elapsed = Math.min(now - last, 100)
    last = now
    if (hop) {
      const t = Math.min(1, (now - hop.start) / HOP)
      move(lerp(hop.from, hop.to, ease(t)))
      if (t === 1) {
        const { end } = hop
        hop = null
        if (end) stop()
      }
      return
    }
    const all = tracks()
    const here = all.find((track) => pos >= track.top - 1 && pos < track.end)
    if (here) return move(Math.min(here.end, pos + (SCREENS_PER_SECOND * window.innerHeight * elapsed) / 1000))
    const next = all.find((track) => track.top > pos)
    // Après la dernière scène, on s'arrête sur le texte qui la suit.
    hop = next
      ? { from: pos, to: next.top, start: now }
      : { from: pos, to: all.length ? all.at(-1).end + window.innerHeight - 96 : pos, start: now, end: true }
  }

  const onKey = (event) => {
    if (event.target.closest?.('button, a, input, textarea, select')) return
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Escape'].includes(event.key)) stop()
  }

  function listen(on) {
    const method = on ? 'addEventListener' : 'removeEventListener'
    window[method]('wheel', stop, { passive: true })
    window[method]('touchmove', stop, { passive: true })
    window[method]('keydown', onKey)
    document[method]('visibilitychange', stop)
  }

  function play() {
    if (playing.value) return
    playing.value = true
    pos = window.scrollY
    last = performance.now()
    const all = tracks()
    // Tout est déjà passé : on reprend à la première scène.
    hop = all.length && pos >= all.at(-1).end ? { from: pos, to: all[0].top, start: last } : null
    listen(true)
    frame = requestAnimationFrame(tick)
    window.gtag?.('event', 'animatic_play')
  }

  function stop() {
    if (!playing.value) return
    playing.value = false
    stopped = performance.now()
    cancelAnimationFrame(frame)
    listen(false)
  }

  /** Le bouton lecture / pause. Un doigt qui glisse sur le bouton arrête déjà
      la lecture : le clic qui suit ne doit pas la relancer. */
  function toggle() {
    if (playing.value) stop()
    else if (performance.now() - stopped > 400) play()
  }

  /** Va au début de la i-ème scène. */
  function jump(i) {
    const track = tracks()[i]
    if (!track) return
    hop = null
    move(track.top + 2)
  }

  onBeforeUnmount(stop)

  return { playing, play, stop, toggle, jump }
}
