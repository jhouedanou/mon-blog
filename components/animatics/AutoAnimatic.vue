<template>
  <!-- Les scènes d'un billet, composées dans data/animatics/plans.js. -->
  <div>
    <AnimaticScene v-for="(scene, i) in scenes" :key="i" :title="scene.title" :steps="scene.steps" :tone="scene.tone" :flip="scene.flip">
      <template v-if="scene.drawing" #default="{ p }">
        <AnimaticDrawing :name="scene.drawing[0]" :args="scene.drawing.slice(1)" :p="p" />
      </template>
    </AnimaticScene>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AnimaticDrawing from '~/components/animatics/drawings/AnimaticDrawing.vue'
import AnimaticScene from '~/components/animatics/AnimaticScene.vue'
import { PLANS } from '~/data/animatics/plans.js'
import { buildScenes } from '~/utils/auto-scenes.js'
import { frenchSpacing } from '~/utils/typography.js'

const props = defineProps({
  article: { type: Object, required: true },
})

const { locale } = useI18n()
const scenes = computed(() => buildScenes(props.article, locale.value, PLANS[props.article._path.split('/').pop()]).map((scene) => ({
  ...scene,
  title: frenchSpacing(scene.title, locale.value),
  steps: scene.steps.map((step) => frenchSpacing(step, locale.value)),
})))
</script>
