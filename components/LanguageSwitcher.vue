<template>
    <nav class="language-switcher" :aria-label="$t('language')">
        <NuxtLink
            v-for="item in items"
            :key="item.code"
            :to="item.to"
            class="language-switcher__link"
            :class="{ 'is-active': item.code === locale }"
            :aria-current="item.code === locale ? 'true' : null"
            :aria-label="item.label"
            :title="item.label"
            :hreflang="HREFLANG[item.code] || item.code"
            @click="rememberLanguage(item.code)"
        >{{ item.short }}</NuxtLink>
    </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useSwitchLocalePath } from '#i18n'
import { translatedArticlePath, articleLocaleFromPath, rememberLanguage, isChineseLocale, isTranslatedToChinese, HREFLANG } from '~/utils/i18n.js'

const route = useRoute()
const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

// Les articles vivent dans content/<locale>/<slug> : leur URL porte déjà la
// langue (/fr/<slug>, /en/<slug>) et switchLocalePath produirait /en/fr/<slug>.
// Pour le reste du site (accueil, tags, thématiques), on s'appuie sur i18n.
//
// Exception : un tag n'a pas le même slug d'une langue à l'autre (afrique,
// africa). Depuis une page de tag, l'autre langue renvoie vers son index des
// tags ; la langue courante reste sur la page.
const TAG_PAGE = /^(\/(en|zh-cn|zh-tw|zh-hk))?\/tags\/[^/]+\/?$/

function otherLocalePath(code) {
    const sameSlugs = isChineseLocale(code) && isChineseLocale(locale.value)
    if (TAG_PAGE.test(route.path) && code !== locale.value && !sameSlugs) return code === 'fr' ? '/tags' : `/${code}/tags`
    return switchLocalePath(code)
}

// Le chinois n'apparaît pas sur un billet qui n'est pas encore traduit.
const { untranslatedSlugs } = useAppConfig()
const SHORT = { 'zh-cn': '简', 'zh-tw': '繁', 'zh-hk': '粵' }

const hasChinese = computed(() =>
    !articleLocaleFromPath(route.path) || isTranslatedToChinese(route.path, untranslatedSlugs)
)

const items = computed(() =>
    locales.value.filter((entry) => hasChinese.value || !isChineseLocale(entry.code)).map((entry) => {
        const code = entry.code
        return {
            code,
            short: SHORT[code] || code.toUpperCase(),
            to: translatedArticlePath(route.path, code) || otherLocalePath(code),
            label: isChineseLocale(code) ? entry.name : code === 'en' ? t('switchToEnglish') : t('switchToFrench'),
        }
    })
)
</script>

<style scoped>
/* « FR / EN » en texte, comme dans la barre du haut du portfolio. */
.language-switcher {
    display: inline-flex;
    align-items: center;
}
.language-switcher__link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    min-height: 44px;
    font-family: var(--font-sans);
    font-size: 0.875rem;
    font-weight: 400;
    color: var(--text-muted);
    text-decoration: none;
    transition: color 0.2s ease;
}
.language-switcher__link + .language-switcher__link::before {
    content: '/';
    margin-right: 0.45rem;
    color: var(--text-muted);
}
.language-switcher__link:hover {
    color: var(--text-primary);
}
.language-switcher__link.is-active {
    color: var(--accent);
}
</style>
