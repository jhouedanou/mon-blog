<template>
  <!-- Lecteur plein écran d'un billet en animation. `<dialog>` natif : Échap
       ferme, le focus reste dedans puis revient au bouton. -->
  <Teleport to="body">
    <dialog ref="dialogEl" class="animatic" data-scene-root data-lenis-prevent :aria-label="article.title" @close="$emit('close')">
      <button type="button" class="animatic__close" :aria-label="$t('close')" :title="$t('close')" @click="close">
        <i class="material-icons" aria-hidden="true">close</i>
      </button>

      <header class="animatic__panel">
        <p class="animatic__title">{{ frenchSpacing(article.title, locale) }}</p>
        <p class="animatic__hint">{{ $t('animaticHint') }}</p>
      </header>

      <component :is="scenes" :article="article" />

      <footer class="animatic__panel">
        <p class="animatic__title">{{ frenchSpacing(article.title, locale) }}</p>
        <button type="button" class="btn btn--primary" @click="close">{{ $t('readArticle') }}</button>
      </footer>
    </dialog>
  </Teleport>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { frenchSpacing } from '~/utils/typography.js'

defineProps({
  article: { type: Object, required: true },
  /** Composant qui contient les scènes du billet. */
  scenes: { type: Object, required: true },
})
defineEmits(['close'])

const { locale } = useI18n()
const { $lenis } = useNuxtApp()
const dialogEl = ref(null)

function close() {
  dialogEl.value?.close()
}

onMounted(() => {
  $lenis?.stop()
  document.documentElement.classList.add('has-animatic')
  dialogEl.value.showModal()
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('has-animatic')
  $lenis?.start()
})
</script>

<style lang="scss" scoped>
.animatic {
  width: 100vw;
  max-width: none;
  height: 100vh;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  overflow: hidden auto;
  overscroll-behavior: contain;
  background: #0b0e18;
  color: #f3eee5;
  font-family: var(--font-sans);

  :deep(.wrapped) { margin-block: 0; }
}

.animatic__close {
  position: fixed;
  top: clamp(0.75rem, 2vh, 1.25rem);
  right: clamp(1rem, 2.5vw, 2rem);
  z-index: 10;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 50%;
  background: #0b0e18;
  color: #f3eee5;
  cursor: pointer;

  &:hover { background: #202b43; }

  &:focus-visible {
    outline: 3px solid #f3eee5;
    outline-offset: 2px;
  }
}

.animatic__panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 2rem;
  min-height: 100vh;
  min-height: 100svh;
  padding: 5rem clamp(1.25rem, 6vw, 6rem);
}

.animatic__title {
  max-width: 18ch;
  margin: 0;
  font-size: clamp(2.2rem, min(7vw, 12vh), 6rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.04;
  text-wrap: balance;
  overflow-wrap: break-word;

  &:lang(zh) { letter-spacing: 0; }
}

.animatic__hint {
  margin: 0;
  color: #e0a083;
  font-size: clamp(1.1rem, 2vw, 1.6rem);
  font-weight: 700;
}
</style>

<style lang="scss">
/* Une seule barre de défilement : la page attend derrière. */
.has-animatic body { overflow: hidden; }
</style>
