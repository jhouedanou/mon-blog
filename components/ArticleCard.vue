<template>
    <article class="article-card">
        <div class="language-switch">
            <nuxt-link v-for="locale in $i18n.locales" :key="locale.code"
                :to="localePath(switchLocalePath(locale.code))">
                {{ locale.name }}
            </nuxt-link>
        </div>
        <h2 class="article-title">{{ formatTitle(article.title) }}</h2>
        <div class="article-meta">
            <span class="article-date">{{ formatDate(article.createdAt) }}</span>
        </div>
        <div class="article-content" v-html="article.body?.html || article.description"></div>

    </article>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

const props = defineProps({
    article: {
        type: Object,
        required: true
    }
})

const { locale, t } = useI18n()
const route = useRoute()
const router = useRouter()

const articleUrl = computed(() => `${window.location.origin}${route.path}`)
const networks = ['facebook', 'twitter', 'linkedin']

function switchLocalePath(localeCode) {
    const { pathname, search, hash } = window.location
    const baseUrl = pathname.replace(/^\/[a-z]{2}/, '')
    return `/${localeCode}${baseUrl}${search}${hash}`
}

function formatTitle(title) {
    return cleanHtmlEntities(decodeHtmlEntities(title))
}
function formatDate(createdAt) {
    if (createdAt) {
        const date = new Date(createdAt)
        return date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })
    }
    return 'Date inconnue'
}


function decodeHtmlEntities(text) {
    const textArea = document.createElement('textarea')
    textArea.innerHTML = text
    return textArea.value.replace(/'/g, "'")
}

function cleanHtmlEntities(text) {
    return text
        .replace(/–/g, '–')
        .replace(/'/g, "'")
        .replace(/ /g, ' ')
}

function formatDate(path) {
    const match = path.match(/\/(\d{4})\/(\d{2})\//)
    return match ? `${match[2]}/${match[1]}` : 'Date inconnue'
}

function estimateReadTime(content) {
    const wordsPerMinute = 200
    const wordCount = content?.split(/\s+/).length || 0
    return Math.ceil(wordCount / wordsPerMinute)
}

function shareArticle(network) {
    console.log(`Partage sur ${network}`)
}

function getNetworkIcon(network) {
    switch (network) {
        case 'facebook': return 'f'
        case 'twitter': return 't'
        case 'linkedin': return 'in'
        default: return ''
    }
}
</script>


<style lang="scss" scoped>
.article-image {
    width: 100%;
    height: auto;
    object-fit: cover;
    border-radius: 4px;
    margin-bottom: 1rem;
}

.article-card {
    font-family: var(--font-body);
    margin: 2rem auto;
    padding: 2rem;
    background-color: var(--c-ink);
    border-radius: 4px;
}

.article-card:hover {
}

.article-title {
    font-family: var(--font-display);
    font-size: var(--fs-3);
    font-weight: 700;
    margin-bottom: 0.5rem;
    color: #292929;
    line-height: 1.3;
}

.article-meta {
    display: flex;
    align-items: center;
    font-size: var(--fs-1);
    color: #757575;
    margin-bottom: 1rem;
}

.article-date {
    margin-right: 1rem;
}

.article-read-time::before {
    content: '';
    margin-right: 0.5rem;
}

.article-content {
    margin-bottom: 1.5rem;
    line-height: 1.6;
    color: inherit;
}

.article-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.read-more {
    display: inline-block;
    text-decoration: none;
    color: #666;
    font-weight: 700;
}

.read-more:hover {
    color: var(--accent);
}

.share-buttons {
    display: flex;
}

.share-network-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    margin-left: 0.5rem;
    font-size: var(--fs-1);
    color: #757575;
    background-color: var(--bg-card);
    border: none;
    border-radius: 50%;
    cursor: pointer;
}

.share-network-button:hover {
    background-color: var(--bg-card);
    color: #292929;
}

.icon {
    font-size: 1rem;
}

.language-switch {
    margin-bottom: 1rem;

    a {
        margin-right: 1rem;
        text-decoration: none;
        color: #666;
        font-weight: 700;
    }

    a:hover {
        color: var(--accent);
    }
}
</style>
