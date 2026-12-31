<template>
  <!-- L'animation d'une page fixe (À propos, CV…), comme celle d'un billet : le
       lecteur choisit entre le texte et les scènes. Les scènes sont écrites dans
       data/page-scenes.js. Dans la page : `.page-text` sur ce que l'animation
       remplace, et `data-part` sur chaque partie, dans l'ordre des scènes. -->
  <div class="page-scenes">
    <div class="page-scenes__modes">
      <ReadingSwitch />
      <button v-if="view === 'animation'" type="button" class="btn btn--secondary page-scenes__play" @click="player.toggle"><i class="material-icons" aria-hidden="true">{{ playing ? 'pause' : 'play_arrow' }}</i> {{ playing ? $t('scenePause') : $t('scenePlay') }}</button>
    </div>
    <Scene v-for="(scene, i) in scenes" :key="i" :steps="scene.steps" :draw="scene.draw" :link="scene.link" />
    <p v-if="view === 'animation' && !listed" class="page-scenes__after"><button type="button" class="btn btn--primary" @click="choose('texte', 0)">{{ $t('readFullText') }}</button></p>
    <ScrollCue :playing="playing" />
  </div>
</template>

<script setup>
import { computed, provide, watch } from 'vue'
import Scene from '~/components/content/Scene.vue'
import ReadingSwitch from '~/components/ReadingSwitch.vue'
import ScrollCue from '~/components/ScrollCue.vue'
import { useReadingView } from '~/composables/useReadingView.js'
import { useScenePlayer } from '~/composables/useScenePlayer.js'
import { numberChapters } from '~/utils/scene.js'

const props = defineProps({
  /** [{ title, steps, draw, link }] ; la première, sans titre, ouvre la page. */
  scenes: { type: Array, required: true },
  /** La page garde sa liste de liens sous les scènes (thèmes, étiquettes). */
  listed: { type: Boolean, default: false },
})

const { view, choose, openOnText } = useReadingView()
openOnText()
const player = useScenePlayer()
const { playing } = player
watch(view, () => player.stop())

provide('scene-counter', { value: 0 })
provide('scene-player', { ...player, chapters: computed(() => numberChapters(props.scenes.map((scene) => scene.title || ''))) })
</script>

<style lang="scss" scoped>
.page-scenes__modes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 0 0 2.5rem;
}

.page-scenes__after {
  padding-top: 3rem;
  text-align: center;
}

@media (prefers-reduced-motion: reduce) {
  .page-scenes__play { display: none; }
}

/* Sur papier, toujours le texte. */
@media print { .page-scenes { display: none; } }
</style>

<style lang="scss">
@media screen {
  html[data-reading='animation'] .page-text { display: none; }
}
</style>
