<template>
    <div class="home">
        <!-- Ouverture : le dernier billet en lettres géantes. Le contenu passe
             avant l'auteur ; le h1 garde le nom du blog (c'est son texte qui
             compte pour Google, pas sa taille) et vit dans le rail. -->
        <section class="hero rail" aria-labelledby="home-title">
            <div class="hero__side">
                <h1 id="home-title" class="kicker hero__blog">{{ $t('blogOf') }} Jean-Luc Houédanou</h1>
                <p class="hero__lede">{{ $t('heroLede') }}</p>
                <NuxtLink v-if="featured" :to="featured._path" class="hero__media" tabindex="-1" aria-hidden="true">
                    <img
                        v-if="featured.image"
                        :src="featured.image"
                        :alt="imgText(featured.title)"
                        :title="imgText(featured.title)"
                        width="1200"
                        height="900"
                        fetchpriority="high"
                        decoding="async"
                    />
                    <ArticleThumbFallback v-else :seed="featured._path" />
                </NuxtLink>
            </div>
            <NuxtLink v-if="featured" :to="featured._path" class="hero__main">
                <p class="kicker">
                    <b>N° {{ pad3(total) }}</b> / {{ $t('latestPost') }}
                </p>
                <h2 :class="['hero__title', heroTitleClass]">{{ frenchSpacing(featured.title, locale) }}</h2>
                <p v-if="getExcerptText(featured, 220)" class="hero__excerpt">{{ getExcerptText(featured, 220) }}</p>
                <p class="hero__foot">
                    <span class="hero__cta">{{ $t('readArticle') }} <i class="material-icons" aria-hidden="true">arrow_forward</i></span>
                    <span class="kicker">
                        <time :datetime="featured.createdAt">{{ formatDate(featured.createdAt) }}</time>
                        <template v-if="featured.readingTime"> / {{ featured.readingTime }} {{ $t('readingTime') }}</template>
                    </span>
                </p>
            </NuxtLink>
        </section>

        <section class="journal" aria-labelledby="home-list-title">
            <div class="journal__head rail">
                <p class="kicker"><b>01</b> / {{ $t('journal') }}</p>
                <div class="journal__bar">
                    <h2 id="home-list-title" class="journal__title">
                        {{ isSearching ? $t('searchResults') : $t('latestArticles') }}
                    </h2>
                    <div class="journal__tools">
                        <SearchBar v-model="searchQuery" class="journal__search" />
                        <p class="kicker journal__count" aria-live="polite">
                            <template v-if="isSearching">{{ pad3(filteredArticles.length) }} / {{ pad3(total) }}</template>
                            <template v-else>{{ pad3(shownCount) }} / {{ pad3(total) }}</template>
                        </p>
                    </div>
                </div>
            </div>

            <ArticleRows v-if="listed.length" :articles="listed" :start="rowsStart" />

            <div v-else-if="isSearching" class="home-empty">
                <p>{{ $t('noArticles') }}</p>
                <button type="button" class="btn btn--secondary" @click="searchQuery = ''">{{ $t('clearSearch') }}</button>
            </div>

            <div v-if="!allLoaded" class="rail journal__more">
                <span></span>
                <button type="button" class="line-link" @click="loadMore">
                    {{ $t('loadMore') }} <i class="material-icons" aria-hidden="true">arrow_downward</i>
                </button>
            </div>
            <p v-else-if="!isSearching && listed.length" class="kicker home-end">{{ $t('endOfBlog') }}</p>
        </section>

        <!-- Les thématiques, en grandes lignes numérotées. -->
        <nav class="topics" aria-labelledby="home-topics-title">
            <div class="topics__head rail">
                <p v-reveal class="kicker"><b>02</b> / {{ $t('themes') }}</p>
                <ScrollWords id="home-topics-title" class="topics__lede" :text="$t('themesLede')" />
            </div>
            <ul class="topics__list">
                <li v-for="(theme, i) in themes" :key="theme.slug" v-reveal="i">
                    <NuxtLink :to="localePath(`/themes/${theme.slug}`)" class="topic rail">
                        <span class="kicker" aria-hidden="true">{{ pad3(i + 1) }}</span>
                        <span class="topic__name title-huge">{{ theme.label }}</span>
                    </NuxtLink>
                </li>
                <li v-reveal="themes.length">
                    <NuxtLink :to="localePath('/tags')" class="topic rail">
                        <span class="kicker" aria-hidden="true">{{ pad3(themes.length + 1) }}</span>
                        <span class="topic__name title-huge">{{ $t('allTags') }}</span>
                    </NuxtLink>
                </li>
            </ul>
        </nav>
    </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useArticleList } from '~/composables/useArticleList.js'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '#i18n'
import SearchBar from '~/components/SearchBar.vue'
import ArticleRows from '~/components/ArticleRows.vue'
import ScrollWords from '~/components/ScrollWords.vue'
import { getArticleSearchIntent, getArticleSearchText, THEME_DEFINITIONS, localizeTheme } from '~/data/editorial.js'
import { dateLocale } from '~/utils/i18n.js'
import { frenchSpacing } from '~/utils/typography.js'
import { useImageText } from '~/composables/useImageText.js'

const localePath = useLocalePath()
const imgText = useImageText()
const { locale } = useI18n()
const route = useRoute()
const router = useRouter()

// 1 billet à la une + 9 cartes : trois rangées pleines sur ordinateur.
const ITEMS_PER_PAGE = 10
const displayCount = ref(ITEMS_PER_PAGE)
const searchQuery = ref('')

const themes = computed(() =>
    THEME_DEFINITIONS.map((theme) => ({ slug: theme.slug, label: localizeTheme(theme, locale.value).label }))
)

const { data: articles } = await useArticleList()

const isSearching = computed(() => searchQuery.value.trim().length > 0)

const filteredArticles = computed(() => {
    if (!articles.value) return []
    if (!isSearching.value) return articles.value
    const q = searchQuery.value.toLowerCase().trim()
    return articles.value.filter(a => getArticleSearchText(a).includes(q))
})

// Hors recherche, le plus récent est à la une ; les cartes prennent la suite.
const featured = computed(() => (isSearching.value ? null : filteredArticles.value[0] || null))

const listed = computed(() => {
    const pool = isSearching.value ? filteredArticles.value : filteredArticles.value.slice(1)
    const limit = isSearching.value ? displayCount.value : displayCount.value - 1
    return pool.slice(0, Math.max(limit, 0))
})

// Numéro du billet : son rang depuis le premier billet du blog (le plus
// récent porte le plus grand). En recherche, on numérote les résultats.
const total = computed(() => (articles.value ? articles.value.length : 0))
const rowsStart = computed(() => (isSearching.value ? filteredArticles.value.length : Math.max(total.value - 1, 0)))
const pad3 = (n) => String(n).padStart(3, '0')
// Un titre long ne tient pas en lettres géantes : il passe à la taille du dessous.
const heroTitleClass = computed(() => ((featured.value?.title || '').length > 30 ? 'title-huge' : 'title-giant'))

const shownCount = computed(() => listed.value.length + (featured.value ? 1 : 0))

const allLoaded = computed(() => displayCount.value >= filteredArticles.value.length)

function loadMore() {
    displayCount.value += ITEMS_PER_PAGE - 1
}

watch(searchQuery, () => {
    displayCount.value = ITEMS_PER_PAGE
})

// Recherche partageable via `?q=` (cible du SearchAction déclaré dans app.vue).
// `/` est prérendu sans query et Cloudflare sert ce même HTML pour `/?q=nuxt` :
// lire `route.query.q` dans setup() provoquerait une erreur d'hydratation sur la
// page la plus importante du site. On l'applique donc APRÈS le montage.
const SEARCH_URL_DEBOUNCE = 300
let searchUrlTimer = null

function queryFromRoute() {
    const q = route.query.q
    return typeof q === 'string' ? q : ''
}

// Saisie → URL, debouncée et en `replace` : 8 caractères tapés = zéro entrée
// d'historique. Chaque watcher compare à la source de l'autre avant d'écrire.
watch(searchQuery, (value) => {
    clearTimeout(searchUrlTimer)
    searchUrlTimer = setTimeout(() => {
        const trimmed = value.trim()
        if (trimmed === queryFromRoute()) return
        const query = { ...route.query }
        if (trimmed) query.q = trimmed
        else delete query.q
        router.replace({ query })
    }, SEARCH_URL_DEBOUNCE)
})

// URL → saisie : retour arrière du navigateur, lien collé.
watch(() => route.query.q, () => {
    const fromRoute = queryFromRoute()
    if (fromRoute !== searchQuery.value.trim()) searchQuery.value = fromRoute
})

onMounted(() => {
    const initialQuery = queryFromRoute()
    if (initialQuery) searchQuery.value = initialQuery
})

onUnmounted(() => {
    clearTimeout(searchUrlTimer)
})

function isNew(article) {
    if (!article.createdAt) return false
    const created = new Date(article.createdAt).getTime()
    const sevenDays = 7 * 24 * 60 * 60 * 1000
    return (Date.now() - created) < sevenDays
}

function getExcerptText(article, max = 140) {
    const content = getArticleSearchIntent(article)
    const text = content.replace(/<[^>]*>/g, '')
    return text.length > max ? text.slice(0, max).trimEnd() + '…' : text
}

function formatDate(createdAt) {
    if (createdAt) {
        const date = new Date(createdAt)
        if (isNaN(date.getTime())) return ''
        return new Intl.DateTimeFormat(dateLocale(locale.value), {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).format(date).replace('.', '')
    }
    return ''
}
</script>

<style lang="scss" scoped>
.home {
    max-width: var(--wrap);
    margin: 0 auto;
    padding: 0 var(--gutter);
}

/* ==========================================
   Ouverture : le dernier billet
   ========================================== */
.hero {
    /* Ouverture courte : les billets suivants se voient dès le premier écran. */
    padding: clamp(1.5rem, 3vw, 2.5rem) 0 0;
    align-items: stretch;
}

.hero__side {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
}

.hero__blog {
    color: var(--text-primary);
}

.hero__lede {
    max-width: 34ch;
    margin: 0;
    color: var(--text-muted);
    font-size: 1rem;
    line-height: 1.5;
}

.hero__media {
    display: block;
    width: min(100%, 24rem);
    margin-top: auto;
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
        transition: transform 1.2s var(--ease-out);
    }
}

.hero__main {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 1.1rem;
    color: inherit;
    text-decoration: none;
}

.hero__title {
    transition: color 0.4s ease;
}

.hero__excerpt {
    max-width: 50ch;
    margin: 0;
    font-size: 1.2rem;
    line-height: 1.5;
    color: var(--text-muted);
}

.hero__foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 2rem;
    margin: 0;
    padding-top: 1.1rem;
    border-top: 1px solid var(--rule);
    transition: border-color 0.4s ease;
}

.hero__cta {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    font-size: 1.15rem;
    font-weight: 500;
    color: var(--accent);

    .material-icons {
        font-size: 1.4rem;
        transition: transform 0.5s var(--ease-out);
    }
}

@media (hover: hover) {
    .hero:has(.hero__main:hover, .hero__media:hover) {
        .hero__media img {
            transform: scale(1.05);
        }

        .hero__foot {
            border-color: var(--accent);
        }

        .hero__cta .material-icons {
            transform: translateX(8px);
        }
    }
}

/* Entrée du titre au chargement : il monte, une fois. */
.hero__main > * {
    animation: hero-in 1.1s var(--ease-out) both;
}

.hero__main > :nth-child(2) { animation-delay: 0.08s; }
.hero__main > :nth-child(3) { animation-delay: 0.16s; }
.hero__main > :nth-child(4) { animation-delay: 0.24s; }

@keyframes hero-in {
    from {
        opacity: 0;
        transform: translateY(2.5rem);
    }
}

/* ==========================================
   01 / Journal
   ========================================== */
.journal {
    padding: clamp(2rem, 4vw, 3.25rem) 0 0;
}

.journal__head {
    align-items: center;
    padding-bottom: 1.25rem;
}

/* Titre de liste discret : ce sont les billets qu'on veut voir. */
.journal__title {
    margin: 0;
    font-family: var(--font-display);
    font-size: var(--fs-row);
    font-weight: 300;
    line-height: 1.1;
    letter-spacing: -0.025em;
}

.journal__bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 2rem;
}

.journal__tools {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem 2rem;
    flex: 1 1 22rem;
    max-width: 34rem;
}

.journal__search {
    flex: 1 1 18rem;
    max-width: 30rem;
}

.journal__count {
    font-variant-numeric: tabular-nums;
}

.journal__more {
    padding-top: clamp(2rem, 4vw, 3.5rem);
}

.home-empty {
    display: grid;
    justify-items: start;
    gap: 1rem;
    padding: 2rem 0;
    color: var(--text-muted);
}

.home-end {
    padding-top: 2rem;
    text-align: right;
}

/* ==========================================
   02 / Thématiques
   ========================================== */
.topics {
    padding: clamp(4rem, 10vw, 9rem) 0 clamp(3rem, 8vw, 7rem);
}

.topics__head {
    padding-bottom: clamp(2rem, 4vw, 3.5rem);
}

.topics__lede {
    max-width: 44ch;
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(1.4rem, 2.4vw, 2.1rem);
    font-weight: 300;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: var(--text-primary);
}

.topics__list {
    margin: 0;
    padding: 0;
    list-style: none;
    border-bottom: 1px solid var(--rule);
}

.topic {
    align-items: baseline;
    padding: clamp(0.9rem, 1.8vw, 1.5rem) 0;
    border-top: 1px solid var(--rule);
    color: inherit;
    text-decoration: none;
    transition: opacity 0.35s ease;
}

.topic__name {
    transition: transform 0.6s var(--ease-out), color 0.3s ease;
}

@media (hover: hover) {
    .topics__list:hover .topic:not(:hover) {
        opacity: 0.38;
    }

    .topic:hover .topic__name {
        transform: translateX(1.1rem);
        color: var(--accent);
    }
}

@media screen and (max-width: 900px) {
    .hero {
        min-height: 0;
    }

    .hero__media {
        width: 100%;
        margin-top: 0.75rem;
        aspect-ratio: 16 / 10;
    }

    .hero__side {
        order: 2;
    }

    .hero__blog {
        order: -1;
    }

    .topic {
        row-gap: 0.15rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    .hero__main > * {
        animation: none;
    }
}
</style>
