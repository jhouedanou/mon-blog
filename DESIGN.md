---
name: Jean-Luc Houédanou, développeur web freelance à Abidjan
description: Magazine photo dans l'identité du portfolio (portfolio.houedanou.com) — presque noir, crème et cuivre, titres en Figtree très gras, texte en Figtree, labels à point cuivre, boutons en pilule
colors:
  bg: "#0b0e18"
  bg-secondary: "#111522"
  card: "#192236"
  ink: "#f3eee5"
  text: "#ccd0da"
  muted: "#a8adbb"
  faded: "#7c8296"
  copper-text: "#e0a083"
  copper-fill: "#c27a5b"
  copper-contrast: "#1b1420"
  light-bg: "#f3eee5"
  light-ink: "#0b0e18"
  light-muted: "#555b6b"
  light-copper-text: "#984c28"
typography:
  display:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontWeight: 900
    letterSpacing: "-0.02em"
  title-featured:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 5vw, 4.6rem)"
    fontWeight: 900
  title-article:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.6vw, 5rem)"
    fontWeight: 900
  h2:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "2.2rem"
    fontWeight: 900
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontWeight: 400
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
rounded:
  base: "8px"
  large: "18px"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  wrap: "1320px"
  reading-column: "640px"
components:
  button-primary:
    backgroundColor: "{colors.copper-fill}"
    textColor: "{colors.copper-contrast}"
    rounded: "{rounded.pill}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    border: "1px solid rgba(243, 238, 229, 0.4)"
    rounded: "{rounded.pill}"
  chip:
    border: "1px solid rgba(243, 238, 229, 0.12)"
    rounded: "{rounded.pill}"
  card:
    background: "none"
    image-rounded: "{rounded.large}"
---

# Design System : Jean-Luc Houédanou, développeur web freelance à Abidjan

## Overview

Le blog est un magazine photo dans l'identité du portfolio,
[portfolio.houedanou.com](https://portfolio.houedanou.com/) : grandes photos,
grands titres en serif fin, mise en page irrégulière. Les deux sites se
ressemblent et se renvoient l'un à l'autre (bouton « Portfolio » de l'en-tête,
bandeau « On construit quelque chose ensemble ? » en bas de page).

- Sombre par défaut. Le bouton rond de l'en-tête passe en clair (crème) pour
  la visite (sessionStorage, clé `theme-override` = `light`).
- Le logo (`/favicon-96x96.png`, monogramme JL) reste droit.

Sources : `assets/custom.scss` (jetons), `components/SiteHeader.vue`,
`layouts/default.vue`, `components/ArticleList.vue`, `pages/[...slug].vue`,
`components/TableOfContents.vue`.

## Colors

Deux couleurs, comme le portfolio : presque noir et crème, avec le cuivre
pour l'emphase. Les photos gardent leurs couleurs.

- `--accent` : cuivre pour le texte (`#e0a083` en sombre, 8,7:1 ; `#984c28`
  en clair, 5,3:1). Numéros des cartes, point des labels, deuxième ligne des
  titres en italique, lien actif.
- `--accent-fill` (`#c27a5b`) : aplat des boutons, toujours avec
  `--accent-contrast` (`#1b1420`) dessus, 5,3:1.
- Neutres : `--text-primary` (titres), `--text-secondary` (texte des billets,
  12,5:1), `--text-muted` (dates, résumés, 8,6:1 en sombre, 5,9:1 en clair).
  `--text-faded` ne sert jamais au texte.
- La lavande a disparu. Les anciens jetons `--accent-2*` existent encore et
  pointent vers le cuivre ou les neutres, pour les pages pas encore revues.

### Named Rules

- **Priorité au contenu, pas à l'auteur.** Le nom de l'auteur n'est jamais en
  grand. Le h1 de l'accueil garde son texte pour le SEO, en petit et en gris.
  Le premier billet est visible dès le premier écran.
- **Un seul bouton plein par zone.** Le reste est en contour ou en texte.

## Typography

- **Figtree**, graisse 900 (`--weight-title`), pour les titres : billets, intertitres, cartes,
  titres de section. Une deuxième ligne peut passer en *italique cuivre*
  (`<em>` dans un titre), comme « Les derniers billets, *depuis Abidjan.* ».
  Les petits titres, sous 1,2rem, sont en 700.
- **Figtree**, graisse 400, pour le texte, les labels, les boutons et la navigation.
- **JetBrains Mono** seulement pour le code des billets (`--font-code`).
- Pas de capitales, pas d'interlettrage large. `--font-mono` pointe vers
  Figtree : les anciens labels de données sont maintenant en texte simple.

### Hierarchy

| Rôle | Taille | Graisse |
|---|---|---|
| Titre de billet | clamp(2.5rem, 5.6vw, 5rem) | 900 |
| Titre du billet à la une | clamp(2.3rem, 5vw, 4.6rem) | 900 |
| H2 de billet | 2.2rem (1.85rem sur mobile) | 900 |
| Chapô (résumé) | 1.65rem, Figtree italique | 400 |
| Texte de billet | 1.1875rem / 1.78 | 400 |
| Label | 0.875rem, point cuivre | 400 |

### Named Rules

- **Fer à gauche.** Pas de texte justifié.
- **Colonne de lecture : 640 px.**
- **Espace fine insécable avant « : ; ! ? »** dans les titres français
  affichés (`utils/typography.js`).

## Layout

- Largeur max : 1320 px (`--wrap`), gouttière `--gutter`.
- En-tête du mode animé (`GridHeader.vue`) : une bande de 96 px sur les quatre colonnes de
  la mosaïque. Case marine : logo, nom et « Abidjan, heure GMT » (l'heure est calculée dans
  le navigateur). Deux colonnes nuit : les liens, les langues, le bouton de mode et le
  bouton de thème. Case cuivre : « Disponible pour des missions freelance » et « Portfolio ».
  Sous 1280 px, la bande fait 64 px (marque, langues, bouton de menu cuivre) et les liens
  passent dans un menu en tuiles, comme la mosaïque. Couleurs fixes : la bande ne change pas
  avec le thème clair.
- Pied de page du mode animé (`GridFooter.vue`) : une rangée de tuiles (crème sur deux
  colonnes pour l'appel au contact, marine pour les liens du blog, pêche pour l'auteur et les
  réseaux), puis une bande de 96 px avec la marque, le © et la case cuivre « Retour en haut ».
- En-tête du mode classique (`SiteHeader.vue`) : barre du haut « Abidjan, heure GMT ·
  Disponible pour des missions freelance », puis logo et nom, liens au centre, lien VR,
  bouton de thème rond, bouton « Portfolio » en pilule. Pied de page classique : bandeau
  portfolio puis colonnes de liens. Les deux en-têtes défilent avec la page.
- Accueil : label « Le blog » et petit h1, recherche, thèmes ; puis le dernier
  billet en photo pleine largeur (3:1) avec son titre en grand ; deux cartes
  côte à côte, puis trois ; puis la liste « Plus anciens » en lignes date ·
  titre · étiquette.
- Billet : label, titre, auteur et date, étiquettes, puis la photo pleine
  largeur (21:9). Ensuite le sommaire à gauche et le texte à droite. Sous
  1150 px, le sommaire devient un bouton rond flottant.

## Elevation & Depth

Pas de cadre autour des cartes, pas d'ombre. Des filets de 1 px séparent les
lignes de liste et les sections. Pas de quadrillage de fond.

## Shapes

- Photos : `--radius-lg` (18 px).
- Petits éléments : `--radius` (8 px).
- Boutons, étiquettes, champ de recherche : pilule (999 px). Boutons
  d'icône : ronds.

## Components

- **Label** : `.label` (ou `.eyebrow`), un point cuivre de 6 px puis un mot.
- **Boutons** : `.btn.btn--primary` (aplat cuivre) et `.btn.btn--secondary`
  (contour), en pilule.
- **Étiquettes** : `.chip`, pilule, survol cuivre.
- **Cartes de billet** : photo arrondie sans cadre, ligne « 02 · Étiquette »
  en cuivre avec la date à droite, titre en Figtree 900, extrait en gris.
- **Sommaire** : label « Table des matières », liste numérotée (01, 02…) en cuivre,
  séparée par des filets.
- **Résumé** : chapô en Figtree italique, sans encadré. Citations en
  Figtree italique, sans encadré.
- **Images** : toutes portent un `alt` et un `title` terminés par « - Jean-Luc
  Houédanou, développeur web freelance à Abidjan » (« - Jean-Luc Houédanou,
  freelance web developer in Abidjan » sur les pages `/en`), via
  `useImageText()` (`composables/useImageText.js`, `utils/image-text.js`). Les vignettes
  sont de vraies `<img class="thumb-img">` (plus de `background-image`), pour porter
  ce texte. Choix de l'auteur, fait en connaissance du risque de répétition.
  Les images des billets passent par `useArticleImageText()` et
  `articleImageText()`, qui ne doublent jamais la phrase « développeur web
  freelance à Abidjan », déjà dans le nom du site.
  Logo, portraits et autres pages gardent la seule mention du blog.
- **Défilement** : lissé par Lenis (`plugins/lenis.client.js`). La molette fait
  glisser la page ; au doigt, rien ne change. Coupé avec « réduire les
  animations », et arrêté sur `/vr`. Le retour en haut et le
  sommaire passent par `$lenis.scrollTo()` quand il est actif.
- **Mode immersif** : `/vr` (galerie A-Frame adaptée de celle du CV, `utils/vr-gallery.js`).
  Page plein écran (`definePageMeta({ immersive: true })`), sans en-tête ni pied de page, avec
  sa barre `.mode-bar`. Un clic sur une miniature ouvre `ArticleSheet`. Elle est en
  `noindex, follow` et hors sitemap : c'est une autre vue des mêmes articles. Elle a un lien
  texte dans l'en-tête.
- **Mode animé et mode classique** : sur tout le site. Le mode animé est celui par
  défaut : en-tête et pied de page en grille, `HomeGrid` qui montre les billets en mosaïque,
  `ViewModeToggle`, dans l'en-tête de chaque page, passe
  d'un mode à l'autre, et le choix est gardé dans `localStorage`. Le HTML généré contient
  toujours la version classique complète : c'est elle que lisent les visiteurs sans
  JavaScript. Le réglage « réduire les animations » ouvre le mode classique. Règles dans
  `utils/view-mode.js` ; classes `.when-anime` et `.when-classic` pour ce qui n'existe que
  dans un mode. Un composant qui a deux versions rend la grille avec
  `v-if="mode !== 'classique'"` et `.when-anime`, la classique avec `v-if="mode !== 'anime'"`
  et `.when-classic`.
- **Billet avec scènes** (le modèle, skill `scenes-billet`) : deux affichages séparés, le texte
  ou l'animation, jamais mélangés. Le lecteur choisit avec `ReadingSwitch` (« Texte |
  Animation »), sous le titre. Chaque page s'ouvre sur son texte : l'animation est proposée,
  jamais imposée. Le choix « Animation » ne vaut que pour la page en cours, gardée dans
  `sessionStorage` pour un rechargement (`useReadingView`, attribut `data-reading`). On
  change aussi pendant la lecture, dans la barre du haut et dans chaque scène, en restant à la
  même partie. Ce choix ne dépend pas du mode du site (grille ou classique).
  Les scènes sont écrites dans le billet, en blocs `::scene` (`components/content/Scene.vue`) :
  une en tête du texte, puis une avant chaque intertitre, avec sa carte de titre, 2 à 5 phrases
  courtes et un dessin. En animation, elles se suivent sans texte entre elles. Chacune porte
  le sommaire (`SceneOutline`) et la lecture automatique (`useScenePlayer`), qui ne démarre
  qu'au clic. Un lien vers un intertitre ouvre toujours le texte. Le HTML généré ne contient
  que le texte et des emplacements vides.
- **Bandeau de proposition** (`AnimationHint.vue`) : dans un billet avec scènes, 1,2 s après
  l'ouverture du texte, un bandeau en bas de l'écran (une feuille sur téléphone) propose
  « Voir l'animation » ou « Rester sur le texte ». Il ne bloque pas la page. Un refus, ou un écran
  de lecture, le fait partir pour de bon (`localStorage`, clé `animation-hint`). Il ne se montre pas avec
  le réglage « réduire les animations ».
- **Pages avec scènes** : À propos, CV, Confidentialité, Thématiques et Étiquettes ont la même
  animation que les billets, avec le même choix « Texte | Animation » (`PageScenes.vue`). Leurs
  phrases et leurs dessins sont dans `data/page-scenes.js`, vérifiés par `check-scenes`. Celles des
  étiquettes se font avec les billets : les cinq plus utilisées et leur dernier article. Changer le
  texte d'une page demande de relire ses scènes. Thématiques et Étiquettes gardent leurs liens sous
  l'animation. À l'impression, c'est toujours le texte qui sort.
- **Indicateur de défilement** (`ScrollCue.vue`) : une pilule pêche « Faites défiler », en bas de
  l'écran, dans toutes les animations. Elle apparaît quand le lecteur ne bouge plus (0,9 s au
  début, 4 s après la première scène), part dès qu'il défile, et avance d'une phrase au clic.
  Elle ne se montre pas pendant la lecture automatique ni après la dernière scène.
- **Billet sans scènes** : le texte seul, sans choix d'affichage. La rétrospective 2026 garde ses
  scènes au milieu de son texte (`WrappedScene`).
- **Mosaïque de l'accueil** : tuiles collées, sans cadre ni arrondi, sur 4 colonnes (2 sur
  téléphone), chacune avec la miniature et le titre du billet. `utils/home-grid.js` règle le
  rythme : grandes, larges, carrées avec le titre en bas ou en haut. Le fond de chaque tuile
  vient de la couleur de sa couverture (`data/cover-tones.json`, refait par `yarn og:cards` avec les miniatures de `public/images/tiles/`),
  parmi les cinq fonds des scènes. Titre en Figtree 900, plus grand s'il est court. Pas de
  dessin animé ici : les scènes sont dans les billets. Une couverture faite de texte se lit
  mal en grande tuile : l'ajouter à `TEXT_COVERS`, elle reste en tuile carrée.
  Au survol de la souris, une case foncée passe en pêche, une case claire passe en marine, et sa
  photo s'agrandit un peu.
- **Scènes des billets** : le dessin de chaque scène vient de `components/animatics/drawings/`
  (77 dessins, décrits dans `.claude/skills/scenes-billet/dessins.md`). Cinq billets ont aussi
  des dessins faits pour eux, dans `components/animatics/` : mariage des IA, MPK Mini, Jensen
  Huang, xkcd et mode Desktop du Pixel. Ce qu'un dessin écrit doit se trouver dans le billet (`check-scenes`).
  Cinq fonds, définis dans `SceneStage.vue` : marine `#192236`, nuit `#0b0e18`, crème
  `#f3eee5`, cuivre `#c27a5b`, pêche `#e0a083`. Texte en Figtree 900. La rétrospective
  utilise les mêmes. Avec les animations réduites, chaque scène montre son état final.
- **Icônes** : Material Symbols, sous-ensemble chargé par `icon_names` dans
  `nuxt.config.js`. Ajouter toute nouvelle icône à cette liste triée ;
  `scripts/check-icons.mjs` bloque le build sinon.

## Do's and Don'ts

- Faire : titres en Figtree 900, texte en Figtree 400.
- Faire : vérifier le contraste dans les deux thèmes (4,5:1 pour le texte).
- Ne pas faire : des capitales espacées, du monospace hors du code.
- Ne pas faire : des cartes à cadre, des pastilles, un quadrillage de fond.
- Ne pas faire : un deuxième bouton cuivre plein dans la même zone.
- Ne pas faire : des emoji à la place d'icônes.
- Cartes Open Graph (`npm run og:cards`, `scripts/build-og-cards.mjs`) : mêmes
  couleurs, label à point cuivre, Figtree 900 pour le nom (`scripts/fonts`).
- Les pages CV et VR gardent leur propre style (hors animation du CV).
