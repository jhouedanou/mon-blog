<template>
  <NuxtLink :to="tile.article._path" class="tile" :class="[`tile--${tile.shape}`, `tone--${tile.tone}`, { 'tile--flip': tile.flip }]">
    <div class="tile__text">
      <h2 class="tile__title" :style="{ '--k': scale }">{{ title }}</h2>
      <time class="tile__date" :datetime="tile.article.createdAt">{{ date }}</time>
    </div>
    <!-- Un billet sans couverture garde son titre seul, sur toute la tuile. -->
    <div v-if="tile.article.image" class="tile__media">
      <img
        :src="tile.article.image"
        :srcset="tile.small ? `${tile.small} 800w, ${tile.article.image} 1600w` : undefined"
        :sizes="tile.small ? SIZES[tile.shape] : undefined"
        :alt="alt"
        :title="alt"
        :style="tile.article.imagePosition ? { objectPosition: tile.article.imagePosition } : undefined"
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : undefined"
        decoding="async"
      />
    </div>
  </NuxtLink>
</template>

<script setup>
import { computed } from 'vue'

// Largeur affichée, comptée large : une photo plus large que sa place est rognée.
const SQUARE = '(max-width: 760px) 50vw, 25vw'
const SIZES = { big: '(max-width: 760px) 100vw, 50vw', wide: '(max-width: 760px) 80vw, 40vw', photo: SQUARE, top: SQUARE }

const props = defineProps({
  /** Voir utils/home-grid.js. */
  tile: { type: Object, required: true },
  title: { type: String, required: true },
  date: { type: String, required: true },
  alt: { type: String, default: '' },
  eager: { type: Boolean, default: false },
})

/** Un titre court s'écrit en grand. Un signe chinois compte double. */
const scale = computed(() => {
  const wide = (props.title.match(/[\u3000-\u9fff\uff00-\uffef]/g) || []).length
  const word = Math.max(...props.title.split(/[\s\u202f\u00a0\u3000-\u9fff\uff00-\uffef-]+/).map((w) => w.length))
  return Math.min(1, Math.max(0.6, Math.sqrt(26 / (props.title.length + wide))), 11 / word).toFixed(3)
})
</script>

<style lang="scss" scoped>
.tile {
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column-reverse;
  overflow: hidden;
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font-sans);
  text-decoration: none;

  &:focus-visible {
    outline: 4px solid var(--fg);
    outline-offset: -8px;
  }
}

/* Les fonds des scènes : voir SceneStage.vue. */
.tone--marine { --bg: #192236; --fg: #f3eee5; }
.tone--nuit { --bg: #0b0e18; --fg: #f3eee5; }
.tone--creme { --bg: #f3eee5; --fg: #0b0e18; }
.tone--cuivre { --bg: #c27a5b; --fg: #1b1420; }
.tone--peche { --bg: #e0a083; --fg: #1b1420; }

.tile__text {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.5rem;
  padding: clamp(0.8rem, 5cqw, 1.5rem);

  &:only-child { flex: 1; }
}

.tile__title {
  margin: 0;
  color: inherit;
  font-family: inherit;
  font-size: calc(var(--k) * var(--size, 11.5cqw));
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.04;
  text-wrap: balance;
  overflow-wrap: break-word;

  &:lang(zh) { letter-spacing: 0; }
}

.tile__date { font-size: 0.875rem; }

.tile__media {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .tile:hover .tile__media img { transform: scale(1.04); }
}

.tile--big { --size: 8.6cqw; }

.tile--wide {
  flex-direction: row;
  --size: 6.6cqw;

  .tile__text:not(:only-child) { width: 50%; }
}

/* Une large sur deux met sa photo à gauche. */
.tile--flip { flex-direction: row-reverse; }

/* Titre en haut, photo en bas. */
.tile--top { flex-direction: column; }
</style>
