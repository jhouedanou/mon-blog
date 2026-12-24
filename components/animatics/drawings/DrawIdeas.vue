<template>
  <!-- Robot qui parle. -->
  <g v-if="name === 'robot'">
    <g :transform="`translate(0 ${Math.sin(p * 26) * 8})`"><path class="f" d="M292 200H308V260H292Z" /><circle class="h" cx="300" cy="196" r="18" /><rect class="f" x="180" y="250" width="240" height="190" rx="44" /><rect class="b" x="214" y="296" width="172" height="80" rx="40" /><circle class="h" :cx="260 + 8 * Math.sin(p * 18)" cy="336" r="18" /><circle class="h" :cx="340 + 8 * Math.sin(p * 18)" cy="336" r="18" /><path class="f" d="M220 456H380V570H220ZM150 470H200V540H150ZM400 470H450V540H400Z" /></g>
    <g :opacity="s(0.15, 0.3)" :transform="`translate(300 150) scale(${s(0.15, 0.3)}) translate(-300 -150)`"><rect class="h" x="20" y="20" width="560" height="130" rx="40" /><text class="o" x="300" :y="85 + fit(a[0] || '…', 500, 66) * 0.35" :font-size="fit(a[0] || '…', 500, 66)">{{ typed(a[0] || '…', 0.3, 0.6) }}</text></g>
  </g>

  <!-- Deux agents s'envoient des nombres. -->
  <g v-else-if="name === 'vectors'">
    <g v-for="i in 2" :key="i" :transform="`translate(${i === 1 ? 0 : 450} 210)`"><rect class="f" width="150" height="140" rx="34" /><circle class="h" cx="50" cy="66" r="14" /><circle class="h" cx="100" cy="66" r="14" /><rect class="f" x="69" y="-40" width="12" height="44" /></g>
    <g v-for="i in 14" :key="`n${i}`" :transform="`translate(${165 + 270 * ((p * 2.4 + i * 0.29) % 1)} ${110 + i * 26})`"><text class="h m" font-size="26" :opacity="Math.sin(Math.PI * ((p * 2.4 + i * 0.29) % 1))">{{ i % 2 ? '−' : '' }}0.{{ (i * 7919) % 97 }}</text></g>
  </g>

  <!-- Un mot énorme. -->
  <g v-else-if="name === 'word'">
    <text :class="a[1] ? 'h' : 'f'" x="300" :y="300 + fit(a[0], 590, 300) * 0.35" :font-size="fit(a[0], 590, 300)" :transform="`translate(300 300) scale(${2.4 - 1.4 * s(0.05, 0.3)}) translate(-300 -300)`" :opacity="s(0.03, 0.15)">{{ a[0] }}</text>
    <rect class="h" x="20" y="470" :width="560 * s(0.3, 0.6)" height="20" rx="10" />
  </g>

  <!-- Puce : les pistes s'allument. -->
  <g v-else-if="name === 'chip'">
    <g v-for="r in 4" :key="r" :transform="`rotate(${r * 90} 300 300)`"><g v-for="i in 5" :key="i"><path class="ls" :d="`M${180 + i * 40} 150V${90 - (i % 3) * 22}L${150 + i * 50} 20`" stroke-width="10" /><path class="lh" :d="`M${180 + i * 40} 150V${90 - (i % 3) * 22}L${150 + i * 50} 20`" stroke-width="10" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - s(0.1 + ((i + r) % 5) * 0.09, 0.4 + ((i + r) % 5) * 0.09)" :opacity="s(0.09 + ((i + r) % 5) * 0.09, 0.12 + ((i + r) % 5) * 0.09)" /></g></g>
    <rect class="f" x="140" y="140" width="320" height="320" rx="30" /><text class="b" x="300" :y="300 + fit(a[0], 270, 120) * 0.35" :font-size="fit(a[0], 270, 120)">{{ a[0] }}</text>
  </g>

  <!-- Long texte qui rétrécit. -->
  <g v-else-if="name === 'shrink'">
    <rect v-for="i in 9" :key="i" class="f" x="20" :y="20 + i * 42" :width="[560, 520, 540, 480, 560, 500, 530, 470, 300][i - 1] * (1 - s(0.15 + (9 - i) * 0.04, 0.35 + (9 - i) * 0.04))" height="22" rx="11" />
    <g :opacity="s(0.55, 0.65)" :transform="`translate(300 300) scale(${0.6 + 0.4 * s(0.55, 0.72)}) translate(-300 -300)`"><rect class="h" x="60" y="200" width="480" height="200" rx="40" /><text class="o" x="300" :y="300 + fit(a[0], 410, 120) * 0.35" :font-size="fit(a[0], 410, 120)">{{ a[0] }}</text></g>
  </g>

  <!-- Forme d'onde. -->
  <g v-else-if="name === 'wave'">
    <rect v-for="i in 21" :key="i" :class="i / 21 < p ? 'h' : 's'" :x="-20 + i * 28" :y="280 - amp(i)" width="16" :height="2 * amp(i)" rx="8" /><rect class="f" :x="6 + 580 * p" y="90" width="6" height="380" rx="3" />
    <text v-if="a[0]" class="f" x="300" y="575" :font-size="fit(a[0], 580, 68)">{{ a[0] }}</text>
  </g>

  <!-- Noël : le camion illuminé passe sous la neige. -->
  <g v-else-if="name === 'noel'">
    <circle v-for="i in 26" :key="i" class="f" :cx="(i * 83) % 600 + 14 * Math.sin(p * 9 + i)" :cy="(i * 131 + p * 900) % 520" :r="4 + (i % 3) * 3" />
    <g :transform="`translate(${lerp(-640, 20, s(0, 0.65))} 0)`"><rect class="h" y="250" width="380" height="220" rx="16" /><path class="h" d="M396 310H480Q500 310 510 330L550 400V470H396Z" /><path class="b" d="M420 332H472L500 390H420Z" /><circle v-for="i in 10" :key="i" class="o" :cx="i * 36 - 8" :cy="272 + 10 * (i % 2)" r="9" :opacity="0.25 + 0.75 * beat(14, i * 0.5)" /><g v-for="x in [80, 300, 470]" :key="x"><circle class="f" :cx="x" cy="475" r="44" /><circle class="b" :cx="x" cy="475" r="16" /></g><text v-if="a[0]" class="o" x="190" y="390" :font-size="fit(a[0], 320, 90)">{{ a[0] }}</text></g>
    <path class="f" d="M0 518H600V530H0Z" />
  </g>

  <!-- Engrenages. -->
  <g v-else-if="name === 'gears'">
    <g v-for="(g, i) in [[210, 230, 1, 'f'], [420, 410, 0.76, 'h']]" :key="i" :transform="`translate(${g[0]} ${g[1]}) scale(${g[2]}) rotate(${(i ? -1 : 1) * p * 360 * (i ? 1.33 : 1) + i * 12})`"><rect v-for="k in 8" :key="k" :class="g[3]" x="-28" y="-190" width="56" height="70" rx="10" :transform="`rotate(${k * 45})`" /><circle :class="g[3]" r="140" /><circle class="b" r="56" /></g>
    <text v-if="a[0]" class="f" x="300" y="590" :font-size="fit(a[0], 560, 54)">{{ a[0] }}</text>
  </g>

  <!-- Livre ouvert dont les pages tournent. -->
  <g v-else-if="name === 'book'">
    <path class="f" d="M20 140Q160 90 300 150Q440 90 580 140V500Q440 450 300 510Q160 450 20 500Z" /><path class="b" d="M44 158Q170 116 288 168V482Q170 430 44 470ZM556 158Q430 116 312 168V482Q430 430 556 470Z" />
    <g :transform="`translate(300 0) scale(${Math.cos(p * Math.PI * 3)} 1) translate(-300 0)`"><path class="s" d="M312 168Q430 116 556 158V470Q430 430 312 482Z" /></g>
    <text v-if="a[0]" class="h" x="300" y="70" :font-size="fit(a[0], 560, 72)">{{ a[0] }}</text>
  </g>

  <!-- Paroles croisées : les positions s'écartent. -->
  <g v-else-if="name === 'sides'">
    <g v-for="i in 2" :key="i" :transform="`translate(${(i === 1 ? -1 : 1) * lerp(-20, 6, s(0.2, 0.5))} 0)`"><path :class="i === 1 ? 's' : 'h'" :d="i === 1 ? 'M0 80H330L250 520H0Z' : 'M350 80H600V520H270Z'" /><text :class="i === 1 ? 'f' : 'o'" :x="i === 1 ? 142 : 455" :y="300 + fit(a[i - 1], 235, 80) * 0.35" :font-size="fit(a[i - 1], 235, 80)">{{ a[i - 1] }}</text></g>
  </g>

  <!-- Image du billet. -->
  <g v-else-if="name === 'photo'">
    <defs><clipPath id="an-photo"><rect :x="300 * (1 - s(0, 0.25))" :y="(300 - photoH / 2) + (photoH / 2) * (1 - s(0, 0.25))" :width="600 * s(0, 0.25)" :height="photoH * s(0, 0.25)" rx="26" /></clipPath></defs>
    <g clip-path="url(#an-photo)"><image :href="a[0]" x="0" :y="300 - photoH / 2" width="600" :height="photoH" preserveAspectRatio="xMidYMid slice" :transform="`translate(300 300) scale(${1.14 - 0.12 * p}) translate(-300 -300)`" /></g>
  </g>
</template>

<script setup>
import { drawingProps, useDrawing } from '~/composables/useDrawing.js'
import { lerp } from '~/utils/scene.js'

const props = defineProps(drawingProps)
const { a, s, fit, typed, beat } = useDrawing(props)

const photoH = 460
const amp = (i) => 20 + 130 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) + 24 * beat(10, i * 0.13)
</script>
