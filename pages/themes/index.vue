<template>
  <div class="page-wrap">
    <header class="page-hero rail">
      <div class="page-hero__side">
        <p class="kicker"><b>{{ String(themes.length).padStart(3, '0') }}</b> / {{ $t('exploreBlog') }}</p>
      </div>
      <div>
        <h1 class="title-giant">{{ $t('themesTitle') }}</h1>
        <p class="page-hero__lede">{{ $t('themesLede') }}</p>
      </div>
    </header>

    <nav :aria-label="$t('themesNavLabel')">
      <ul class="theme-rows">
        <li v-for="(theme, index) in themes" :key="theme.slug" v-reveal="index">
          <NuxtLink :to="localePath(`/themes/${theme.slug}`)" class="theme-row rail">
            <span class="theme-row__side">
              <span class="kicker" aria-hidden="true">{{ String(index + 1).padStart(3, '0') }}</span>
              <span class="kicker"><b>{{ theme.label }}</b></span>
            </span>
            <span>
              <h2 class="title-huge theme-row__title">{{ theme.title }}</h2>
              <span class="theme-row__desc">{{ theme.description }}</span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <footer class="page-foot rail">
      <span></span>
      <NuxtLink :to="localePath('/tags')" class="line-link">
        {{ $t('seeAllTags') }} <i class="material-icons" aria-hidden="true">north_east</i>
      </NuxtLink>
    </footer>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '#i18n'
import { THEME_DEFINITIONS, localizeTheme } from '~/data/editorial.js'
import { useSeo } from '~/composables/useSeo.js'
import { collectionPageLd } from '~/utils/schema.js'
import { canonicalUrl } from '~/utils/site.js'

const { locale, t } = useI18n()
const localePath = useLocalePath()

const themes = THEME_DEFINITIONS.map((theme) => localizeTheme(theme, locale.value))

const pageUrl = canonicalUrl(localePath('/themes'))
const pageDescription = locale.value === 'en'
  ? 'Browse the blog by theme: tutorials, Apple, development, digital Africa and opinions.'
  : 'Explorez les articles du blog par thématique : tutoriels, Apple, développement, Afrique numérique et opinions.'

useSeo({
  title: t('themes'),
  description: pageDescription,
  canonical: pageUrl,
  imageIsCard: true,
  jsonLd: collectionPageLd({
    url: pageUrl,
    name: t('themes'),
    description: pageDescription,
    items: themes.map((theme) => ({ path: localePath(`/themes/${theme.slug}`), name: theme.title })),
    trail: [{ name: t('home'), path: localePath('/') }, { name: t('themes'), path: localePath('/themes') }],
  }),
})
</script>

<style lang="scss" scoped>
.theme-rows {
  margin: 0;
  padding: 0;
  list-style: none;
  border-bottom: 1px solid var(--rule);
}

.theme-row {
  padding: clamp(1.25rem, 2.6vw, 2.25rem) 0;
  border-top: 1px solid var(--rule);
  color: inherit;
  text-decoration: none;
  transition: opacity 0.35s ease;
}

.theme-row__side {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.6rem;
}

.theme-row__title {
  transition: transform 0.6s var(--ease-out), color 0.3s ease;
}

.theme-row__desc {
  display: block;
  max-width: 50ch;
  margin-top: 0.9rem;
  color: var(--text-muted);
  line-height: 1.5;
  transition: transform 0.6s var(--ease-out) 0.04s;
}

@media (hover: hover) {
  .theme-rows:hover .theme-row:not(:hover) {
    opacity: 0.4;
  }

  .theme-row:hover {
    .theme-row__title {
      transform: translateX(1rem);
      color: var(--accent);
    }

    .theme-row__desc {
      transform: translateX(1rem);
    }
  }
}

.page-foot {
  padding-top: clamp(2rem, 4vw, 3.5rem);
}
</style>
