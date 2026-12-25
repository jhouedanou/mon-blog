<template>
  <div class="reading-bar" :class="{ 'reading-bar--visible': isVisible }">
    <div class="reading-bar__content">
      <NuxtLink :to="localePath('/')" class="reading-bar__logo">
        <img src="/images/1837389.webp" :alt="imgText($t('portraitAlt'))" :title="imgText($t('portraitAlt'))" />
      </NuxtLink>
      <span class="reading-bar__title">{{ title }}</span>
      <button v-if="scenes" type="button" class="reading-bar__view" @click="swap">{{ view === 'animation' ? $t('readText') : $t('animaticOpen') }}</button>
      <div class="reading-bar__share">
        <div class="sharethis-inline-share-buttons" data-description="" data-title=""></div>
      </div>
    </div>
    <div class="reading-bar__progress" :style="{ width: progress + '%' }"></div>
  </div>
</template>

<script setup>
import { useImageText } from '~/composables/useImageText.js'

const imgText = useImageText()
import { useLocalePath } from '#i18n'
import { useReadingView } from '~/composables/useReadingView.js'

const { view, swap } = useReadingView()

const localePath = useLocalePath()
import { ref, watch, onMounted, onUnmounted, nextTick } from "vue";

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  /** Le billet a une version animée : la barre permet d'y passer. */
  scenes: { type: Boolean, default: false },
});

const isVisible = ref(false);
const progress = ref(0);
let shareInitialized = false;

watch(isVisible, (val) => {
  if (val && !shareInitialized) {
    nextTick(() => {
      if (window.__sharethis__?.initialize) {
        window.__sharethis__.initialize();
      }
      shareInitialized = true;
    });
  }
});

function onScroll() {
  isVisible.value = window.scrollY > 300;

  const docHeight = document.documentElement.scrollHeight;
  const winHeight = window.innerHeight;
  const scrollable = docHeight - winHeight;
  progress.value = scrollable > 0 ? Math.min((window.scrollY / scrollable) * 100, 100) : 0;
}

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
});
</script>

<style lang="scss" scoped>
.reading-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: var(--bg-glass, var(--bg-card));
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  border-bottom: 1px solid var(--border-color);
  transform: translateY(-100%);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);

  &--visible {
    transform: translateY(0);
  }
}

.reading-bar__content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1.25rem;
  max-width: 1200px;
  margin: 0 auto;
}

.reading-bar__logo {
  flex-shrink: 0;
  display: flex;
  align-items: center;

  img {
    height: 32px;
    width: 32px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid var(--border-color);
  }
}

.reading-bar__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
  flex: 1;
}

.reading-bar__view {
  flex-shrink: 0;
  min-height: 44px;
  padding: 0 1rem;
  border: 0;
  background: #e0a083;
  color: #1b1420;
  font-family: var(--font-sans);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;

  &:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
}

.reading-bar__share {
  flex-shrink: 0;
  display: flex;
  align-items: center;

  :deep(.sharethis-inline-share-buttons) {
    display: flex !important;
    align-items: center;
    gap: 4px;
  }

  :deep(.st-btn) {
    width: 28px !important;
    height: 28px !important;
    min-width: 28px !important;
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    border-radius: 50% !important;
    padding: 0 !important;

    img, svg {
      width: 16px !important;
      height: 16px !important;
    }
  }

  :deep(.st-label) {
    display: none !important;
  }

  :deep(.st-total) {
    display: none !important;
  }

  :deep(.st-count) {
    display: none !important;
  }
}

.reading-bar__progress {
  height: 2px;
  background: var(--accent);
  transition: width 0.1s linear;
}

@media screen and (max-width: 768px) {
  .reading-bar__content {
    padding: 0.4rem 1rem;
    gap: 0.5rem;
  }

  .reading-bar__logo img {
    height: 26px;
    width: 26px;
  }

  .reading-bar__title {
    font-size: 0.8rem;
  }

  .reading-bar__share {
    display: none;
  }
}
</style>
