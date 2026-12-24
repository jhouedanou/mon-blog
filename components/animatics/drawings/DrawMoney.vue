<template>
  <!-- Cadenas qui se ferme, ou qui s'ouvre. -->
  <g v-if="name === 'lock'">
    <path class="l" d="M190 290V200A110 110 0 0 1 410 200V290" stroke-width="44" :transform="a[0] === 'open' ? `rotate(${28 * s(0.35, 0.6)} 410 290) translate(0 ${-30 * s(0.35, 0.6)})` : `translate(0 ${-60 * (1 - s(0.35, 0.55))})`" />
    <rect class="h" x="110" y="280" width="380" height="280" rx="40" />
    <circle class="o" cx="300" cy="400" r="34" /><rect class="o" x="284" y="410" width="32" height="80" rx="14" />
  </g>

  <!-- Hameçonnage : le crochet emporte le mot de passe. -->
  <g v-else-if="name === 'hook'">
    <g :transform="`translate(0 ${-150 * s(0.55, 0.9)})`">
      <rect class="f" x="60" y="380" width="480" height="110" rx="24" />
      <circle v-for="i in 7" :key="i" class="b" :cx="100 + i * 50" cy="435" r="14" :opacity="props.p > 0.05 + i * 0.04 ? 1 : 0" />
      <path class="lh" d="M300-400V330Q300 420 240 420Q190 420 190 360L170 390M190 360L215 385" stroke-width="20" :transform="`translate(110 ${-300 * (1 - s(0.2, 0.5))})`" />
    </g>
    <text v-if="a[0]" class="f" x="300" y="585" :font-size="fit(a[0], 580, 52)">{{ a[0] }}</text>
  </g>

  <!-- Le bouclier arrête les attaques. -->
  <g v-else-if="name === 'shield'">
    <path class="h" d="M300 70L500 140V310Q500 460 300 540Q100 460 100 310V140Z" :transform="`translate(300 300) scale(${0.7 + 0.3 * s(0, 0.3)}) translate(-300 -300)`" />
    <path class="lo" d="M210 300L280 370L400 230" stroke-width="40" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - s(0.5, 0.75)" :opacity="s(0.48, 0.52)" />
    <g v-for="i in 6" :key="i" :transform="`rotate(${i * 60 + 15} 300 300) translate(0 ${hit(i)})`"><path class="f" d="M300 90L282 50H318ZM294 0H306V55H294Z" /></g>
  </g>

  <!-- Les robots avancent, la porte se ferme. -->
  <g v-else-if="name === 'bots'">
    <g v-for="i in 9" :key="i" :transform="`translate(${botX(i)} ${130 + ((i - 1) % 3) * 150 + 8 * Math.sin(p * 40 + i)})`">
      <rect class="f" width="84" height="76" rx="18" /><circle class="b" cx="28" cy="36" r="9" /><circle class="b" cx="56" cy="36" r="9" /><path class="f" d="M38-22H46V4H38ZM14 76H30V96H14ZM54 76H70V96H54Z" />
    </g>
    <rect class="h" x="400" :y="lerp(-560, 60, s(0.4, 0.6))" width="40" height="490" rx="14" />
    <text v-if="a[0]" class="h" x="525" y="330" :font-size="fit(a[0], 140, 80)" :opacity="s(0.6, 0.7)">{{ a[0] }}</text>
  </g>

  <!-- Serveur : full se remplit, sinon les voyants passent au vert. -->
  <g v-else-if="name === 'server'">
    <g v-for="i in 4" :key="i">
      <rect class="f" x="60" :y="-60 + i * 116" width="480" height="98" rx="18" />
      <rect class="s" x="210" :y="-26 + i * 116" width="300" height="30" rx="15" />
      <rect class="h" x="210" :y="-26 + i * 116" :width="300 * (a[0] === 'full' ? s(0.05 + (4 - i) * 0.12, 0.4 + (4 - i) * 0.12) : 1 - 0.75 * s(0.1 + i * 0.1, 0.4 + i * 0.1))" height="30" rx="15" />
      <circle v-for="k in 3" :key="k" :class="beat(12, i * 0.3 + k * 0.2) > 0.4 ? 'h' : 's'" :cx="70 + k * 32" :cy="-11 + i * 116" r="9" />
    </g>
    <text v-if="a[1]" class="f" x="300" y="580" :font-size="fit(a[1], 560, 68)">{{ a[1] }}</text>
  </g>

  <!-- Carte bancaire : refusée ou sans contact. -->
  <g v-else-if="name === 'card'">
    <g :transform="`translate(${a[1] === 'no' ? Math.sin(p * 70) * 10 * s(0.3, 0.35) * (1 - s(0.5, 0.6)) : 0} ${200 * (1 - s(0, 0.2))}) rotate(-8 300 300)`">
      <rect class="f" x="50" y="150" width="500" height="310" rx="34" />
      <rect class="h" x="94" y="240" width="80" height="62" rx="12" />
      <text class="b" x="506" y="230" :font-size="fit(a[0], 300, 64)" text-anchor="end">{{ a[0] }}</text>
      <path class="b" d="M94 380H220V398H94ZM250 380H376V398H250Z" />
    </g>
    <g v-if="a[1] === 'no'" :transform="`translate(470 450) scale(${s(0.45, 0.6)})`"><circle class="h" r="90" /><path class="lo" d="M-36-36L36 36M36-36L-36 36" stroke-width="24" /></g>
    <g v-else><path v-for="i in 3" :key="i" class="lh" :d="`M${400 + i * 44} ${110 - i * 22}A${70 + i * 40} ${70 + i * 40} 0 0 1 ${480 + i * 44} ${190 + i * 20}`" stroke-width="16" :opacity="s(0.3 + i * 0.12, 0.4 + i * 0.12)" /></g>
  </g>

  <!-- Envoi d'argent d'un compte à l'autre. -->
  <g v-else-if="name === 'transfer'">
    <g v-for="i in 2" :key="i" :transform="`translate(${i === 1 ? 0 : 380} 130)`">
      <rect class="f" width="220" height="390" rx="34" /><rect class="b" x="14" y="14" width="192" height="362" rx="22" />
      <text class="f" x="110" y="205" :font-size="fit(a[i - 1], 172, 44)">{{ a[i - 1] }}</text>
    </g>
    <path class="ls" d="M110 120Q300-40 490 120" stroke-width="10" stroke-dasharray="4 26" />
    <g :transform="`translate(${lerp(110, 490, s(0.2, 0.65))} ${120 - Math.sin(Math.PI * s(0.2, 0.65)) * 80})`"><circle class="h" r="48" /><text class="o" y="17" :font-size="fit(a[2] || '→', 80, 48)">{{ a[2] || '→' }}</text></g>
    <path class="lh" d="M452 430L482 460L532 400" stroke-width="18" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - s(0.65, 0.8)" :opacity="s(0.64, 0.67)" />
  </g>

  <!-- Pile de pièces. -->
  <g v-else-if="name === 'coins'">
    <g v-for="i in 9" :key="i" :opacity="pop(i - 1, 9)" :transform="`translate(${Math.sin(i * 2.3) * 12} ${-300 * (1 - pop(i - 1, 9))})`">
      <path class="s" :d="`M160 ${548 - i * 34}V${566 - i * 34}A140 38 0 0 0 440 ${566 - i * 34}V${548 - i * 34}Z`" /><ellipse class="h" cx="300" :cy="548 - i * 34" rx="140" ry="38" />
    </g>
    <text v-if="a[0]" class="f" x="300" y="130" :font-size="fit(a[0], 580, 110)">{{ a[0] }}</text>
  </g>

  <!-- Étiquette de prix, l'ancien prix barré. -->
  <g v-else-if="name === 'tag'">
    <g :transform="`rotate(${Math.sin(p * 18) * 7 * (1 - p)} 300 40)`">
      <path class="l" d="M300-40V110" stroke-width="10" />
      <path class="h" d="M300 90L500 220V500Q500 530 470 530H130Q100 530 100 500V220Z" /><circle class="b" cx="300" cy="170" r="22" />
      <text class="o" x="300" :y="(a[1] ? 420 : 370) + fit(a[0], 350, 120) * 0.35" :font-size="fit(a[0], 350, 120)">{{ a[0] }}</text>
      <g v-if="a[1]"><text class="o" x="300" y="290" :font-size="fit(a[1], 260, 56)">{{ a[1] }}</text><rect class="o" x="180" y="266" :width="240 * s(0.3, 0.5)" height="10" rx="5" /></g>
    </g>
  </g>

  <!-- Le solde se cache. -->
  <g v-else-if="name === 'mask'">
    <rect class="f" x="0" y="170" width="600" height="270" rx="40" />
    <g v-for="i in 6" :key="i">
      <rect class="s" :x="22 + i * 74" y="300" width="50" height="76" rx="12" :opacity="1 - s(0.25 + i * 0.06, 0.32 + i * 0.06)" />
      <circle class="h" :cx="47 + i * 74" cy="338" r="22" :opacity="s(0.25 + i * 0.06, 0.32 + i * 0.06)" />
    </g>
    <text class="b" x="50" y="250" :font-size="fit(a[0] || '', 440, 48)" text-anchor="start">{{ a[0] }}</text>
    <path class="lh" d="M300 540Q360 480 420 540Q360 600 300 540" stroke-width="12" transform="translate(-60 -10)" /><path class="lh" d="M250 570L350 490" stroke-width="14" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - s(0.25, 0.4)" :opacity="s(0.24, 0.27)" />
  </g>

  <!-- Distributeur en panne. -->
  <g v-else-if="name === 'atm'">
    <rect class="f" x="90" y="30" width="420" height="540" rx="30" /><rect class="b" x="130" y="74" width="340" height="210" rx="14" />
    <text class="h" x="300" y="205" font-size="100" :opacity="props.p < 0.4 ? 0 : beat(8) > 0.25 || props.p > 0.85 ? 1 : 0.25">×</text>
    <rect class="s" x="150" y="330" width="300" height="24" rx="12" /><rect class="h" x="210" :y="lerp(440, 352, s(0.05, 0.3))" width="180" height="110" rx="14" />
    <rect class="f" x="140" y="318" width="320" height="14" />
    <rect class="s" x="150" y="480" width="300" height="40" rx="12" />
  </g>

  <!-- Wi-Fi : coupé, ou protégé par un mot de passe. -->
  <g v-else-if="name === 'wifi'">
    <circle class="h" cx="300" cy="440" r="34" />
    <path v-for="i in 3" :key="i" class="lh" :d="`M${300 - i * 80} ${440 - i * 80}A${i * 113} ${i * 113} 0 0 1 ${300 + i * 80} ${440 - i * 80}`" stroke-width="38" :opacity="a[0] === 'cut' ? 1 - 0.8 * s(0.6 - i * 0.12, 0.7 - i * 0.12) : 0.2 + 0.8 * s(i * 0.15, 0.1 + i * 0.15)" />
    <path v-if="a[0] === 'cut'" class="l" d="M90 90L510 510" stroke-width="34" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - s(0.55, 0.75)" :opacity="s(0.54, 0.57)" />
    <text v-else-if="a[0]" class="f" x="300" y="570" :font-size="fit(a[0], 580, 64)">{{ typed(a[0], 0.4, 0.75) }}</text>
  </g>

  <!-- Balance entre deux choix. -->
  <g v-else-if="name === 'scale'">
    <path class="f" d="M288 120H312V510H400V540H200V510H288Z" />
    <g :transform="`rotate(${tilt} 300 130)`"><rect class="f" x="60" y="120" width="480" height="20" rx="10" /></g>
    <g v-for="i in 2" :key="i" :transform="`translate(${i === 1 ? 80 : 520} ${130 + (i === 1 ? -1 : 1) * tilt * 3.8})`">
      <path class="l" d="M0 0L-80 170M0 0L80 170" stroke-width="7" /><path :class="i === 1 ? 's' : 'h'" d="M-100 170H100Q90 250 0 250Q-90 250-100 170Z" />
      <text class="f" y="150" :font-size="fit(a[i - 1], 150, 44)">{{ a[i - 1] }}</text>
    </g>
  </g>

  <!-- Maison qui se construit. -->
  <g v-else-if="name === 'house'">
    <rect class="f" x="120" :y="lerp(540, 280, s(0.05, 0.35))" width="360" :height="260 * s(0.05, 0.35)" />
    <path class="h" d="M70 290L300 90L530 290Z" :transform="`translate(0 ${-300 * (1 - s(0.3, 0.55))})`" :opacity="s(0.3, 0.4)" />
    <rect class="b" x="260" y="400" width="80" :height="140" :opacity="s(0.5, 0.6)" /><rect class="h" x="160" y="340" width="70" height="70" :opacity="s(0.55, 0.65)" /><rect class="h" x="370" y="340" width="70" height="70" :opacity="s(0.6, 0.7)" />
    <text v-if="a[0]" class="o" x="300" y="240" :font-size="fit(a[0], 170, 64)" :opacity="s(0.6, 0.75)">{{ a[0] }}</text>
    <path class="f" d="M30 540H570V554H30Z" />
  </g>
</template>

<script setup>
import { computed } from 'vue'
import { drawingProps, useDrawing } from '~/composables/useDrawing.js'
import { lerp, segment } from '~/utils/scene.js'

const props = defineProps(drawingProps)
const { a, s, pop, fit, typed, beat } = useDrawing(props)

const tilt = computed(() => Math.sin(props.p * 14) * 14 * (1 - s(0.3, 0.7)) + 13 * s(0.4, 0.75))
/** Une flèche arrive, puis rebondit. */
const hit = (i) => {
  const t = segment(props.p, 0.08 * i, 0.08 * i + 0.4)
  return t < 0.5 ? lerp(-300, -62, t * 2) : lerp(-62, -300, (t - 0.5) * 2)
}
const botX = (i) => {
  const x = -330 + ((i * 97) % 330) + props.p * 720
  // Passé la porte avant sa fermeture, ou bloqué devant.
  return i < 4 ? x + 150 : Math.min(x, 300 - Math.floor((i - 4) / 3) * 104)
}
</script>
