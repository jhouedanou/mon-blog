<template>
  <!-- En-tête du mode animé : une bande de cases collées, alignée sur les quatre colonnes
       de la mosaïque d'accueil (HomeGrid.vue). Le mode classique garde SiteHeader.vue. -->
  <header class="grid-header" @keydown.esc="open = false">
    <div class="grid-header__bar">
      <NuxtLink :to="localePath('/')" class="grid-header__brand" :aria-label="`${$t('home')} - ${$t('blogName')}`">
        <img class="grid-header__mark" src="/favicon-96x96.png" :alt="imgText($t('logoAlt'))" :title="imgText($t('logoAlt'))" width="40" height="40" />
        <span class="grid-header__who">
          <span class="grid-header__name">Jean-Luc Houédanou<span class="visually-hidden">, {{ $t('jobTitle') }}</span></span>
          <span class="grid-header__clock" :title="$t('abidjanTime')">Abidjan <strong v-if="clock">{{ clock }}</strong> GMT</span>
        </span>
      </NuxtLink>

      <div class="grid-header__middle">
        <!-- Sur ordinateur, une ligne de liens. En dessous, le menu : les mêmes liens en tuiles,
             suivis du portfolio et des réglages. -->
        <nav id="grid-menu" class="grid-header__nav" :class="{ 'is-open': open }" :aria-label="$t('mainNav')" data-lenis-prevent>
          <NuxtLink :to="localePath('/')" class="grid-header__link" :class="{ 'is-current': isHome }" @click="open = false"><span class="grid-header__here">{{ $t('youAreHere') }}</span>{{ $t('home') }}</NuxtLink>
          <NuxtLink :to="localePath('/tags')" class="grid-header__link" @click="open = false"><span class="grid-header__here">{{ $t('youAreHere') }}</span>{{ $t('tags') }}</NuxtLink>
          <NuxtLink :to="localePath('/themes')" class="grid-header__link" @click="open = false"><span class="grid-header__here">{{ $t('youAreHere') }}</span>{{ $t('themes') }}</NuxtLink>
          <NuxtLink to="/a-propos" class="grid-header__link" @click="open = false"><span class="grid-header__here">{{ $t('youAreHere') }}</span>{{ $t('about') }}</NuxtLink>
          <a :href="CV_URL" class="grid-header__cv grid-header__more" target="_blank" rel="noopener" :aria-label="$t('cvLabel')" @click="open = false">
            <span class="grid-header__cv-text">
              <span class="grid-header__available">{{ $t('available') }}{{ $t('availableLong') }}</span>
              <span class="grid-header__cv-title">{{ $t('cv') }}</span>
            </span>
            <i class="material-icons" aria-hidden="true">north_east</i>
          </a>
          <ViewModeToggle class="grid-header__setting grid-header__more" @click="open = false" />
          <button type="button" class="grid-header__setting grid-header__more" @click="$emit('toggle-theme')">
            {{ isDark ? $t('lightMode') : $t('darkMode') }} <i class="material-icons" aria-hidden="true">{{ isDark ? 'light_mode' : 'dark_mode' }}</i>
          </button>
          <NuxtLink :to="localePath('/vr')" class="grid-header__setting grid-header__more" @click="open = false">{{ $t('vrMode') }}</NuxtLink>
          <a href="/feed.xml" class="grid-header__setting grid-header__more" @click="open = false">{{ $t('rssFeed') }}</a>
        </nav>

        <div class="grid-header__tools">
          <LanguageSwitcher />
          <ViewModeToggle class="grid-header__tool" />
          <button
            type="button"
            class="grid-header__tool grid-header__tool--icon"
            :aria-label="isDark ? $t('lightMode') : $t('darkMode')"
            :title="isDark ? $t('lightMode') : $t('darkMode')"
            @click="$emit('toggle-theme')"
          ><i class="material-icons" aria-hidden="true">{{ isDark ? 'light_mode' : 'dark_mode' }}</i></button>
        </div>
      </div>

      <a :href="CV_URL" class="grid-header__cv grid-header__cv--bar" target="_blank" rel="noopener" :aria-label="$t('cvLabel')">
        <span class="grid-header__available">{{ $t('available') }}{{ $t('availableLong') }}</span>
        <span class="grid-header__cv-title">{{ $t('cv') }} <i class="material-icons" aria-hidden="true">north_east</i></span>
      </a>

      <button
        type="button"
        class="grid-header__burger"
        :class="{ 'is-active': open }"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-label="open ? $t('close') : $t('menuLabel')"
        aria-controls="grid-menu"
        @click="open = !open"
      ><span aria-hidden="true"></span></button>
    </div>
  </header>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useLocalePath } from '#i18n'
import { useImageText } from '~/composables/useImageText.js'
import { CV_URL } from '~/utils/site.js'
import LanguageSwitcher from '~/components/LanguageSwitcher.vue'
import ViewModeToggle from '~/components/ViewModeToggle.vue'

defineProps({
  /** Heure d'Abidjan, vide avant le montage. */
  clock: { type: String, default: '' },
  isDark: { type: Boolean, default: true },
  isHome: { type: Boolean, default: false },
})
defineEmits(['toggle-theme'])

const imgText = useImageText()
const localePath = useLocalePath()
const route = useRoute()

const open = ref(false)
watch(() => route.path, () => { open.value = false })
</script>

<style lang="scss" scoped>
/* Les fonds des tuiles (HomeTile.vue), fixes : l'en-tête ne suit pas le thème clair ou sombre. */
.grid-header {
  --marine: #192236;
  --nuit: #0b0e18;
  --creme: #f3eee5;
  --cuivre: #c27a5b;
  --peche: #e0a083;
  --encre: #1b1420;
  --pad: clamp(1rem, 2vw, 1.75rem);
  /* Les composants repris du site (langues) lisent ces couleurs. */
  --text-primary: var(--creme);
  --text-muted: #c9c3b9;
  --accent: var(--peche);

  position: relative;
  z-index: 100;
  background: var(--nuit);
  color: var(--creme);
  font-family: var(--font-sans);

  a, button { outline-offset: -6px; }
  a:focus-visible, button:focus-visible { outline: 3px solid currentColor; }
}

.grid-header__bar {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  min-height: 96px;
}

.grid-header__brand {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  min-width: 0;
  padding: 0 var(--pad);
  background: var(--marine);
  color: var(--creme);
  text-decoration: none;
}

.grid-header__mark {
  flex: none;
  width: 40px;
  height: 40px;
}

.grid-header__who {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.grid-header__name {
  overflow: hidden;
  font-size: 1.3125rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.1;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.grid-header__clock {
  font-size: 0.8125rem;
  color: var(--text-muted);

  strong {
    color: var(--creme);
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
}

.grid-header__middle {
  grid-column: span 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-width: 0;
  padding: 0 var(--pad);
}

.grid-header__nav {
  display: flex;
  gap: clamp(0.9rem, 1.8vw, 1.625rem);
}

.grid-header__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  color: var(--creme);
  font-size: 1.0625rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;

  &:hover { color: var(--peche); }

  &.router-link-active,
  &.is-current {
    color: var(--peche);
    box-shadow: inset 0 -3px 0 var(--peche);
  }
}

/* « Vous êtes ici » et les réglages n'existent que dans le menu. */
.grid-header__nav .grid-header__here,
.grid-header__nav .grid-header__more { display: none; }

.grid-header__tools {
  display: flex;
  align-items: center;
  gap: 0.5rem;

  :deep(.language-switcher__link) {
    min-width: 44px;
    font-size: 0.9375rem;
    font-weight: 600;
  }

  /* La barre entre les langues passe entre les deux cibles, sans les décaler. */
  :deep(.language-switcher__link + .language-switcher__link) { position: relative; }

  :deep(.language-switcher__link + .language-switcher__link::before) {
    position: absolute;
    left: -0.2em;
    margin: 0;
  }
}

.grid-header__tool {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 0.875rem;
  border: 0;
  background: var(--marine);
  color: var(--creme);
  font-family: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;

  &:hover { background: #26324d; }

  .material-icons { font-size: 1.25rem; }
}

.grid-header__tool--icon {
  width: 44px;
  padding: 0;
}

.grid-header__cv {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  min-width: 0;
  padding: 0 var(--pad);
  background: var(--cuivre);
  color: var(--encre);
  text-decoration: none;

  &:hover { background: var(--peche); }
}

.grid-header__available {
  font-size: 0.8125rem;
  font-weight: 600;
}

.grid-header__cv-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.625rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.1;

  .material-icons {
    font-size: 1.5rem;
    font-weight: 700;
  }
}

.grid-header__burger { display: none; }

/* De 1280 à 1439 px, les cases sont plus étroites : on serre les liens et les boutons. */
@media screen and (min-width: 1280px) and (max-width: 1439px) {
  .grid-header__name { font-size: 1.125rem; }
  .grid-header__nav { gap: 1rem; }
  .grid-header__link { font-size: 1rem; }
  .grid-header__tools { gap: 0.375rem; }

  .grid-header__tool {
    padding: 0 0.625rem;
    font-size: 0.875rem;
  }

  .grid-header__tool--icon { padding: 0; }
  .grid-header__cv-title { font-size: 1.375rem; }
}

/* Sous 1280 px, les liens n'ont plus la place : ils passent dans le menu, en tuiles. */
@media screen and (max-width: 1279px) {
  .grid-header__bar {
    display: flex;
    min-height: 64px;
  }

  .grid-header__brand {
    flex: 1;
    gap: 0.625rem;
    padding: 0 1rem;
  }

  .grid-header__mark {
    width: 32px;
    height: 32px;
  }

  .grid-header__name { font-size: 1rem; }
  .grid-header__clock { font-size: 0.75rem; }

  /* Les liens et les langues deviennent des cases de la bande. */
  .grid-header__middle { display: contents; }

  .grid-header__tools {
    flex: none;
    padding: 0 0.75rem;

    .grid-header__tool { display: none; }
  }

  .grid-header__cv--bar { display: none; }

  .grid-header__burger {
    flex: none;
    display: grid;
    place-items: center;
    width: 64px;
    padding: 0;
    border: 0;
    background: var(--cuivre);
    color: var(--encre);
    cursor: pointer;

    span,
    span::before,
    span::after {
      display: block;
      width: 24px;
      height: 3px;
      background: currentColor;
      transition: transform 0.2s ease, background-color 0.2s ease;
    }

    span { position: relative; }

    span::before,
    span::after {
      content: '';
      position: absolute;
      left: 0;
    }

    span::before { top: -8px; }
    span::after { top: 8px; }

    &.is-active span { background: transparent; }
    &.is-active span::before { transform: translateY(8px) rotate(45deg); }
    &.is-active span::after { transform: translateY(-8px) rotate(-45deg); }
  }

  .grid-header__nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    max-height: calc(100dvh - 64px);
    overflow-y: auto;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    /* Le menu remplit l'écran : les deux rangées de liens prennent la place libre. */
    grid-template-rows: 1fr 1fr;
    grid-auto-rows: auto;
    gap: 0;
    min-height: calc(100dvh - 64px);
    background: var(--nuit);

    &.is-open { display: grid; }
  }

  .grid-header__nav .grid-header__more { display: flex; }

  .grid-header__link {
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    min-height: clamp(104px, 22dvh, 195px);
    padding: 1rem;
    background: var(--marine);
    font-size: 1.5625rem;
    font-weight: 900;
    letter-spacing: -0.03em;
    line-height: 1.04;

    &:nth-child(2) { background: var(--creme); color: var(--nuit); }
    &:nth-child(3) { background: var(--nuit); }

    &:hover { color: var(--peche); }
    &:nth-child(2):hover { color: #984c28; }

    &.router-link-active,
    &.is-current {
      justify-content: space-between;
      background: var(--peche);
      color: var(--encre);
      box-shadow: none;
    }
  }

  .grid-header__here {
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0;
  }

  .grid-header__nav .router-link-active > .grid-header__here,
  .grid-header__nav .is-current > .grid-header__here { display: block; }

  .grid-header__cv.grid-header__more {
    grid-column: 1 / -1;
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
    min-height: 120px;
    padding: 1rem;

    .grid-header__cv-text {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .grid-header__cv-title {
      font-size: 2.5rem;
      line-height: 1;
    }

    .material-icons {
      font-size: 2.5rem;
      font-weight: 700;
    }
  }

  .grid-header__setting {
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    min-height: 64px;
    padding: 0 1rem;
    border: 0;
    background: var(--marine);
    color: var(--creme);
    font-family: inherit;
    font-size: 1rem;
    font-weight: 700;
    text-align: left;
    text-decoration: none;
    cursor: pointer;

    /* En damier, sur deux colonnes : cases 6 et 9 en marine, 7 et 8 en nuit. */
    &:nth-child(7),
    &:nth-child(8) { background: var(--nuit); }

    &:hover { color: var(--peche); }

    .material-icons { font-size: 1.25rem; }
  }
}

/* Tablette : les quatre liens sur une ligne, comme les colonnes de la mosaïque. */
@media screen and (min-width: 761px) and (max-width: 1279px) {
  .grid-header__nav {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: 1fr;
  }

  .grid-header__link {
    min-height: 140px;

    &:nth-child(3) { background: var(--nuit); }
  }

  .grid-header__setting {
    &:nth-child(7) { background: var(--nuit); }
    &:nth-child(8) { background: var(--marine); }
    &:nth-child(9) { background: var(--nuit); }
  }
}

/* Téléphone : le nom doit rester entier à côté des langues et du bouton de menu. */
@media screen and (max-width: 480px) {
  .grid-header__brand {
    gap: 0.5rem;
    padding: 0 0.75rem;
  }

  .grid-header__tools { padding: 0 0.25rem; }
  .grid-header__name { font-size: 0.9375rem; }
}

@media screen and (max-width: 374px) {
  .grid-header__name { font-size: 0.875rem; }
}

/* Très petit écran : le nom passe sur deux lignes, sans l'heure. */
@media screen and (max-width: 359px) {
  .grid-header__name { white-space: normal; }
  .grid-header__clock { display: none; }
  /* « Thématiques » garde sa marge dans une tuile de 160 px. */
  .grid-header__link { font-size: 1.375rem; }
}
</style>
