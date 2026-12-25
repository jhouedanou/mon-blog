<template>
  <!-- Les trois dessins du billet sur le mode Desktop du Pixel, appelés par leur
       nom depuis un bloc `::scene` : `draw: ["pixel", "heat"]`. Sans texte : ils
       servent dans les deux langues. -->
  <!-- Une urgence arrive sur le téléphone, l'écran s'approche, le câble se branche
       et le bureau s'ouvre. -->
  <svg v-if="name === 'desktop'" viewBox="0 0 600 600" aria-hidden="true">
    <g :transform="`translate(${lerp(-460, 0, move(p, 0.5, 0.68))} 0)`">
      <rect x="10" y="90" width="400" height="270" rx="18" fill="var(--fg)" />
      <rect x="24" y="104" width="372" height="242" rx="8" fill="var(--soft)" />
      <path d="M180 360H240V410H290V430H130V410H180Z" fill="var(--fg)" />
      <g v-for="(w, i) in WINDOWS" :key="i" :transform="pop(w, move(p, 0.82 + i * 0.05, 0.89 + i * 0.05))">
        <rect :x="w.x" :y="w.y" :width="w.w" :height="w.h" rx="8" :fill="i === 2 ? 'var(--hi)' : 'var(--fg)'" />
        <rect :x="w.x + 12" :y="w.y + 12" width="44" height="8" rx="4" fill="var(--bg)" />
      </g>
      <g :opacity="segment(p, 0.8, 0.84)">
        <rect x="120" y="318" width="180" height="20" rx="10" fill="var(--bg)" />
        <circle v-for="i in 5" :key="i" :cx="132 + i * 26" cy="328" r="6" fill="var(--hi)" />
      </g>
    </g>
    <path d="M350 356V486Q350 500 364 500H491Q505 500 505 486V462" fill="none" stroke="var(--hi)" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - segment(p, 0.74, 0.82)" :opacity="p > 0.74 ? 1 : 0" />
    <g :transform="`translate(${lerp(-205, 0, move(p, 0.46, 0.6))} ${lerp(300, 0, move(p, 0, 0.12))})`">
      <g :transform="`rotate(${ring(p)} 505 320)`">
        <rect x="430" y="180" width="150" height="284" rx="26" fill="var(--fg)" />
        <rect x="440" y="190" width="130" height="264" rx="18" fill="var(--bg)" />
        <circle cx="505" cy="206" r="6" fill="var(--fg)" />
        <!-- L'urgence -->
        <g :transform="`translate(505 320) scale(${move(p, 0.25, 0.33)})`">
          <rect x="-46" y="-46" width="92" height="92" rx="22" fill="var(--hi)" />
          <rect x="-7" y="-28" width="14" height="34" rx="7" fill="var(--on, var(--bg))" />
          <circle cy="22" r="8" fill="var(--on, var(--bg))" />
        </g>
      </g>
    </g>
  </svg>
  <!-- La batterie descend, puis le téléphone chauffe. -->
  <svg v-else-if="name === 'heat'" viewBox="0 0 600 600" aria-hidden="true">
    <g fill="none" stroke="var(--hi)" stroke-width="14" stroke-linecap="round" :opacity="heat(p)">
      <path v-for="i in 3" :key="i" :d="wave(110 + i * 70, p)" :opacity="0.35 + 0.65 * Math.abs(Math.sin(p * 14 + i))" />
    </g>
    <rect x="130" y="150" width="240" height="430" rx="40" fill="var(--fg)" />
    <rect x="146" y="166" width="208" height="398" rx="28" fill="var(--bg)" />
    <rect x="146" y="166" width="208" height="398" rx="28" fill="var(--hi)" :opacity="heat(p)" />
    <circle cx="250" cy="192" r="8" fill="var(--fg)" />
    <!-- Thermomètre sur l'écran -->
    <g transform="translate(250 0)">
      <rect x="-24" y="260" width="48" height="190" rx="24" fill="var(--fg)" />
      <circle cy="460" r="46" fill="var(--fg)" />
      <circle cy="460" r="32" fill="var(--soft)" />
      <rect x="-9" :y="440 - 160 * heat(p)" width="18" :height="20 + 160 * heat(p)" rx="9" fill="var(--soft)" />
    </g>
    <!-- Batterie -->
    <rect x="460" y="226" width="50" height="24" rx="8" fill="var(--fg)" />
    <rect x="430" y="246" width="110" height="334" rx="22" fill="var(--fg)" />
    <rect x="444" y="260" width="82" height="306" rx="12" fill="var(--bg)" />
    <rect x="452" :y="558 - 290 * charge(p)" width="66" :height="290 * charge(p)" rx="8" :fill="charge(p) < 0.3 ? 'var(--hi)' : 'var(--soft)'" />
  </svg>
  <!-- La barre des tâches clignote, puis une application s'ouvre sur le téléphone.
       Double-clic : elle passe sur l'écran. -->
  <svg v-else-if="name === 'apps'" viewBox="0 0 600 600" aria-hidden="true">
    <rect x="10" y="60" width="400" height="290" rx="18" fill="var(--fg)" />
    <rect x="24" y="74" width="372" height="262" rx="8" fill="var(--soft)" />
    <path d="M180 350H240V400H290V420H130V400H180Z" fill="var(--fg)" />
    <g :opacity="bar(p) ? 1 : 0" :transform="`translate(${glitch(p)} 0)`">
      <rect x="100" y="298" width="220" height="28" rx="14" fill="var(--bg)" />
      <circle v-for="i in 6" :key="i" :cx="105 + i * 30" cy="312" r="8" fill="var(--hi)" />
    </g>
    <rect x="430" y="250" width="150" height="284" rx="26" fill="var(--fg)" />
    <rect x="440" y="260" width="130" height="264" rx="18" fill="var(--bg)" />
    <circle cx="505" cy="276" r="6" fill="var(--fg)" />
    <!-- L'application -->
    <g :transform="`translate(${lerp(505, 210, crossed(p))} ${lerp(395, 186, crossed(p))}) scale(${move(p, 0.52, 0.6)})`">
      <rect :x="-app(p).w / 2" :y="-app(p).h / 2" :width="app(p).w" :height="app(p).h" rx="12" fill="var(--hi)" />
      <rect :x="-app(p).w / 2 + 14" :y="-app(p).h / 2 + 16" width="50" height="10" rx="5" fill="var(--on, var(--bg))" />
    </g>
    <!-- Le double-clic -->
    <g :opacity="segment(p, 0.7, 0.74) * (1 - segment(p, 0.95, 0.99))" :transform="`translate(${lerp(560, 515, move(p, 0.7, 0.76))} ${lerp(560, 410, move(p, 0.7, 0.76))})`">
      <circle v-for="at in CLICKS" :key="at" :r="70 * segment(p, at, at + 0.06)" fill="none" stroke="var(--fg)" stroke-width="8" :opacity="p > at ? 1 - segment(p, at, at + 0.06) : 0" />
      <path d="M0 0V62L16 48L27 74L40 68L29 43H50Z" fill="var(--fg)" stroke="var(--bg)" stroke-width="5" stroke-linejoin="round" />
    </g>
  </svg>
</template>

<script setup>
import { ease, lerp, segment } from '~/utils/scene.js'

defineProps({
  /** desktop | heat | apps */
  name: { type: String, required: true },
  p: { type: Number, default: 1 },
})

const move = (p, from, to) => ease(segment(p, from, to))

const WINDOWS = [{ x: 44, y: 124, w: 170, h: 120 }, { x: 150, y: 170, w: 170, h: 130 }, { x: 236, y: 122, w: 142, h: 110 }]
// Une fenêtre grandit depuis son centre.
const pop = (w, k) => `translate(${(w.x + w.w / 2) * (1 - k)} ${(w.y + w.h / 2) * (1 - k)}) scale(${k})`
// Le téléphone vibre à la deuxième phrase, quand l'urgence arrive.
const ring = (p) => (p > 0.27 && p < 0.42 ? Math.sin(p * 260) * 4 : 0)

// La batterie descend à la première phrase, la chauffe monte à la deuxième.
const charge = (p) => lerp(1, 0.14, move(p, 0.02, 0.2))
const heat = (p) => move(p, 0.2, 0.38)
const wave = (x, p) => {
  const y = 128 - (p * 60) % 16
  return `M${x} ${y}q-22 -24 0 -48t0 -48`
}

// La barre des tâches disparaît deux fois, puis elle revient.
const bar = (p) => !((p > 0.08 && p < 0.16) || (p > 0.2 && p < 0.24) || (p > 0.3 && p < 0.46))
const glitch = (p) => (p > 0.03 && p < 0.3 ? Math.round(Math.sin(p * 180)) * 8 : 0)
const CLICKS = [0.78, 0.82]
const crossed = (p) => move(p, 0.86, 0.95)
const app = (p) => ({ w: lerp(110, 250, crossed(p)), h: lerp(190, 170, crossed(p)) })
</script>
