<template>
  <!-- Une scène : des phrases qui se suivent d'un côté, un dessin de l'autre.
       Le dessin est le slot, il reçoit `p` (0 à 1). Avec `card`, la scène
       s'ouvre sur son titre en grand, seul à l'écran. -->
  <SceneStage class="an" :class="{ 'an--flip': flip, 'an--type': !$slots.default, 'an--link': link.length, 'an--card': card, 'an--chrome': $slots.chrome }" :tone="tone" :style="{ '--length': `${length}vh`, '--c': lead / phases }" :label="label">
    <template #default="{ p }">
      <div class="an__frame">
        <!-- Des <div> : dans un billet, les styles des paragraphes du texte ne doivent pas s'appliquer ici. -->
        <div v-if="card" class="an__card">
          <div v-if="number" class="an__number">{{ number }}</div>
          <div class="an__heading" :style="{ '--k': scale(title) }">{{ title }}</div>
        </div>
        <div class="an__text">
          <div v-if="title" class="an__title">{{ title }}</div>
          <div class="an__steps">
            <div v-for="(step, i) in steps" :key="i" class="an__step" :style="{ '--a': i + lead ? (i + lead) / phases : -1, '--b': i < steps.length - 1 ? (i + lead + 1) / phases : 2, '--k': scale(step) }">{{ unbroken(step) }}</div>
          </div>
        </div>
        <!-- Le dessin commence avec la première phrase, pas avec la carte de titre. -->
        <div v-if="$slots.default" class="an__figure" :style="card ? { '--p': after(p) } : undefined"><slot :p="card ? after(p) : p" /></div>
      </div>
    </template>
    <template v-if="link.length || $slots.chrome" #actions>
      <slot name="chrome" />
      <NuxtLink v-if="link.length" class="an__link" :to="link[1]" :target="outside ? '_blank' : undefined" :rel="outside ? 'noopener' : undefined">{{ link[0] }} <i class="material-icons" aria-hidden="true">{{ outside ? 'north_east' : 'arrow_forward' }}</i></NuxtLink>
    </template>
  </SceneStage>
</template>

<script setup>
import { computed } from 'vue'
import SceneStage from '~/components/SceneStage.vue'
import { clamp01, sceneLength } from '~/utils/scene.js'

const props = defineProps({
  steps: { type: Array, required: true },
  title: { type: String, default: '' },
  /** Couleurs : voir SceneStage.vue. */
  tone: { type: String, default: 'marine' },
  /** Dessin à gauche. */
  flip: { type: Boolean, default: false },
  /** Ce que le dessin écrit en plus des phrases, pour les lecteurs d'écran. */
  extra: { type: String, default: '' },
  /** Carte de titre en ouverture : le titre en grand, avec son numéro (« 02 / 06 »). */
  card: { type: Boolean, default: false },
  number: { type: String, default: '' },
  /** Bouton vers ce dont la scène parle : [libellé, adresse]. L'adresse vient du billet. */
  link: { type: Array, default: () => [] },
})

// Une page du blog ou une adresse mail s'ouvre sur place.
const outside = computed(() => /^https?:/.test(props.link[1]))
const label = computed(() => [props.title, ...props.steps, props.extra].filter(Boolean).join(' '))

// « EIM-1 » ou « GPT-5 » restent sur une ligne : pas de coupure entre le tiret et le chiffre.
const unbroken = (step) => step.replace(/(\p{L})-(?=\d)/gu, '$1-\u2060')

/** Une phrase courte s'écrit en très grand, une longue garde une taille lisible.
    Un mot long ne doit pas déborder (une capitale est plus large qu'une
    minuscule). */
function scale(step) {
  const word = Math.max(...step.split(/[\s\u202f-]+/).map((w) => w.length + (w.match(/[A-Z]/g) || []).length * 0.3))
  return Math.min(1, Math.max(0.44, Math.sqrt(20 / step.length)), 9.5 / word).toFixed(3)
}
// La carte de titre prend le premier temps de la scène, les phrases les suivants.
const lead = computed(() => (props.card ? 1 : 0))
const phases = computed(() => props.steps.length + lead.value)
const after = (p) => clamp01((p * phases.value - 1) / (phases.value - 1))
const length = computed(() => sceneLength(phases.value))
</script>

<style lang="scss" scoped>
.an {
  font-family: var(--font-sans);
  line-height: 1.1;
  /* Place de l'indicateur de défilement (ScrollCue.vue). */
  --foot: clamp(4.25rem, 9vh, 5rem);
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
  .an--link & { bottom: calc(clamp(1.5rem, 6vh, 4rem) + 4.25rem); }
  /* Place du sommaire : la barre en haut, et la liste à gauche sur grand écran. */
  .an--chrome & { top: clamp(5.75rem, 13vh, 7.5rem); bottom: var(--foot); }
  .an--chrome.an--link & { bottom: calc(var(--foot) + 4rem); }

  /* Ce qui suit la carte de titre attend qu'elle soit partie. */
  .an--card & { --show: clamp(0, calc((var(--p) - var(--c)) * 40), 1); }
}

.an--card .an__text,
.an--card .an__figure { opacity: var(--show); }

.an__card {
  position: absolute;
  inset: 0;
  display: grid;
  align-content: center;
  gap: 0.6rem;
  --out: clamp(0, calc((var(--c) - var(--p)) * 40), 1);
  opacity: var(--out);
  transform: translateY(calc((1 - var(--out)) * -2rem));
  pointer-events: none;
}

.an__number {
  color: var(--hi);
  font-size: clamp(1.05rem, 1.7vw, 1.5rem);
  font-weight: 800;
  letter-spacing: 0.06em;
}

.an__heading {
  font-size: calc(clamp(3.4rem, min(12vw, 19vh), 12rem) * var(--k));
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1;
  text-wrap: balance;
  overflow-wrap: break-word;
}

@media (min-width: 1100px) {
  .an--chrome .an__frame { left: calc(clamp(1.25rem, 6vw, 6rem) + 15rem); }
  .an--chrome .an__link.an__link { left: calc(clamp(1.25rem, 6vw, 6rem) + 15rem); }
  /* La colonne du texte est plus étroite : les lettres aussi. */
  .an--chrome .an__step { font-size: calc(clamp(3.4rem, min(8.4vw, 14vh), 9.5rem) * var(--k) * 0.8); }
  .an--chrome .an__heading { font-size: calc(clamp(3.4rem, min(10vw, 19vh), 12rem) * var(--k)); }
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

}

.an__figure {
  height: 100%;
  min-height: 0;
  display: grid;
  /* Rangée fixe : une image haute s'y réduit au lieu de dépasser. */
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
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

/* Classe doublée : passe devant les styles des liens du billet. */
.an__link.an__link {
  position: absolute;
  left: clamp(1.25rem, 6vw, 6rem);
  bottom: clamp(1.5rem, 6vh, 4rem);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 48px;
  max-width: calc(100% - 2 * clamp(1.25rem, 6vw, 6rem));
  padding: 0 1.4rem;
  border-radius: 999px;
  background: var(--fg);
  color: var(--bg);
  font-size: 1.05rem;
  font-weight: 800;
  text-decoration: none;

  .an--chrome & { bottom: var(--foot); }

  &:hover { background: var(--hi); color: var(--on, var(--bg)); }

  &:focus-visible {
    outline: 3px solid var(--fg);
    outline-offset: 3px;
  }

  .material-icons { font-size: 1.2rem; }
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

/* Sans animation : toutes les phrases, l'une sous l'autre, et une carte aussi
   haute qu'il le faut pour ne couper aucune phrase. */
@media (prefers-reduced-motion: reduce) {
  .an :deep(.scene__stage) { height: auto; }
  .an :deep(.scene__art) { position: relative; }

  .an__card { display: none; }

  .an__frame.an__frame {
    position: relative;
    inset: auto;
    padding: clamp(2rem, 6vh, 4rem) clamp(1.25rem, 6vw, 6rem);
  }

  /* Une rangée de hauteur fixe : le dessin s'y tient entier. */
  .an__figure {
    height: min(50svh, 22rem);
    grid-template-rows: minmax(0, 1fr);
  }

  .an__link.an__link {
    position: static;
    margin: 0 clamp(1.25rem, 6vw, 6rem) clamp(2rem, 6vh, 4rem);
  }

  .an__steps {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }

  .an__step,
  .an--type .an__step,
  .an--chrome .an__step {
    font-size: clamp(1.1rem, 2.2vw, 1.7rem);
    letter-spacing: 0;
    opacity: 1;
    transform: none;
  }
}
</style>
