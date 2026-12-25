<template>
  <!-- Calendrier : les pages tournent d'une date à l'autre. -->
  <g v-if="name === 'calendar'">
    <rect class="f" x="80" y="80" width="440" height="460" rx="36" /><path class="h" d="M116 80H484Q520 80 520 116V190H80V116Q80 80 116 80Z" />
    <rect v-for="x in [180, 390]" :key="x" class="f" :x="x" y="40" width="30" height="90" rx="15" />
    <text class="b" x="300" :y="365 + fit(day, 400, 240) * 0.35" :font-size="fit(day, 400, 240)" :transform="`translate(0 ${flip})`">{{ day }}</text>
  </g>

  <!-- Horloge. -->
  <g v-else-if="name === 'clock'">
    <circle class="f" cx="300" :cy="a[0] ? 250 : 300" r="210" />
    <g :transform="`translate(300 ${a[0] ? 250 : 300})`">
      <rect v-for="i in 12" :key="i" class="b" x="-5" y="-190" width="10" height="30" rx="5" :transform="`rotate(${i * 30})`" />
      <rect class="b" x="-9" y="-120" width="18" height="134" rx="9" :transform="`rotate(${p * 300})`" /><rect class="h" x="-6" y="-165" width="12" height="185" rx="6" :transform="`rotate(${p * 1440})`" /><circle class="h" r="16" />
    </g>
    <text v-if="a[0]" class="f" x="300" y="560" :font-size="fit(a[0], 580, 76)">{{ a[0] }}</text>
  </g>

  <!-- Verre d'eau qui se vide gorgée par gorgée. -->
  <g v-else-if="name === 'glass'">
    <path class="h" :d="`M${lerp(176, 206, 1 - level)} ${lerp(520, 170, level)}Q300 ${lerp(520, 170, level) + 16 * Math.sin(p * 30)} ${lerp(424, 394, 1 - level)} ${lerp(520, 170, level)}L392 530H208Z`" />
    <path class="l" d="M160 70L205 540H395L440 70" stroke-width="22" />
    <circle v-for="i in 4" :key="i" class="b" :cx="230 + i * 28" :cy="500 - ((p * 900 + i * 90) % (330 * level + 1))" r="8" opacity="0.6" />
  </g>

  <!-- Porte-voix : le bruit monte. -->
  <g v-else-if="name === 'megaphone'">
    <g :transform="`rotate(${Math.sin(p * 60) * 3 - 8} 200 300)`"><path class="f" d="M60 250H160L380 130V470L160 350H60Q40 350 40 330V270Q40 250 60 250Z" /><path class="f" d="M110 350H180L200 490H140Z" /></g>
    <path v-for="i in 3" :key="i" class="lh" :d="`M${400 + i * 40} ${230 - i * 42}Q${440 + i * 62} 300 ${400 + i * 40} ${370 + i * 42}`" stroke-width="20" :opacity="s(i * 0.15, 0.1 + i * 0.15) * (0.4 + 0.6 * beat(6, i * 0.2))" />
    <text v-if="a[0]" class="h" x="300" y="580" :font-size="fit(a[0], 580, 80)">{{ a[0] }}</text>
  </g>

  <!-- Avion, avec ses turbulences. -->
  <g v-else-if="name === 'plane'">
    <path class="ls" d="M20 470Q150 400 210 300T330 330T430 200T590 120" stroke-width="10" stroke-dasharray="4 26" />
    <g v-for="i in 3" :key="i" :transform="`translate(${700 - ((p * 700 + i * 260) % 860)} ${40 + i * 150})`"><path class="s" d="M0 50A26 26 0 0 1 20 4A40 40 0 0 1 92 8A24 24 0 0 1 110 50Z" /></g>
    <g :transform="`translate(${lerp(40, 460, s(0, 0.9))} ${planeY}) rotate(${-16 + Math.sin(p * 30) * 14 * (1 - s(0.6, 0.85))})`"><path class="h" d="M-110-14H70Q120-14 130 8Q120 26 70 26H-90L-130-50H-104ZM-20 26H30L-30 120H-62ZM0-14H34L-6-80H-32Z" /></g>
    <text v-if="a[0]" class="f" x="300" y="575" :font-size="fit(a[0], 580, 68)">{{ a[0] }}</text>
  </g>

  <!-- Voiture : elle roule, et elle vole si on le demande. -->
  <g v-else-if="name === 'car'">
    <path class="f" d="M0 500H600V514H0Z" /><rect v-for="i in 6" :key="i" class="s" :x="620 - ((p * 1800 + i * 120) % 740)" y="540" width="70" height="12" rx="6" />
    <g :transform="`translate(${lerp(-60, 60, s(0, 0.3))} ${a[0] === 'fly' ? -230 * s(0.35, 0.8) : 0}) rotate(${a[0] === 'fly' ? -12 * s(0.35, 0.6) : 0} 240 420)`">
      <path v-for="i in 3" v-show="a[0] === 'fly' && p > 0.35" :key="i" class="s" :d="`M${60 + i * 100} 480L${76 + i * 100} ${520 + 50 * beat(20, i * 0.3)}L${92 + i * 100} 480Z`" />
      <path class="h" d="M20 470Q10 400 70 390L150 380Q210 310 300 315Q380 320 420 380Q470 388 478 430V470Z" /><path class="b" d="M178 382Q220 335 286 335V382ZM304 335Q360 340 392 382H304Z" />
      <g v-for="x in [120, 390]" :key="x"><circle class="f" :cx="x" cy="465" r="42" /><circle class="b" :cx="x" cy="465" r="16" /></g>
    </g>
  </g>

  <!-- Métro sur son viaduc, au-dessus de la lagune. -->
  <g v-else-if="name === 'metro'">
    <path v-for="i in 3" :key="i" class="ls" :d="`M-20 ${470 + i * 34}q40-24 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0`" stroke-width="10" :transform="`translate(${(p * 160 * (i % 2 ? 1 : -1)) % 80} 0)`" />
    <path class="f" d="M-20 330H620V360H-20ZM90 360H130V500H90ZM290 360H330V500H290ZM490 360H530V500H490Z" />
    <g :transform="`translate(${lerp(-640, 30, s(0, 0.6))} 0)`">
      <g v-for="i in 3" :key="i" :transform="`translate(${(i - 1) * 182} 0)`"><path v-if="i === 3" class="h" d="M0 200H120Q176 200 176 280V320H0Z" /><rect v-else class="h" y="200" width="174" height="120" rx="10" /><rect v-for="x in [18, 68]" :key="x" class="b" :x="x" y="226" width="38" height="42" rx="6" /><rect v-if="i < 3" class="b" x="118" y="226" width="38" height="42" rx="6" /></g>
    </g>
    <text v-if="a[0]" class="f" x="300" y="130" :font-size="fit(a[0], 580, 110)">{{ a[0] }}</text>
  </g>

  <!-- Colis en route, étape après étape. -->
  <g v-else-if="name === 'parcel'">
    <path class="ls" d="M40 470H560" stroke-width="14" /><path class="lh" d="M40 470H560" stroke-width="14" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - way" />
    <g v-for="(t, i) in a" :key="i"><circle :class="way >= i / (a.length - 1) - 0.01 ? 'h' : 's'" :cx="40 + (520 * i) / (a.length - 1)" cy="470" r="22" /><text class="f" :x="40 + (520 * i) / (a.length - 1)" y="550" :text-anchor="i === 0 ? 'start' : i === a.length - 1 ? 'end' : 'middle'" :dx="i === 0 ? -30 : i === a.length - 1 ? 30 : 0" :font-size="fit(t, 580 / a.length, 44)">{{ t }}</text></g>
    <g :transform="`translate(${lerp(0, 400, way)} ${-14 * Math.abs(Math.sin(p * 26)) * (p < 0.8 ? 1 : 0)})`"><rect class="f" x="0" y="240" width="200" height="190" rx="12" /><rect class="h" x="80" y="240" width="40" height="190" /><path class="b" d="M20 390H60V400H20ZM20 408H50V416H20Z" /></g>
  </g>

  <!-- Localisation : le radar, puis l'épingle. -->
  <g v-else-if="name === 'pin'">
    <path class="ls" d="M0 160L230 220L600 120M120 600L230 220L190 0M230 220L420 420L600 400M420 420L380 600" stroke-width="16" />
    <circle v-for="i in 3" :key="i" class="lh" cx="420" cy="420" :r="30 + 150 * ((p * 3 + i / 3) % 1)" stroke-width="8" :opacity="1 - ((p * 3 + i / 3) % 1)" />
    <g :transform="`translate(420 ${420 - 420 * (1 - s(0.3, 0.55))})`"><path class="h" d="M0 0C-30-60-90-90-90-160A90 90 0 0 1 90-160C90-90 30-60 0 0Z" /><circle class="o" cy="-160" r="34" /></g>
    <text v-if="a[0]" class="f" x="20" y="560" :font-size="fit(a[0], 340, 84)" text-anchor="start" :opacity="s(0.5, 0.65)">{{ a[0] }}</text>
  </g>

  <!-- Église et sa cloche. -->
  <g v-else-if="name === 'church'">
    <path class="f" d="M210 560V250L300 150L390 250V560ZM60 560V390L210 310V560ZM540 560V390L390 310V560Z" /><path class="h" d="M290 40H310V80H345V98H310V160H290V98H255V80H290Z" />
    <g :transform="`rotate(${Math.sin(p * 34) * 26} 300 260)`"><path class="h" d="M300 260Q336 270 340 330L352 350H248L260 330Q264 270 300 260Z" /><circle class="h" cx="300" cy="360" r="12" /></g>
    <path class="b" d="M262 560V480A38 38 0 0 1 338 480V560Z" /><rect v-for="x in [120, 450]" :key="x" class="h" :x="x" y="430" width="30" height="60" rx="15" :opacity="s(0.3, 0.6)" />
  </g>

  <!-- Réunion : les têtes arrivent autour de la table. -->
  <g v-else-if="name === 'meeting'">
    <g v-for="i in 8" :key="i" :transform="`translate(${300 + Math.cos(i * 0.785) * lerp(520, 235, pop(i - 1, 8))} ${300 + Math.sin(i * 0.785) * lerp(520, 215, pop(i - 1, 8))})`"><circle :class="i === 6 ? 'h' : 'f'" r="48" /></g>
    <ellipse class="s" cx="300" cy="300" rx="165" ry="135" /><text class="f" x="300" :y="300 + fit(a[0] || '?', 260, 130) * 0.35" :font-size="fit(a[0] || '?', 260, 130)">{{ a[0] || '?' }}</text>
  </g>

  <!-- Cinéma : le faisceau éclaire l'écran. -->
  <g v-else-if="name === 'cinema'">
    <rect class="s" x="30" y="40" width="540" height="310" rx="14" /><rect class="h" x="30" y="40" width="540" height="310" rx="14" :opacity="s(0.05, 0.25)" />
    <text class="o" x="300" :y="195 + fit(a[0], 480, 110) * 0.35" :font-size="fit(a[0], 480, 110)" :opacity="s(0.2, 0.35)" :style="a[1] === 'blur' ? { filter: `blur(${16 * s(0.45, 0.6)}px)` } : undefined">{{ a[0] }}</text>
    <g v-for="r in 2" :key="r"><g v-for="i in 6" :key="i" :transform="`translate(${-40 + i * 100 + (r % 2) * 40} ${380 + r * 70})`"><circle class="f" r="34" /><rect class="f" x="-42" y="28" width="84" height="90" rx="26" /></g></g>
  </g>

  <!-- Étoiles : note sur un maximum. -->
  <g v-else-if="name === 'stars'">
    <defs><clipPath :id="starsId"><rect x="0" y="0" :width="(600 * props.args[0] * s(0.1, 0.7)) / props.args[1]" height="600" /></clipPath></defs>
    <path v-for="k in 2" :key="k" :class="k === 1 ? 's' : 'h'" :clip-path="k === 2 ? `url(#${starsId})` : undefined" :d="stars" />
    <text class="f" x="300" y="500" font-size="150">{{ a[0] }}/{{ a[1] }}</text>
  </g>

  <!-- Radar : un écho qui n'est pas ce qu'on croit. -->
  <g v-else-if="name === 'radar'">
    <circle class="f" cx="300" cy="300" r="270" /><circle v-for="r in [90, 180, 260]" :key="r" class="lb" cx="300" cy="300" :r="r" stroke-width="4" opacity="0.4" />
    <path class="h" d="M300 300L300 30A270 270 0 0 1 435 66Z" opacity="0.55" :transform="`rotate(${p * 1080} 300 300)`" />
    <circle v-for="(b, i) in [[200, 180], [390, 220], [250, 400], [420, 380], [180, 300]]" :key="i" class="h" :cx="b[0]" :cy="b[1]" r="16" :opacity="s(0.1 + i * 0.07, 0.15 + i * 0.07) * (1 - s(0.7, 0.85))" />
    <text class="b" x="300" y="345" font-size="130" :opacity="s(0.78, 0.92)">{{ a[0] || '?' }}</text>
  </g>

  <!-- Fil d'actualité qui défile, les compteurs montent. -->
  <g v-else-if="name === 'feed'">
    <defs><clipPath id="an-feed"><rect x="100" y="20" width="400" height="560" rx="40" /></clipPath></defs>
    <rect class="f" x="100" y="20" width="400" height="560" rx="40" />
    <g clip-path="url(#an-feed)"><g v-for="i in 7" :key="i" :transform="`translate(124 ${40 + (i - 1) * 230 - 900 * s(0, 0.85)})`">
      <rect class="b" width="352" height="210" rx="24" /><circle class="s" cx="44" cy="44" r="24" /><rect class="s" x="82" y="34" width="150" height="18" rx="9" />
      <text v-if="a.length" class="f" x="176" y="128" :font-size="fit(a[(i - 1) % a.length], 310, 46)">{{ a[(i - 1) % a.length] }}</text>
      <path class="h" d="M44 190C10 164 20 142 36 146Q42 148 44 154Q46 148 52 146C68 142 78 164 44 190Z" /><rect class="h" x="84" y="160" :width="60 + 180 * p" height="18" rx="9" />
    </g></g>
  </g>

  <!-- L'ampoule s'éteint. -->
  <g v-else-if="name === 'bulb'">
    <g :opacity="glow"><rect v-for="i in 8" :key="i" class="h" x="292" y="0" width="16" height="50" rx="8" :transform="`rotate(${i * 45} 300 250)`" /></g>
    <path class="s" d="M300 90A150 150 0 0 0 215 364Q240 390 240 420H360Q360 390 385 364A150 150 0 0 0 300 90Z" /><path class="h" d="M300 90A150 150 0 0 0 215 364Q240 390 240 420H360Q360 390 385 364A150 150 0 0 0 300 90Z" :opacity="glow" />
    <path class="f" d="M240 434H360V462H240ZM246 474H354V500H246ZM262 512H338L322 540H278Z" />
  </g>

  <!-- Basket : la balle tourne autour du cercle, puis sort. -->
  <g v-else-if="name === 'basket'">
    <rect class="f" x="400" y="60" width="26" height="500" /><rect class="s" x="370" y="70" width="30" height="190" rx="6" /><path class="lh" d="M220 230H370" stroke-width="16" /><path class="ls" d="M228 240L250 350M360 240L340 350M260 240L300 350M300 240L262 350M330 240L290 350M250 350H340" stroke-width="7" />
    <g :transform="`translate(${ball[0]} ${ball[1]}) rotate(${p * 700})`"><circle class="h" r="52" /><path class="lo" d="M-52 0H52M0-52V52M-36-38Q0 0-36 38M36-38Q0 0 36 38" stroke-width="6" /></g>
    <path class="f" d="M0 560H600V574H0Z" /><text v-if="a[0]" class="f" x="190" y="90" :font-size="fit(a[0], 340, 84)">{{ a[0] }}</text>
  </g>

  <!-- Fleur qui s'ouvre. -->
  <g v-else-if="name === 'flower'">
    <path class="l" d="M300 570V270" stroke-width="20" pathLength="1" stroke-dasharray="1" :stroke-dashoffset="1 - s(0, 0.35)" /><path class="f" d="M300 470Q400 460 420 380Q320 380 300 470ZM300 510Q200 500 180 420Q280 420 300 510Z" :opacity="s(0.25, 0.4)" />
    <g :transform="`translate(300 230) scale(${s(0.3, 0.7)}) rotate(${60 * s(0.3, 0.9)})`"><ellipse v-for="i in 7" :key="i" class="h" cy="-100" rx="50" ry="84" :transform="`rotate(${i * 51.4})`" /><circle class="s" r="54" /></g>
  </g>

  <!-- La veste se retourne. -->
  <g v-else-if="name === 'jacket'">
    <g :transform="`translate(300 0) scale(${Math.cos(Math.PI * s(0.3, 0.65))} 1) translate(-300 0)`">
      <path :class="s(0.3, 0.65) > 0.5 ? 'h' : 'f'" d="M220 90L300 150L380 90L480 140L560 380L480 410L430 290V540H170V290L120 410L40 380L120 140Z" /><path class="lb" d="M300 150V540M200 430H250M350 430H400" stroke-width="10" />
    </g>
    <text v-if="a[0]" class="f" x="300" y="40" :font-size="fit(a[0], 560, 50)">{{ a[0] }}</text>
  </g>

  <!-- Manchot de Linux, avec ou sans barbe. -->
  <g v-else-if="name === 'penguin'" :transform="`rotate(${Math.sin(p * 26) * 5} 300 560)`">
    <path class="f" d="M300 40Q420 40 420 190Q500 300 480 440Q470 550 300 550Q130 550 120 440Q100 300 180 190Q180 40 300 40Z" /><path class="b" d="M300 230Q420 240 410 400Q400 520 300 520Q200 520 190 400Q180 240 300 230Z" />
    <circle class="b" cx="256" cy="150" r="30" /><circle class="b" cx="344" cy="150" r="30" /><circle class="f" :cx="262 + 6 * Math.sin(p * 20)" cy="152" r="12" /><circle class="f" :cx="338 + 6 * Math.sin(p * 20)" cy="152" r="12" />
    <path v-if="a[0] === 'beard'" class="s" d="M215 200Q300 250 385 200Q380 340 300 370Q220 340 215 200Z" :transform="`translate(300 200) scale(${s(0.2, 0.45) * (1 - s(0.65, 0.85))}) translate(-300 -200)`" /><path class="h" d="M250 190Q300 160 350 190Q300 240 250 190Z" /><path class="h" d="M150 560Q170 510 240 540L250 570H150ZM450 560Q430 510 360 540L350 570H450Z" />
  </g>
</template>

<script setup>
import { computed } from 'vue'
import { drawingProps, useDrawing } from '~/composables/useDrawing.js'
import { lerp, segment } from '~/utils/scene.js'

const props = defineProps(drawingProps)
const { a, s, pop, fit, beat } = useDrawing(props)

// Un masque par dessin : deux notes dans le même billet ne se partagent pas le leur.
const starsId = `an-stars-${Math.random().toString(36).slice(2, 8)}`

// Dates : on tourne les pages une par une, ou toutes les années en 24 pages au plus.
const turned = computed(() => segment(props.p, 0.12, 0.75))
const day = computed(() => Math.round(lerp(Number(props.args[0]), Number(props.args[1]), turned.value)))
const flip = computed(() => {
  const x = lerp(Number(props.args[0]), Number(props.args[1]), turned.value)
  return (x - day.value) * -40
})
const level = computed(() => 1 - 0.72 * (s(0.15, 0.25) + s(0.4, 0.5) + s(0.65, 0.75)) / 3)
const planeY = computed(() => lerp(450, 150, s(0, 0.9)) + Math.sin(props.p * 24) * 46 * (1 - s(0.55, 0.85)))
const way = computed(() => s(0.05, 0.8))
const glow = computed(() => {
  if (props.p < 0.4) return 1
  if (props.p < 0.6) return beat(25) > 0.5 ? 0.9 : 0.15
  return 0
})
const ball = computed(() => {
  const t = segment(props.p, 0.05, 0.5)
  if (t < 1) return [lerp(20, 250, t), 500 - Math.sin(t * Math.PI * 0.8) * 420]
  const r = segment(props.p, 0.5, 0.7)
  if (r < 1) return [295 + Math.cos(Math.PI + r * 12) * 48, 178]
  const f = segment(props.p, 0.7, 0.95)
  return [lerp(330, 150, f), 178 + 330 * f * f]
})
const stars = Array.from({ length: 5 }, (_, k) => Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 23 : 54
  return `${i ? 'L' : 'M'}${(60 + k * 120 + Math.sin((i * Math.PI) / 5) * r).toFixed(1)} ${(220 - Math.cos((i * Math.PI) / 5) * r).toFixed(1)}`
}).join('') + 'Z').join('')
</script>
