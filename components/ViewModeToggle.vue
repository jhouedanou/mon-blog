<template>
  <!-- Les deux libellés sont dans le HTML : `data-mode` choisit avant le premier
       rendu, donc le bouton ne change pas de texte sous les yeux du visiteur. -->
  <button type="button" @click="toggle">
    <span class="when-anime">{{ $t('modeClassic') }}</span>
    <span class="when-classic">{{ $t('modeAnimated') }}</span>
  </button>
</template>

<script setup>
import { useViewMode } from '~/composables/useViewMode.js'

const { toggle } = useViewMode()
</script>
