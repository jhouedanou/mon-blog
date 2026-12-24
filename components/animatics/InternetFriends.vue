<template>
  <div>
    <!-- Le modem clignote, les bulles montent. -->
    <AnimaticScene :steps="t.modem" tone="marine" v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <g v-for="(b, i) in BUBBLES" :key="i" :transform="`translate(${lerp(300, b.x, rise(p, i))} ${lerp(500, b.y, rise(p, i))}) scale(${rise(p, i)})`">
          <circle :r="b.r" fill="var(--fg)" />
          <circle v-for="(d, j) in b.people" :key="j" :cx="d.x" :cy="d.y" :r="b.r * 0.16" :fill="j % 3 ? 'var(--bg)' : 'var(--copper)'" />
        </g>
        <rect x="170" y="500" width="260" height="70" rx="12" fill="var(--hi)" />
        <circle v-for="i in 6" :key="i" :cx="186 + i * 26" cy="535" r="8" :fill="p === 1 || Math.sin(p * 90 + i * 2.3) > 0 ? 'var(--paper)' : 'var(--night)'" />
        <rect x="372" y="528" width="40" height="14" rx="4" fill="var(--night)" />
      </svg>
    </AnimaticScene>

    <!-- Cinq plateformes grossissent en avalant les bulles. -->
    <AnimaticScene :steps="t.platforms" extra="YouTube, Facebook, Twitter, Instagram, TikTok." tone="cuivre" flip v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <circle v-for="(b, i) in PREY" :key="i" :cx="lerp(b.x, HOLES[i % 5].x, eaten(p, i))" :cy="lerp(b.y, HOLES[i % 5].y, eaten(p, i))" :r="b.r * (1 - eaten(p, i))" fill="var(--hi)" />
        <g v-for="(h, i) in HOLES" :key="h.name" :transform="`translate(${h.x} ${h.y})`">
          <circle :r="lerp(34, 92, ease(segment(p, 0.08, 0.7)))" fill="var(--fg)" />
          <path d="M0 0c18-22 46 2 28 30S-34 48-46 8-16-62 26-58" fill="none" stroke="var(--bg)" stroke-width="7" stroke-linecap="round" :transform="`rotate(${p * 900 + i * 70}) scale(${lerp(0.4, 1.15, ease(segment(p, 0.08, 0.7)))})`" opacity="0.35" />
          <text y="9" text-anchor="middle" fill="var(--paper)" font-size="27" font-weight="800" :opacity="segment(p, 0.3, 0.5)">{{ h.name }}</text>
        </g>
        <!-- La toile d'araignée du vieux forum. -->
        <g fill="none" stroke="var(--fg)" stroke-width="4" stroke-linecap="round" :opacity="segment(p, 0.68, 0.76)" transform="translate(300 300)">
          <path v-for="a in 6" :key="a" d="M0-96V-205" :transform="`rotate(${a * 60 + 30})`" />
          <path v-for="r in 3" :key="`r${r}`" :d="web(100 + r * 32)" />
        </g>
      </svg>
    </AnimaticScene>

    <!-- Un visage, puis des dizaines, tous pareils. -->
    <AnimaticScene :steps="t.models" tone="creme" v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <g v-for="(f, i) in FACES" :key="i" :transform="`translate(${lerp(300, f.x, spread(p))} ${lerp(300, f.y, spread(p))}) scale(${i ? spread(p) * 0.92 : lerp(3.6, 0.92, spread(p))})`">
          <circle r="40" fill="var(--hi)" />
          <circle cx="-13" cy="-9" r="5" fill="var(--paper)" />
          <circle cx="13" cy="-9" r="5" fill="var(--paper)" />
          <path d="M-20 9c8 16 32 16 40 0" fill="none" stroke="var(--paper)" stroke-width="5" stroke-linecap="round" />
        </g>
      </svg>
    </AnimaticScene>

    <!-- La toile de confiance se tisse, du centre vers l'inconnu. -->
    <AnimaticScene :steps="t.trust" tone="nuit" flip v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <line v-for="(l, i) in LINKS" :key="i" :x1="l.a.x" :y1="l.a.y" :x2="lerp(l.a.x, l.b.x, segment(p, l.at, l.at + 0.1))" :y2="lerp(l.a.y, l.b.y, segment(p, l.at, l.at + 0.1))" stroke="var(--hi)" stroke-width="6" stroke-linecap="round" />
        <g v-for="(n, i) in NODES" :key="i" :transform="`translate(${n.x} ${n.y})`">
          <circle :r="i ? 26 : 40" :fill="segment(p, n.at, n.at + 0.04) >= 1 ? 'var(--fg)' : 'var(--soft)'" />
          <path v-if="segment(p, n.at, n.at + 0.04) >= 1" d="M-10 1l7 8 14-17" fill="none" stroke="var(--bg)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" :transform="i ? '' : 'scale(1.5)'" />
        </g>
      </svg>
    </AnimaticScene>
  </div>
</template>

<script setup>
import AnimaticScene from '~/components/animatics/AnimaticScene.vue'
import { useSceneText } from '~/composables/useSceneText.js'
import { INTERNET_FRIENDS } from '~/data/animatics/internet-friends.js'
import { ease, lerp, segment } from '~/utils/scene.js'

const t = useSceneText(INTERNET_FRIENDS)

const BUBBLES = [[120, 130, 72], [300, 90, 58], [470, 150, 80], [90, 300, 54], [270, 260, 84], [440, 330, 60], [160, 420, 50], [540, 420, 44]].map(([x, y, r], i) => ({
  x, y, r,
  people: Array.from({ length: 4 + (i % 3) }, (_, j) => {
    const angle = j * 2.1 + i
    return { x: Math.cos(angle) * r * 0.55, y: Math.sin(angle) * r * 0.55 }
  }),
}))
const rise = (p, i) => ease(segment(p, 0.28 + i * 0.05, 0.42 + i * 0.05))

const HOLES = [['YouTube', 130, 130], ['Facebook', 440, 110], ['Twitter', 300, 300], ['Instagram', 130, 470], ['TikTok', 460, 480]].map(([name, x, y]) => ({ name, x, y }))
/** Un fil de la toile : six arcs creusés vers le centre. */
const web = (r) => Array.from({ length: 6 }, (_, i) => {
  const at = (angle, radius) => `${(Math.sin(angle) * radius).toFixed(1)} ${(-Math.cos(angle) * radius).toFixed(1)}`
  const start = ((i * 60 + 30) * Math.PI) / 180
  return `M${at(start, r)}Q${at(start + Math.PI / 6, r * 0.62)} ${at(start + Math.PI / 3, r)}`
}).join('')
const PREY = Array.from({ length: 30 }, (_, i) => ({ x: 40 + ((i * 197) % 520), y: 40 + ((i * 131) % 520), r: 16 + (i % 4) * 6 }))
const eaten = (p, i) => segment(p, 0.06 + i * 0.018, 0.18 + i * 0.018) ** 2

// 36 visages : le premier part du centre, en grand.
const FACES = Array.from({ length: 36 }, (_, i) => ({ x: 60 + (i % 6) * 96, y: 60 + Math.floor(i / 6) * 96 }))
const spread = (p) => ease(segment(p, 0.32, 0.6))

const NODES = [
  { x: 110, y: 300, at: 0 },
  { x: 270, y: 130, at: 0.14 }, { x: 290, y: 300, at: 0.2 }, { x: 260, y: 470, at: 0.26 },
  { x: 420, y: 70, at: 0.44 }, { x: 440, y: 220, at: 0.49 }, { x: 430, y: 380, at: 0.54 }, { x: 410, y: 530, at: 0.59 },
  { x: 560, y: 300, at: 0.8 },
]
const LINKS = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 5], [2, 6], [3, 6], [3, 7], [5, 8], [6, 8]].map(([a, b]) => ({ a: NODES[a], b: NODES[b], at: NODES[b].at - 0.1 }))
</script>
