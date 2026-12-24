<template>
  <!-- Tuiles collées les unes aux autres : le fond de chacune vient de sa
       couverture (data/cover-tones.json), dans la palette des scènes. -->
  <ul class="home-grid">
    <li v-for="(tile, i) in tiles" :key="tile.article._path" :class="`is-${tile.shape}`">
      <HomeTile :tile="tile" :title="titleOf(tile.article)" :date="dateOf(tile.article)" :alt="altOf(tile.article)" :eager="i === 0" />
    </li>
  </ul>
</template>

<script setup>
import { computed } from 'vue'
import HomeTile from '~/components/HomeTile.vue'
import { buildTiles } from '~/utils/home-grid.js'

const props = defineProps({
  articles: { type: Array, required: true },
  titleOf: { type: Function, required: true },
  dateOf: { type: Function, required: true },
  altOf: { type: Function, required: true },
})

const tiles = computed(() => buildTiles(props.articles))
</script>

<style lang="scss" scoped>
.home-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-flow: dense;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: grid;
    aspect-ratio: 1;
    /* Taille connue d'avance : le navigateur saute les tuiles hors de l'écran. */
    content-visibility: auto;
  }

  .is-big { grid-column: span 2; grid-row: span 2; }
  .is-wide { grid-column: span 2; aspect-ratio: 2; }
}

@media (max-width: 760px) {
  .home-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
