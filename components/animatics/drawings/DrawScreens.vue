<template>
  <!-- Terminal : les commandes se tapent. -->
  <g v-if="name === 'terminal'">
    <rect class="n" x="2" y="70" width="596" height="460" rx="24" stroke="var(--soft)" stroke-width="4" />
    <circle v-for="i in 3" :key="i" :class="i === 1 ? 'h' : 's'" :cx="10 + i * 30" cy="104" r="9" />
    <text v-for="(line, i) in code" :key="i" class="m p" x="30" :y="165 + i * lineHeight" :font-size="codeSize" text-anchor="start" xml:space="preserve">{{ typed(line, (i * 0.8) / code.length, ((i + 0.9) * 0.8) / code.length) }}</text>
  </g>

  <!-- Navigateur : l'adresse se tape, la réponse s'affiche. -->
  <g v-else-if="name === 'browser'">
    <rect class="f" x="0" y="80" width="600" height="440" rx="24" />
    <rect class="b" x="16" y="160" width="568" height="344" rx="12" />
    <rect class="b" x="24" y="98" width="552" height="46" rx="23" />
    <text class="f" x="48" y="130" :font-size="fit(a[0], 490, 28)" text-anchor="start">{{ typed(a[0], 0, 0.3) }}</text>
    <template v-if="a[1]"><text class="h" x="300" :y="345 + bigSize * 0.18" :font-size="bigSize" :opacity="s(0.35, 0.42)" :transform="`translate(300 335) scale(${1.5 - 0.5 * s(0.35, 0.48)}) translate(-300 -335)`">{{ a[1] }}</text></template>
    <g v-else>
      <rect class="h" x="50" y="196" width="230" :height="150 * s(0.3, 0.5)" rx="12" />
      <rect v-for="i in 4" :key="i" class="s" x="310" :y="156 + i * 42" :width="(i % 2 ? 230 : 170) * s(0.3 + i * 0.05, 0.5 + i * 0.05)" height="20" rx="10" />
      <rect v-for="i in 3" :key="`c${i}`" class="s" :x="50 + (i - 1) * 172" y="380" width="156" :height="96 * s(0.45 + i * 0.07, 0.65 + i * 0.07)" rx="12" />
    </g>
  </g>

  <!-- Les fenêtres se rangent en mosaïque. -->
  <g v-else-if="name === 'tiles'">
    <rect class="f" x="0" y="80" width="600" height="440" rx="24" />
    <g v-for="(t, i) in tiles" :key="i">
      <rect :class="['h', 'b', 's', 'b'][i]" :x="t[0]" :y="t[1]" :width="Math.max(0, t[2])" :height="Math.max(0, t[3])" rx="12" />
      <text v-if="a[i]" :class="i ? 'f' : 'o'" :x="t[0] + t[2] / 2" :y="t[1] + t[3] / 2 + 12" :font-size="fit(a[i], Math.max(1, t[2] - 30), 44)" :opacity="t[2] > 120 && t[3] > 70 ? 1 : 0">{{ a[i] }}</text>
    </g>
  </g>

  <!-- Deux noms face à face, le second prend la place. -->
  <g v-else-if="name === 'versus'">
    <rect class="s" x="0" y="60" width="600" :height="lerp(330, 150, s(0.35, 0.7))" rx="24" />
    <rect class="h" x="0" :y="lerp(410, 230, s(0.35, 0.7))" width="600" :height="lerp(130, 310, s(0.35, 0.7))" rx="24" />
    <text class="f" x="300" :y="60 + lerp(330, 150, s(0.35, 0.7)) / 2 + fit(a[0], 520, lerp(110, 64, s(0.35, 0.7))) * 0.35" :font-size="fit(a[0], 520, lerp(110, 64, s(0.35, 0.7)))">{{ a[0] }}</text>
    <text class="o" x="300" :y="lerp(475, 385, s(0.35, 0.7)) + fit(a[1], 520, lerp(64, 120, s(0.35, 0.7))) * 0.35" :font-size="fit(a[1], 520, lerp(64, 120, s(0.35, 0.7)))">{{ a[1] }}</text>
  </g>

  <!-- Un mot barré, un autre à la place. -->
  <g v-else-if="name === 'swap'">
    <text class="f" x="300" y="240" :font-size="fit(a[0], 560, 130)" :opacity="1 - 0.45 * s(0.45, 0.6)">{{ a[0] }}</text>
    <rect class="h" x="20" y="190" :width="560 * s(0.25, 0.45)" height="18" rx="9" />
    <g v-if="a[1]" :opacity="s(0.5, 0.6)" :transform="`translate(0 ${60 * (1 - s(0.5, 0.7))})`">
      <rect class="h" x="0" y="310" width="600" height="190" rx="28" />
      <text class="o" x="300" :y="405 + fit(a[1], 530, 120) * 0.35" :font-size="fit(a[1], 530, 120)">{{ a[1] }}</text>
    </g>
  </g>

  <!-- Un grand chiffre qui monte. -->
  <g v-else-if="name === 'number'">
    <text class="f" x="300" y="330" :font-size="fit(a[0], 580, 280)">{{ rolling }}</text>
    <text v-if="a[1]" class="h" x="300" y="430" :font-size="fit(a[1], 560, 76)">{{ a[1] }}</text>
    <rect class="s" x="20" y="480" width="560" height="24" rx="12" />
    <rect class="h" x="20" y="480" :width="560 * s(0.05, 0.75)" height="24" rx="12" />
  </g>

  <!-- Barres : [nom, valeur, unité]. -->
  <g v-else-if="name === 'bars'">
    <g v-for="(b, i) in a" :key="i" :transform="`translate(0 ${300 - (a.length * 150) / 2 + i * 150})`">
      <text class="f" x="0" y="34" :font-size="fit(b[0], 360, 38)" text-anchor="start">{{ b[0] }}</text>
      <text :class="i === a.length - 1 ? 'h' : 'f'" x="600" y="34" font-size="40" text-anchor="end">{{ show(b[1]) }} {{ show(b[2] || '') }}</text>
      <rect class="s" x="0" y="54" width="600" height="52" rx="14" />
      <rect :class="i === a.length - 1 ? 'h' : 'f'" x="0" y="54" :width="(600 * b[1] * s(0.1 + i * 0.15, 0.6 + i * 0.15)) / Math.max(...a.map((x) => x[1]))" height="52" rx="14" />
    </g>
  </g>

  <!-- Une courbe qui monte ou qui tombe. -->
  <g v-else-if="name === 'curve'">
    <path class="l" d="M30 60V520H580" stroke-width="12" />
    <path class="lh" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - s(0.05, 0.75)" stroke-width="22" :d="a[0] === 'down' ? 'M60 120C180 90 230 170 300 190S380 260 420 400S500 470 560 480' : 'M60 480C180 470 220 420 300 390S400 330 440 220S500 120 560 100'" />
    <text v-if="a[1]" class="f" :x="a[0] === 'down' ? 580 : 60" :y="140" :text-anchor="a[0] === 'down' ? 'end' : 'start'" :font-size="fit(a[1], 300, 92)" :opacity="s(0.6, 0.72)">{{ a[1] }}</text>
  </g>

  <!-- Une liste qu'on coche. -->
  <g v-else-if="name === 'checklist'">
    <g v-for="(t, i) in items" :key="i" :transform="`translate(0 ${300 - items.length * itemHeight / 2 + i * itemHeight})`">
      <rect :class="pop(i, items.length) > 0.5 ? 'h' : 's'" x="0" y="0" :width="itemHeight * 0.66" :height="itemHeight * 0.66" rx="12" />
      <path class="lo" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - pop(i, items.length)" :opacity="pop(i, items.length) > 0.05 ? 1 : 0" stroke-width="10" :transform="`scale(${itemHeight / 100})`" d="M16 34L28 46L50 20" />
      <text v-if="t" class="f" :x="itemHeight * 0.66 + 24" :y="itemHeight * 0.33 + fit(t, 560 - itemHeight * 0.66, Math.min(44, itemHeight * 0.5)) * 0.35" text-anchor="start" :font-size="fit(t, 560 - itemHeight * 0.66, Math.min(44, itemHeight * 0.5))">{{ t }}</text>
      <rect v-else class="s" :x="itemHeight * 0.66 + 24" :y="itemHeight * 0.23" :width="[400, 300, 360, 260][i % 4]" :height="itemHeight * 0.2" rx="8" />
    </g>
  </g>

  <!-- Conversation : gauche, droite, gauche. -->
  <g v-else-if="name === 'chat'">
    <g v-for="(t, i) in a.length ? a : ['', '', '']" :key="i" :opacity="pop(i, a.length || 3)" :transform="`translate(${(i % 2 ? 1 : -1) * 60 * (1 - pop(i, a.length || 3))} 0)`">
      <rect :class="i % 2 ? 'h' : 's'" :x="i % 2 ? 120 : 0" :y="50 + i * 170" width="480" height="136" rx="36" />
      <path :class="i % 2 ? 'h' : 's'" :d="i % 2 ? `M560 ${150 + i * 170}L600 ${210 + i * 170}L500 ${180 + i * 170}Z` : `M40 ${150 + i * 170}L0 ${210 + i * 170}L100 ${180 + i * 170}Z`" />
      <text v-if="t" :class="i % 2 ? 'o' : 'f'" :x="i % 2 ? 360 : 240" :y="118 + i * 170 + fit(t, 420, 56) * 0.35" :font-size="fit(t, 420, 56)">{{ t }}</text>
      <g v-else><rect v-for="l in 2" :key="l" :class="i % 2 ? 'o' : 'f'" :x="i % 2 ? 160 : 40" :y="58 + i * 170 + l * 34" :width="l === 1 ? 380 : 240" height="16" rx="8" /></g>
    </g>
  </g>

  <!-- L'enveloppe s'ouvre, la lettre sort. -->
  <g v-else-if="name === 'mail'">
    <path class="s" d="M40 250L300 60L560 250V300H40Z" :opacity="s(0.1, 0.25)" />
    <g :transform="`translate(0 ${250 - 250 * s(0.2, 0.6)})`">
      <rect class="p" x="90" y="70" width="420" height="330" rx="14" />
      <text class="n" x="300" :y="190 + fit(a[0] || '', 370, 84) * 0.2" :font-size="fit(a[0] || '', 370, 84)">{{ a[0] }}</text>
      <path class="n" d="M130 240H470V252H130Z" opacity="0.5" />
    </g>
    <path class="f" d="M40 250L300 430L560 250V530Q560 550 540 550H60Q40 550 40 530Z" />
    <path class="h" d="M40 250L300 430L560 250V276L300 456L40 276Z" />
  </g>

  <!-- Passage d'une étape à l'autre. -->
  <g v-else-if="name === 'flow'">
    <g v-for="(t, i) in a" :key="i">
      <path v-if="i" class="lh" :d="`M300 ${stepY(i - 1) + 118}V${stepY(i) - 14}`" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - s((i - 0.6) / a.length, i / a.length)" :opacity="s((i - 0.65) / a.length, (i - 0.55) / a.length)" stroke-width="16" />
      <rect :class="props.p > (i * 0.9) / a.length ? (i === a.length - 1 ? 'h' : 'f') : 's'" x="40" :y="stepY(i)" width="520" height="104" rx="26" />
      <text :class="i === a.length - 1 && props.p > (i * 0.9) / a.length ? 'o' : 'b'" x="300" :y="stepY(i) + 52 + fit(t, 460, 56) * 0.35" :font-size="fit(t, 460, 56)">{{ t }}</text>
    </g>
  </g>

  <!-- Des couches qui s'empilent. -->
  <g v-else-if="name === 'layers'">
    <g v-for="(t, i) in a" :key="i" :opacity="pop(i, a.length)" :transform="`translate(0 ${-220 * (1 - pop(i, a.length))})`">
      <path :class="i === a.length - 1 ? 'h' : 'f'" :d="`M60 ${470 - i * 108}H540L590 ${560 - i * 108}H10Z`" />
      <text :class="i === a.length - 1 ? 'o' : 'b'" x="300" :y="532 - i * 108" :font-size="fit(t, 440, 48)">{{ t }}</text>
    </g>
  </g>

  <!-- Dossier : les fichiers entrent, ou s'échappent. -->
  <g v-else-if="name === 'folder'">
    <path class="s" d="M40 190Q40 160 70 160H220L260 200H530Q560 200 560 230V520H40Z" />
    <g v-for="i in 4" :key="i" :transform="`translate(${70 + i * 82 + (a[1] ? (i - 2.5) * 80 * pop(i - 1, 4) : 0)} ${a[1] ? 230 - 260 * pop(i - 1, 4) : -160 + 390 * pop(i - 1, 4)}) rotate(${(i - 2.5) * 9})`" :opacity="a[1] ? 1 - 0.6 * pop(i - 1, 4) : 1"><rect class="p" width="96" height="124" rx="8" /><path class="n" d="M16 30H80V38H16ZM16 54H80V62H16ZM16 78H56V86H16Z" /></g>
    <path class="f" d="M40 300H560V520Q560 550 530 550H70Q40 550 40 520Z" />
    <text class="b" x="300" :y="425 + fit(a[0], 460, 74) * 0.35" :font-size="fit(a[0], 460, 74)">{{ a[0] }}</text>
  </g>

  <!-- Nuage : les fichiers montent. -->
  <g v-else-if="name === 'cloud'">
    <g v-for="i in 5" :key="i" :transform="`translate(${90 + i * 70} ${570 - 300 * ((props.p * 2 + i * 0.37) % 1)})`" :opacity="1 - ((props.p * 2 + i * 0.37) % 1) * 0.7"><rect class="f" width="44" height="56" rx="6" /></g>
    <path class="h" d="M150 340A95 95 0 0 1 150 150A130 130 0 0 1 395 110A115 115 0 0 1 470 340Z" />
    <text v-if="a[0]" class="o" x="305" :y="245 + fit(a[0], 330, 76) * 0.35" :font-size="fit(a[0], 330, 76)">{{ a[0] }}</text>
  </g>

  <!-- Ménage : l'anneau du disque se vide. -->
  <g v-else-if="name === 'clean'">
    <circle class="ls" cx="300" cy="300" r="200" stroke-width="80" />
    <circle class="lh" cx="300" cy="300" r="200" stroke-width="80" stroke-linecap="butt" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="0.08 + 0.6 * s(0.2, 0.75)" transform="rotate(-90 300 300)" style="stroke-linecap: butt" />
    <g v-for="i in 8" :key="i"><circle class="h" :cx="300 + Math.cos(i * 0.8) * (200 + 200 * s(0.2, 0.75))" :cy="300 + Math.sin(i * 0.8) * (200 + 200 * s(0.2, 0.75))" r="12" :opacity="1 - s(0.4, 0.75)" /></g>
    <text class="f" x="300" :y="300 + fit(a[0], 280, 68) * 0.35" :font-size="fit(a[0], 280, 68)">{{ a[0] }}</text>
  </g>

  <!-- Compteur de vitesse. -->
  <g v-else-if="name === 'speed'">
    <path class="ls" d="M80 400A220 220 0 0 1 520 400" stroke-width="54" />
    <path class="lh" d="M80 400A220 220 0 0 1 520 400" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - (0.12 + 0.78 * s(0.2, 0.7))" stroke-width="54" />
    <path class="f" d="M286 400L300 230L314 400Z" :transform="`rotate(${-90 + 180 * (0.12 + 0.78 * s(0.2, 0.7)) + Math.sin(p * 60) * 2} 300 400)`" />
    <circle class="f" cx="300" cy="400" r="30" />
    <text class="f" x="300" y="530" :font-size="fit(props.p < 0.45 ? a[0] : a[1], 560, 84)">{{ props.p < 0.45 ? a[0] : a[1] }}</text>
  </g>

  <!-- Recherche : la réponse et son piège. -->
  <g v-else-if="name === 'search'">
    <rect class="f" x="0" y="80" width="600" height="96" rx="48" />
    <circle class="lb" cx="54" cy="124" r="18" stroke-width="8" /><path class="lb" d="M68 138L82 152" stroke-width="8" />
    <text class="b" x="104" y="142" :font-size="fit(a[0], 450, 42)" text-anchor="start">{{ typed(a[0], 0, 0.35) }}</text>
    <g v-for="i in 3" :key="i" :opacity="s(0.3 + i * 0.08, 0.4 + i * 0.08)">
      <rect :class="i === 1 ? 'h' : 's'" x="0" :y="90 + i * 120" width="600" height="100" rx="20" />
      <text v-if="i === 1 && a[1]" class="o" x="30" y="274" :font-size="fit(a[1], 540, 42)" text-anchor="start">{{ a[1] }}</text>
      <g v-else><rect class="f" x="30" :y="116 + i * 120" width="300" height="16" rx="8" /><rect class="f" x="30" :y="148 + i * 120" width="440" height="12" rx="6" opacity="0.5" /></g>
    </g>
  </g>

  <!-- L'outil plume trace sa courbe. -->
  <g v-else-if="name === 'pen'">
    <path class="lh" d="M60 460C60 160 300 120 300 300S540 440 540 140" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - s(0.05, 0.7)" stroke-width="22" />
    <g v-for="(n, i) in [[60, 460, 60, 260], [300, 300, 300, 440], [540, 140, 540, 300]]" :key="i" :opacity="s(0.02 + i * 0.3, 0.1 + i * 0.3)">
      <path class="l" :d="`M${n[0]} ${n[1]}L${n[2]} ${n[3]}`" stroke-width="5" />
      <circle class="f" :cx="n[2]" :cy="n[3]" r="12" />
      <rect class="f" :x="n[0] - 18" :y="n[1] - 18" width="36" height="36" rx="4" />
    </g>
    <text v-if="a[0]" class="f" x="300" y="570" :font-size="fit(a[0], 560, 64)">{{ a[0] }}</text>
  </g>

  <!-- La loupe cherche, puis trouve. -->
  <g v-else-if="name === 'bug'">
    <g v-for="i in 25" :key="i"><rect class="s" :x="30 + ((i - 1) % 5) * 114" :y="60 + Math.floor((i - 1) / 5) * 104" width="84" height="22" rx="11" /></g>
    <g :transform="`translate(${bugAt[0]} ${bugAt[1]})`">
      <circle class="b" r="104" /><circle class="l" r="104" stroke-width="22" />
      <path class="l" d="M78 78L160 160" stroke-width="34" />
      <g :transform="`scale(${s(0.6, 0.72)}) rotate(${Math.sin(p * 50) * 6})`"><ellipse class="h" rx="38" ry="52" /><circle class="h" cy="-56" r="22" /><path class="lh" d="M-36-24L-66-44M-38 4H-72M-34 30L-62 54M36-24L66-44M38 4H72M34 30L62 54" stroke-width="9" /></g>
    </g>
  </g>
</template>

<script setup>
import { computed } from 'vue'
import { drawingProps, useDrawing } from '~/composables/useDrawing.js'
import { ease, lerp, segment } from '~/utils/scene.js'

const props = defineProps(drawingProps)
const { a, s, pop, fit, typed, show } = useDrawing(props)

const cut = (line) => (line.length > 40 ? `${line.slice(0, 39)}…` : line)
const code = computed(() => props.args.map(String).slice(0, 9).map(cut))
const codeSize = computed(() => Math.min(34, fit('x'.repeat(Math.max(...code.value.map((l) => l.length), 1)), 540, 34, true)))
const lineHeight = computed(() => Math.min(64, 340 / code.value.length))
const items = computed(() => (a.value.length ? a.value : ['', '', '', '']))
const itemHeight = computed(() => Math.min(116, 580 / items.value.length))
const bigSize = computed(() => Number(fit(a.value[1] || '', 500, 200)))
const stepY = (i) => 300 - (a.value.length * 180 - 70) / 2 + i * 180

const rolling = computed(() => {
  const value = props.args[0]
  if (typeof value !== 'number') return a.value[0]
  const now = value * s(0.05, 0.75)
  return show(Number.isInteger(value) ? Math.round(now) : Number(now.toFixed(1)))
})

const LAYOUTS = [
  [[0, 0, 1, 1], [1, 0, 0, 1], [1, 0.5, 0, 0.5], [0, 1, 0.5, 0]],
  [[0, 0, 0.5, 1], [0.5, 0, 0.5, 1], [0.5, 1, 0.5, 0], [0, 1, 0.5, 0]],
  [[0, 0, 0.5, 1], [0.5, 0, 0.5, 0.5], [0.5, 0.5, 0.5, 0.5], [0, 1, 0.5, 0]],
  [[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0.5, 0.5, 0.5, 0.5], [0, 0.5, 0.5, 0.5]],
]
const tiles = computed(() => {
  const at = segment(props.p, 0.1, 0.8) * 3
  const from = LAYOUTS[Math.min(2, Math.floor(at))]
  const to = LAYOUTS[Math.min(2, Math.floor(at)) + 1]
  const t = ease(Math.min(1, (at - Math.min(2, Math.floor(at))) * 1.6))
  return from.map((box, i) => {
    const [x, y, w, h] = box.map((v, k) => lerp(v, to[i][k], t))
    return [22 + x * 560, 102 + y * 400, w * 560 - 6, h * 400 - 6]
  })
})

const bugAt = computed(() => {
  const t = segment(props.p, 0, 0.6)
  return [lerp(120, 330, t) + Math.sin(t * 9) * 110, lerp(130, 290, t) + Math.cos(t * 7) * 60 - 45]
})
</script>
