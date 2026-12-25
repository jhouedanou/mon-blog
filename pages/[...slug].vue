<template>
  <div class="article-wrapper" v-if="article">
    <ClientOnly>
      <ReadingBar :key="article._path" :title="article.title" :scenes="hasScenes" />
    </ClientOnly>

    <section class="article-hero" :class="{ 'article-hero--full': !article.image, 'article-hero--scenes': hasScenes && article.image }">
      <header class="article-header">
        <span v-if="articleTags.length" class="label article-header__label">{{ capitalize(articleTags[0]) }}</span>
        <h1 class="article-header__title">{{ frenchSpacing(article.title, locale) }}</h1>
        <p class="article-header__meta">
          <!-- Signature visible : confirme en HTML l'auteur déclaré en JSON-LD. -->
          <NuxtLink to="/a-propos" rel="author" class="article-header__author">{{ $t('byAuthor') }} Jean-Luc Houédanou</NuxtLink>
          <span aria-hidden="true">·</span>
          <time :datetime="article.createdAt">{{ formatDate(article.createdAt) }}</time>
          <template v-if="readingTime">
            <span aria-hidden="true">·</span>
            <span>{{ readingTime }} {{ $t('readingTime') }}</span>
          </template>
        </p>
        <!-- Le lecteur choisit : le texte, ou les scènes seules (blocs ::scene). -->
        <div v-if="hasScenes" class="article-header__modes">
          <ReadingSwitch />
          <button v-if="view === 'animation'" type="button" class="btn btn--secondary article-header__play" @click="player.toggle"><i class="material-icons" aria-hidden="true">{{ playing ? 'pause' : 'play_arrow' }}</i> {{ playing ? $t('scenePause') : $t('scenePlay') }}</button>
        </div>
        <p v-else-if="hasAnimatic" class="article-header__modes">
          <button v-if="animated" type="button" class="btn btn--secondary" @click="toText">{{ $t('readText') }} <i class="material-icons" aria-hidden="true">arrow_downward</i></button>
          <button v-else type="button" class="btn btn--secondary" @click="showScenes"><i class="material-icons" aria-hidden="true">play_arrow</i> {{ $t('animaticOpen') }}</button>
        </p>
        <div v-if="articleTags.length" class="article-header__tags" :aria-label="$t('articleTagsLabel')">
          <NuxtLink
            v-for="tag in articleTags"
            :key="tag"
            :to="localePath(`/tags/${slugifyTag(tag)}`)"
            class="chip"
          >#{{ tag }}</NuxtLink>
        </div>
        <div v-if="articleThemes.length" class="article-header__themes">
          <span>{{ $t('explore') }}</span>
          <NuxtLink v-for="themeItem in articleThemes" :key="themeItem.slug" :to="localePath(`/themes/${themeItem.slug}`)" class="chip chip--copper">
            {{ localizeTheme(themeItem, locale).label }}
          </NuxtLink>
        </div>
      </header>
      <div v-if="article.image" class="article-hero__media">
        <img :src="article.image" :style="article.imagePosition ? { objectPosition: article.imagePosition } : undefined" :alt="imgText(article.title)" :title="imgText(article.title)" width="1600" height="1200" fetchpriority="high" decoding="async" />
      </div>
    </section>

    <!-- Les scènes ne viennent qu'au clic sur « Voir en animé » : le billet s'ouvre sur son texte. -->
    <ArticleAnimatic v-if="animated" ref="animaticEl" :article="article" @skip="toText" />

    <div class="article-layout">
      <article ref="textEl" class="article-container" tabindex="-1">
        <div v-if="articleSummary" class="article-summary">
          <span class="article-summary__label">{{ $t('summary') }}</span>
          <p>{{ articleSummary }}</p>
        </div>

        <div class="article-content">
          <!-- :head="false" : sinon useContentHead écrase og:image/description avec le front matter brut (WebP). -->
          <ContentDoc :head="false" />
        </div>

        <!-- Hors de .article-content : la typographie du billet (liens soulignés,
             paragraphes, titres) ne doit pas déteindre sur ces blocs. -->
        <div class="article-after">
          <p v-if="hasScenes && view === 'animation'" class="article-after__view"><button type="button" class="btn btn--primary" @click="toFullText">{{ $t('readFullText') }}</button></p>
          <div class="social-share">
            <p class="social-share__label">{{ $t('share') }}</p>
            <div class="sharethis-inline-share-buttons"></div>
          </div>

          <ArticleNavigation :prev="prevArticle" :next="nextArticle" />

          <SuggestedArticles
            :articles="suggestedArticles"
            :label="$t('readNextSameThemes')"
          />

          <DisqusComments :pageUrl="currentUrl" :pageIdentifier="article._path" />

          <div class="article-links">
            <a target="_blank" rel="noopener" href="https://jeanluchouedanou.blogspot.com/">{{ $t('oldArticles') }} <i class="material-icons" aria-hidden="true">north_east</i></a>
          </div>
        </div>

        <footer class="article-footer">
          <NuxtLink :to="localePath('/')" class="btn btn--secondary back-to-articles">
            <i class="material-icons" aria-hidden="true">arrow_back</i>
            <span>{{ $t("backToArticles") }}</span>
          </NuxtLink>
        </footer>
      </article>

      <ClientOnly>
        <TableOfContents v-if="tocLinks.length >= 2" :links="tocLinks" />
      </ClientOnly>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { useLocalePath } from "#i18n";
import { onMounted, watch, computed, nextTick, provide, ref } from "vue";
import { dateLocale, translatedArticlePath, LOCALE_CODES } from "~/utils/i18n.js";
import ArticleAnimatic from "~/components/ArticleAnimatic.vue";
import DisqusComments from "~/components/DisqusComments.vue";
import ArticleNavigation from "~/components/ArticleNavigation.vue";
import SuggestedArticles from "~/components/SuggestedArticles.vue";
import TableOfContents from "~/components/TableOfContents.vue";
import { getArticleTags, slugifyTag } from "~/utils/tags.js";
import { getReadingStats } from "~/utils/reading.js";
import { canonicalUrl, absoluteUrl } from "~/utils/site.js";
import { ogImageFor } from "~/utils/og.js";
import { articleImageText } from "~/utils/image-text.js";
import { articleGraph } from "~/utils/schema.js";
import { frenchSpacing } from "~/utils/typography.js";
import { useArticleImageText } from "~/composables/useImageText.js";
import { useSeo } from "~/composables/useSeo.js";
import { useJump } from "~/composables/useJump.js";
import { useScenePlayer } from "~/composables/useScenePlayer.js";
import { useReadingView } from "~/composables/useReadingView.js";
import { isAnimatedInText } from "~/data/animatics/index.js";
import { ARTICLE_LIST_FIELDS } from "~/utils/content-fields.js";
import {
  THEME_DEFINITIONS,
  articleMatchesTheme,
  getArticleSearchIntent,
  localizeTheme,
} from "~/data/editorial.js";

definePageMeta({ key: (route) => route.path });

const route = useRoute();
const { locale, t } = useI18n();
const localePath = useLocalePath();
const imgText = useArticleImageText();
const textEl = ref(null);
const toText = useJump(textEl, 96);
const hasAnimatic = !isAnimatedInText(route.path);
const animated = ref(false);
const animaticEl = ref(null);
const toScenes = useJump(computed(() => animaticEl.value?.$el));
async function showScenes() {
  animated.value = true;
  await nextTick();
  toScenes();
  window.gtag?.("event", "animatic_open", { article: route.path.split("/").pop() });
}

// Pas de `watch` sur `route.path` : avec la transition `out-in`, il relançait la
// requête sur la page suivante et affichait « Article introuvable ». La clé de
// page recrée déjà le composant à chaque chemin.
const { data: article } = await useAsyncData(
  `article-${route.path}`,
  () => queryContent(route.path).findOne()
);

// Un chemin sans document est un vrai 404, pas une page en 200 affichant un
// message : les anciennes URLs WordPress restaient sinon des soft-404 pour Google.
if (!article.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Article introuvable",
    fatal: true,
  });
}

// `only()` est obligatoire ici : cette liste ne sert qu'à l'article précédent,
// au suivant et aux trois suggestions, mais sans elle chaque page d'article
// désérialisait le corps entier des 48 billets.
const { data: allArticles } = await useAsyncData(`all-articles-${locale.value}`, () =>
  queryContent(locale.value).only(ARTICLE_LIST_FIELDS).sort({ createdAt: -1 }).find()
);

// Nouveau modèle : le billet porte ses scènes dans son texte (blocs `::scene`,
// components/content/Scene.vue). Le lecteur choisit entre le texte et l'animation.
const { view, choose } = useReadingView();
const nodeText = (node) => (node.type === "text" ? node.value : (node.children || []).map(nodeText).join(""));
// Une scène annonce la partie qui la suit : son titre est l'intertitre placé juste
// après le bloc. La scène d'ouverture, en tête du billet, n'en a pas.
const chapters = computed(() => {
  const nodes = (article.value.body?.children || []).filter((node) => node.type === "element");
  const titles = nodes.flatMap((node, i) => (node.tag === "scene" ? [nodes[i + 1]?.tag === "h2" ? frenchSpacing(nodeText(nodes[i + 1]), locale.value) : ""] : []));
  const total = String(titles.filter(Boolean).length).padStart(2, "0");
  let n = 0;
  return titles.map((title) => ({ title, number: title ? String(++n).padStart(2, "0") : "", total }));
});
const hasScenes = computed(() => chapters.value.length > 0);
const player = useScenePlayer();
const { playing } = player;
watch(view, () => player.stop());
// Après la dernière scène : le texte, depuis son début.
async function toFullText() {
  await choose("texte");
  toText();
}
provide("scene-article", article.value);
provide("scene-counter", { value: 0 });
provide("scene-player", { ...player, chapters });

// Implémentation partagée avec ArticleList (voir utils/reading.js) ; `words`
// alimente aussi `wordCount` et `timeRequired` du BlogPosting.
const readingStats = computed(() => getReadingStats(article.value?.body));
const readingTime = computed(() => readingStats.value.minutes || null);

// Les billets déclarent `description` dans leur front matter ; `summary` reste
// accepté pour ceux qui en fournissent un explicitement.
const articleSummary = computed(
  () => article.value?.summary || article.value?.description || ""
);

const tocLinks = computed(() => {
  if (!article.value?.body?.toc?.links) return [];
  return article.value.body.toc.links;
});

const currentIndex = computed(() => {
  if (!allArticles.value || !article.value) return -1;
  return allArticles.value.findIndex((a) => a._path === article.value._path);
});

const prevArticle = computed(() => {
  if (!allArticles.value || currentIndex.value <= 0) return null;
  return allArticles.value[currentIndex.value - 1];
});

const nextArticle = computed(() => {
  if (!allArticles.value || currentIndex.value < 0) return null;
  if (currentIndex.value >= allArticles.value.length - 1) return null;
  return allArticles.value[currentIndex.value + 1];
});

const articleTags = computed(() => getArticleTags(article.value));

const articleThemes = computed(() => {
  if (!article.value) return [];
  return THEME_DEFINITIONS.filter((theme) => articleMatchesTheme(article.value, theme));
});

const suggestedArticles = computed(() => {
  if (!allArticles.value || !article.value) return [];
  const excludePaths = new Set([
    article.value._path,
    prevArticle.value?._path,
    nextArticle.value?._path,
  ]);
  const currentDate = new Date(article.value.createdAt).getTime();
  const currentTagSlugs = new Set(articleTags.value.map(slugifyTag));
  const currentThemeSlugs = new Set(articleThemes.value.map((theme) => theme.slug));

  return allArticles.value
    .filter((a) => !excludePaths.has(a._path))
    .map((candidate) => {
      const sharedTags = getArticleTags(candidate)
        .map(slugifyTag)
        .filter((tag) => currentTagSlugs.has(tag)).length;
      const sharedThemes = THEME_DEFINITIONS
        .filter((theme) => currentThemeSlugs.has(theme.slug) && articleMatchesTheme(candidate, theme))
        .length;
      const distanceInDays = Math.abs(new Date(candidate.createdAt).getTime() - currentDate) / 86400000;

      return {
        article: candidate,
        score: (sharedTags * 100) + (sharedThemes * 35) - Math.min(distanceInDays / 365, 2),
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ article: relatedArticle }) => relatedArticle);
});

const currentUrl = computed(() => canonicalUrl(route.path));
// La meta description vient de `description` (120 à 160 caractères, rédigée
// pour la SERP). `searchIntent` est une question éditoriale, pas un extrait.
const metaDescription = computed(() =>
  String(article.value?.description || "").trim() ||
  getArticleSearchIntent(article.value) ||
  (locale.value === "en"
    ? "An article from Jean-Luc Houédanou's blog on technology, development and digital culture."
    : "Article du blog de Jean-Luc Houédanou sur la technologie, le développement et la culture numérique.")
);

// Le même billet existe dans chaque langue sous le même slug : on l'annonce
// à Google avec des <link rel="alternate" hreflang>, en plus de la canonique.
useHead(() => ({
  link: [
    ...LOCALE_CODES.map((code) => ({
      rel: "alternate",
      hreflang: code,
      href: canonicalUrl(translatedArticlePath(route.path, code) || route.path),
    })),
    {
      rel: "alternate",
      // Anglais par défaut pour les visiteurs dont la langue n'est pas le français.
      hreflang: "x-default",
      href: canonicalUrl(translatedArticlePath(route.path, "en") || route.path),
    },
  ],
}));
// Carte JPEG 1200x630 générée hors ligne : X et LinkedIn ne rendent pas le WebP.
const ogImage = computed(() => absoluteUrl(ogImageFor(article.value?.image)));

useSeo(() => ({
  title: article.value?.title,
  description: metaDescription.value,
  canonical: currentUrl.value,
  image: ogImage.value,
  // Même texte que les images du billet : mention du blog et « développeur web freelance à Abidjan ».
  imageAlt: articleImageText(article.value?.title, locale.value),
  imageIsCard: true,
  type: "article",
  publishedTime: article.value?.createdAt,
  modifiedTime: article.value?.updatedAt,
  tags: articleTags.value,
  lang: locale.value,
  jsonLd: articleGraph({
    article: article.value,
    url: currentUrl.value,
    image: ogImage.value,
    description: metaDescription.value,
    tags: articleTags.value,
    themes: articleThemes.value,
    stats: readingStats.value,
    lang: locale.value,
  }),
}));

function loadShareThis() {
  if (window.__sharethis__) {
    window.__sharethis__.initialize();
    return;
  }
  const s1 = document.createElement('script');
  s1.src = 'https://platform-api.sharethis.com/js/sharethis.js#property=671678124be62400139baad2&product=inline-share-buttons';
  s1.async = true;
  document.head.appendChild(s1);
}

onMounted(() => {
  loadShareThis();
});

watch(() => route.path, () => {
  nextTick(() => {
    loadShareThis();
  });
});

function formatDate(createdAt) {
  if (createdAt) {
    const date = new Date(createdAt);
    return date.toLocaleDateString(dateLocale(locale.value), {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  return t("unknownDate");
}

function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}
</script>

<style lang="scss" scoped>
.article-wrapper {
  font-family: var(--font-body);
  color: var(--text-primary);
  line-height: 1.7;
  background: transparent;
  /* `overflow-x: clip` seul suffit à empêcher le débordement horizontal ;
     `hidden` forcerait un contexte de défilement qui casserait le
     `position: sticky` de la table des matières. `overflow-y: visible`
     doit rester explicite pour la même raison. */
  overflow-x: clip;
  overflow-y: visible;
}

/* Table des matières en colonne gauche (sticky), lecture à droite.
   La colonne de lecture tient 66 à 72 signes par ligne en Figtree 18 px. */
.article-layout {
  display: grid;
  grid-template-columns: minmax(200px, 240px) minmax(0, 640px);
  justify-content: center;
  align-items: start;
  gap: clamp(2rem, 5vw, 5rem);
  max-width: var(--wrap);
  width: 100%;
  margin: 0 auto;
  padding: 0 var(--gutter);
}

/* La TOC est après l'article dans le DOM (elle peut être absente) :
   on la force dans la première colonne. */
.article-layout > .article-container {
  grid-column: 2;
  grid-row: 1;
}

.article-layout > :deep(.toc) {
  grid-column: 1;
  grid-row: 1;
  width: 100%;
}

/* Sans TOC (article court), la colonne de lecture reste centrée. */
.article-layout:not(:has(> .toc)) {
  grid-template-columns: minmax(0, 640px);

  > .article-container {
    grid-column: 1;
  }
}

/* ==========================================
   Ouverture : label, grand titre en Fraunces, puis la photo pleine largeur,
   comme les grandes images du portfolio.
   ========================================== */
.article-hero {
  max-width: var(--wrap);
  margin: 0 auto;
  padding: clamp(2.5rem, 6vh, 4rem) var(--gutter) clamp(3rem, 7vh, 4.5rem);
}

.article-hero__media {
  margin-top: clamp(2rem, 4vw, 3rem);

  img {
    display: block;
    width: 100%;
    aspect-ratio: 21 / 9;
    object-fit: cover;
    border-radius: var(--radius-lg);
  }
}

/* Billet avec scènes, en mode animé : le premier écran. Titre à gauche,
   miniature à droite, puis le texte complet en dessous. */
@media screen and (min-width: 901px) {
  html[data-mode='anime'] .article-hero--scenes {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    gap: clamp(2rem, 4vw, 4.5rem);
    align-items: center;
    min-height: calc(100svh - var(--header-h) - 2.5rem);

    .article-hero__media {
      margin-top: 0;

      img {
        aspect-ratio: auto;
        height: min(calc(100svh - var(--header-h) - 9rem), 42rem);
      }
    }

    .article-header__title { font-size: clamp(2.4rem, 4.3vw, 4.4rem); }
  }
}

/* Écran étroit : pas de place pour deux colonnes. La miniature remonte sous les
   boutons, avant les étiquettes, pour rester dans le premier écran. */
@media screen and (max-width: 900px) {
  html[data-mode='anime'] .article-hero--scenes {
    display: flex;
    flex-direction: column;

    .article-header { display: contents; }
    .article-header__label { align-self: flex-start; }

    .article-hero__media {
      order: 1;
      margin: 0.25rem 0 1.5rem;
    }

    .article-header__tags,
    .article-header__themes { order: 2; }
  }
}

/* Texte ou animation, jamais les deux : l'animation cache le texte, son résumé et
   son sommaire. Les scènes se suivent alors sans rien entre elles. */
html[data-reading='animation'] .article-wrapper:has(.scene-slot) {
  .article-summary,
  :deep(.toc) { display: none; }

  .article-content :deep(> div > *:not(.scene-slot)) { display: none; }
  .article-content { margin: 0; padding: 0; }
  .article-after__view { padding-top: 3rem; text-align: center; }
}

/* Article header */
.article-header {
  max-width: 1040px;
  min-width: 0;
}

.article-hero--full .article-header {
  max-width: 860px;
}

.article-header__title {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 5.6vw, 5rem);
  font-weight: 300;
  line-height: 1.02;
  color: var(--text-primary);
  margin: 1.25rem 0 1.5rem;
  letter-spacing: -0.028em;
  text-wrap: balance;
}

.article-header__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 0.55rem;
  margin: 0 0 1.25rem;
  font-size: 0.94rem;
  color: var(--text-muted);
}

.article-header__author {
  color: var(--text-primary);
  text-decoration: none;

  &:hover {
    color: var(--accent);
  }
}

.article-header__tags,
.article-header__themes {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.article-header__modes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 0 0 1.25rem;
}

/* La lecture automatique fait défiler la page : pas pour qui a demandé moins d'animations. */
@media (prefers-reduced-motion: reduce) {
  .article-header__play { display: none; }
}

.article-header__tags {
  margin-bottom: 0.75rem;
}

.article-header__themes {
  color: var(--text-muted);
  font-size: 0.875rem;
}

/* Article body */
.article-container {
  max-width: 100%;
  width: 100%;
  min-width: 0;
  padding: 0 0 2rem;

  /* Reçoit le focus après « Lire le texte », sans cadre. */
  &:focus { outline: none; }
}

/* Résumé : un chapô en Fraunces italique, sans encadré. Le mot « Résumé »
   reste pour les lecteurs d'écran. */
.article-summary {
  margin-bottom: 2.75rem;
}

.article-summary__label {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}

.article-summary p {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 300;
  font-size: 1.65rem;
  line-height: 1.35;
  color: var(--text-primary);
  margin: 0;
}

/* Article content : typographie de lecture */
.article-content {
  width: 100%;
  min-width: 0;

  /* Échelle modulaire (tierce majeure, ratio 1.25) ancrée sur le corps. */
  --t-body: 1.1875rem;
  --t-h3: 1.6rem;
  --t-h2: 2.2rem;
  --leading-body: 1.78;

  font-kerning: normal;
  font-variant-ligatures: common-ligatures contextual;
  text-rendering: optimizeLegibility;

  :deep(h2) {
    font-family: var(--font-display);
    font-size: var(--t-h2);
    font-weight: 300;
    color: var(--text-primary);
    /* Plus d'espace au-dessus qu'en dessous : le titre se rattache au
       texte qu'il annonce. */
    margin-top: 3.25rem;
    margin-bottom: 1rem;
    line-height: 1.1;
    letter-spacing: -0.02em;
    text-wrap: balance;
    scroll-margin-top: 1.5rem;
  }

  :deep(h3) {
    font-family: var(--font-display);
    font-size: var(--t-h3);
    font-weight: 300;
    color: var(--text-primary);
    margin-top: 2.5rem;
    margin-bottom: 0.75rem;
    line-height: 1.25;
    letter-spacing: -0.025em;
    text-wrap: balance;
    scroll-margin-top: calc(var(--header-h) + 1.5rem);
  }

  /* Fer à gauche : la justification creusait des blancs entre les mots. */
  :deep(p),
  :deep(ul li),
  :deep(ol li) {
    overflow-wrap: break-word;
    orphans: 2;
    widows: 2;
  }

  :deep(p) {
    font-family: var(--font-body);
    font-size: var(--t-body);
    line-height: var(--leading-body);
    color: var(--text-secondary);
    margin-bottom: 1.3em;
    text-wrap: pretty;
  }

  :deep(a) {
    color: var(--text-primary);
    text-decoration: underline;
    text-decoration-color: var(--accent);
    text-decoration-thickness: 1px;
    text-underline-offset: 0.22em;
    transition: color 0.2s ease, text-decoration-thickness 0.2s ease;

    &:hover {
      color: var(--accent);
      text-decoration-thickness: 2px;
    }
  }

  :deep(h2 a),
  :deep(h3 a) {
    color: inherit;
    text-decoration: none;

    &:hover {
      color: var(--accent);
    }
  }

  /* Citation : en Fraunces italique, sans encadré, comme les phrases mises
     en avant du portfolio. */
  :deep(blockquote) {
    margin: 2.5rem 0;
    padding: 0;

    p {
      margin-bottom: 0.75rem;
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.5rem;
      font-weight: 300;
      line-height: 1.6;
      color: var(--text-primary);

      &:last-child {
        margin-bottom: 0;
      }
    }
  }

  :deep(ul) {
    margin-bottom: 1.5rem;
    padding-left: 0;
    list-style: none;

    li {
      font-family: var(--font-body);
      font-size: var(--t-body);
      line-height: var(--leading-body);
      color: var(--text-secondary);
      margin-bottom: 0.6rem;
      padding-left: 1.6rem;
      position: relative;

      /* Puce carrée en cuivre, les angles du système. */
      &::before {
        content: '';
        position: absolute;
        left: 0.2rem;
        top: 0.78em;
        width: 6px;
        height: 6px;
        border-radius: 1px;
        background: var(--accent);
      }

      ul {
        margin-top: 0.5rem;
        margin-bottom: 0.5rem;

        li::before {
          background: transparent;
          border: 1px solid var(--accent);
        }
      }
    }
  }

  :deep(ol) {
    margin-bottom: 1.5rem;
    padding-left: 0;
    list-style: none;
    counter-reset: ol-counter;

    li {
      font-family: var(--font-body);
      font-size: var(--t-body);
      line-height: var(--leading-body);
      color: var(--text-secondary);
      margin-bottom: 0.7rem;
      padding-left: 2.4rem;
      position: relative;
      counter-increment: ol-counter;

      &::before {
        content: counter(ol-counter, decimal-leading-zero);
        position: absolute;
        left: 0;
        top: 0.3em;
        font-family: var(--font-mono);
        font-size: 0.82rem;
        font-weight: 600;
        color: var(--accent-2-text);
        font-variant-numeric: tabular-nums;
      }
    }
  }

  :deep(table) {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    margin: 2rem 0;
    border-radius: var(--radius);
    overflow: hidden;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    font-family: var(--font-body);
    font-size: 0.95rem;
    font-variant-numeric: tabular-nums;

    thead {
      background: var(--bg-elevated);

      th {
        padding: 0.9rem 1.1rem;
        font-family: var(--font-mono);
        font-size: 0.85rem;
        font-weight: 400;
        text-align: left;
        color: var(--accent-2-text);
        border: none;
        border-bottom: 1px solid var(--border-color);
      }
    }

    tbody {
      tr {
        transition: background-color 0.15s ease;

        &:hover {
          background: var(--accent-2-soft);
        }
      }

      td {
        padding: 0.8rem 1.1rem;
        border-bottom: 1px solid var(--border-color);
        color: var(--text-secondary);
        line-height: 1.55;
      }

      tr:last-child td {
        border-bottom: none;
      }
    }
  }

  :deep(img) {
    max-width: 100%;
    height: auto;
    border-radius: var(--radius);
    margin: 2.5rem 0;
    border: 1px solid var(--border-color);
  }

  /* Posé par components/content/ProseTable.vue autour de chaque tableau. */
  :deep(.table-wrapper) {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    margin: 2rem 0;

    table {
      margin: 0;
    }
  }

  :deep(pre) {
    border-radius: var(--radius);
    margin: 2rem 0;
    background: var(--code-bg);
    border: 1px solid var(--border-color);
    padding: 1.15rem 1.35rem;
    font-family: var(--font-code);
    font-size: 0.88rem;
    line-height: 1.65;
    overflow-x: auto;
  }

  :deep(code) {
    background: var(--accent-2-soft);
    padding: 0.12rem 0.4rem;
    border-radius: 4px;
    font-family: var(--font-code);
    font-size: 0.86em;
    color: var(--text-primary);
    border: 1px solid var(--border-color);
  }

  :deep(pre code) {
    background: none;
    padding: 0;
    border: none;
    color: var(--text-primary);
  }

  :deep(strong) {
    color: var(--text-primary);
    font-weight: 700;
  }

  :deep(em) {
    color: var(--text-primary);
    font-style: italic;
  }

  :deep(hr) {
    border: none;
    margin: 3.5rem auto;
    height: 1px;
    background: var(--border-color);
    max-width: 60%;
  }
}

/* Fin d'article */
.article-links {
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 44px;
    font-family: var(--font-mono);
    color: var(--accent);
    text-decoration: none;
    font-weight: 600;
    font-size: 0.8rem;
    letter-spacing: 0.04em;
    transition: color 0.2s ease;

    .material-icons {
      font-size: 1rem;
    }

    &:hover {
      color: var(--accent-hover);
    }
  }
}

.article-footer {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-color);
}

.back-to-articles .material-icons {
  font-size: 1.1rem;
  transition: transform 0.25s var(--ease-out);
}

.back-to-articles:hover .material-icons {
  transform: translateX(-3px);
}

/* Social share */
.social-share {
  margin-top: 3.5rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-color);

  :deep(.sharethis-inline-share-buttons) {
    display: flex !important;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  :deep(.st-btn) {
    position: relative !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    margin: 0 !important;
    top: auto !important;
    border-radius: var(--radius) !important;

    img {
      position: static !important;
      top: auto !important;
      left: auto !important;
      width: 18px !important;
      height: 18px !important;
      margin: 0 !important;
      border: 0 !important;
    }
  }

  :deep(.st-label) {
    display: none !important;
  }

  :deep(.st-total) {
    display: none !important;
  }

  :deep(.st-count) {
    display: none !important;
  }
}

.social-share__label {
  margin: 0 0 1rem;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 400;
  color: var(--accent-2-text);
}

/* Responsive */
@media screen and (max-width: 1150px) {
  .article-layout {
    display: block;
    max-width: calc(640px + 2 * var(--gutter));
  }
}

@media screen and (max-width: 900px) {
  .article-hero__media img {
    aspect-ratio: 16 / 10;
  }
}

@media screen and (max-width: 768px) {
  .article-hero {
    padding: 1.75rem var(--gutter) 2.25rem;
  }

  .article-hero__media img {
    aspect-ratio: 4 / 3;
    border-radius: 14px;
  }

  .article-header__title {
    font-size: clamp(2.1rem, 10vw, 2.8rem);
    overflow-wrap: anywhere;
  }

  .article-summary p {
    font-size: 1.35rem;
  }

  .article-content {
    --t-body: 1.0625rem;
    --t-h3: 1.4rem;
    --t-h2: 1.85rem;
    --leading-body: 1.72;

    :deep(h2),
    :deep(h3) {
      overflow-wrap: anywhere;
    }
  }

  .article-links {
    flex-direction: column;
    gap: 0.5rem;
  }
}

/* Cible tactile de 44 px de haut, la taille d'un doigt. */
.article-header__author {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
</style>
