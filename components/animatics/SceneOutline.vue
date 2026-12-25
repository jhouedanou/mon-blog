<template>
  <!-- Le sommaire d'un billet animé, dans chaque scène : où l'on en est, les
       parties qui restent, et la lecture automatique. À la souris et au doigt
       seulement : au clavier et au lecteur d'écran, le sommaire du billet et les
       boutons du haut de la page font ce travail. -->
  <div class="so" :class="{ 'is-open': open }" aria-hidden="true">
    <div class="so__bar">
      <button v-for="(chapter, i) in chapters" :key="i" type="button" tabindex="-1" class="so__seg" :class="{ 'is-past': i < current, 'is-current': i === current }" :title="chapter.title || $t('sceneIntro')" @click="go(i)"></button>
    </div>
    <div class="so__row">
      <button type="button" tabindex="-1" class="so__where" @click="open = !open">
        <i class="material-icons">{{ open ? 'close' : 'toc' }}</i>
        <b v-if="here.number">{{ here.number }} / {{ here.total }}</b>
        <span>{{ open ? $t('sceneOutline') : here.title || $t('sceneIntro') }}</span>
      </button>
      <button type="button" tabindex="-1" class="so__play so__text" @click="choose('texte', current)">
        <i class="material-icons">article</i>
        <span>{{ $t('readText') }}</span>
      </button>
      <button type="button" tabindex="-1" class="so__play" @click="toggle">
        <i class="material-icons">{{ playing ? 'pause' : 'play_arrow' }}</i>
        <span>{{ playing ? $t('scenePause') : $t('scenePlay') }}</span>
      </button>
    </div>
    <!-- Des <div> : dans un billet, les styles des listes du texte ne doivent pas s'appliquer ici. -->
    <div class="so__list">
      <button v-for="(chapter, i) in chapters" :key="i" type="button" tabindex="-1" :class="{ 'is-past': i < current, 'is-current': i === current }" @click="go(i)">
        <b>{{ chapter.number || '·' }}</b>
        <span>{{ chapter.title || $t('sceneIntro') }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, ref } from 'vue'
import { useReadingView } from '~/composables/useReadingView.js'

const props = defineProps({
  /** Rang de la scène dans le billet. */
  current: { type: Number, required: true },
})

const { chapters, playing, toggle, jump } = inject('scene-player')
const here = computed(() => chapters.value[props.current] || {})
const { choose } = useReadingView()
const open = ref(false)

function go(i) {
  open.value = false
  jump(i)
}
</script>

<style lang="scss" scoped>
.so {
  --pad: clamp(1.25rem, 6vw, 6rem);
  --dim: color-mix(in srgb, var(--fg) 26%, transparent);
  position: absolute;
  inset: 0;
  pointer-events: none;
  font-family: var(--font-sans);
  color: var(--fg);

  button {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
    pointer-events: auto;
  }

  .material-icons { font-size: 1.25rem; }
}

/* Une barre par scène : celles d'avant sont pleines, celle en cours se remplit. */
.so__bar {
  position: absolute;
  inset: 0.5rem var(--pad) auto;
  display: flex;
  gap: 5px;
}

.so .so__seg {
  flex: 1;
  box-sizing: content-box;
  height: 4px;
  padding-block: 10px;
  border-radius: 2px;
  background: var(--dim) content-box;

  &.is-past { background: var(--fg) content-box; }
  &.is-current { background: linear-gradient(to right, var(--fg) calc(var(--p) * 100%), var(--dim) 0) content-box; }
}

.so__row {
  position: absolute;
  inset: 2rem var(--pad) auto;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
}

.so .so__where,
.so .so__play {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 44px;
  font-size: 0.86rem;
  font-weight: 700;
}

.so .so__where {
  min-width: 0;

  b { color: var(--hi); white-space: nowrap; }

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.so .so__play {
  flex: none;
  padding: 0 0.95rem 0 0.7rem;
  border: 1px solid var(--dim);
  border-radius: 999px;

  &:hover { border-color: var(--fg); }
}

/* « Lire le texte » se place contre le bouton de lecture. */
.so .so__text { margin-left: auto; }

/* La liste des parties. Petit écran : elle s'ouvre par-dessus la scène. */
.so__list {
  display: none;

  button {
    display: grid;
    grid-template-columns: 2.1rem minmax(0, 1fr);
    width: 100%;
    padding: 0.55rem 0;
    text-align: left;
    line-height: 1.3;
    opacity: 0.6;

    b { color: var(--hi); font-weight: 700; }

    &.is-past { opacity: 0.8; }
    &.is-current { opacity: 1; font-weight: 800; }
    &:hover { opacity: 1; }
  }
}

.so.is-open .so__list {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: block;
  padding: 5.5rem var(--pad) 2rem;
  overflow-y: auto;
  background: var(--bg);
  font-size: 1.1rem;
  pointer-events: auto;
}

@media (min-width: 1100px) {
  .so .so__where { visibility: hidden; }

  .so__list,
  .so.is-open .so__list {
    position: absolute;
    inset: 50% auto auto var(--pad);
    z-index: auto;
    display: block;
    width: 13rem;
    padding: 0;
    overflow: visible;
    background: none;
    font-size: 0.84rem;
    transform: translateY(-50%);
  }

  .so__list button + button { border-top: 1px solid var(--dim); }
}

/* Petit écran : le bouton de lecture garde son icône, le titre de la partie prend la place. */
@media (max-width: 560px) {
  .so .so__play {
    width: 44px;
    padding: 0;
    justify-content: center;

    span { display: none; }
  }
}

/* Sans animation, chaque scène est une carte fixe : pas de sommaire ni de lecture. */
@media (prefers-reduced-motion: reduce) {
  .so { display: none; }
}
</style>
