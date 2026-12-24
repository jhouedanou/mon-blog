<template>
  <!-- Téléphone : les messages arrivent un par un. -->
  <g v-if="name === 'phone'" :transform="`translate(0 ${(1 - s(0, 0.12)) * 90})`">
    <rect class="f" x="150" y="10" width="300" height="580" rx="46" />
    <rect class="b" x="168" y="28" width="264" height="544" rx="30" />
    <rect class="f" x="260" y="42" width="80" height="18" rx="9" />
    <g v-for="(t, i) in a" :key="i" :opacity="pop(i, a.length)" :transform="`translate(0 ${(1 - pop(i, a.length)) * 40})`">
      <rect :class="i === a.length - 1 ? 'h' : 's'" x="110" :y="110 + i * 140" width="380" height="112" rx="28" />
      <text :class="i === a.length - 1 ? 'o' : 'f'" x="300" :y="182 + i * 140" :font-size="fit(t, 330, 46)">{{ t }}</text>
    </g>
  </g>

  <!-- Portable : l'écran s'ouvre, le texte se tape. -->
  <g v-else-if="name === 'laptop'">
    <g :transform="`translate(0 440) scale(1 ${0.04 + 0.96 * s(0, 0.25)}) translate(0 -440)`">
      <rect class="f" x="60" y="100" width="480" height="340" rx="24" />
      <rect class="b" x="80" y="120" width="440" height="296" rx="10" />
      <text v-for="(t, i) in a" :key="i" :class="i ? 'f' : 'h'" x="300" :y="(a.length > 1 ? 240 : 290) + i * 90" :font-size="fit(t, 390, i ? 50 : 84)">{{ typed(t, 0.25 + i * 0.25, 0.5 + i * 0.25) }}</text>
    </g>
    <path class="f" d="M14 440H586L560 480Q554 490 540 490H60Q46 490 40 480Z" />
  </g>

  <!-- Montre : elle vibre, puis l'écran s'allume (ou reste noir, avec « off »). -->
  <g v-else-if="name === 'watch'" :transform="`rotate(${Math.sin(p * 50) * 3 * (1 - awake)} 300 300)`">
    <path class="s" d="M215 10H385L410 170H190ZM215 590H385L410 430H190Z" />
    <circle class="f" cx="300" cy="300" r="190" />
    <rect class="f" x="484" y="270" width="26" height="60" rx="10" />
    <circle class="h" cx="300" cy="300" r="162" :opacity="0.12 + 0.88 * awake" />
    <text class="o" x="300" y="322" :font-size="fit(a[0] || '', 260, 72)" :opacity="awake">{{ a[0] === 'off' ? '' : a[0] }}</text>
    <circle v-for="i in 2" :key="i" class="l" cx="300" cy="300" :r="205 + i * 30 * s(0.4, 0.7)" stroke-width="6" :opacity="1 - s(0.6 + i * 0.08, 0.85)" />
  </g>

  <!-- Un deuxième écran vient se mettre à côté du premier. -->
  <g v-else-if="name === 'screens'">
    <g v-for="i in 2" :key="i" :transform="`translate(${i === 1 ? 150 - 150 * s(0.2, 0.55) : 800 - 500 * s(0.2, 0.55)} 0)`">
      <rect class="f" x="8" y="160" width="284" height="210" rx="16" />
      <rect :class="i === 1 ? 'b' : 'h'" x="22" y="174" width="256" height="182" rx="6" />
      <path class="f" d="M130 370H170V430H210V450H90V430H130Z" />
      <text :class="i === 1 ? 'f' : 'o'" x="150" y="282" :font-size="fit(a[i - 1], 220, 52)">{{ a[i - 1] }}</text>
    </g>
    <rect class="h" :x="300 - 60 * s(0.6, 0.9)" y="500" :width="120 * s(0.6, 0.9)" height="16" rx="8" />
  </g>

  <!-- Téléphone pliable. -->
  <g v-else-if="name === 'fold'" :transform="`translate(${120 * (1 - s(0.2, 0.65))} 0)`">
    <rect class="f" x="60" y="60" width="240" height="420" rx="26" />
    <rect class="b" x="74" y="74" width="226" height="392" rx="14" />
    <g :transform="`translate(300 0) scale(${s(0.2, 0.65)} 1)`">
      <rect class="f" x="0" y="60" width="240" height="420" rx="26" />
      <rect class="h" x="0" y="74" width="226" height="392" rx="14" />
    </g>
    <text class="h" x="180" y="290" :font-size="fit(a[0] || '', 190, 56)">{{ a[0] }}</text>
    <text class="o" x="412" y="290" :font-size="fit(a[1] || '', 190, 56)" :opacity="s(0.6, 0.75)">{{ a[1] }}</text>
    <path class="s" d="M80 520H520V532H80Z" :opacity="s(0.6, 0.8)" />
  </g>

  <!-- L'image disparaît, le son reste. -->
  <g v-else-if="name === 'blackout'">
    <rect class="f" x="60" y="110" width="480" height="310" rx="20" />
    <rect class="h" x="78" y="128" width="444" height="274" rx="8" />
    <text class="o" x="300" y="290" :font-size="fit(a[0], 390, 100)">{{ a[0] }}</text>
    <rect class="n" x="78" y="128" width="444" height="274" rx="8" :opacity="s(0.35, 0.45)" />
    <path class="f" d="M250 420H350V470H400V490H200V470H250Z" />
    <g v-for="i in 9" :key="i"><rect class="h" :x="130 + i * 34" :y="560 - 16 - 34 * beat(9, i * 0.21)" width="18" :height="20 + 34 * beat(9, i * 0.21)" rx="9" /></g>
  </g>

  <!-- Casque audio. -->
  <g v-else-if="name === 'headphones'">
    <path class="l" d="M120 370V300A180 180 0 0 1 480 300V370" stroke-width="34" />
    <rect class="f" x="80" y="330" width="90" height="170" rx="40" />
    <rect class="f" x="430" y="330" width="90" height="170" rx="40" />
    <g v-for="i in 7" :key="i"><rect class="h" :x="186 + i * 28" :y="410 - (30 + 70 * beat(8, i * 0.17)) * s(0.1, 0.3)" width="16" :height="2 * (30 + 70 * beat(8, i * 0.17)) * s(0.1, 0.3)" rx="8" /></g>
    <text v-if="a[0]" class="f" x="300" y="580" :font-size="fit(a[0], 520, 56)">{{ a[0] }}</text>
  </g>

  <!-- L'imprimante sort sa page. -->
  <g v-else-if="name === 'printer'">
    <g :transform="`translate(0 ${-250 * (1 - s(0.15, 0.75))})`">
      <rect class="p" x="150" y="270" width="300" height="290" />
      <text class="n" x="300" y="380" :font-size="fit(a[0], 250, 80)">{{ a[0] }}</text>
      <path class="n" d="M180 420H420V432H180ZM180 456H420V468H180ZM180 492H340V504H180Z" />
    </g>
    <rect class="b" x="130" y="-20" width="340" height="200" />
    <rect class="f" x="60" y="110" width="480" height="180" rx="30" />
    <rect class="b" x="130" y="262" width="340" height="12" rx="6" />
    <circle class="h" cx="480" cy="160" r="14" :opacity="0.3 + 0.7 * beat(10)" />
  </g>

  <!-- Boîte à rythmes : les pads s'allument en cadence. -->
  <g v-else-if="name === 'pads'">
    <rect class="f" x="70" y="40" width="460" height="460" rx="34" />
    <rect v-for="i in 16" :key="i" :class="lit(i) ? 'h' : 's'" :x="98 + ((i - 1) % 4) * 104" :y="68 + Math.floor((i - 1) / 4) * 104" width="92" height="92" rx="14" />
    <text v-if="a[0]" class="f" x="300" y="575" :font-size="fit(a[0], 460, 58)">{{ a[0] }}</text>
  </g>

  <!-- Casque de réalité virtuelle, les cubes foncent sur le joueur. -->
  <g v-else-if="name === 'vr'">
    <g v-for="i in 5" :key="i" :transform="`translate(${300 + (i - 3) * 110 * near(i)} ${230 - 150 * near(i) + (i % 2) * 40}) scale(${near(i)}) rotate(${near(i) * 60 + i * 20})`">
      <rect :class="i % 2 ? 'h' : 's'" x="-50" y="-50" width="100" height="100" rx="14" />
    </g>
    <path class="l" d="M100 400Q60 330 130 300M500 400Q540 330 470 300" stroke-width="26" />
    <path class="f" d="M130 300H470Q510 300 510 340V440Q510 490 460 490H370Q340 490 325 460Q300 425 275 460Q260 490 230 490H140Q90 490 90 440V340Q90 300 130 300Z" />
    <circle v-for="x in [190, 300, 410]" :key="x" class="b" :cx="x" cy="370" r="18" />
    <text v-if="a[0]" class="f" x="300" y="570" :font-size="fit(a[0], 520, 58)">{{ a[0] }}</text>
  </g>

  <!-- Copie d'un disque vers l'autre. -->
  <g v-else-if="name === 'disk'">
    <g v-for="i in 2" :key="i" :transform="`translate(${i === 1 ? 10 : 340} 150)`">
      <rect class="f" width="250" height="330" rx="26" />
      <rect class="b" x="20" y="230" width="210" height="80" rx="10" />
      <text class="f" x="125" y="288" :font-size="fit(a[i - 1], 180, 50)">{{ a[i - 1] }}</text>
    </g>
    <rect v-for="i in 9" :key="`b${i}`" class="h" width="52" height="42" rx="8" :x="lerp(40, 370, pop(i - 1, 9)) + ((i - 1) % 3) * 70" :y="180 + Math.floor((i - 1) / 3) * 60 - Math.sin(Math.PI * pop(i - 1, 9)) * 130" />
  </g>

  <!-- Un câble annonce beaucoup, la charge s'arrête avant. -->
  <g v-else-if="name === 'cable'">
    <path class="l" d="M-20 150H240Q300 150 300 210V210" stroke-width="26" :transform="`translate(0 ${-60 * (1 - s(0, 0.2))})`" />
    <g :transform="`translate(0 ${-60 * (1 - s(0, 0.2))})`"><rect class="f" x="255" y="200" width="90" height="80" rx="14" /><rect class="s" x="274" y="280" width="52" height="34" rx="8" /></g>
    <rect class="s" x="30" y="400" width="540" height="70" rx="16" />
    <rect class="h" x="30" y="400" :width="(540 * a1 * s(0.2, 0.7)) / a0" height="70" rx="16" />
    <text class="h" x="30" y="385" font-size="64" text-anchor="start">{{ Math.round(a1 * s(0.2, 0.7)) }} W</text>
    <text class="f" x="570" y="530" font-size="44" text-anchor="end">{{ a[0] }} W</text>
  </g>
</template>

<script setup>
import { computed } from 'vue'
import { drawingProps, useDrawing } from '~/composables/useDrawing.js'
import { ease, lerp } from '~/utils/scene.js'

const props = defineProps(drawingProps)
const { a, s, pop, fit, typed, beat } = useDrawing(props)

const a0 = computed(() => props.args[0])
const a1 = computed(() => props.args[1])
const BEATS = [[1, 11], [6], [3, 11], [14, 8], [1, 16], [6, 3], [11], [14, 9]]
const lit = (i) => BEATS[Math.floor(props.p * 23.9) % 8].includes(i)
const awake = computed(() => (props.args[0] === 'off' ? 0 : s(0.35, 0.5)))
const near = (i) => 0.15 + 1.05 * ease((props.p * 3 + i * 0.2) % 1)
</script>
