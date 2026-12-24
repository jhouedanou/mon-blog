<template>
  <!-- « Voir en animé » : le lecteur et les scènes ne sont téléchargés qu'au
       clic. Le texte du billet reste la page, à la même adresse. -->
  <button type="button" class="btn btn--secondary" v-bind="$attrs" :aria-busy="loading" @click="open">
    <i class="material-icons" aria-hidden="true">play_arrow</i> {{ $t('animaticOpen') }}
  </button>
  <component :is="player" v-if="player" :article="article" :scenes="scenes" @close="player = null" />
</template>

<script setup>
import { ref, shallowRef } from 'vue'
import { loadAnimatic } from '~/data/animatics/index.js'

defineOptions({ inheritAttrs: false })
const props = defineProps({
  article: { type: Object, required: true },
})

const loading = ref(false)
const player = shallowRef(null)
const scenes = shallowRef(null)

async function open() {
  if (loading.value || player.value) return
  loading.value = true
  const slug = props.article._path.split('/').pop()
  try {
    const [view, content] = await Promise.all([import('~/components/AnimaticPlayer.vue'), loadAnimatic(slug)])
    scenes.value = content.default
    player.value = view.default
    window.gtag?.('event', 'animatic_open', { article: slug })
  } finally {
    loading.value = false
  }
}
</script>
