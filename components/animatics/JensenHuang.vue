<template>
  <div>
    <!-- La veste attend sur son poteau du 12 au 23 novembre. -->
    <AnimaticScene :steps="t.return" tone="creme" v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <rect x="396" y="60" width="26" height="520" rx="8" fill="var(--hi)" />
        <rect x="330" y="112" width="158" height="16" rx="8" fill="var(--hi)" />
        <g :transform="`translate(${lerp(0, 330, ease(segment(p, 0.62, 0.74)))} ${-60 * Math.sin(segment(p, 0.62, 0.74) * Math.PI)}) rotate(${p < 0.62 ? Math.sin(p * 40) * 4 : 0} 409 120)`" :opacity="1 - segment(p, 0.7, 0.74)">
          <path d="M409 122l-46 14-42 34-26 132 44 12 14-64v150h112V250l14 64 44-12-26-132-42-34z" fill="var(--fg)" />
          <path d="M409 122l-30 12 30 60 30-60z" fill="var(--bg)" />
          <path d="M409 194v206" stroke="var(--bg)" stroke-width="6" />
          <path d="M366 320h26M426 320h26" stroke="var(--bg)" stroke-width="6" stroke-linecap="round" />
        </g>
        <rect x="30" y="190" width="230" height="240" rx="18" fill="var(--fg)" />
        <text x="145" y="246" text-anchor="middle" fill="var(--bg)" font-size="32" font-weight="700">{{ t.month }}</text>
        <text x="145" y="385" text-anchor="middle" fill="var(--bg)" font-size="140" font-weight="900" letter-spacing="-6">{{ day(p) }}</text>
      </svg>
    </AnimaticScene>

    <!-- La pile de pièces descend jusqu'à la dernière. -->
    <AnimaticScene :steps="t.pay" extra="1 $" tone="marine" flip v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <g v-for="i in 13" :key="i" :transform="`translate(${segment(p, 0.3 - i * 0.02, 0.38 - i * 0.02) * (i % 2 ? 420 : -420)} ${segment(p, 0.3 - i * 0.02, 0.38 - i * 0.02) * -90})`" :opacity="1 - segment(p, 0.34 - i * 0.02, 0.38 - i * 0.02)">
          <ellipse cx="300" :cy="478 - i * 30" rx="150" ry="42" fill="var(--copper)" />
          <ellipse cx="300" :cy="466 - i * 30" rx="150" ry="42" fill="var(--hi)" />
        </g>
        <g :transform="`translate(300 ${lerp(478, 300, ease(segment(p, 0.36, 0.5)))}) scale(1 ${lerp(0.28, 1, ease(segment(p, 0.36, 0.5)))})`">
          <circle r="150" fill="var(--hi)" />
          <circle r="122" fill="none" stroke="var(--copper)" stroke-width="8" />
          <text y="42" text-anchor="middle" fill="var(--night)" font-size="120" font-weight="900" :opacity="segment(p, 0.42, 0.5)">1 $</text>
        </g>
      </svg>
    </AnimaticScene>

    <!-- Les noms arrivent un par un, le projet en grand. -->
    <SceneStage class="makers" tone="cuivre" :label="`${t.makersTitle} : ${t.makers.map((m) => m.join(', ')).join(' ; ')}.`">
      <div class="makers__frame">
        <p class="makers__title">{{ t.makersTitle }}</p>
        <div v-for="(maker, i) in t.makers" :key="maker[1]" class="makers__row" :style="{ '--i': i, '--dir': i % 2 ? 1 : -1 }"><b>{{ maker[1] }}</b><span>{{ maker[0] }}</span></div>
      </div>
    </SceneStage>

    <!-- Les micros rétrécissent, les projets poussent. -->
    <AnimaticScene :steps="t.less" tone="peche" flip v-slot="{ p }">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <g v-for="i in 4" :key="i" :transform="`translate(${60 + (i - 1) * 160} 580) scale(1 ${1 - ease(segment(p, 0.3 + i * 0.03, 0.5 + i * 0.03))})`">
          <rect x="-7" y="-150" width="14" height="150" fill="var(--fg)" />
          <rect x="-30" y="-8" width="60" height="8" fill="var(--fg)" />
          <rect x="-22" y="-230" width="44" height="90" rx="22" fill="var(--fg)" />
        </g>
        <rect v-for="(b, i) in BUILDINGS" :key="`b${i}`" :x="b.x" :width="b.w" :height="b.h * ease(segment(p, 0.6 + i * 0.04, 0.8 + i * 0.03))" :y="580 - b.h * ease(segment(p, 0.6 + i * 0.04, 0.8 + i * 0.03))" rx="10" :fill="i % 2 ? 'var(--rust)' : 'var(--hi)'" />
      </svg>
    </AnimaticScene>
  </div>
</template>

<script setup>
import AnimaticScene from '~/components/animatics/AnimaticScene.vue'
import SceneStage from '~/components/SceneStage.vue'
import { useSceneText } from '~/composables/useSceneText.js'
import { JENSEN_HUANG } from '~/data/animatics/jensen-huang.js'
import { ease, lerp, segment } from '~/utils/scene.js'

const t = useSceneText(JENSEN_HUANG)

// Le calendrier suit les phrases : 12 d'abord, 17 ensuite, 23 à la troisième.
function day(p) {
  if (p < 0.5) return Math.round(lerp(12, 17, segment(p, 0.21, 0.29)))
  return Math.round(lerp(17, 23, segment(p, 0.46, 0.54)))
}

const BUILDINGS = [{ x: 20, w: 100, h: 300 }, { x: 135, w: 100, h: 430 }, { x: 250, w: 100, h: 360 }, { x: 365, w: 100, h: 520 }, { x: 480, w: 100, h: 460 }]
</script>

<style lang="scss" scoped>
.makers {
  --length: 380vh;
  font-family: var(--font-sans);
}

.makers__frame {
  position: absolute;
  inset: clamp(4.5rem, 11vh, 7rem) clamp(1.25rem, 6vw, 6rem) clamp(1.5rem, 5vh, 3rem);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.makers__title {
  margin: 0;
  max-width: 24ch;
  font-size: clamp(1.1rem, 2.2vw, 2rem);
  font-weight: 700;
  line-height: 1.15;
}

.makers__row {
  --in: clamp(0, calc(var(--p) * 8.2 - var(--i)), 1);
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 0.9rem;
  line-height: 1.02;
  opacity: var(--in);
  transform: translateX(calc((1 - var(--in)) * var(--dir) * 30vw));

  b {
    font-size: clamp(1.7rem, min(6.4vw, 8.4vh), 5.2rem);
    font-weight: 900;
    letter-spacing: -0.04em;
  }

  span {
    font-size: clamp(1rem, min(1.8vw, 2.6vh), 1.6rem);
    font-weight: 700;
  }
}
</style>
