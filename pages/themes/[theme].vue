<template>
  <div v-if="theme" class="page-wrap">
    <header class="page-hero rail">
      <div class="page-hero__side">
        <NuxtLink :to="localePath('/themes')" class="page-hero__crumb">← {{ $t('themes') }}</NuxtLink>
        <p class="kicker"><b>{{ theme.label }}</b></p>
        <p class="kicker">
          {{ String(filteredArticles.length).padStart(3, '0') }} / {{ filteredArticles.length > 1 ? $t('articles') : $t('article') }} {{ $t('inThisSelection') }}
        </p>
      </div>
      <div>
        <h1 class="title-giant">{{ theme.title }}</h1>
        <p class="page-hero__lede">{{ theme.intro }}</p>
      </div>
    </header>

    <section aria-labelledby="theme-articles-title">
      <h2 id="theme-articles-title" class="visually-hidden">{{ $t('themeArticlesHeading') }}</h2>
      <ArticleRows v-if="filteredArticles.length" :articles="filteredArticles" />
      <p v-else class="page-empty">{{ $t('noArticlesForTheme') }}</p>
    </section>

    <footer class="page-foot rail">
      <span></span>
      <div>
        <NuxtLink :to="localePath('/themes')" class="line-link">
          {{ $t('allThemes') }} <i class="material-icons" aria-hidden="true">north_east</i>
        </NuxtLink>
        <NuxtLink :to="localePath('/tags')" class="line-link page-foot__second">
          {{ $t('exploreTags') }} <i class="material-icons" aria-hidden="true">north_east</i>
        </NuxtLink>
      </div>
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
import { getArticleTags } from '~/utils/tags.js'
import { dateLocale } from '~/utils/i18n.js'
import { getArticleSearchIntent, getThemeDefinition, articleMatchesTheme, localizeTheme } from '~/data/editorial.js'
import { useSeo } from '~/composables/useSeo.js'
import { ARTICLE_LIST_FIELDS } from '~/utils/content-fields.js'
import { collectionPageLd } from '~/utils/schema.js'
import { canonicalUrl } from '~/utils/site.js'

const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()
const themeDefinition = getThemeDefinition(route.params.theme)

if (!themeDefinition) {
  throw createError({ statusCode: 404, statusMessage: t('themeNotFound') })
}

const theme = localizeTheme(themeDefinition, locale.value)

const { data: articles } = await useAsyncData(`theme-${theme.slug}-${locale.value}`, () =>
  queryContent(locale.value).only(ARTICLE_LIST_FIELDS).sort({ createdAt: -1 }).find(),
)

const filteredArticles = computed(() =>
  (articles.value || []).filter((article) => articleMatchesTheme(article, theme)),
)

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(dateLocale(locale.value), {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date).replace('.', '')
}

const pageUrl = canonicalUrl(localePath(`/themes/${theme.slug}`))

useSeo(() => ({
  title: theme.title,
  description: theme.description,
  canonical: pageUrl,
  imageIsCard: true,
  // Thématique vide : crawlable mais hors index, et sans JSON-LD.
  robots: filteredArticles.value.length ? 'index, follow' : 'noindex, follow',
  jsonLd: filteredArticles.value.length
    ? collectionPageLd({
        url: pageUrl,
        name: theme.title,
        description: theme.description,
        items: filteredArticles.value.map((a) => ({ path: a._path, name: a.title })),
        trail: [
          { name: t('home'), path: localePath('/') },
          { name: t('themes'), path: localePath('/themes') },
          { name: theme.title, path: localePath(`/themes/${theme.slug}`) },
        ],
      })
    : null,
}))
</script>

<style lang="scss" scoped>
.page-empty {
  padding: 2rem 0;
  color: var(--text-muted);
}

.page-foot {
  padding-top: clamp(2rem, 4vw, 3.5rem);
}

.page-foot__second {
  border-top: 0;
}
</style>
