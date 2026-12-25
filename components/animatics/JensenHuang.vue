<template>
  <!-- Les quatre dessins du billet sur Jensen Huang, appelés par leur nom depuis
     un bloc `::scene` : `draw: ["jensen", "return"]`. -->
  <!-- La veste attend sur son poteau du 12 au 23 novembre. -->
  <svg v-if="name === 'return'" viewBox="0 0 600 600" aria-hidden="true">
    <rect x="396" y="60" width="26" height="520" rx="8" fill="var(--hi)" />
    <rect x="330" y="112" width="158" height="16" rx="8" fill="var(--hi)" />
    <g :transform="`translate(${lerp(0, 330, ease(segment(p, 0.47, 0.57)))} ${-60 * Math.sin(segment(p, 0.47, 0.57) * Math.PI)}) rotate(${p < 0.47 ? Math.sin(p * 40) * 4 : 0} 409 120)`" :opacity="1 - segment(p, 0.54, 0.57)">
      <path d="M409 122l-46 14-42 34-26 132 44 12 14-64v150h112V250l14 64 44-12-26-132-42-34z" fill="var(--fg)" />
      <path d="M409 122l-30 12 30 60 30-60z" fill="var(--bg)" />
      <path d="M409 194v206" stroke="var(--bg)" stroke-width="6" />
      <path d="M366 320h26M426 320h26" stroke="var(--bg)" stroke-width="6" stroke-linecap="round" />
    </g>
    <rect x="30" y="190" width="230" height="240" rx="18" fill="var(--fg)" />
    <text x="145" y="246" text-anchor="middle" fill="var(--bg)" font-size="32" font-weight="700">{{ t.month }}</text>
    <text x="145" y="385" text-anchor="middle" fill="var(--bg)" font-size="140" font-weight="900" letter-spacing="-6">{{ day(p) }}</text>
  </svg>
  <!-- La pile de pièces descend jusqu'à la dernière. -->
  <svg v-else-if="name === 'pay'" viewBox="0 0 600 600" aria-hidden="true">
    <g v-for="i in 13" :key="i" :transform="`translate(${segment(p, 0.3 - i * 0.02, 0.38 - i * 0.02) * (i % 2 ? 420 : -420)} ${segment(p, 0.3 - i * 0.02, 0.38 - i * 0.02) * -90})`" :opacity="1 - segment(p, 0.34 - i * 0.02, 0.38 - i * 0.02)">
      <ellipse cx="300" :cy="478 - i * 30" rx="150" ry="42" fill="var(--copper)" />
      <ellipse cx="300" :cy="466 - i * 30" rx="150" ry="42" fill="var(--hi)" />
    </g>
    <g :transform="`translate(300 ${lerp(478, 300, ease(segment(p, 0.36, 0.5)))}) scale(1 ${lerp(0.28, 1, ease(segment(p, 0.36, 0.5)))})`">
      <circle r="150" fill="var(--hi)" />
      <circle r="122" fill="none" stroke="var(--copper)" stroke-width="8" />
      <text y="42" text-anchor="middle" fill="var(--night)" font-size="120" font-weight="900" :opacity="segment(p, 0.42, 0.5)">{{ t.dollar }}</text>
    </g>
  </svg>
  <!-- Les noms arrivent par groupes, un côté puis l'autre, le projet en grand. -->
  <svg v-else-if="name === 'makers'" viewBox="0 0 600 600" aria-hidden="true">
    <g v-for="(maker, i) in t.makers" :key="maker[1]" fill="var(--fg)" :transform="`translate(${8 + (1 - arrive(p, i)) * (i % 2 ? 180 : -180)} ${6 + i * 85})`" :opacity="arrive(p, i)">
      <text y="44" font-size="52" font-weight="900" letter-spacing="-2">{{ maker[1] }}</text>
      <text y="72" font-size="24" font-weight="700">{{ maker[0] }}</text>
    </g>
  </svg>
  <!-- Les micros rétrécissent, les projets poussent. -->
  <svg v-else-if="name === 'less'" viewBox="0 0 600 600" aria-hidden="true">
    <g v-for="i in 4" :key="i" :transform="`translate(${60 + (i - 1) * 160} 580) scale(1 ${1 - ease(segment(p, 0.3 + i * 0.03, 0.5 + i * 0.03))})`">
      <rect x="-7" y="-150" width="14" height="150" fill="var(--fg)" />
      <rect x="-30" y="-8" width="60" height="8" fill="var(--fg)" />
      <rect x="-22" y="-230" width="44" height="90" rx="22" fill="var(--fg)" />
    </g>
    <rect v-for="(b, i) in BUILDINGS" :key="`b${i}`" :x="b.x" :width="b.w" :height="b.h * rise(p, i)" :y="580 - b.h * rise(p, i)" rx="10" :fill="i % 2 ? 'var(--rust)' : 'var(--hi)'" />
  </svg>
</template>

<script setup>
import { useSceneText } from '~/composables/useSceneText.js'
import { JENSEN_HUANG } from '~/data/animatics/jensen-huang.js'
import { ease, lerp, segment } from '~/utils/scene.js'

defineProps({
  /** return | pay | makers | less */
  name: { type: String, required: true },
  p: { type: Number, default: 1 },
})

const t = useSceneText(JENSEN_HUANG)

// Le calendrier suit les phrases : 12 d'abord, 17 à la deuxième, 23 à la troisième.
function day(p) {
  if (p < 0.3) return Math.round(lerp(12, 17, segment(p, 0.17, 0.23)))
  return Math.round(lerp(17, 23, segment(p, 0.37, 0.43)))
}

// Sept noms : le premier au milieu de la première phrase, deux à la deuxième,
// deux à la quatrième, deux à la cinquième.
const ARRIVALS = [0.1, 0.22, 0.3, 0.61, 0.68, 0.81, 0.88]
const arrive = (p, i) => segment(p, ARRIVALS[i], ARRIVALS[i] + 0.07)

const BUILDINGS = [{ x: 20, w: 100, h: 300 }, { x: 135, w: 100, h: 430 }, { x: 250, w: 100, h: 360 }, { x: 365, w: 100, h: 520 }, { x: 480, w: 100, h: 460 }]
// Les projets poussent à la troisième phrase, quand les micros ont disparu.
const rise = (p, i) => ease(segment(p, 0.66 + i * 0.04, 0.86 + i * 0.03))
</script>
