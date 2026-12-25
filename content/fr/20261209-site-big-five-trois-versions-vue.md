---
title: "Le site de Big Five en trois versions de Vue"
createdAt: "2026-12-09T17:00:00Z"
image: "/images/articles/bigfive-v3-nuxt-content.webp"
description: "Le site de Big Five en trois versions, Nuxt 2 et BootstrapVue, puis Nuxt 3 et des fichiers JSON, puis Nuxt Content. Avec une maquette Figma à chaque fois."
searchIntent: "Comment faire évoluer un site d'entreprise en Vue, de Nuxt 2 avec BootstrapVue à Nuxt 3 avec des fichiers JSON, puis à Nuxt Content et Nuxt Studio ?"
tags: ["dev", "nuxt", "développement", "vibe coding"]
---

::scene
---
draw: ["flow", "v1", "v2", "v3"]
steps:
  - "Le site de Big Five en est à sa troisième version."
  - "Big Five, la boîte où j'étais directeur des solutions digitales."
  - "Les trois sont faites avec Vue, et toutes encore en ligne."
  - "Dans les trois cas, tout a commencé par une maquette Figma."
  - "Ce qui change, c'est la façon de faire le site et de ranger son contenu."
---
::

Bon, le site de Big Five, la boîte où j'étais directeur des solutions digitales, en est à sa troisième version. Les trois sont faites avec Vue, et elles sont toutes encore en ligne, donc je peux vous les montrer l'une après l'autre.

Dans les trois cas, tout a commencé par une maquette Figma. Ce qui change d'une version à l'autre, c'est la façon de construire le site et de ranger son contenu.

::scene
---
draw: ["photo", "/images/articles/bigfive-v1-nuxt2-bootstrapvue.webp"]
steps:
  - "La première version tourne sur Nuxt 2, donc sur Vue 2."
  - "Avec BootstrapVue, qui adapte les composants de Bootstrap 4 à Vue 2."
  - "Elle s'ouvre sur un grand carrousel de projets."
  - "Le contenu est dans des fichiers JSON, un par page et par langue."
  - "Vue 2 n'est plus maintenu depuis le 31 décembre 2023."
---
::

## La v1, Vue 2 et BootstrapVue

![La v1 du site de Big Five, un grand carrousel de projets en ouverture, avec le logo de Big Five en haut](/images/articles/bigfive-v1-nuxt2-bootstrapvue.webp)

La [première version](https://big-five-abidjan.onrender.com/){target="_blank" rel="noopener"} tourne sur [Nuxt 2](https://v2.nuxt.com/){target="_blank" rel="noopener"}, donc sur Vue 2, avec [BootstrapVue](https://bootstrap-vue.org/){target="_blank" rel="noopener"}, qui adapte les composants de Bootstrap 4 à Vue 2. Elle s'ouvre sur un grand carrousel de projets et existe en français et en anglais. Le contenu est rangé dans des fichiers JSON, un par page et par langue, que lit la première version de Nuxt Content.

Vue 2 n'est plus maintenu depuis [le 31 décembre 2023](https://v2.vuejs.org/eol/){target="_blank" rel="noopener"}, et BootstrapVue a été fait pour Vue 2.

::scene
---
draw: ["photo", "/images/articles/bigfive-v2-nuxt3-json.webp"]
steps:
  - "La deuxième version passe à Nuxt 3, donc à Vue 3."
  - "BootstrapVueNext fait le même travail pour Bootstrap 5 et Vue 3."
  - "Les textes sont dans des fichiers JSON, que les pages chargent."
  - "Sur ordinateur, l'accueil se parcourt écran par écran."
  - "L'animation de la section « Solutions » a été un défi."
---
::

## La v2, Vue 3 et des fichiers JSON

![La v2 du site de Big Five, un menu à gauche et un écran violet qui présente l'agence, avec des points de navigation sur la droite](/images/articles/bigfive-v2-nuxt3-json.webp)

La [deuxième version](https://bigfive-ip7v.onrender.com/){target="_blank" rel="noopener"} passe à Nuxt 3, donc à Vue 3, avec [BootstrapVueNext](https://bootstrap-vue-next.github.io/bootstrap-vue-next/){target="_blank" rel="noopener"}, qui fait le même travail pour Bootstrap 5 et Vue 3. Les textes de l'agence, les réalisations, les solutions et les coordonnées sont dans des fichiers JSON, que les pages chargent directement à l'ouverture. Sur ordinateur, l'accueil se parcourt écran par écran, à la molette ou au clavier, avec [Swiper](https://swiperjs.com/){target="_blank" rel="noopener"}.

![La page Solutions de la v2, cinq colonnes avec une photo et un logo rond pour Big City, Big CRM, Big Formations, Big Dashboard et Big Activations](/images/articles/bigfive-v2-solutions.webp)

L'animation de la section « Solutions » a été un défi.

::scene
---
draw: ["browser", "bigfive.solutions", "v3"]
steps:
  - "La troisième version est en ligne aujourd'hui sur bigfive.solutions."
  - "Elle tourne sur Nuxt 4 avec Nuxt Content, sans base de données."
  - "Les textes sont dans des fichiers Markdown et YAML, dans le dépôt Git."
  - "On les modifie depuis Nuxt Studio, puis Vercel redéploie tout seul."
  - "Pour celle-là, j'ai aussi fait un peu de vibe code."
---
::

## La v3, Nuxt Content et un peu de vibe code

La [troisième version](https://www.bigfive.solutions/){target="_blank" rel="noopener"}, celle qui est en ligne aujourd'hui sur bigfive.solutions, tourne sur Nuxt 4 avec [Nuxt Content](https://content.nuxt.com/){target="_blank" rel="noopener"}. Il n'y a pas de base de données. Les textes sont dans des fichiers Markdown et YAML rangés dans le dépôt Git, et on les modifie depuis [Nuxt Studio](https://nuxt.studio/){target="_blank" rel="noopener"}, qui enregistre chaque changement comme un commit sur GitHub, puis Vercel redéploie le site tout seul. Pour celle-là, j'ai aussi fait un peu de vibe code.

Les trois versions sont maintenant dans [mon portfolio](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}.

::scene
---
draw: ["versus", "v3", "v2"]
steps:
  - "Donc voilà, la v3 est celle qui est en ligne."
  - "Mais ma préférée, c'est la v2."
---
::

## Ma préférée

Donc voilà, la v3 est celle qui est en ligne, mais ma préférée, c'est la v2.

_Captures : les trois versions du site de Big Five, prises le 9 décembre 2026._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
