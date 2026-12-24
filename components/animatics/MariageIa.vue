<template>
  <div>
    <!-- 17 agents rangés au travail, puis en cercle, reliés par 71 alliances
         sur 136 couples possibles. -->
    <AnimaticScene :steps="t.agents" tone="marine" v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <line v-for="(c, i) in COUPLES" :key="i" :x1="ring[c[0]].x" :y1="ring[c[0]].y" :x2="ring[c[1]].x" :y2="ring[c[1]].y" stroke="var(--hi)" stroke-width="2.5" :opacity="segment(p, 0.7 + i * 0.0038, 0.72 + i * 0.0038)" />
        <g v-for="(a, i) in agentsAt(p)" :key="i" :transform="`translate(${a.x} ${a.y}) rotate(${a.tilt})`">
          <rect x="-24" y="-22" width="48" height="44" rx="12" fill="var(--fg)" />
          <circle cx="-9" cy="-2" r="4.5" fill="var(--bg)" />
          <circle cx="9" cy="-2" r="4.5" fill="var(--bg)" />
          <path v-if="i % 2" d="M-15 -23h30v-5h-7v-16h-16v16h-7z" fill="var(--hi)" :opacity="segment(p, 0.5, 0.56)" />
          <path v-else d="M-24 -18c0-26 48-26 48 0l8 34c-8-20-14-28-32-28s-24 8-32 28z" fill="var(--hi)" :opacity="segment(p, 0.5, 0.56)" />
        </g>
      </svg>
    </AnimaticScene>

    <!-- Le robot devant la boutique fermée, puis par le quai de livraison. -->
    <AnimaticScene :steps="t.milk" tone="creme" flip v-slot="{ p }">
      <svg viewBox="0 0 600 520" aria-hidden="true">
        <rect y="450" width="600" height="8" fill="var(--fg)" />
        <!-- L'intérieur du quai, puis le robot, puis les murs : il passe derrière. -->
        <rect x="430" y="300" width="110" height="150" fill="var(--fg)" />
        <g v-if="robot(p).inside" :transform="`translate(${robot(p).x} 450)`"><use href="#milk-robot" /></g>
        <rect x="130" y="160" width="300" height="290" fill="var(--hi)" />
        <rect x="430" y="240" width="130" height="60" fill="var(--hi)" />
        <rect x="540" y="300" width="20" height="150" fill="var(--hi)" />
        <path d="M112 160h336l-22-54H134z" fill="var(--fg)" />
        <text x="280" y="147" text-anchor="middle" fill="var(--bg)" font-size="34" font-weight="800" letter-spacing="1">{{ t.shop }}</text>
        <rect x="150" y="205" width="110" height="120" rx="6" fill="var(--bg)" />
        <rect x="290" y="205" width="110" height="245" rx="6" fill="var(--soft)" />
        <circle cx="384" cy="335" r="6" fill="var(--fg)" />
        <g :transform="`rotate(${Math.sin(segment(p, 0.2, 0.5) * 25) * 5} 345 235)`">
          <rect x="297" y="250" width="96" height="38" rx="6" fill="var(--paper)" />
          <text x="345" y="277" text-anchor="middle" fill="var(--night)" font-size="22" font-weight="800">{{ t.closed }}</text>
        </g>
        <g v-if="!robot(p).inside" :transform="`translate(${robot(p).x} 450)`"><use href="#milk-robot" /></g>
        <g v-if="p > 0.72" :transform="`translate(${robot(p).x + 44} 372)`">
          <path d="M-18 0v44h36V0l-8-16h-20z" fill="var(--paper)" stroke="var(--night)" stroke-width="4" stroke-linejoin="round" />
          <text y="28" text-anchor="middle" fill="var(--night)" font-size="12" font-weight="800">{{ t.carton }}</text>
        </g>
        <defs>
          <g id="milk-robot">
            <rect x="-24" y="-26" width="14" height="26" fill="var(--marine)" />
            <rect x="10" y="-26" width="14" height="26" fill="var(--marine)" />
            <rect x="-34" y="-84" width="68" height="62" rx="12" fill="var(--marine)" stroke="var(--paper)" stroke-width="5" />
            <rect x="-28" y="-138" width="56" height="48" rx="12" fill="var(--marine)" stroke="var(--paper)" stroke-width="5" />
            <circle cx="-9" cy="-114" r="5" fill="var(--peach)" />
            <circle cx="13" cy="-114" r="5" fill="var(--peach)" />
            <path d="M0-138v-16" stroke="var(--marine)" stroke-width="5" />
            <circle cy="-158" r="7" fill="var(--marine)" />
          </g>
        </defs>
      </svg>
    </AnimaticScene>

    <!-- Le compteur d'actions, et deux barres à la même échelle. -->
    <AnimaticScene :steps="t.hacking" :extra="`${number(17600)} ${t.actions}. ${t.total}, ${t.inside}.`" tone="cuivre" v-slot="{ p }">
      <div class="count">
        <b>{{ number(Math.round((17600 * ease(segment(p, 0.05, 0.75))) / 10) * 10) }}</b>
        <span>{{ t.actions }}</span>
        <div class="count__bar" :style="{ '--w': segment(p, 0.35, 0.75) }"><i></i><span>{{ t.total }}</span></div>
        <div class="count__bar count__bar--in" :style="{ '--w': segment(p, 0.35, 0.75) * (2.5 / 4.5) }"><i></i><span>{{ t.inside }}</span></div>
      </div>
    </AnimaticScene>

    <!-- Le chemin entre la tâche et le résultat n'est pas la ligne droite. -->
    <AnimaticScene :steps="t.unknown" tone="peche" flip v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <line x1="70" y1="520" x2="530" y2="80" stroke="var(--soft)" stroke-width="6" stroke-dasharray="2 18" stroke-linecap="round" />
        <path d="M70 520C40 340 130 300 200 380s120 40 60-60S80 240 140 130s210-60 170 40-60 180 60 170 60-130 120-90 90 160 0 220-190 20-130-50 120-180 60-260 50-130 110-80" pathLength="1" fill="none" stroke="var(--hi)" stroke-width="14" stroke-linecap="round" stroke-dasharray="1" :stroke-dashoffset="1 - segment(p, 0.03, 0.85)" />
        <circle cx="70" cy="520" r="20" fill="var(--fg)" />
        <circle cx="530" cy="80" r="20" fill="var(--fg)" />
        <text x="70" y="578" text-anchor="middle" fill="var(--fg)" font-size="28" font-weight="700">{{ t.task }}</text>
        <text x="520" y="40" text-anchor="middle" fill="var(--fg)" font-size="28" font-weight="700">{{ t.result }}</text>
      </svg>
    </AnimaticScene>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import AnimaticScene from '~/components/animatics/AnimaticScene.vue'
import { useSceneText } from '~/composables/useSceneText.js'
import { MARIAGE_IA } from '~/data/animatics/mariage-ia.js'
import { dateLocale } from '~/utils/i18n.js'
import { ease, lerp, segment } from '~/utils/scene.js'

const t = useSceneText(MARIAGE_IA)
const { locale } = useI18n()
const number = (n) => n.toLocaleString(dateLocale(locale.value))

const COUNT = 17
// Trois rangées de bureaux, 6 + 5 + 6.
const desks = [6, 5, 6].flatMap((size, row) => Array.from({ length: size }, (_, i) => ({ x: 300 + (i - (size - 1) / 2) * 92, y: 170 + row * 130 })))
const ring = Array.from({ length: COUNT }, (_, i) => {
  const angle = (i / COUNT) * Math.PI * 2 - Math.PI / 2
  return { x: 300 + Math.cos(angle) * 240, y: 310 + Math.sin(angle) * 240 }
})
// 71 couples sur les 136 : on ne sait pas lesquels, donc l'ordre est arbitraire.
const COUPLES = Array.from({ length: COUNT }, (_, a) => Array.from({ length: COUNT - a - 1 }, (_, b) => [a, a + b + 1]))
  .flat()
  .sort(([a, b], [c, d]) => ((a * 31 + b * 17) % 23) - ((c * 31 + d * 17) % 23) || a - c || b - d)
  .slice(0, 71)

function agentsAt(p) {
  const party = segment(p, 0.24, 0.3) * (1 - segment(p, 0.46, 0.5))
  return desks.map((desk, i) => {
    const move = ease(segment(p, 0.46 + i * 0.006, 0.62 + i * 0.006))
    return {
      x: lerp(desk.x, ring[i].x, move),
      y: lerp(desk.y, ring[i].y, move) - Math.abs(Math.sin(p * 60 + i)) * 26 * party,
      tilt: Math.sin(p * 60 + i) * 14 * party,
    }
  })
}

/** Le trajet : porte d'entrée, demi-tour, quai de livraison, sortie. */
function robot(p) {
  if (p < 0.2) return { x: lerp(-40, 345, ease(p / 0.2)), inside: false }
  if (p < 0.5) return { x: 345 + Math.sin(segment(p, 0.28, 0.46) * Math.PI * 2) * 14, inside: false }
  if (p < 0.6) return { x: lerp(345, 486, ease(segment(p, 0.5, 0.6))), inside: p > 0.57 }
  if (p < 0.72) return { x: 486 - Math.sin(segment(p, 0.6, 0.72) * Math.PI) * 150, inside: true }
  return { x: lerp(486, 80, ease(segment(p, 0.74, 0.96))), inside: false }
}
</script>

<style lang="scss" scoped>
.count {
  width: 100%;
  line-height: 1;

  > b {
    display: block;
    font-size: clamp(3.6rem, min(11vw, 22vh), 11rem);
    font-weight: 900;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.05em;
    white-space: nowrap;
  }

  > span {
    display: block;
    margin: 0.4em 0 1.6em;
    font-size: clamp(1.2rem, 2.2vw, 2rem);
    font-weight: 700;
  }
}

.count__bar {
  margin-top: 1.1rem;
  font-size: clamp(1rem, 1.6vw, 1.4rem);
  font-weight: 700;

  i {
    display: block;
    height: clamp(1.4rem, 4vh, 2.6rem);
    margin-bottom: 0.45em;
    border-radius: 6px;
    background: var(--fg);
    transform: scaleX(var(--w));
    transform-origin: left;
  }

  &--in i { background: var(--hi); }
}
</style>
