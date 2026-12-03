<template>
  <div class="page-wrap">
    <header class="page-hero rail">
      <div class="page-hero__side">
        <NuxtLink :to="localePath('/tags')" class="page-hero__crumb">← {{ $t('tagsTitle') }}</NuxtLink>
        <p v-if="filtered.length" class="kicker">
          <b>{{ String(filtered.length).padStart(3, '0') }}</b> / {{ filtered.length > 1 ? $t('articles') : $t('article') }}
        </p>
      </div>
      <div>
        <h1 class="title-giant tag-title"><span class="tag-title__hash" aria-hidden="true">#</span>{{ displayTag }}</h1>
        <p class="page-hero__lede">{{ tagIntroduction }}</p>
      </div>
    </header>

    <ArticleRows v-if="filtered.length" :articles="filtered" heading-tag="h2" />
    <p v-else class="page-empty">{{ $t('noArticlesForTag') }}</p>

    <footer class="page-foot rail">
      <span></span>
      <NuxtLink :to="localePath('/tags')" class="line-link">
        {{ $t('backToTags') }} <i class="material-icons" aria-hidden="true">north_east</i>
      </NuxtLink>
    </footer>
  </div>
</template>

<script setup>
import { useImageText } from '~/composables/useImageText.js'
import ArticleRows from '~/components/ArticleRows.vue'

const imgText = useImageText()
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '#i18n'
import { useAsyncData } from '#app'
import { dateLocale } from '~/utils/i18n.js'
import { getArticleTags, slugifyTag } from '~/utils/tags.js'
import { getTagIntroduction } from '~/data/editorial.js'
import { useSeo } from '~/composables/useSeo.js'
import { ARTICLE_LIST_FIELDS } from '~/utils/content-fields.js'
import { collectionPageLd } from '~/utils/schema.js'
import { canonicalUrl } from '~/utils/site.js'

const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()

const tagSlug = computed(() => String(route.params.tag || '').toLowerCase())

const { data: articles } = await useAsyncData(
  `tag-archive-${locale.value}`,
  () => queryContent(locale.value).only(ARTICLE_LIST_FIELDS).sort({ createdAt: -1 }).find(),
)

const filtered = computed(() => {
  return (articles.value || []).filter((article) => {
    return getArticleTags(article).some((t) => slugifyTag(t) === tagSlug.value)
  })
})

const displayTag = computed(() => {
  const first = filtered.value[0]
  if (first) {
    const match = getArticleTags(first).find((t) => slugifyTag(t) === tagSlug.value)
    if (match) return match
  }
  return tagSlug.value.replace(/-/g, ' ')
})

const tagIntroduction = computed(() => getTagIntroduction(displayTag.value, locale.value))

function formatDate(d) {
  if (!d) return ''
  const date = new Date(d)
  if (isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(dateLocale(locale.value), { day: '2-digit', month: 'short', year: 'numeric' })
    .format(date)
    .replace('.', '')
}

function truncate(text, n) {
  const clean = String(text).replace(/<[^>]*>/g, '')
  return clean.length > n ? clean.slice(0, n) + '…' : clean
}

const pageUrl = computed(() => canonicalUrl(route.path))
const pageTitle = computed(() => `#${displayTag.value}`)
const pageDescription = computed(() =>
  locale.value === 'en'
    ? `Articles tagged #${displayTag.value} on Jean-Luc Houédanou's blog.`
    : `Articles tagués #${displayTag.value} sur le blog de Jean-Luc Houédanou.`,
)

useSeo(() => ({
  title: pageTitle.value,
  description: pageDescription.value,
  canonical: pageUrl.value,
  imageIsCard: true,
  // Archive vide : on la laisse crawlable mais hors index, et sans JSON-LD.
  robots: filtered.value.length ? 'index, follow' : 'noindex, follow',
  jsonLd: filtered.value.length
    ? collectionPageLd({
        url: pageUrl.value,
        name: pageTitle.value,
        description: pageDescription.value,
        items: filtered.value.map((a) => ({ path: a._path, name: a.title })),
        trail: [
          { name: t('home'), path: localePath('/') },
          { name: t('tagsTitle'), path: localePath('/tags') },
          { name: pageTitle.value, path: route.path },
        ],
      })
    : null,
}))
</script>

<style lang="scss" scoped>
.tag-title {
  text-transform: lowercase;
}

.tag-title__hash {
  color: var(--accent);
  margin-right: 0.04em;
}

.page-empty {
  padding: 2rem 0;
  color: var(--text-muted);
}

.page-foot {
  padding-top: clamp(2rem, 4vw, 3.5rem);
}
</style>
