<template>
  <!-- Paragraphe dont les mots s'allument un à un pendant qu'il traverse
       l'écran. Sans JavaScript, ou avec « réduire les animations », le texte
       est simplement affiché. Le texte complet reste lisible par les lecteurs
       d'écran : les mots sont de simples <span>. -->
  <component :is="tag" ref="root" class="scroll-words" :class="{ 'scroll-words--live': live }">
    <template v-for="(word, i) in words" :key="i">
      <span class="scroll-words__w" :style="live ? { opacity: opacityFor(i) } : null">{{ word }}</span>{{ ' ' }}
    </template>
  </component>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
  tag: { type: String, default: 'p' },
})

const root = ref(null)
const live = ref(false)
const progress = ref(0)
const words = computed(() => props.text.split(/\s+/).filter(Boolean))

// Chaque mot passe de 0,25 à 1 quand la progression l'atteint.
function opacityFor(i) {
  const at = progress.value * (words.value.length + 4) - i
  return Math.max(0.25, Math.min(1, at / 4)).toFixed(2)
}

let frame = 0
function measure() {
  frame = 0
  const el = root.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight
  // 0 quand le haut du bloc entre par le bas, 1 quand il atteint 35 % de l'écran.
  progress.value = Math.max(0, Math.min(1, (vh * 0.92 - rect.top) / (vh * 0.57)))
}
function onScroll() {
  if (!frame) frame = requestAnimationFrame(measure)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  live.value = true
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<style scoped>
.scroll-words--live .scroll-words__w {
  transition: opacity 0.25s linear;
}
</style>
