<template>
  <!-- Cadre d'une scène pilotée au défilement (composables/useScrollScene.js).
       Le HTML généré montre l'état final (--p: 1), lisible sans JavaScript et
       avec les animations réduites. Le parent donne --length, la hauteur. -->
  <div ref="track" class="scene" :class="`scene--${tone}`" :style="bleed">
    <div ref="stage" class="scene__stage" role="img" :aria-label="label">
      <slot :p="p" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useScrollScene } from '~/composables/useScrollScene.js'

defineProps({
  /** Ce que la scène raconte, pour les lecteurs d'écran. */
  label: { type: String, required: true },
  /** marine | creme | cuivre | peche | nuit */
  tone: { type: String, default: 'marine' },
})
const emit = defineEmits(['progress'])

const p = ref(1)
const { track, stage, bleed } = useScrollScene((value) => {
  p.value = value
  emit('progress', value)
})
</script>

<style lang="scss" scoped>
.scene {
  --p: 1;
  --e: 1;
  position: relative;
  z-index: 3; /* passe au-dessus du sommaire collant */
  height: var(--length, 260vh);

  /* Palette du blog et du portfolio (DESIGN.md), la même dans les deux thèmes. */
  --night: #0b0e18;
  --marine: #192236;
  --paper: #f3eee5;
  --copper: #c27a5b;
  --peach: #e0a083;
  --rust: #984c28;
}

/* --bg fond, --fg texte, --hi ce qui compte, --soft ce qui reste derrière. */
.scene--marine { --bg: var(--marine); --fg: var(--paper); --hi: var(--peach); --soft: #3b4a6b; }
.scene--nuit { --bg: var(--night); --fg: var(--paper); --hi: var(--peach); --soft: #2b3857; }
.scene--creme { --bg: var(--paper); --fg: var(--night); --hi: var(--rust); --soft: #d3bfa9; }
.scene--cuivre { --bg: var(--copper); --fg: #1b1420; --hi: var(--paper); --soft: #a5624a; --on: #1b1420; }
.scene--peche { --bg: var(--peach); --fg: #1b1420; --hi: var(--marine); --soft: #c4825f; }

.scene__stage {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  background: var(--bg);
  color: var(--fg);
  clip-path: inset(calc((1 - var(--e)) * 12%) calc((1 - var(--e)) * 22%) round calc((1 - var(--e)) * 80px));
}

/* Sans animation : une carte simple, à l'état final. */
@mixin still {
  .scene { height: auto; }
  .scene__stage { position: relative; height: min(100svh, 46rem); }
}

@media (prefers-reduced-motion: reduce) { @include still; }
@media (scripting: none) { @include still; }
</style>

<style lang="scss">
/* La feuille Blogvision cacherait la scène : elle attend la fin. */
.bv-sheet {
  body:has(.scene.is-pinned) & {
    visibility: hidden;
    opacity: 0;
  }
}
</style>
