<template>
  <!-- Liste d'articles en lignes numérotées : numéro et vignette dans le rail,
       titre en serif, accroche, date et durée. Partagée par l'accueil, les
       pages d'étiquette et de thématique. -->
  <ol class="rows" :reversed="descending">
    <li v-for="(article, i) in articles" :key="article._path" v-reveal="i % 5" class="rows__item">
      <NuxtLink :to="article._path" class="row rail">
        <div class="row__side">
          <span class="row__num" aria-hidden="true">{{ numberFor(i) }}</span>
          <div class="row__thumb">
            <img
              v-if="article.image"
              :src="article.image"
              :alt="imgText(article.title)"
              :title="imgText(article.title)"
              width="640"
              height="400"
              loading="lazy"
              decoding="async"
            />
            <ArticleThumbFallback v-else :seed="article._path" />
          </div>
        </div>
        <div class="row__main">
          <div class="row__text">
            <component :is="headingTag" class="row__title">{{ frenchSpacing(article.title, locale) }}</component>
            <p v-if="excerptFor(article)" class="row__excerpt">{{ excerptFor(article) }}</p>
          </div>
          <p class="row__meta">
            <span class="row__meta-num" aria-hidden="true">{{ numberFor(i) }}</span>
            <span v-if="isNew(article)" class="row__new">{{ $t('newBadge') }}</span>
            <time :datetime="article.createdAt">{{ formatDate(article.createdAt) }}</time>
            <span v-if="article.readingTime">{{ pad(article.readingTime) }} min</span>
          </p>
        </div>
      </NuxtLink>
    </li>
  </ol>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { getArticleSearchIntent } from '~/data/editorial.js'
import { dateLocale } from '~/utils/i18n.js'
import { frenchSpacing } from '~/utils/typography.js'
import { useArticleImageText } from '~/composables/useImageText.js'

const props = defineProps({
  articles: { type: Array, required: true },
  // Numéro de la première ligne. En ordre décroissant (le défaut), la liste
  // va du plus récent au plus ancien : 081, 080, 079…
  start: { type: Number, default: 0 },
  descending: { type: Boolean, default: true },
  headingTag: { type: String, default: 'h3' },
  excerptLength: { type: Number, default: 150 },
})

const { locale } = useI18n()
const imgText = useArticleImageText()

const pad = (n, size = 2) => String(n).padStart(size, '0')

function numberFor(index) {
  const first = props.start || (props.descending ? props.articles.length : 1)
  return pad(props.descending ? first - index : first + index, 3)
}

function excerptFor(article) {
  const text = (getArticleSearchIntent(article) || article.description || '').replace(/<[^>]*>/g, '')
  return text.length > props.excerptLength ? text.slice(0, props.excerptLength).trimEnd() + '…' : text
}

function isNew(article) {
  if (!article.createdAt) return false
  return Date.now() - new Date(article.createdAt).getTime() < 7 * 24 * 60 * 60 * 1000
}

function formatDate(createdAt) {
  const date = new Date(createdAt)
  if (!createdAt || Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(dateLocale(locale.value), { day: '2-digit', month: 'short', year: 'numeric' })
    .format(date).replace('.', '')
}
</script>

<style lang="scss" scoped>
.rows {
  margin: 0;
  padding: 0;
  list-style: none;
  border-bottom: 1px solid var(--rule);
}

.row {
  padding: clamp(1.25rem, 2.4vw, 2rem) 0;
  border-top: 1px solid var(--rule);
  color: inherit;
  text-decoration: none;
  transition: opacity 0.35s ease;
}

.row__side {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.25rem;
}

.row__num,
.row__meta {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.row__num {
  padding-top: 0.5rem;
  transition: color 0.3s ease;
}

.row__thumb {
  width: min(15rem, 58%);
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--bg-card);

  img,
  :deep(svg) {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.9s var(--ease-out);
  }
}

.row__main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: 2rem;
  align-items: start;
}

.row__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--fs-row);
  font-weight: 300;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: var(--text-primary);
  text-wrap: balance;
  transition: transform 0.6s var(--ease-out), color 0.3s ease;
}

.row__excerpt {
  max-width: 52ch;
  margin: 0.7rem 0 0;
  font-size: 1.02rem;
  line-height: 1.5;
  color: var(--text-muted);
  transition: transform 0.6s var(--ease-out) 0.04s;
}

.row__meta {
  display: grid;
  gap: 0.3rem;
  justify-items: end;
  margin: 0;
  padding-top: 0.5rem;
  white-space: nowrap;
}

.row__meta-num {
  display: none;
}

.row__new {
  color: var(--accent);
  font-weight: 600;
}

/* Survol : la ligne visée reste nette, les autres s'effacent ; le titre
   glisse, la vignette zoome. Seulement avec une vraie souris. */
@media (hover: hover) {
  .rows:hover .row:not(:hover) {
    opacity: 0.42;
  }

  .row:hover {
    .row__title,
    .row__excerpt {
      transform: translateX(0.9rem);
    }

    .row__num {
      color: var(--accent);
    }

    .row__thumb img {
      transform: scale(1.07);
    }
  }
}

.row:focus-visible {
  outline-offset: 6px;
}

@media screen and (max-width: 900px) {
  .row.rail {
    grid-template-columns: 6.5rem minmax(0, 1fr);
    column-gap: 1rem;
    row-gap: 0;
  }

  .row__num {
    display: none;
  }

  .row__thumb {
    width: 100%;
    aspect-ratio: 1;
  }

  .row__main {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 0.6rem;
  }

  .row__excerpt {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: 0.95rem;
  }

  .row__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem 0.9rem;
    justify-items: start;
    order: -1;
    padding-top: 0;
  }

  .row__meta-num {
    display: inline;
    color: var(--accent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .row,
  .row__title,
  .row__excerpt,
  .row__thumb img {
    transition: none;
    transform: none !important;
  }
}
</style>
