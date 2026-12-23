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
import { IMAGE_BRAND } from '~/utils/image-text.js'

const { locale } = useI18n()
const localePath = useLocalePath()
const isEnglish = locale.value === 'en'

const homeUrl = canonicalUrl(localePath('/'))
const CHINESE_DESCRIPTIONS = {
  'zh-cn': 'Jean-Luc Houédanou的博客，他是科特迪瓦阿比让的自由网页开发者。写网页、服务器、AI、工具和日常生活。',
  'zh-tw': 'Jean-Luc Houédanou的部落格，他是象牙海岸阿必尚的接案網頁開發者。寫網頁、伺服器、AI、工具和日常生活。',
  'zh-hk': 'Jean-Luc Houédanou嘅網誌，佢係科特迪瓦阿比讓嘅自由身網頁開發者。寫網頁、伺服器、AI、工具同日常生活。',
}
const homeTitle = IMAGE_BRAND[locale.value]
const homeDescription = CHINESE_DESCRIPTIONS[locale.value] || (isEnglish
  ? 'The blog of Jean-Luc Houédanou, freelance web developer in Abidjan, Côte d\'Ivoire. Posts on the web, servers, AI, tools and everyday life.'
  : 'Blog de Jean-Luc Houédanou, développeur web freelance à Abidjan, en Côte d\'Ivoire. Billets sur le web, les serveurs, l\'IA, les outils et le quotidien.')

useSeo({
  // Titre complet : la home ne prend pas le suffixe du titleTemplate global.
  title: homeTitle,
  lang: locale.value,
  titleTemplate: null,
  description: homeDescription,
  canonical: homeUrl,
  imageIsCard: true,
  jsonLd: webPageLd({ url: homeUrl, name: homeTitle, description: homeDescription, breadcrumb: false, lang: locale.value }),
})
</script>
