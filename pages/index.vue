<template>
    <div class="home-page">
        <ArticleList />
    </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '#i18n'
import { useSeo } from '~/composables/useSeo.js'
import { webPageLd } from '~/utils/schema.js'
import { canonicalUrl } from '~/utils/site.js'

const { locale } = useI18n()
const localePath = useLocalePath()
const isEnglish = locale.value === 'en'

const homeUrl = canonicalUrl(localePath('/'))
const homeDescription = isEnglish
  ? 'The blog of Jean-Luc Houédanou, freelance web developer in Abidjan, Côte d\'Ivoire. Posts on the web, servers, AI, tools and everyday life.'
  : 'Blog de Jean-Luc Houédanou, développeur web freelance à Abidjan, en Côte d\'Ivoire. Billets sur le web, les serveurs, l\'IA, les outils et le quotidien.'

useSeo({
  // Titre complet : la home ne prend pas le suffixe du titleTemplate global.
  title: isEnglish
    ? 'Jean-Luc Houédanou, freelance web developer in Abidjan'
    : 'Jean-Luc Houédanou, développeur web freelance à Abidjan',
  titleTemplate: null,
  description: homeDescription,
  canonical: homeUrl,
  imageIsCard: true,
  jsonLd: webPageLd({ url: homeUrl, name: isEnglish ? 'Jean-Luc Houédanou, freelance web developer in Abidjan' : 'Jean-Luc Houédanou, développeur web freelance à Abidjan', description: homeDescription, breadcrumb: false }),
})
</script>
