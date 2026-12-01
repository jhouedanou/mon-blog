<template>
  <div class="tags-index">
    <div class="tags-index__container">
      <header class="tags-index__header">
        <span class="tags-index__eyebrow">{{ $t('exploreByTag') }}</span>
        <h1 class="tags-index__title">{{ $t('tagsTitle') }}</h1>
        <p class="tags-index__intro">{{ $t('tagsIntro') }}</p>
        <p class="tags-index__lede" v-if="tagEntries.length">
          {{ tagEntries.length }} {{ $t('tagsCountLabel') }}
        </p>
      </header>

      <ul v-if="tagEntries.length" class="tag-cloud" role="list">
        <li v-for="entry in tagEntries" :key="entry.slug">
          <NuxtLink
            :to="localePath(`/tags/${entry.slug}`)"
            class="tag-cloud__pill"
            :aria-label="`${entry.tag}, ${entry.count} ${entry.count > 1 ? $t('articles') : $t('article')}`"
          >
            <span class="tag-cloud__name">{{ entry.tag }}</span>
            <span class="tag-cloud__count" aria-hidden="true">{{ entry.count }}</span>
          </NuxtLink>
        </li>
      </ul>
      <p v-else class="tags-index__empty">{{ $t('noTags') }}</p>

      <footer class="tags-index__footer">
        <NuxtLink :to="localePath('/')" class="tags-index__back">
          <span class="tags-index__back-arrow">←</span>
          <span>{{ $t('backToArticles') }}</span>
        </NuxtLink>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAsyncData } from '#app'
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '#i18n'
import { getArticleTags, slugifyTag } from '~/utils/tags.js'
import { useSeo } from '~/composables/useSeo.js'
import { ARTICLE_LIST_FIELDS } from '~/utils/content-fields.js'
import { collectionPageLd } from '~/utils/schema.js'
import { canonicalUrl } from '~/utils/site.js'

const { locale, t } = useI18n()
const localePath = useLocalePath()

const { data: articles } = await useAsyncData(`all-tags-${locale.value}`, () =>
  queryContent(locale.value).only(ARTICLE_LIST_FIELDS).find()
)

// Dédupliqué par slug : « Claude Code » et « claude-code » mènent à la même
// URL, on n'affiche qu'une pastille (première graphie rencontrée).
const tagEntries = computed(() => {
  const bySlug = new Map()
  for (const article of articles.value || []) {
    for (const tag of getArticleTags(article)) {
      const slug = slugifyTag(tag)
      const entry = bySlug.get(slug) || { tag, count: 0, slug }
      entry.count += 1
      bySlug.set(slug, entry)
    }
  }
  return [...bySlug.values()]
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
})

const pageUrl = canonicalUrl(localePath('/tags'))
const pageDescription = locale.value === 'en'
  ? 'Every subject covered on the blog: tech, design, opinions, productivity and more.'
  : 'Tous les sujets abordés sur le blog : tech, design, opinions, productivité, et plus.'

useSeo(() => ({
  title: t('tagsTitle'),
  description: pageDescription,
  canonical: pageUrl,
  imageIsCard: true,
  jsonLd: tagEntries.value.length
    ? collectionPageLd({
        url: pageUrl,
        name: t('tagsTitle'),
        description: pageDescription,
        items: tagEntries.value.map((e) => ({ path: localePath(`/tags/${e.slug}`), name: `#${e.tag}` })),
        trail: [{ name: t('home'), path: localePath('/') }, { name: t('tagsTitle'), path: localePath('/tags') }],
      })
    : null,
}))
</script>

<style lang="scss" scoped>
.tags-index {
  background: transparent;
  font-family: var(--font-body);
}

.tags-index__container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 4rem 1.5rem 5rem;
}

.tags-index__header {
  padding-bottom: 2.5rem;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 3rem;
}

.tags-index__eyebrow {
  display: block;
  font-family: var(--font-body);
  font-size: var(--fs-1);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: var(--accent-2-text);
  margin-bottom: 1rem;
}

.tags-index__title {
  font-family: var(--font-display);
  font-size: var(--fs-4);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--text-primary);
  margin: 0 0 1rem;
}

.tags-index__lede {
  font-family: var(--font-body);
  font-size: var(--fs-1);
  letter-spacing: 0.08em;
  color: var(--text-muted);
  text-transform: uppercase;
  margin: 0;
}

.tags-index__intro {
  max-width: 62ch;
  margin: 0 0 1.25rem;
  font-size: var(--fs-2);
  line-height: 1.65;
  color: var(--text-secondary);
}

/* Liste d'étiquettes en texte : ni pavé ni pastille. */
.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  column-gap: 1.75rem;
  list-style: none;
  margin: 0;
  padding: 0;
}
.tag-cloud__pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 0.25em;
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: var(--fs-2);
  font-weight: 400;

  &:hover {
    color: var(--accent);
    text-decoration-color: currentColor;
  }
}
.tag-cloud__name {
  text-transform: lowercase;
}
.tag-cloud__count {
  font-size: var(--fs-1);
  color: var(--text-muted);
}

.tags-index__empty {
  color: var(--text-muted);
  text-align: center;
  padding: 2rem 0;
}

.tags-index__footer {
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-color);
}

.tags-index__back {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--text-primary);
  text-decoration: none;
  font-family: var(--font-body);
  font-size: var(--fs-1);
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  padding: 0.85rem 1.25rem;
  border: 1px solid var(--border-color);
  border-radius: 2px;

  &:hover {
    color: var(--accent);
    border-color: var(--accent);
    background: var(--accent-soft);

    .tags-index__back-arrow {
    }
  }
}

.tags-index__back-arrow {
  display: inline-block;
}
</style>
