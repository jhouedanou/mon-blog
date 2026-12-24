<template>
  <div>
    <!-- La touche s'enfonce, la jauge de vélocité reste basse. -->
    <AnimaticScene :steps="t.soft" extra="127" tone="peche" v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <text x="20" y="150" fill="var(--fg)" font-size="170" font-weight="900" letter-spacing="-8">{{ velocity(p) }}</text>
        <rect x="20" y="190" width="560" height="44" rx="10" fill="var(--soft)" />
        <rect x="20" y="190" :width="(560 * velocity(p)) / 127" height="44" rx="10" fill="var(--hi)" />
        <g v-for="mark in [64, 100, 127]" :key="mark" fill="var(--fg)" font-size="26" font-weight="700" text-anchor="middle">
          <rect :x="18 + (560 * mark) / 127" y="182" width="4" height="60" />
          <text :x="Math.min(560, 20 + (560 * mark) / 127)" y="274">{{ mark }}</text>
        </g>
        <g v-for="i in 7" :key="i" :transform="`translate(0 ${i === 4 ? press(p) * 16 : 0})`">
          <rect :x="20 + (i - 1) * 80" y="320" width="76" height="240" rx="8" :fill="i === 4 && press(p) > 0.3 ? 'var(--hi)' : 'var(--paper)'" stroke="var(--night)" stroke-width="5" />
        </g>
        <rect v-for="x in [76, 156, 316, 396, 476]" :key="x" :x="x" y="320" width="44" height="140" rx="6" fill="var(--night)" />
      </svg>
    </AnimaticScene>

    <!-- Cinq secondes sur Full Level. -->
    <AnimaticScene :steps="t.hold" tone="nuit" flip v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <circle cx="300" cy="300" r="250" fill="none" stroke="var(--soft)" stroke-width="26" />
        <circle cx="300" cy="300" r="250" fill="none" stroke="var(--hi)" stroke-width="26" stroke-linecap="round" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - segment(p, 0.06, 0.5)" transform="rotate(-90 300 300)" :opacity="p > 0.06 ? 1 : 0" />
        <rect x="150" y="190" width="300" height="220" rx="28" fill="var(--soft)" />
        <g :transform="`translate(0 ${p > 0.05 && p < 0.52 ? 14 : 0})`">
          <rect x="150" y="176" width="300" height="214" rx="28" :fill="p >= 0.5 ? 'var(--hi)' : 'var(--fg)'" />
          <text x="300" y="262" text-anchor="middle" fill="var(--night)" font-size="54" font-weight="900">FULL</text>
          <text x="300" y="322" text-anchor="middle" fill="var(--night)" font-size="54" font-weight="900">LEVEL</text>
        </g>
        <text x="300" y="490" text-anchor="middle" fill="var(--fg)" font-size="60" font-weight="900">{{ Math.ceil(segment(p, 0.06, 0.5) * 5) }} s</text>
      </svg>
    </AnimaticScene>

    <!-- Les cinq potards, des valeurs d'usine au réglage A. -->
    <AnimaticScene :steps="t.knobs" :extra="KNOBS.map((k) => `${k.name} ${show(k, 0)} > ${show(k, 1)}`).join(', ')" tone="creme" v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <g v-for="(k, i) in KNOBS" :key="k.name" :transform="`translate(${i < 3 ? 100 + i * 200 : 200 + (i - 3) * 200} ${i < 3 ? 150 : 430})`">
          <circle r="82" fill="var(--fg)" />
          <g :transform="`rotate(${angle(k, turn(p, i))})`"><rect x="-6" y="-74" width="12" height="42" rx="6" fill="var(--bg)" /></g>
          <text y="14" text-anchor="middle" fill="var(--paper)" font-size="38" font-weight="800">{{ show(k, turn(p, i)) }}</text>
          <text y="122" text-anchor="middle" fill="var(--fg)" font-size="28" font-weight="700">{{ k.name }}</text>
        </g>
      </svg>
    </AnimaticScene>

    <!-- Les quatre valeurs, usine contre réglage A. -->
    <AnimaticScene :steps="t.curve" :extra="`${t.factory}, ${t.mine}.`" tone="marine" flip v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <g v-for="(k, i) in KNOBS.slice(0, 4)" :key="k.name">
          <rect :x="30 + i * 145" :y="520 - k.factory * 17" width="50" :height="k.factory * 17" rx="6" fill="var(--fg)" />
          <rect :x="86 + i * 145" :y="520 - k.mine * 17 * grow(p, i)" width="50" :height="k.mine * 17 * grow(p, i)" rx="6" fill="var(--hi)" />
          <text :x="83 + i * 145" y="560" text-anchor="middle" fill="var(--fg)" font-size="28" font-weight="700">{{ k.name }}</text>
        </g>
        <g fill="var(--fg)" font-size="28" font-weight="700">
          <rect x="30" y="20" width="34" height="34" rx="6" fill="var(--fg)" /><text x="78" y="47">{{ t.factory }}</text>
          <rect x="250" y="20" width="34" height="34" rx="6" fill="var(--hi)" /><text x="298" y="47">{{ t.mine }}</text>
        </g>
      </svg>
    </AnimaticScene>
  </div>
</template>

<script setup>
import AnimaticScene from '~/components/animatics/AnimaticScene.vue'
import { useSceneText } from '~/composables/useSceneText.js'
import { KNOBS, MPK_MINI } from '~/data/animatics/mpk-mini.js'
import { ease, lerp, segment } from '~/utils/scene.js'

const t = useSceneText(MPK_MINI)

// Toute l'échelle d'abord, puis les valeurs citées dans le billet.
const HITS = [[0.06, 127], [0.36, 64], [0.52, 8], [0.74, 100]]
const press = (p) => (p === 1 ? 1 : Math.max(0, ...HITS.map(([at]) => segment(p, at, at + 0.04) * (1 - segment(p, at + 0.1, at + 0.14)))))
const velocity = (p) => {
  const last = HITS.filter(([at]) => p >= at).pop()
  return last ? Math.max(1, Math.round(last[1] * segment(p, last[0], last[0] + 0.05))) : 1
}

const turn = (p, i) => ease(segment(p, 0.32 + i * 0.05, 0.46 + i * 0.05))
const isBalance = (k) => k.name === 'Black bal'
const valueAt = (k, amount) => lerp(k.factory, k.mine, amount)
const show = (k, amount) => valueAt(k, amount).toFixed(1) + (isBalance(k) ? 'x' : '')
// Course du potard : 1 à 40 pour v1 à v4, 0,5 à 2 pour la balance des noires.
const angle = (k, amount) => (isBalance(k) ? lerp(-135, 135, (valueAt(k, amount) - 0.5) / 1.5) : lerp(-135, 135, (valueAt(k, amount) - 1) / 39))
const grow = (p, i) => ease(segment(p, 0.08 + i * 0.06, 0.28 + i * 0.06))
</script>
