<template>
  <div>
    <div class="home home--top">
        <!-- Ouverture courte : le contenu passe avant l'auteur. Le h1 porte le
             nom du site, car c'est son texte qui compte pour Google, pas sa taille. -->
        <section class="home-intro" aria-labelledby="home-title">
            <div class="home-intro__text">
                <span class="label">{{ $t('blogLabel') }}</span>
                <h1 id="home-title" class="home-intro__title">{{ $t('blogName') }}</h1>
            </div>
            <SearchBar v-model="searchQuery" class="home-intro__search" />
            <nav class="home-intro__themes" :aria-label="$t('themesNavLabel')">
                <span class="home-intro__themes-title">{{ $t('browseThemes') }}</span>
                <NuxtLink
                    v-for="theme in themes"
                    :key="theme.slug"
                    :to="localePath(`/themes/${theme.slug}`)"
                    class="chip"
                >{{ theme.label }}</NuxtLink>
                <NuxtLink :to="localePath('/tags')" class="chip chip--copper">{{ $t('allTags') }}</NuxtLink>
            </nav>
        </section>

        <div v-if="isSearching && !filteredArticles.length" class="home-empty">
            <p>{{ $t('noArticles') }}</p>
            <button type="button" class="btn btn--secondary" @click="searchQuery = ''">{{ $t('clearSearch') }}</button>
        </div>
    </div>

    <!-- Mode animé : les mêmes billets en mosaïque. -->
    <section v-if="mode !== 'classique'" v-show="gridArticles.length" class="home-mosaic when-anime" :aria-label="$t('latestTitle') + ' ' + $t('latestTitleEm')">
        <HomeGrid
            :articles="gridArticles"
            :title-of="(article) => frenchSpacing(article.title, locale)"
            :date-of="(article) => formatDate(article.createdAt, 'long')"
            :alt-of="(article) => imgText(article.title)"
        />
        <button v-if="gridCount < filteredArticles.length" type="button" class="home-mosaic__more" @click="gridCount += GRID_STEP">{{ $t('loadMore') }}</button>
    </section>

    <!-- Mode classique : seul montré sans JavaScript. -->
    <div v-if="mode !== 'anime'" class="home when-classic">
        <!-- Billet à la une : le plus récent, hors recherche, en grande photo. -->
        <NuxtLink
            v-if="featured"
            :to="featured._path"
            class="featured"
        >
            <div class="featured__media">
                <!-- `lazy` : cachée en mode animé, elle ne doit pas s'y télécharger. -->
                <img
                    v-if="featured.image"
                    :src="featured.image"
                    :style="featured.imagePosition ? { objectPosition: featured.imagePosition } : undefined"
                    :alt="imgText(featured.title)"
                    :title="imgText(featured.title)"
                    width="1600"
                    height="1200"
                    loading="lazy"
                    fetchpriority="high"
                    decoding="async"
                />
                <ArticleThumbFallback v-else class="thumb-fallback-fill" :seed="featured._path" />
            </div>
            <p class="card-meta">
                <span class="card-meta__num">01<template v-if="isNew(featured)"> · {{ $t('newBadge') }}</template><template v-if="firstTag(featured)"> · {{ firstTag(featured) }}</template></span>
                <span>
                    <time :datetime="featured.createdAt">{{ formatDate(featured.createdAt) }}</time>
                    <template v-if="featured.readingTime"> · {{ featured.readingTime }} {{ $t('readingTime') }}</template>
                </span>
            </p>
            <h2 class="featured__title">{{ frenchSpacing(featured.title, locale) }}</h2>
            <p v-if="getExcerptText(featured, 220)" class="featured__excerpt">{{ getExcerptText(featured, 220) }}</p>
        </NuxtLink>

        <section class="home-list" aria-labelledby="home-list-title">
            <div class="home-list__head">
                <h2 id="home-list-title" class="home-list__title">
                    <template v-if="isSearching">{{ $t('searchResults') }}</template>
                    <template v-else>{{ $t('latestTitle') }}<br><em>{{ $t('latestTitleEm') }}</em></template>
                </h2>
                <p class="home-list__count" aria-live="polite">
                    <template v-if="isSearching">{{ filteredArticles.length }} / {{ articles ? articles.length : 0 }}</template>
                    <template v-else>{{ shownCount }} / {{ articles ? articles.length : 0 }}</template>
                </p>
            </div>

            <ul v-if="cards.length" class="card-grid">
                <li v-for="(article, index) in cards" :key="article._path" :class="{ 'is-wide': !isSearching && index < 2 }">
                    <NuxtLink :to="article._path" class="card">
                        <div class="card__media">
                            <img
                                v-if="article.image"
                                :src="article.image"
                                :alt="imgText(article.title)"
                                :title="imgText(article.title)"
                                width="800"
                                height="600"
                                loading="lazy"
                                decoding="async"
                            />
                            <ArticleThumbFallback v-else class="thumb-fallback-fill" :seed="article._path" />
                        </div>
                        <p class="card-meta">
                            <span class="card-meta__num">{{ number(index + (featured ? 2 : 1)) }}<template v-if="firstTag(article)"> · {{ firstTag(article) }}</template></span>
                            <time :datetime="article.createdAt">{{ formatDate(article.createdAt) }}</time>
                        </p>
                        <h3 class="card__title">{{ frenchSpacing(article.title, locale) }}</h3>
                        <p v-if="getExcerptText(article)" class="card__excerpt">{{ getExcerptText(article) }}</p>
                    </NuxtLink>
                </li>
            </ul>

            <template v-if="rows.length">
                <h2 class="home-list__older">{{ $t('olderArticles') }}</h2>
                <ul class="row-list">
                    <li v-for="article in rows" :key="article._path">
                        <NuxtLink :to="article._path" class="row">
                            <time class="row__date" :datetime="article.createdAt">{{ formatDate(article.createdAt) }}</time>
                            <span class="row__title">{{ frenchSpacing(article.title, locale) }}</span>
                            <span v-if="firstTag(article)" class="row__tag">{{ firstTag(article) }}</span>
                        </NuxtLink>
                    </li>
                </ul>
            </template>

            <div v-if="!allLoaded" class="home-more">
                <button type="button" class="btn btn--secondary" @click="loadMore">
                    {{ $t('loadMore') }}
                </button>
            </div>
            <p v-else-if="!isSearching && listed.length" class="home-end">{{ $t('endOfBlog') }}</p>
        </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useArticleList } from '~/composables/useArticleList.js'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '#i18n'
import HomeGrid from '~/components/HomeGrid.vue'
import SearchBar from '~/components/SearchBar.vue'
import { getArticleSearchIntent, getArticleSearchText, THEME_DEFINITIONS, localizeTheme } from '~/data/editorial.js'
import { dateLocale } from '~/utils/i18n.js'
import { frenchSpacing } from '~/utils/typography.js'
import { useArticleImageText } from '~/composables/useImageText.js'
import { useViewMode } from '~/composables/useViewMode.js'

const localePath = useLocalePath()
const imgText = useArticleImageText()
const { locale } = useI18n()
const { mode } = useViewMode()
const route = useRoute()
const router = useRouter()

// 1 billet à la une, 2 grandes cartes, 3 cartes, puis la liste « Plus anciens ».
const ITEMS_PER_PAGE = 13
const CARD_COUNT = 5
const displayCount = ref(ITEMS_PER_PAGE)
const searchQuery = ref('')
// Mosaïque : 30 tuiles, soit deux fois le motif de utils/home-grid.js.
const GRID_STEP = 30
const gridCount = ref(GRID_STEP)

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

const gridArticles = computed(() => filteredArticles.value.slice(0, gridCount.value))

// Hors recherche, le plus récent est à la une ; les cartes prennent la suite.
const featured = computed(() => (isSearching.value ? null : filteredArticles.value[0] || null))

const listed = computed(() => {
    const pool = isSearching.value ? filteredArticles.value : filteredArticles.value.slice(1)
    const limit = isSearching.value ? displayCount.value : displayCount.value - 1
    return pool.slice(0, Math.max(limit, 0))
})

const shownCount = computed(() => listed.value.length + (featured.value ? 1 : 0))

// Hors recherche : les 5 suivants en cartes, le reste en lignes. En recherche :
// tout en cartes, pour voir les photos des résultats.
const cards = computed(() => (isSearching.value ? listed.value : listed.value.slice(0, CARD_COUNT)))
const rows = computed(() => (isSearching.value ? [] : listed.value.slice(CARD_COUNT)))

function number(n) {
    return String(n).padStart(2, '0')
}

function firstTag(article) {
    const tag = Array.isArray(article.tags) ? article.tags[0] : ''
    return tag ? tag.charAt(0).toUpperCase() + tag.slice(1) : ''
}

const allLoaded = computed(() => displayCount.value >= filteredArticles.value.length)

function loadMore() {
    displayCount.value += 10
}

watch(searchQuery, () => {
    displayCount.value = ITEMS_PER_PAGE
    gridCount.value = GRID_STEP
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

function formatDate(createdAt, month = 'short') {
    if (createdAt) {
        const date = new Date(createdAt)
        if (isNaN(date.getTime())) return ''
        return new Intl.DateTimeFormat(dateLocale(locale.value), {
            day: month === 'long' ? 'numeric' : '2-digit',
            month,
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
    /* Sur mobile, la ligne d'étiquettes déborde jusqu'aux bords de l'écran :
       `clip` coupe sans créer de zone de défilement (contrairement à `hidden`). */
    overflow-x: clip;
}

/* ==========================================
   Ouverture : courte, priorité aux billets
   ========================================== */
.home-intro {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(280px, 360px);
    align-items: center;
    gap: 1rem 2.5rem;
    padding: clamp(1rem, 2.4vw, 1.75rem) 0 1.5rem;
}

.home-intro__text {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem 1.5rem;
}

/* Le h1 garde le nom du site pour le référencement, en petit, comme celui
   du portfolio. */
.home-intro__title {
    margin: 0;
    font-family: var(--font-sans);
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.4;
    letter-spacing: 0;
    color: var(--text-muted);
}

.home-intro__themes {
    grid-column: 1 / -1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
}

.home-intro__themes-title {
    margin-right: 0.5rem;
    font-size: 0.875rem;
    color: var(--text-muted);
}

/* ==========================================
   Mosaïque du mode animé : bord à bord, dans les fonds des scènes
   ========================================== */
.home-mosaic { background: #0b0e18; }

.home-mosaic__more {
    display: block;
    width: 100%;
    min-height: 6rem;
    border: 0;
    background: #c27a5b;
    color: #1b1420;
    font-family: var(--font-sans);
    font-size: clamp(1.4rem, 3vw, 2.2rem);
    font-weight: 900;
    letter-spacing: -0.03em;
    cursor: pointer;

    &:hover { background: #e0a083; }
    &:focus-visible { outline: 4px solid #1b1420; outline-offset: -8px; }
}

/* ==========================================
   Métadonnées : numéro et thème en cuivre, date à droite
   ========================================== */
.card-meta {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.25rem 1rem;
    margin: 1.1rem 0 0.6rem;
    font-size: 0.875rem;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
}

.card-meta__num {
    color: var(--accent);
}

.thumb-fallback-fill {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

/* ==========================================
   À la une : grande photo, grand titre
   ========================================== */
.featured {
    display: block;
    text-decoration: none;
    color: inherit;

    &:hover {
        .featured__media img { transform: scale(1.02); }
        .featured__title { color: var(--accent); }
    }
}

.featured__media {
    position: relative;
    aspect-ratio: 3 / 1;
    overflow: hidden;
    border-radius: var(--radius-lg);
    background: var(--bg-secondary);

    img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.8s var(--ease-out);
    }
}

.featured__title {
    max-width: 22ch;
    margin: 0;
    font-size: clamp(2.3rem, 5vw, 4.6rem);
    line-height: 1.02;
    letter-spacing: -0.025em;
    transition: color 0.2s ease;
}

.featured__excerpt {
    max-width: 62ch;
    margin: 1rem 0 0;
    color: var(--text-muted);
    font-size: 1.1rem;
    line-height: 1.6;
}

/* ==========================================
   Liste
   ========================================== */
.home-list {
    margin-top: clamp(4rem, 8vw, 6.5rem);
}

.home-list__head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 2.25rem;
}

.home-list__title {
    margin: 0;
    font-size: clamp(2.2rem, 4vw, 3.4rem);
    line-height: 1.02;
    letter-spacing: -0.025em;
}

.home-list__count {
    margin: 0;
    font-size: 0.875rem;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
}

/* Grille sur 6 colonnes : les 2 premières cartes en prennent 3, les
   suivantes 2. */
.card-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 3.5rem 2rem;
    margin: 0;
    padding: 0;
    list-style: none;

    > li {
        display: flex;
        grid-column: span 2;
    }

    > li.is-wide {
        grid-column: span 3;

        .card__media { aspect-ratio: 4 / 3; }
        .card__title { font-size: clamp(1.6rem, 2.2vw, 2rem); }
    }
}

/* Carte de la section blog du portfolio : photo arrondie sans bordure,
   numéro cuivre, date à droite, titre en serif, résumé gris. */
.card {
    display: flex;
    flex-direction: column;
    width: 100%;
    text-decoration: none;
    color: inherit;

    &:hover {
        .card__media img { transform: scale(1.03); }
        .card__title { color: var(--accent); }
    }
}

.card__media {
    position: relative;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-radius: 14px;
    background: var(--bg-secondary);

    img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.8s var(--ease-out);
    }
}

.card__title {
    margin: 0 0 0.6rem;
    font-size: 1.45rem;
    line-height: 1.15;
    letter-spacing: -0.015em;
    transition: color 0.2s ease;
}

.card__excerpt {
    margin: 0;
    color: var(--text-muted);
    font-size: 0.97rem;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* Plus anciens : des lignes date, titre, thème. */
.home-list__older {
    margin: clamp(4rem, 7vw, 6rem) 0 1rem;
    font-size: clamp(2rem, 3.4vw, 2.8rem);
    line-height: 1.05;
}

.row-list {
    margin: 0;
    padding: 0;
    list-style: none;
}

.row {
    display: grid;
    grid-template-columns: 9rem minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 2rem;
    padding: 1.15rem 0;
    border-top: 1px solid var(--border-color);
    text-decoration: none;
    color: inherit;

    &:hover .row__title {
        color: var(--accent);
    }
}

.row__date,
.row__tag {
    font-size: 0.875rem;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
}

.row__title {
    font-family: var(--font-display);
    font-weight: var(--weight-title);
    font-size: 1.5rem;
    line-height: 1.2;
    letter-spacing: -0.015em;
    color: var(--text-primary);
    transition: color 0.2s ease;
}

.home-more,
.home-empty {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    padding: 2.5rem 0 0;
}

.home-empty {
    align-items: center;
    padding: 3rem 1rem;
    text-align: center;

    p {
        margin: 0;
        color: var(--text-muted);
    }
}

.home-end {
    margin: 2.5rem 0 0;
    font-size: 0.875rem;
    color: var(--text-muted);
}

/* ==========================================
   Responsive
   ========================================== */
@media screen and (max-width: 1023px) {
    .home-intro {
        grid-template-columns: 1fr;
    }

    .card-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));

        > li,
        > li.is-wide {
            grid-column: span 1;
        }
    }

    .featured__media {
        aspect-ratio: 2 / 1;
    }
}

@media screen and (max-width: 640px) {
    .home-intro {
        gap: 0.9rem;
        padding-bottom: 1.25rem;
    }

    /* Une seule ligne d'étiquettes qui défile, au lieu de trois lignes
       empilées avant le premier billet. */
    .home-intro__themes {
        flex-wrap: nowrap;
        overflow-x: auto;
        margin: 0 calc(-1 * var(--gutter));
        padding: 0 var(--gutter) 0.25rem;
        scrollbar-width: none;

        &::-webkit-scrollbar {
            display: none;
        }

        > * {
            flex-shrink: 0;
        }
    }

    .featured__media {
        aspect-ratio: 4 / 3;
        border-radius: 14px;
    }

    .card-grid {
        grid-template-columns: 1fr;
        gap: 2.75rem;
    }

    .home-list__head {
        flex-wrap: wrap;
    }

    .row {
        grid-template-columns: 1fr;
        gap: 0.3rem;
    }

    .row__tag {
        display: none;
    }
}

/* ==========================================
   Mode animé : l'ouverture devient une bande de cases, dans la suite de
   l'en-tête (GridHeader.vue). La recherche à gauche, le titre et les thèmes à droite.
   ========================================== */
html[data-mode='anime'] .home--top {
    max-width: none;
    padding: 0;
}

html[data-mode='anime'] .home-intro {
    /* Fonds fixes, comme les tuiles : la bande ne suit pas le thème. */
    --text-primary: #f3eee5;
    --text-muted: #c9c3b9;
    --accent: #e0a083;
    --pad: clamp(1rem, 2vw, 1.75rem);

    grid-template-columns: repeat(4, minmax(0, 1fr));
    align-items: stretch;
    gap: 0;
    padding: 0;
    background: #0b0e18;
}

html[data-mode='anime'] .home-intro__search {
    grid-column: 1;
    grid-row: 1 / span 2;
    display: flex;
    align-items: center;
    padding: 0 var(--pad);
    background: #f3eee5;

    :deep(.search-bar__input-wrapper) { flex: 1; }
    :deep(.search-bar__icon) { left: 0; color: #0b0e18; font-weight: 700; }

    :deep(.search-bar__input) {
        padding-left: 2.1rem;
        padding-right: 0;
        border: 0;
        border-radius: 0;
        color: #0b0e18;
        font-size: 1rem;
        font-weight: 600;
        box-shadow: none;

        &::placeholder { color: #4a4640; font-size: 1rem; }
        &:focus-visible { outline: 3px solid #0b0e18; outline-offset: 2px; }
    }
}

html[data-mode='anime'] .home-intro__text {
    grid-column: 2 / -1;
    grid-row: 1;
    padding: 0.875rem var(--pad) 0;
}

html[data-mode='anime'] .home-intro__themes {
    grid-column: 2 / -1;
    grid-row: 2;
    gap: 4px;
    padding: 0.5rem var(--pad) 0.875rem;

    .chip {
        padding: 0 1rem;
        border: 0;
        border-radius: 0;
        background: #192236;
        color: #f3eee5;
        font-size: 0.9375rem;
        font-weight: 700;

        &:hover { background: #26324d; color: #f3eee5; }
    }

    .chip--copper {
        background: #e0a083;
        color: #1b1420;

        &:hover { background: #c27a5b; color: #1b1420; }
    }
}

html[data-mode='anime'] .home-intro__themes-title { margin-right: 0.75rem; }

html[data-mode='anime'] .home-empty { padding: 2.5rem var(--gutter); }

@media screen and (max-width: 1023px) {
    html[data-mode='anime'] .home-intro { grid-template-columns: minmax(0, 1fr); }

    html[data-mode='anime'] .home-intro__text,
    html[data-mode='anime'] .home-intro__search,
    html[data-mode='anime'] .home-intro__themes {
        grid-column: 1;
        grid-row: auto;
    }

    html[data-mode='anime'] .home-intro__text { padding: 0.75rem 1rem; }
    html[data-mode='anime'] .home-intro__search { min-height: 56px; padding: 0 1rem; }

    html[data-mode='anime'] .home-intro__themes {
        flex-wrap: nowrap;
        overflow-x: auto;
        margin: 0;
        padding: 0.5rem 1rem;
        scrollbar-width: none;

        &::-webkit-scrollbar { display: none; }
        > * { flex-shrink: 0; }
    }

    html[data-mode='anime'] .home-intro__themes-title { display: none; }
}
</style>
