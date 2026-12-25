<template>
  <!-- Un dessin animé par son nom : voir .claude/skills/scenes-billet/dessins.md. -->
  <svg class="drawing" viewBox="0 0 600 600" aria-hidden="true"><component :is="family" :name="name" :args="args" :p="p" /></svg>
</template>

<script setup>
import { computed } from 'vue'
import { drawingProps } from '~/composables/useDrawing.js'
import DrawDevices from './DrawDevices.vue'
import DrawIdeas from './DrawIdeas.vue'
import DrawMoney from './DrawMoney.vue'
import DrawScreens from './DrawScreens.vue'
import DrawWorld from './DrawWorld.vue'

const FAMILIES = [
  [DrawDevices, 'phone laptop watch screens fold blackout headphones printer pads vr disk cable'],
  [DrawScreens, 'terminal browser tiles versus swap number bars curve checklist chat mail flow layers folder cloud clean speed search pen bug'],
  [DrawMoney, 'lock hook shield bots server card transfer coins tag mask atm wifi scale house'],
  [DrawWorld, 'calendar clock glass megaphone plane car metro parcel pin church meeting cinema stars radar feed bulb basket flower jacket penguin'],
  [DrawIdeas, 'robot vectors word chip shrink wave noel gears book sides photo'],
]

const props = defineProps(drawingProps)
const family = computed(() => FAMILIES.find(([, names]) => names.split(' ').includes(props.name))[0])
</script>

<style lang="scss">
/* Une lettre par couleur de la scène : fond, texte, repère, retrait, papier, nuit. */
.drawing {
  text { font-weight: 900; letter-spacing: -0.03em; text-anchor: middle; }
  text[text-anchor='start'] { text-anchor: start; }
  text[text-anchor='end'] { text-anchor: end; }
  .m { font-family: var(--font-code); font-weight: 600; letter-spacing: 0; }

  .b { fill: var(--bg); }
  .f { fill: var(--fg); }
  .h { fill: var(--hi); }
  .s { fill: var(--soft); }
  .o { fill: var(--on, var(--bg)); }
  .p { fill: var(--paper); }
  .n { fill: var(--night); }

  .l, .lh, .ls, .lb, .lo { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .l { stroke: var(--fg); }
  .lh { stroke: var(--hi); }
  .ls { stroke: var(--soft); }
  .lb { stroke: var(--bg); }
  .lo { stroke: var(--on, var(--bg)); }
}
</style>
