<template>
  <div class="reading-bar" :class="{ 'reading-bar--visible': isVisible }">
    <div class="reading-bar__content">
      <NuxtLink :to="localePath('/')" class="reading-bar__logo">
        <img src="/images/1837389.webp" :alt="imgText($t('portraitAlt'))" :title="imgText($t('portraitAlt'))" />
      </NuxtLink>
      <span class="reading-bar__title">{{ title }}</span>
    </div>
    <div class="reading-bar__progress" :style="{ width: progress + '%' }"></div>
  </div>
</template>

<script setup>
import { useImageText } from '~/composables/useImageText.js'

const imgText = useImageText()
import { useLocalePath } from '#i18n'

const localePath = useLocalePath()
import { ref, onMounted, onUnmounted } from "vue";

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
});

const isVisible = ref(false);
const progress = ref(0);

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
  border-bottom: 1px solid var(--border-color);
  transform: translateY(-100%);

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
  font-weight: 700;
  font-size: var(--fs-1);
  letter-spacing: -0.02em;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
  flex: 1;
}

.reading-bar__progress {
  height: 2px;
  background: var(--accent);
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
    font-size: var(--fs-1);
  }

  .reading-bar__share {
    display: none;
  }
}
</style>
