<template>
  <!-- Pied de page du mode animé : une rangée de tuiles, puis la même bande que
       l'en-tête (GridHeader.vue). Le mode classique garde celui de layouts/default.vue. -->
  <footer class="grid-footer">
    <div class="grid-footer__tiles">
      <aside class="grid-footer__portfolio" :aria-label="$t('cv')">
        <div>
          <p class="grid-footer__title">{{ $t('footerTitle') }} {{ $t('footerTitleEm') }}</p>
          <p class="grid-footer__text">{{ $t('footerPanelText') }}</p>
        </div>
        <a :href="CV_URL" class="grid-footer__cta" target="_blank" rel="noopener" :aria-label="$t('cvLabel')">
          {{ $t('footerPanelCta') }} <i class="material-icons" aria-hidden="true">north_east</i>
        </a>
      </aside>

      <nav class="grid-footer__col grid-footer__col--blog" :aria-label="$t('footerBlog')">
        <p class="grid-footer__label">{{ $t('footerBlog') }}</p>
        <NuxtLink :to="localePath('/')">{{ $t('home') }}</NuxtLink>
        <NuxtLink :to="localePath('/tags')">{{ $t('tags') }}</NuxtLink>
        <NuxtLink :to="localePath('/themes')">{{ $t('themes') }}</NuxtLink>
        <a href="/feed.xml">{{ $t('rssFeed') }}</a>
        <NuxtLink :to="localePath('/vr')" :aria-label="$t('vrModeLabel')">{{ $t('vrMode') }}</NuxtLink>
      </nav>

      <div class="grid-footer__pair">
        <nav class="grid-footer__col" :aria-label="$t('footerAuthor')">
          <p class="grid-footer__label">{{ $t('footerAuthor') }}</p>
          <NuxtLink to="/a-propos">{{ $t('about') }}</NuxtLink>
          <a :href="CV_URL" target="_blank" rel="noopener">{{ $t('cv') }}</a>
          <NuxtLink to="/confidentialite">{{ $t('privacy') }}</NuxtLink>
        </nav>
        <nav class="grid-footer__col" :aria-label="$t('footerElsewhere')">
          <p class="grid-footer__label">{{ $t('footerElsewhere') }}</p>
          <a v-for="link in links" :key="link.href" :href="link.href" target="_blank" rel="noopener me">{{ link.label }}</a>
        </nav>
      </div>
    </div>

    <div class="grid-footer__bar">
      <NuxtLink :to="localePath('/')" class="grid-footer__brand">
        <img class="grid-footer__mark" src="/favicon-96x96.png" :alt="imgText($t('logoAlt'))" :title="imgText($t('logoAlt'))" width="40" height="40" loading="lazy" />
        <span class="grid-footer__who">
          <span class="grid-footer__name">Jean-Luc Houédanou<span class="visually-hidden">,</span></span>
          <span class="grid-footer__job">{{ $t('jobTitle') }}</span>
        </span>
      </NuxtLink>
      <div class="grid-footer__legal">
        <p class="grid-footer__lede">{{ $t('heroLede') }}</p>
        <p class="grid-footer__rights">&copy; {{ new Date().getFullYear() }} Jean-Luc Houédanou · {{ $t('allRightsReserved') }}<br>Abidjan, Côte d'Ivoire</p>
      </div>
      <a href="#main-content" class="grid-footer__top" @click.prevent="toTop">
        <span>{{ $t('scrollToTop') }}</span> <i class="material-icons" aria-hidden="true">arrow_upward</i>
      </a>
    </div>
  </footer>
</template>

<script setup>
import { useLocalePath } from '#i18n'
import { useImageText } from '~/composables/useImageText.js'
import { CV_URL } from '~/utils/site.js'

defineProps({
  /** Les profils relayés, les mêmes que dans le pied de page classique. */
  links: { type: Array, required: true },
})

const imgText = useImageText()
const localePath = useLocalePath()
const { $lenis } = useNuxtApp()

function toTop() {
  if ($lenis) $lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style lang="scss" scoped>
/* Les fonds des tuiles (HomeTile.vue), fixes : le pied de page ne suit pas le thème. */
.grid-footer {
  --marine: #192236;
  --nuit: #0b0e18;
  --creme: #f3eee5;
  --cuivre: #c27a5b;
  --peche: #e0a083;
  --encre: #1b1420;
  --pad: clamp(1rem, 2vw, 1.75rem);

  /* Au-dessus du bouton flottant « Retour en haut » : la bande a le sien. */
  position: relative;
  z-index: 91;
  background: var(--nuit);
  color: var(--creme);
  font-family: var(--font-sans);

  p { margin: 0; }
  a { text-decoration: none; outline-offset: -6px; }
  a:focus-visible { outline: 3px solid currentColor; }
}

.grid-footer__tiles,
.grid-footer__bar {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

/* Une rangée de tuiles carrées, comme celles de la mosaïque. */
.grid-footer__tiles { min-height: min(25vw, 420px); }

.grid-footer__portfolio {
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  padding: clamp(1.5rem, 2.4vw, 2rem) var(--pad);
  background: var(--creme);
  color: var(--nuit);
}

.grid-footer__title {
  font-size: clamp(2.25rem, 3.9vw, 3.5rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.02;
  text-wrap: balance;
}

.grid-footer__text {
  max-width: 52ch;
  margin-top: 0.875rem !important;
  color: #3f3b36;
  font-size: 1.0625rem;
  line-height: 1.5;
}

.grid-footer__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 56px;
  padding: 0 1.375rem;
  background: var(--nuit);
  color: var(--creme);
  font-size: 1.0625rem;
  font-weight: 800;

  &:hover { background: var(--marine); }

  .material-icons {
    font-size: 1.2rem;
    font-weight: 700;
  }
}

.grid-footer__col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;

  a {
    display: inline-flex;
    align-items: center;
    min-width: 44px;
    min-height: 44px;
    color: inherit;
    font-size: 1.125rem;
    font-weight: 900;
    letter-spacing: -0.02em;

    &:hover { text-decoration: underline; text-underline-offset: 0.2em; }
  }
}

.grid-footer__col--blog {
  padding: clamp(1.5rem, 2.4vw, 2rem) var(--pad);
  background: var(--marine);

  a { font-size: 1.375rem; }
}

.grid-footer__pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  padding: clamp(1.5rem, 2.4vw, 2rem) var(--pad);
  background: var(--peche);
  color: var(--encre);
}

.grid-footer__label {
  margin-bottom: 0.5rem !important;
  font-size: 0.875rem;
  font-weight: 600;
}

.grid-footer__col--blog .grid-footer__label { color: #c9c3b9; }

.grid-footer__bar { min-height: 96px; }

.grid-footer__brand {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  min-width: 0;
  padding: 0.75rem var(--pad);
  background: var(--marine);
  color: var(--creme);
}

.grid-footer__mark {
  flex: none;
  width: 40px;
  height: 40px;
}

.grid-footer__who {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.grid-footer__name {
  font-size: 1.3125rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.grid-footer__job {
  font-size: 0.8125rem;
  color: #c9c3b9;
}

.grid-footer__legal {
  grid-column: span 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
  padding: 0.875rem var(--pad);
  color: #b8b2a7;
  font-size: 0.875rem;
  line-height: 1.45;
}

.grid-footer__lede { max-width: 36ch; }
.grid-footer__rights { text-align: right; white-space: nowrap; }

.grid-footer__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0 var(--pad);
  background: var(--cuivre);
  color: var(--encre);
  font-size: 1.625rem;
  font-weight: 900;
  letter-spacing: -0.03em;

  &:hover { background: var(--peche); }

  .material-icons {
    font-size: 1.75rem;
    font-weight: 700;
  }
}

/* Tablette : l'appel au portfolio sur toute la largeur, puis deux tuiles. */
@media screen and (max-width: 1279px) {
  .grid-footer__tiles { min-height: 0; }
  .grid-footer__portfolio { grid-column: 1 / -1; }
  .grid-footer__col--blog,
  .grid-footer__pair,
  .grid-footer__brand,
  .grid-footer__top { grid-column: span 2; }
  .grid-footer__legal { grid-column: 1 / -1; order: 1; }
  .grid-footer__bar { min-height: 0; }
  .grid-footer__brand,
  .grid-footer__top { min-height: 80px; }
}

/* Téléphone : deux colonnes, comme la mosaïque. */
@media screen and (max-width: 760px) {
  .grid-footer__tiles,
  .grid-footer__bar { grid-template-columns: repeat(2, minmax(0, 1fr)); }

  .grid-footer__portfolio { padding: 1.875rem 1.25rem; }
  .grid-footer__cta {
    align-self: stretch;
    justify-content: space-between;
    padding: 0 1rem;
    font-size: 0.9375rem;
  }

  .grid-footer__col--blog { grid-column: span 1; padding: 1.5rem 1.125rem; }
  .grid-footer__col--blog a { font-size: 1.125rem; }

  /* L'auteur à côté du blog, « Ailleurs » en ligne en dessous. */
  .grid-footer__pair { display: contents; }

  .grid-footer__pair .grid-footer__col {
    padding: 1.5rem 1.125rem;
    background: var(--peche);
    color: var(--encre);
  }

  .grid-footer__pair .grid-footer__col:last-child {
    grid-column: 1 / -1;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 0.875rem;
    padding: 0.75rem 1.125rem;
    background: var(--nuit);
    color: var(--creme);

    a { font-size: 1.0625rem; }

    .grid-footer__label {
      margin-bottom: 0 !important;
      color: #b8b2a7;
    }
  }

  .grid-footer__bar { grid-template-columns: minmax(0, 1fr) 64px; }
  .grid-footer__brand { grid-column: 1; min-height: 64px; padding: 0.5rem 1rem; gap: 0.625rem; }
  .grid-footer__mark { width: 32px; height: 32px; }
  .grid-footer__name { font-size: 1rem; }
  .grid-footer__job { font-size: 0.75rem; }

  .grid-footer__top {
    grid-column: 2;
    justify-content: center;
    min-height: 64px;
    padding: 0;

    span {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
    }
  }

  .grid-footer__legal {
    flex-direction: column;
    align-items: flex-start;
    padding: 1.25rem 1.125rem 1.75rem;
  }

  .grid-footer__lede { max-width: none; }
  .grid-footer__rights { text-align: left; white-space: normal; }
}
</style>
