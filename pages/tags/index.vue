<template>
  <div class="page-wrap">
    <header class="page-hero rail">
      <div class="page-hero__side">
        <p class="kicker">{{ $t('exploreByTag') }}</p>
        <p v-if="tagEntries.length" class="kicker">
          <b>{{ String(tagEntries.length).padStart(3, '0') }}</b> / {{ $t('tagsCountLabel') }}
        </p>
      </div>
      <div>
        <h1 class="title-giant">{{ $t('tagsTitle') }}</h1>
        <p class="page-hero__lede">{{ $t('tagsIntro') }}</p>
      </div>
    </header>

    <!-- Les étiquettes en serif, de plus en plus petites : la taille dit le
         nombre de billets. -->
    <ul v-if="tagEntries.length" class="tag-cloud" role="list">
      <li v-for="(entry, i) in tagEntries" :key="entry.slug" v-reveal="i % 8">
        <NuxtLink
          :to="localePath(`/tags/${entry.slug}`)"
          class="tag-cloud__link"
          :class="`tag-cloud__link--${sizeOf(entry.count)}`"
          :aria-label="`${entry.tag}, ${entry.count} ${entry.count > 1 ? $t('articles') : $t('article')}`"
        >
          <span class="tag-cloud__name">{{ entry.tag }}</span>
          <sup class="tag-cloud__count" aria-hidden="true">{{ entry.count }}</sup>
        </NuxtLink>
      </li>
    </ul>
    <p v-else class="page-empty">{{ $t('noTags') }}</p>

    <footer class="page-foot rail">
      <span></span>
      <NuxtLink :to="localePath('/themes')" class="line-link">
        {{ $t('themes') }} <i class="material-icons" aria-hidden="true">north_east</i>
      </NuxtLink>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAsyncData } from '#app'
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '#i18n'
import { getArticleTags, slugifyTag, getTagColor } from '~/utils/tags.js'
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

// La taille d'une étiquette suit son nombre de billets.
function sizeOf(count) {
  if (count >= 20) return 'xl'
  if (count >= 8) return 'l'
  if (count >= 3) return 'm'
  return 's'
}
</script>

<style lang="scss" scoped>
.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem clamp(1rem, 2.4vw, 2.25rem);
  margin: 0;
  padding: clamp(1.5rem, 3vw, 2.5rem) 0;
  list-style: none;
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
}

.tag-cloud__link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.3rem;
  min-height: 44px;
  font-family: var(--font-display);
  font-weight: 300;
  line-height: 1.05;
  letter-spacing: -0.025em;
  color: var(--text-primary);
  text-decoration: none;
  text-transform: lowercase;
  transition: color 0.3s ease, opacity 0.35s ease;

  &--xl { font-size: var(--fs-giant); }
  &--l { font-size: var(--fs-huge); }
  &--m { font-size: clamp(1.75rem, 3.2vw, 3rem); }
  &--s { font-size: clamp(1.35rem, 2vw, 1.85rem); color: var(--text-secondary); }
}

.tag-cloud__count {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  color: var(--accent);
}

@media (hover: hover) {
  .tag-cloud:hover .tag-cloud__link:not(:hover) {
    opacity: 0.38;
  }

  .tag-cloud__link:hover {
    color: var(--accent);
  }
}

.page-empty {
  padding: 2rem 0;
  color: var(--text-muted);
}

.page-foot {
  padding-top: clamp(2rem, 4vw, 3.5rem);
}
</style>
