---
title: "The Big Five website in three versions of Vue"
createdAt: "2026-12-09T17:00:00Z"
image: "/images/articles/bigfive-v3-nuxt-content.webp"
description: "The Big Five website in three versions, Nuxt 2 and BootstrapVue, then Nuxt 3 and JSON files, then Nuxt Content. With a Figma mockup every time."
searchIntent: "How do you move a company website built with Vue from Nuxt 2 with BootstrapVue to Nuxt 3 with JSON files, then to Nuxt Content and Nuxt Studio?"
tags: ["dev", "nuxt", "development", "vibe coding"]
---

::scene
---
draw: ["flow", "v1", "v2", "v3"]
steps:
  - "The Big Five website is now on its third version."
  - "Big Five, the company where I was Digital Solutions Director."
  - "All three are built with Vue, and they're all still online."
  - "In all three cases, it all started with a Figma mockup."
  - "What changes is how the site is built and where its content lives."
---
::

Okay, the website of Big Five, the company where I was Digital Solutions Director, is now on its third version. All three are built with Vue, and they're all still online, so I can show them to you one after the other.

In all three cases, it all started with a Figma mockup. What changes from one version to the next is how the site is built and where its content lives.

::scene
---
draw: ["photo", "/images/articles/bigfive-v1-nuxt2-bootstrapvue.webp"]
steps:
  - "The first version runs on Nuxt 2, so on Vue 2."
  - "With BootstrapVue, which brings the Bootstrap 4 components to Vue 2."
  - "It opens on a large project carousel."
  - "The content lives in JSON files, one per page and per language."
  - "Vue 2 hasn't been maintained since December 31, 2023."
---
::

## v1, Vue 2 and BootstrapVue

![Version 1 of the Big Five website, a large project carousel at the top, with the Big Five logo above it](/images/articles/bigfive-v1-nuxt2-bootstrapvue.webp)

The [first version](https://big-five-abidjan.onrender.com/){target="_blank" rel="noopener"} runs on [Nuxt 2](https://v2.nuxt.com/){target="_blank" rel="noopener"}, so on Vue 2, with [BootstrapVue](https://bootstrap-vue.org/){target="_blank" rel="noopener"}, which brings the Bootstrap 4 components to Vue 2. It opens on a large project carousel and comes in French and English. The content lives in JSON files, one per page and per language, read by the first version of Nuxt Content.

Vue 2 hasn't been maintained since [December 31, 2023](https://v2.vuejs.org/eol/){target="_blank" rel="noopener"}, and BootstrapVue was made for Vue 2.

::scene
---
draw: ["photo", "/images/articles/bigfive-v2-nuxt3-json.webp"]
steps:
  - "The second version moves to Nuxt 3, so to Vue 3."
  - "BootstrapVueNext does the same job for Bootstrap 5 and Vue 3."
  - "The copy is in JSON files, which the pages load."
  - "On a computer, you go through the home page one screen at a time."
  - "The animation of the 'Solutions' section was a challenge."
---
::

## v2, Vue 3 and JSON files

![Version 2 of the Big Five website, a menu on the left and a purple screen introducing the agency, with navigation dots on the right](/images/articles/bigfive-v2-nuxt3-json.webp)

The [second version](https://bigfive-ip7v.onrender.com/){target="_blank" rel="noopener"} moves to Nuxt 3, so to Vue 3, with [BootstrapVueNext](https://bootstrap-vue-next.github.io/bootstrap-vue-next/){target="_blank" rel="noopener"}, which does the same job for Bootstrap 5 and Vue 3. The agency's copy, the case studies, the solutions and the contact details are in JSON files, which the pages load directly when they open. On a computer, you go through the home page one screen at a time, with the mouse wheel or the keyboard, using [Swiper](https://swiperjs.com/){target="_blank" rel="noopener"}.

![The Solutions page of version 2, five columns, each with a photo and a round logo, for Big City, Big CRM, Big Formations, Big Dashboard and Big Activations](/images/articles/bigfive-v2-solutions.webp)

The animation of the "Solutions" section was a challenge.

::scene
---
draw: ["browser", "bigfive.solutions", "v3"]
steps:
  - "The third version is the one live today on bigfive.solutions."
  - "It runs on Nuxt 4 with Nuxt Content. There's no database."
  - "The copy lives in Markdown and YAML files in the Git repository."
  - "You edit it from Nuxt Studio, then Vercel redeploys on its own."
  - "For this one, I also did a bit of vibe coding."
---
::

## v3, Nuxt Content and a bit of vibe coding

The [third version](https://www.bigfive.solutions/){target="_blank" rel="noopener"}, the one live today on bigfive.solutions, runs on Nuxt 4 with [Nuxt Content](https://content.nuxt.com/){target="_blank" rel="noopener"}. There's no database. The copy lives in Markdown and YAML files in the Git repository, and you edit it from [Nuxt Studio](https://nuxt.studio/){target="_blank" rel="noopener"}, which saves every change as a commit on GitHub, then Vercel redeploys the site on its own. For this one, I also did a bit of vibe coding.

All three versions are now in [my portfolio](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}.

::scene
---
draw: ["versus", "v3", "v2"]
steps:
  - "So there you go, v3 is the one that's live."
  - "But my favorite is v2."
---
::

## My favorite

So there you go, v3 is the one that's live, but my favorite is v2.

_Screenshots: the three versions of the Big Five website, taken on December 9, 2026._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
