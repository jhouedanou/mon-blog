<template>
  <!-- Une scène du lecteur : des phrases qui se suivent d'un côté, un dessin de
       l'autre. Le dessin est le slot, il reçoit `p` (0 à 1). -->
  <SceneStage class="an" :class="{ 'an--flip': flip, 'an--type': !$slots.default }" :tone="tone" :style="{ '--length': `${length}vh` }" :label="label" v-slot="{ p }">
    <div class="an__frame">
      <div class="an__text">
        <p v-if="title" class="an__title">{{ title }}</p>
        <div class="an__steps">
          <p v-for="(step, i) in steps" :key="i" class="an__step" :style="{ '--a': i ? i / steps.length : -1, '--b': i < steps.length - 1 ? (i + 1) / steps.length : 2, '--k': scale(step) }">{{ step }}</p>
        </div>
      </div>
      <div v-if="$slots.default" class="an__figure"><slot :p="p" /></div>
    </div>
  </SceneStage>
</template>

<script setup>
import { computed } from 'vue'
import SceneStage from '~/components/SceneStage.vue'

const props = defineProps({
  steps: { type: Array, required: true },
  title: { type: String, default: '' },
  /** Couleurs : voir SceneStage.vue. */
  tone: { type: String, default: 'marine' },
  /** Dessin à gauche. */
  flip: { type: Boolean, default: false },
  /** Ce que le dessin écrit en plus des phrases, pour les lecteurs d'écran. */
  extra: { type: String, default: '' },
})

const label = computed(() => [props.title, ...props.steps, props.extra].filter(Boolean).join(' '))

/** Une phrase courte s'écrit en très grand, une longue garde une taille lisible.
    Un signe chinois compte double, et un mot long ne doit pas déborder (une
    capitale est plus large qu'une minuscule). */
function scale(step) {
  const wide = (step.match(/[\u3000-\u9fff\uff00-\uffef]/g) || []).length
  const word = Math.max(...step.split(/[\s\u202f\u3000-\u9fff\uff00-\uffef-]+/).map((w) => w.length + (w.match(/[A-Z]/g) || []).length * 0.3))
  return Math.min(1, Math.max(0.44, Math.sqrt(20 / (step.length + wide))), 9.5 / word).toFixed(3)
}
const length = computed(() => 180 + props.steps.length * 45)
</script>

<style lang="scss" scoped>
.an {
  font-family: var(--font-sans);
  line-height: 1.1;
}

.an__frame {
  position: absolute;
  inset: clamp(4.5rem, 11vh, 7rem) clamp(1.25rem, 6vw, 6rem) clamp(1.5rem, 6vh, 4rem);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 5vw, 5rem);
  align-items: center;

  .an--flip & .an__figure { order: -1; }
  .an--type & { grid-template-columns: minmax(0, 1fr); }
}

.an__title {
  margin: 0 0 1em;
  font-size: clamp(1.05rem, 1.7vw, 1.5rem);
  font-weight: 700;
}

/* Les phrases occupent la même case : une seule est visible à la fois. */
.an__steps { display: grid; }

.an__step {
  grid-area: 1 / 1;
  margin: 0;
  font-size: calc(clamp(3.4rem, min(8.4vw, 14vh), 9.5rem) * var(--k));
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1.02;
  text-wrap: balance;
  overflow-wrap: break-word;
  --in: clamp(0, calc((var(--p) - var(--a)) * 40), 1);
  --out: clamp(0, calc((var(--b) - var(--p)) * 40), 1);
  opacity: min(var(--in), var(--out));
  transform: translateY(calc((1 - var(--in)) * 0.6em - (1 - var(--out)) * 0.6em));

  .an--type & { font-size: calc(clamp(3.6rem, min(15vw, 22vh), 15rem) * var(--k)); }

  &:lang(zh) { letter-spacing: 0; }
}

.an__figure {
  height: 100%;
  min-height: 0;
  display: grid;
  place-items: center;
  /* Un dessin peut dépasser en haut et en bas, jamais sur le texte. */
  clip-path: inset(-100vh 0);

  :deep(svg) {
    display: block;
    width: 100%;
    height: 100%;
    max-height: 100%;
    overflow: visible;
  }
}

@media (max-width: 760px) {
  .an__frame {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    gap: 1.5rem;

    .an--flip & .an__figure { order: 0; }
    .an--type & { grid-template-rows: minmax(0, 1fr); }
  }

  .an__figure { clip-path: inset(0 -100vw -100vh); }
}

/* Sans animation : toutes les phrases, l'une sous l'autre. */
@media (prefers-reduced-motion: reduce) {
  .an__steps {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }

  .an__step,
  .an--type .an__step {
    font-size: clamp(1.1rem, 2.2vw, 1.7rem);
    letter-spacing: 0;
    opacity: 1;
    transform: none;
  }
}
</style>
