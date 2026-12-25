<template>
  <!-- Bloc `::scene` d'un billet : une scène du résumé animé, écrite dans le
       fichier juste avant la partie qu'elle annonce (skill scenes-billet). Elle ne
       s'affiche que si le lecteur choisit « Animation », et le texte se cache alors
       (composables/useReadingView.js). Le HTML généré ne contient que cet
       emplacement vide : sans JavaScript et pour les moteurs de recherche, le
       billet reste son texte. -->
  <div class="scene-slot" :style="{ '--length': `${length}vh` }">
    <AnimaticScene v-if="view === 'animation'" :steps="texts" :title="chapter.title" :number="chapter.number && `${chapter.number} / ${chapter.total}`" :card="Boolean(chapter.title)" :tone="tone || TONES[order % TONES.length]" :flip="flip ?? Boolean(order % 2)" :link="link">
      <template v-if="draw.length" #default="{ p }">
        <img v-if="draw[0] === 'photo'" class="scene-photo" :src="draw[1] || article?.image" alt="" decoding="async" />
        <component :is="custom" v-else-if="custom" :name="draw[1]" :p="p" />
        <AnimaticDrawing v-else :name="draw[0]" :args="draw.slice(1)" :p="p" />
      </template>
      <template v-if="player" #chrome><SceneOutline :current="order" /></template>
    </AnimaticScene>
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent, inject } from 'vue'
import { useI18n } from 'vue-i18n'
import AnimaticScene from '~/components/animatics/AnimaticScene.vue'
import SceneOutline from '~/components/animatics/SceneOutline.vue'
import { useReadingView } from '~/composables/useReadingView.js'
import { sceneLength } from '~/utils/scene.js'
import { frenchSpacing } from '~/utils/typography.js'

const props = defineProps({
  /** 2 à 5 phrases courtes : les points de la partie. */
  steps: { type: Array, required: true },
  /** Le dessin : [photo, adresse] pour une image du billet ([photo] seul : sa
      miniature), un nom de components/animatics/drawings/ suivi de ses mots, ou
      un dessin fait pour ce billet ([mariage, agents]). */
  draw: { type: Array, default: () => [] },
  /** Bouton vers une application ou un fichier cité dans le billet : [libellé, adresse]. */
  link: { type: Array, default: () => [] },
  /** marine | creme | cuivre | nuit | peche. Par défaut, les fonds se suivent. */
  tone: { type: String, default: '' },
  /** Dessin à gauche. Par défaut, un côté puis l'autre. */
  flip: { type: Boolean, default: undefined },
})

const TONES = ['marine', 'creme', 'cuivre', 'nuit', 'peche']
// Dessins faits pour un seul billet. Les autres viennent de la bibliothèque.
const CUSTOM = {
  mariage: () => import('~/components/animatics/MariageIa.vue'),
  mpk: () => import('~/components/animatics/MpkMini.vue'),
  jensen: () => import('~/components/animatics/JensenHuang.vue'),
  friends: () => import('~/components/animatics/InternetFriends.vue'),
  pixel: () => import('~/components/animatics/PixelDesktop.vue'),
}
const AnimaticDrawing = defineAsyncComponent(() => import('~/components/animatics/drawings/AnimaticDrawing.vue'))
const custom = CUSTOM[props.draw[0]] && defineAsyncComponent(CUSTOM[props.draw[0]])

const { locale } = useI18n()
const { view } = useReadingView()
const article = inject('scene-article', null)
// Rang de la scène dans le billet : le serveur et le navigateur comptent pareil.
const counter = inject('scene-counter', null)
const order = counter ? counter.value++ : 0

const texts = computed(() => props.steps.map((step) => frenchSpacing(step, locale.value)))
// La partie que la scène annonce : son titre est l'intertitre qui suit le bloc.
// La scène d'ouverture n'en a pas. Voir pages/[...slug].vue.
const player = inject('scene-player', null)
const chapter = computed(() => player?.chapters.value[order] || {})
const length = computed(() => sceneLength(props.steps.length + (chapter.value.title ? 1 : 0)))
</script>

<style lang="scss" scoped>
.scene-slot {
  min-height: var(--length);
}

html:not([data-reading='animation']) .scene-slot { display: none; }

/* Une image du billet : entière, jamais recadrée. Elle s'ouvre au début de la scène. */
.scene-slot .scene-photo {
  --r: clamp(0, calc(var(--p) * 5), 1);
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  margin: 0;
  border: 0;
  border-radius: 18px;
  clip-path: inset(calc((1 - var(--r)) * 50%) round 18px);
  transform: scale(calc(1.08 - 0.08 * var(--p)));
}

@media (prefers-reduced-motion: reduce) {
  .scene-slot { min-height: 0; }
}
</style>

<style lang="scss">
/* Une scène occupe tout l'écran : la barre de lecture et le bouton de retour en
   haut attendent la fin. */
body:has(.scene-slot .scene.is-pinned) :is(.reading-bar, .scroll-to-top, .toc__mobile-toggle) {
  visibility: hidden;
}
</style>
