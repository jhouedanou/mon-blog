<template>
  <!-- Les scènes du billet, entre l'ouverture et le texte. Le HTML généré ne
       contient qu'un emplacement vide, réservé pour que le texte ne bouge pas à
       l'arrivée des scènes. Elles répètent des phrases du texte : les lecteurs
       d'écran passent directement à celui-ci. -->
  <section v-if="mode !== 'classique'" class="article-animatic when-anime">
    <button v-if="scenes" type="button" class="article-animatic__skip" @click="$emit('skip')">
      {{ $t('readText') }} <i class="material-icons" aria-hidden="true">arrow_downward</i>
    </button>
    <component :is="scenes" v-if="scenes" :article="article" aria-hidden="true" />
  </section>
</template>

<script setup>
import { onMounted, shallowRef, watch } from 'vue'
import { useViewMode } from '~/composables/useViewMode.js'
import { loadAnimatic } from '~/data/animatics/index.js'

const props = defineProps({
  article: { type: Object, required: true },
})
defineEmits(['skip'])

const { mode } = useViewMode()
const scenes = shallowRef(null)

async function load() {
  if (mode.value !== 'anime' || scenes.value) return
  scenes.value = (await loadAnimatic(props.article._path.split('/').pop())).default
}

onMounted(load)
watch(mode, load)
</script>

<style lang="scss" scoped>
.article-animatic {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  margin-bottom: clamp(3rem, 7vh, 4.5rem);
  font-family: var(--font-sans);
}

/* Hauteur nulle : le bouton suit le défilement sans prendre de place. */
.article-animatic__skip {
  position: sticky;
  top: clamp(0.75rem, 2vh, 1.25rem);
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  height: 44px;
  margin: 0 clamp(1rem, 2.5vw, 2rem) -44px auto;
  padding: 0 1.1rem;
  border: 0;
  border-radius: 999px;
  background: #0b0e18;
  color: #f3eee5;
  font: 700 0.95rem var(--font-sans);
  cursor: pointer;

  &:hover { background: #202b43; }

  &:focus-visible {
    outline: 3px solid #f3eee5;
    outline-offset: 2px;
  }

  .material-icons { font-size: 1.1rem; }
}
</style>

<style lang="scss">
/* Une scène occupe tout l'écran : la barre de lecture et le bouton de retour en
   haut attendent la fin. */
body:has(.article-animatic .scene.is-pinned) :is(.reading-bar, .scroll-to-top, .toc__mobile-toggle) {
  visibility: hidden;
}
</style>
