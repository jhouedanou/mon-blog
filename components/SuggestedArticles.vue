<template>
  <section v-if="articles && articles.length" class="suggested">
    <span class="suggested__label">{{ label || $t('readNext') }}</span>
    <h3 class="suggested__heading">{{ $t('suggestedArticles') }}</h3>
    <div class="suggested__grid">
      <NuxtLink
        v-for="article in articles"
        :key="article._path"
        :to="article._path"
        class="suggested__card"
      >
        <div
          class="suggested__thumb"
          :class="{ 'suggested__thumb--no-image': !article.image }"
        >
          <img v-if="article.image" class="thumb-img" :src="article.image" :alt="imgText(article.title)" :title="imgText(article.title)" loading="lazy" decoding="async" />
          <ArticleThumbFallback v-if="!article.image" :seed="article._path" />
        </div>
        <div class="suggested__info">
          <span class="suggested__date">{{ formatDate(article.createdAt) }}</span>
          <span class="suggested__title">{{ article.title }}</span>
          <span class="suggested__arrow">{{ $t('read') }} →</span>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
import { useArticleImageText } from '~/composables/useImageText.js'

const imgText = useArticleImageText()
import { useI18n } from 'vue-i18n'
import { dateLocale } from '~/utils/i18n.js'

defineProps({
  articles: { type: Array, default: () => [] },
  label: { type: String, default: '' },
})

const { locale } = useI18n()

function formatDate(createdAt) {
  if (createdAt) {
    const date = new Date(createdAt)
    return new Intl.DateTimeFormat(dateLocale(locale.value), {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    }).format(date).replace('.', '')
  }
  return ''
}
</script>

<style lang="scss" scoped>
.suggested {
  margin-top: 3.5rem;
  padding-top: 2.5rem;
  border-top: 1px solid var(--border-color);
}

.suggested__label {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.875rem;
  color: var(--text-muted);
  margin-bottom: 0.5rem;
}

.suggested__heading {
  font-family: var(--font-display);
  font-weight: var(--weight-title);
  font-size: 2rem;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  margin: 0 0 1.5rem 0;
}

.suggested__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.suggested__card {
  text-decoration: none;
  display: flex;
  flex-direction: column;

  &:hover {

    .suggested__arrow {
      color: var(--accent);
      transform: translateX(3px);
    }

    .suggested__title {
      color: var(--accent);
    }
  }
}

.suggested__thumb {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  width: 100%;
  height: 150px;
  border-radius: var(--radius-lg);
  background-size: cover;
  background-position: center;
  filter: saturate(0.9);

  &--no-image {
    background: linear-gradient(135deg, var(--bg-card), var(--bg-secondary), color-mix(in srgb, var(--accent) 28%, var(--bg-secondary)));
  }
}

.suggested__info {
  padding: 0.9rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.suggested__date {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  color: var(--text-muted);
}

.suggested__title {
  font-family: var(--font-display);
  font-weight: var(--weight-title);
  font-size: 1.25rem;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
  transition: color 0.25s ease;
}

.suggested__arrow {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  color: var(--text-secondary);
  transition: color 0.25s ease, transform 0.25s ease;
  margin-top: 0.25rem;
}

@media screen and (max-width: 768px) {
  .suggested__grid {
    grid-template-columns: 1fr;
  }

  .suggested__card {
    flex-direction: row;
  }

  .suggested__thumb {
    width: 120px;
    min-width: 120px;
    height: auto;
    min-height: 100px;
    border-radius: 12px;
  }

  .suggested__info {
    padding: 0 0 0 1rem;
    justify-content: center;
  }
}
</style>
