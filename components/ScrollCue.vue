<template>
  <!-- Indicateur de défilement des animations : il apparaît quand le lecteur ne
       bouge plus, et part dès qu'il défile. Un clic avance d'une phrase. À la
       souris et au doigt seulement, comme le sommaire des scènes (SceneOutline). -->
  <Transition name="cue">
    <button v-if="shown" type="button" class="scroll-cue" tabindex="-1" aria-hidden="true" @click="advance">
      <i class="material-icons">arrow_downward</i>
      <span>{{ $t('scrollCue') }}</span>
    </button>
  </Transition>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useReadingView } from '~/composables/useReadingView.js'

const props = defineProps({
  /** La lecture automatique défile déjà seule. */
  playing: { type: Boolean, default: false },
})

const { view } = useReadingView()
const { $lenis } = useNuxtApp()
const shown = ref(false)
let timer = 0

/** Reste-t-il des scènes à voir sous l'écran ? */
function more(scenes) {
  return scenes.length > 0 && scenes.at(-1).getBoundingClientRect().bottom > window.innerHeight + 2
}

/** Après la première scène, le lecteur a compris : on attend plus longtemps. */
function wait() {
  clearTimeout(timer)
  shown.value = false
  if (view.value !== 'animation' || props.playing) return
  const first = document.querySelector('.scene-slot .scene')
  const started = first && first.getBoundingClientRect().bottom < window.innerHeight
  timer = setTimeout(() => {
    shown.value = more([...document.querySelectorAll('.scene-slot .scene')])
  }, started ? 4000 : 900)
}

function advance() {
  const top = window.scrollY + window.innerHeight * 0.55
  if ($lenis) $lenis.scrollTo(top, { force: true })
  else window.scrollTo(0, top)
}

watch([view, () => props.playing], wait, { flush: 'post' })
onMounted(() => {
  window.addEventListener('scroll', wait, { passive: true })
  wait()
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  window.removeEventListener('scroll', wait)
})
</script>

<style lang="scss" scoped>
/* Centré par les marges : `transform` sert à l'apparition. */
.scroll-cue {
  position: fixed;
  inset: auto 0 0.8rem;
  z-index: 4; /* au-dessus des scènes (3), sous les barres de la page */
  width: max-content;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0 1.2rem 0 0.9rem;
  border: 0;
  border-radius: 999px;
  background: #e0a083;
  color: #1b1420;
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;

  .material-icons { font-size: 1.35rem; }
}

.cue-enter-active { transition: opacity 0.35s, transform 0.35s; }
.cue-leave-active { transition: opacity 0.15s; }
.cue-enter-from { opacity: 0; transform: translateY(0.8rem); }
.cue-leave-to { opacity: 0; }

@media (prefers-reduced-motion: no-preference) {
  .scroll-cue .material-icons { animation: cue-drop 1.4s ease-in-out infinite; }
}

@keyframes cue-drop {
  0%, 100% { transform: translateY(-3px); }
  50% { transform: translateY(4px); }
}

@media print { .scroll-cue { display: none; } }
</style>

<style lang="scss">
/* Le sommaire ouvert en plein écran passe avant. */
body:has(.so.is-open) .scroll-cue { visibility: hidden; }
</style>
