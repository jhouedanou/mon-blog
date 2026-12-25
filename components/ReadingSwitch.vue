<template>
  <!-- Texte ou animation. `data-reading` colore le bon bouton avant l'hydratation. -->
  <div class="reading-switch" role="group" :aria-label="$t('readingView')">
    <button type="button" class="reading-switch__btn reading-switch__btn--text" :aria-pressed="view !== 'animation'" @click="choose('texte')">{{ $t('viewText') }}</button>
    <button type="button" class="reading-switch__btn reading-switch__btn--scenes" :aria-pressed="view === 'animation'" @click="choose('animation')">{{ $t('viewAnimation') }}</button>
  </div>
</template>

<script setup>
import { useReadingView } from '~/composables/useReadingView.js'

const { view, choose } = useReadingView()
</script>

<style lang="scss" scoped>
.reading-switch { display: inline-flex; }

.reading-switch__btn {
  min-height: 48px;
  padding: 0 1.4rem;
  border: 0;
  background: #192236;
  color: #f3eee5;
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;

  &:hover { color: #e0a083; }
  &:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
}

html[data-reading='texte'] .reading-switch__btn--text,
html[data-reading='animation'] .reading-switch__btn--scenes {
  background: #e0a083;
  color: #1b1420;
}
</style>
