<template>
  <SceneStage class="wrapped" :class="`wrapped--${scene}`" :label="t.alt[scene]" :tone="TONES[scene]" @progress="draw">
    <div class="wrapped__frame">
      <template v-if="scene === 'months'">
        <div class="months__name">{{ t.monthNames[month] }}</div>
        <div class="months__total"><b>{{ total }}</b> {{ t.posts }}</div>
        <div class="months__record">{{ t.recordMonth }}</div>
        <div class="months__bars">
          <div v-for="(n, i) in data.months" :key="i" class="months__col" :class="{ 'is-record': n === max }" :style="{ '--i': i, '--h': n / max }">
            <span class="months__plot">
              <span class="months__bar"></span>
              <span class="months__count">{{ n }}</span>
            </span>
            <span class="months__letter">{{ t.monthLetters?.[i] || t.monthNames[i][0] }}</span>
          </div>
        </div>
      </template>

      <template v-else-if="scene === 'tags'">
        <div class="tags__title">{{ t.tags }}</div>
        <div v-for="(tag, i) in data.tags" :key="tag.fr" class="tags__row" :style="{ '--i': i, '--dir': i % 2 ? 1 : -1, '--size': tag.count / data.tags[0].count }">
          <span class="tags__line"><span v-for="n in 9" :key="n" :class="{ 'is-main': n === 5 }">{{ tag[lang] }}<sup v-if="n === 5">{{ tag.count }}</sup></span></span>
        </div>
      </template>

      <template v-else-if="scene === 'record'">
        <div class="record__text record__text--a"><span>{{ t.sideA.date }}</span><b>{{ t.sideA.word }}</b></div>
        <div class="record__text record__text--b"><span>{{ t.sideB.date }}</span><b>{{ t.sideB.word }}</b></div>
        <div class="record__disc">
          <div v-for="side in ['A', 'B']" :key="side" class="record__side" :class="`record__side--${side.toLowerCase()}`">
            <div class="record__spin">
              <div class="record__label"><span>Omarchy</span><i></i><span>{{ t.side }} {{ side }}</span></div>
            </div>
          </div>
        </div>
      </template>

      <template v-else>
        <div class="words__digits">
          <template v-for="(d, i) in digits" :key="i">
            <span class="words__digit"><span class="words__reel" :ref="(el) => (reels[i] = el)" :style="{ transform: `translateY(${-d}em)` }"><span v-for="n in 11" :key="n">{{ (n - 1) % 10 }}</span></span></span>
            <span v-if="i === 1" class="words__sep">{{ lang === 'fr' ? '' : ',' }}</span>
          </template>
        </div>
        <div class="words__label">{{ t.words }}</div>
        <div class="words__time">
          <svg viewBox="-50 -50 100 100" aria-hidden="true">
            <circle r="46" fill="none" stroke="currentColor" stroke-width="5" />
            <line class="words__hour" y2="-22" stroke="currentColor" stroke-width="7" stroke-linecap="round" />
            <line class="words__minute" y2="-34" stroke="currentColor" stroke-width="5" stroke-linecap="round" />
          </svg>
          <div><b>{{ t.time }}</b><span>{{ t.reading }}</span></div>
        </div>
      </template>
    </div>
  </SceneStage>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SceneStage from '~/components/SceneStage.vue'
import { WRAPPED_2026 as data, WRAPPED_TEXT } from '~/data/wrapped-2026.js'
import { clamp01 } from '~/utils/scene.js'

const props = defineProps({
  /** months | tags | record | words */
  scene: { type: String, required: true },
})

// Couleurs : voir SceneStage.vue.
const TONES = { months: 'marine', tags: 'creme', record: 'cuivre', words: 'peche' }

const { locale } = useI18n()
const lang = computed(() => (WRAPPED_TEXT[locale.value] ? locale.value : 'fr'))
const t = computed(() => WRAPPED_TEXT[lang.value])

const max = Math.max(...data.months)
const digits = String(data.words).split('').map(Number)
const reels = []

const month = ref(data.months.indexOf(max))
const total = ref(data.months.reduce((a, b) => a + b, 0))

function draw(p) {
  if (props.scene === 'months') {
    // Douze mois, puis retour sur le mois record.
    const step = p * 13
    const current = Math.min(11, Math.floor(step))
    month.value = step >= 12.4 ? data.months.indexOf(max) : current
    total.value = data.months.slice(0, current + 1).reduce((a, b) => a + b, 0)
  }
  if (props.scene === 'words') {
    // Compteur kilométrique : une roue ne tourne que quand la précédente passe de 9 à 0.
    const value = data.words * (1 - (1 - p) ** 3)
    digits.forEach((_, i) => {
      const unit = 10 ** (digits.length - 1 - i)
      const digit = Math.floor(value / unit) % 10
      const rest = (value % unit) / unit
      const roll = unit === 1 ? value % 1 : clamp01((rest - 0.9) * 10)
      if (reels[i]) reels[i].style.transform = `translateY(${-(p === 1 ? digits[i] : digit + roll)}em)`
    })
  }
}
</script>

<style lang="scss" scoped>
.wrapped {
  margin-block: 3.5rem;
  font-family: var(--font-sans);
  font-weight: 900;
  line-height: 1;

  &--record { --length: 300vh; }
}

.wrapped__frame {
  position: absolute;
  inset: clamp(4.5rem, 11vh, 7rem) clamp(1.25rem, 6vw, 6rem) clamp(1.5rem, 6vh, 4rem);
}

/* Mois : le nom défile en grand, les barres montent une à une. */
.months__name {
  font-size: clamp(3.2rem, min(18vw, 26vh), 15rem);
  letter-spacing: -0.05em;
  margin-left: -0.05em;
  white-space: nowrap;
}

.months__total {
  margin-top: 0.6em;
  font-size: clamp(1.4rem, 3vw, 2.6rem);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.months__record {
  margin-top: 0.4em;
  font-size: clamp(1.1rem, 2vw, 1.8rem);
  font-weight: 700;
  color: var(--hi);
  opacity: clamp(0, calc(var(--p) * 13 - 12.2), 1);
}

.months__bars {
  position: absolute;
  inset: auto 0 0;
  height: 48%;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: clamp(4px, 1.2vw, 18px);
}

.months__col {
  --b: clamp(0, calc(var(--p) * 13 - var(--i)), 1);
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  text-align: center;
  font-size: clamp(0.9rem, 1.7vw, 1.6rem);
  font-weight: 800;
}

/* La marge du haut est réservée au chiffre : les barres gardent l'échelle. */
.months__plot {
  position: relative;
  margin-top: 1.6em;
}

.months__bar {
  position: absolute;
  inset: auto 0 0;
  height: calc(var(--h) * 100%);
  min-height: 3px;
  border-radius: 8px 8px 0 0;
  background: var(--fg);
  transform: scaleY(var(--b));
  transform-origin: bottom;
}

.months__count {
  position: absolute;
  inset-inline: 0;
  bottom: calc(var(--h) * var(--b) * 100% + 0.4em);
  opacity: var(--b);
}

.months__letter {
  margin-top: 0.6em;
}

.is-record .months__bar {
  background: color-mix(in srgb, var(--hi) calc(clamp(0, var(--p) * 13 - 12, 1) * 100%), var(--fg));
}

/* Tags : cinq lignes de texte qui glissent en sens opposés. */
.wrapped--tags .wrapped__frame {
  inset-inline: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.tags__title {
  padding-inline: clamp(1.25rem, 6vw, 6rem);
  font-size: clamp(1.4rem, 3vw, 2.6rem);
}

.tags__row {
  display: flex;
  justify-content: center;
  font-size: calc(clamp(3.6rem, min(15vw, 15.5vh), 12rem) * var(--size));
  letter-spacing: -0.05em;
  white-space: nowrap;
}

.tags__line {
  flex: none;
  display: flex;
  gap: 0.28em;
  transform: translateX(calc((1 - var(--p)) * var(--dir) * 70vw));

  > span {
    color: transparent;
    -webkit-text-stroke: 2px color-mix(in srgb, var(--fg) 38%, transparent);
  }

  > .is-main {
    color: var(--fg);
    -webkit-text-stroke: 0;
  }

  sup {
    margin-left: 0.15em;
    font-size: 0.36em;
    letter-spacing: 0;
    vertical-align: super;
    line-height: 0;
  }
}

/* Vinyle : il tourne, se retourne, et la face B donne la suite. */
.wrapped--record {
  --turn: clamp(0, calc((var(--p) - 0.4) * 4), 1);
}

.record__disc {
  position: absolute;
  top: 50%;
  right: 0;
  width: min(56vw, 82vh);
  aspect-ratio: 1;
  transform: translateY(-50%) perspective(1600px) rotateY(calc(var(--turn) * 180deg));
  transform-style: preserve-3d;
}

.record__side {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;

  &--b { transform: rotateY(180deg); }
}

.record__spin {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background:
    conic-gradient(from 20deg, transparent 0 8%, rgb(255 255 255 / 16%) 13%, transparent 19% 55%, rgb(255 255 255 / 12%) 62%, transparent 69%),
    repeating-radial-gradient(circle, var(--night) 0 5px, var(--marine) 6px 7px);
}

.record__label {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.55em;
  width: 38%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--peach);
  color: var(--fg);
  font-size: clamp(0.75rem, min(2.4vw, 3.4vh), 2rem);
  transform: rotate(calc((var(--p) - 1) * 720deg));

  i {
    width: 0.8em;
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--fg);
  }
}

.record__side--b .record__label { background: var(--paper); }

.record__text {
  position: absolute;
  left: 0;
  bottom: 0;
  z-index: 2;

  span {
    display: block;
    margin-bottom: 0.5em;
    font-size: clamp(1.2rem, 2.6vw, 2.2rem);
    font-weight: 700;
  }

  b {
    display: block;
    margin-left: -0.05em;
    font-size: clamp(3.6rem, min(14vw, 24vh), 13rem);
    font-weight: 900;
    letter-spacing: -0.05em;
    /* Contour de la couleur du fond : le mot se détache du vinyle. */
    -webkit-text-stroke: 0.16em var(--bg);
    paint-order: stroke fill;
  }

  &--a {
    opacity: clamp(0, calc((0.56 - var(--p)) * 12), 1);
    transform: translateY(calc(clamp(0, (var(--p) - 0.44) * 8, 1) * -30%));
  }

  &--b {
    opacity: clamp(0, calc((var(--p) - 0.56) * 12), 1);
    transform: translateY(calc((1 - clamp(0, (var(--p) - 0.52) * 7, 1)) * 30%));
  }
}

/* Mots : compteur à roues et horloge. */
.wrapped--words .wrapped__frame {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.words__digits {
  display: flex;
  font-size: clamp(4.6rem, min(26vw, 44vh), 25rem);
  letter-spacing: 0;
}

.words__digit {
  width: 0.6em;
  height: 1em;
  overflow: hidden;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.words__reel {
  display: block;
  will-change: transform;

  > span { display: block; height: 1em; }
}

.words__sep { min-width: 0.16em; }

.words__label {
  margin-top: 0.4em;
  font-size: clamp(1.6rem, 4.4vw, 4rem);
}

.words__time {
  display: flex;
  align-items: center;
  gap: clamp(1rem, 2.5vw, 2rem);
  margin-top: clamp(2rem, 7vh, 5rem);

  svg { flex: none; width: clamp(4.5rem, 9vw, 8rem); }

  b {
    display: block;
    font-size: clamp(2rem, 5vw, 4.4rem);
    font-weight: 900;
    letter-spacing: -0.03em;
  }

  div > span {
    display: block;
    margin-top: 0.5em;
    font-size: clamp(1rem, 1.6vw, 1.4rem);
    font-weight: 600;
  }
}

/* 7 h 15 : les deux aiguilles partent de midi. */
.words__hour { transform: rotate(calc(var(--p) * 217.5deg)); }
.words__minute { transform: rotate(calc(var(--p) * 2610deg)); }

@media (max-width: 760px) {
  /* Place pour les boutons flottants du sommaire et du retour en haut. */
  .months__bars { bottom: 5.5rem; }

  .record__disc {
    top: 0;
    right: 50%;
    width: min(88vw, 56vh);
    transform: translateX(50%) perspective(1600px) rotateY(calc(var(--turn) * 180deg));
  }
}
</style>
