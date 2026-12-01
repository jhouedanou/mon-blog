---
name: Le Blog de Jean-Luc Houédanou
description: Bleu nuit et cuivre, comme le CV en ligne, sous des règles « anti-slop » strictes - 2 couleurs et 3 nuances, Figtree en 400 et 700, 4 tailles de texte, ni pastilles, ni bordures décoratives, ni séparateurs, ni animations
colors:
  bg: "#111522"
  accent: "#e0a083"
  ink: "#f3eee5"
  muted: "#a8adbb"
  surface: "#192236"
  light-bg: "#f3f4f8"
  light-accent: "#984c28"
  light-ink: "#111522"
  light-muted: "#555c70"
  light-surface: "#e6e8f0"
typography:
  wordmark:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "{typography.size-2}"
    fontWeight: 400
  size-1:
    fontSize: "0.875rem"
    use: "dates, étiquettes, boutons, labels, code"
  size-2:
    fontSize: "1.125rem"
    use: "texte courant, titres de cartes, h3"
  size-3:
    fontSize: "1.5rem"
    use: "intertitres h2, titres de section"
  size-4:
    fontSize: "clamp(2rem, 4.4vw, 3.25rem)"
    use: "titres de page"
  weights: [400, 700]
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.7
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    use: "blocs de code et code en ligne des billets seulement"
rounded:
  base: "4px"
  hero-image: "12px 44px 12px 44px"
spacing:
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  wrap: "1240px"
  header: "72px"
  reading-column: "640px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg}"
    rounded: "{rounded.base}"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    height: "44px"
  chip:
    backgroundColor: "none"
    textColor: "{colors.muted}"
    note: "lien texte, sans cadre"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.base}"
---

# Design System : Le Blog de Jean-Luc Houédanou

## Overview

Le blog garde le bleu nuit et le cuivre du CV en ligne,
[jhouedanou.github.io/Curriculum-vitae](https://jhouedanou.github.io/Curriculum-vitae/),
mais applique depuis décembre 2026 les règles « anti-slop » de l'auteur. Le but :
une interface qui ne ressemble pas à un gabarit généré.

- Mode impeccable : **Read** pour les billets (comprendre, lire longtemps),
  **Persuade** léger pour l'accueil (choisir un billet).
- Le logo (`/favicon-96x96.png`, monogramme JL) reste celui du blog, incliné de -3°.
- Sombre par défaut. Le bouton de l'en-tête passe en clair pour la visite
  (sessionStorage, clé `theme-override` = `light`).

Sources : `assets/custom.scss` (jetons), `components/SiteHeader.vue`,
`layouts/default.vue`, `components/ArticleList.vue`, `pages/[...slug].vue`.

## Règles anti-slop

À vérifier avant toute livraison. Ne pas :

- utiliser Inter, Instrument Serif ou Geist ;
- utiliser une police monospace (exception : le code des billets) ;
- utiliser de tirets cadratins (—), ni dans l'interface ni dans les billets
  (exception : une citation exacte) ; le dialogue prend le tiret demi-cadratin (–) ;
- ajouter des pastilles (puces rondes ou carrées, badges, étiquettes en pavé) ;
- ajouter des bordures partout : les blocs se distinguent par la surface ;
- animer des éléments (exception : le mouvement des modes Blogvision et VR) ;
- créer des illustrations au trait complexes (grilles, cercles, dessins SVG) ;
- ajouter du microtexte sous les composants d'interface ;
- utiliser d'autres graisses que Regular (400) et Bold (700) ;
- utiliser plus de 4 tailles de texte ;
- utiliser plus de 2 couleurs et 3 nuances ;
- utiliser des séparateurs (filets, `<hr>` visibles, « · » entre deux données).

Contrôle : `pages` principales mesurées dans le navigateur (styles calculés) le
1er décembre 2026 : 4 tailles (14, 18, 24, 52 px), graisses 400 et 700, Figtree et
Caprasimo, aucune bordure, aucune animation, aucune couleur hors palette.

## Colors

Deux couleurs, bleu nuit (fond) et cuivre (action), et trois nuances neutres :
encre, gris, surface. Les photos gardent leurs couleurs.

| Jeton | Sombre | Clair | Usage |
|---|---|---|---|
| `--c-bg` | `#111522` | `#f3f4f8` | fond, texte sur les aplats cuivre |
| `--c-accent` | `#e0a083` (8,2:1) | `#984c28` (5,6:1) | liens, boutons, focus, section active |
| `--c-ink` | `#f3eee5` (16,1:1) | `#111522` | titres et texte |
| `--c-muted` | `#a8adbb` (8,0:1) | `#555c70` | dates, labels, compteurs |
| `--c-surface` | `#192236` | `#e6e8f0` | cartes, encadrés, champs, code |

Les anciens jetons (`--bg-card`, `--text-muted`, `--accent-2-text`…) restent pour
les composants, mais pointent tous vers ces cinq valeurs. `--border-color` et
`--border-strong` valent `transparent`. Il n'y a plus de lavande.

### Named Rules

- **Priorité au contenu, pas à l'auteur.** Le nom de l'auteur n'est jamais
  mis en vedette. Le titre de l'accueil garde le texte « Le blog de Jean-Luc
  Houédanou » pour le SEO, en petit.
- **Une seule action en cuivre plein par zone.** En-tête : « CV ↗ ». Pied de
  page : « Voir mon CV ».
- **Le gris dit « donnée ».** Une date, une durée, un compteur, un label de
  section sont en petit, en gris, en capitales.

## Typography

- **Figtree** en 400 et 700 pour tout le texte. Seules ces deux graisses sont
  chargées (`nuxt.config.js`).
- **Caprasimo** uniquement pour le nom « Jean-Luc Houédanou » dans l'en-tête et
  le pied de page.
- **JetBrains Mono** uniquement pour `pre` et `code` dans les billets
  (`--font-code`). `--font-mono` pointe vers Figtree pour les anciens usages.

### Les quatre tailles

| Jeton | Taille | Usage |
|---|---|---|
| `--fs-1` | 0.875rem (14 px) | dates, étiquettes, boutons, labels, code |
| `--fs-2` | 1.125rem (18 px) | texte, titres de cartes, h3 (en gras) |
| `--fs-3` | 1.5rem (24 px) | h2 des billets, titres de section |
| `--fs-4` | clamp(2rem, 4.4vw, 3.25rem) | titre de page |

Les icônes (Material Symbols) ne comptent pas : ce sont des pictogrammes.

### Named Rules

- **Interlettrage plancher : -0.04em.**
- **Fer à gauche.** Pas de texte justifié.
- **Colonne de lecture : 640 px**, soit 70 à 78 signes par ligne.
- **Espace fine insécable avant « : ; ! ? »** dans les titres français
  affichés (`utils/typography.js`).

## Layout

- Largeur max : 1240 px (`--wrap`), gouttière `--gutter`.
- Accueil : ouverture courte, puis billet à la une et grille de cartes (3, 2
  puis 1 colonne). Le premier billet est visible dès le premier écran.
- Billet : visuel à gauche et titre à droite, puis sommaire à gauche et texte
  à droite. Sous 1150 px, le sommaire devient un bouton flottant.
- Les métadonnées (date, temps de lecture) sont séparées par de l'espace, pas
  par un « · ».

## Elevation & Depth

Ni ombres, ni bordures, ni verre : un bloc se détache par sa surface
(`--c-surface`) sur le fond. Pas de grille ni de halo en fond de page.

## Shapes

- 4 px partout (`--radius`).
- Exception : le visuel d'ouverture des billets garde ses coins asymétriques
  (12 / 44 px), sans cadre décalé derrière lui.

## Motion

Aucune animation ni transition dans le blog : pas de survol qui déplace, pas de
fondu entre les pages, pas de défilement doux, pas de barre de chargement. Au
survol, un lien se souligne ou change de couleur, instantanément.

Exception : `/blogvision` (le tunnel avance) et `/vr` (la galerie 3D bouge),
qui sont des modes de navigation dont le mouvement est l'objet. Leurs textes
suivent quand même les règles de police, de graisse, de taille et de couleur.

## Components

- **Boutons** : `.btn.btn--primary` (aplat cuivre, texte bleu nuit) et
  `.btn.btn--secondary` (surface), 44 px de haut, sans bordure ni ombre.
- **Étiquettes** : `.chip`, un lien texte gris, et `.chip--copper`, en cuivre.
  Sur `/tags`, la liste est en texte, avec le nombre de billets en gris.
- **Cartes de billet** : vignette 16:10, métadonnées, titre, extrait sur 3 lignes,
  sur la surface.
- **Encadrés** (Résumé, citations, encadré CV du pied de page) : la surface, sans
  bordure.
- **Sommaire** : liste de liens ; la section lue est en cuivre et en gras.
- **Listes des billets** : puce « – » grise.
- **Partage** : `components/ShareLinks.vue`, des liens texte (LinkedIn, X,
  Facebook, WhatsApp, e-mail), sans script tiers. ShareThis a été retiré.
- **Vignette de repli** (`ArticleThumbFallback`) : la surface et le logo du blog.
- **Images** : toutes portent un `alt` et un `title` terminés par « - Le Blog de
  Jean-Luc Houédanou » (« - Jean-Luc Houédanou's Blog » sur les pages `/en`), via
  `useImageText()`.
- **Modes immersifs** : `/vr` (galerie A-Frame, `utils/vr-gallery.js`) et
  `/blogvision` (tunnel en CSS 3D). Pages plein écran, en `noindex, follow`, avec
  leur barre `.mode-bar`. Un clic sur une miniature ouvre `ArticleSheet`. Dans le
  tunnel, chaque miniature avance seule (variable `--cam`) : le calque `.bv-world`
  ne bouge pas et ne reçoit pas les clics.
- **Cartes Open Graph** (`scripts/build-og-cards.mjs`) : bleu nuit, cuivre et
  gris, sans grille, cercle ni filet.
- **Icônes** : Material Symbols, sous-ensemble chargé par `icon_names` dans
  `nuxt.config.js`. `scripts/check-icons.mjs` bloque le build si une icône manque.

## Do's and Don'ts

- Faire : vérifier les règles anti-slop ci-dessus avant chaque livraison.
- Faire : vérifier le contraste dans les deux thèmes (4,5:1 pour le texte).
- Faire : utiliser les jetons `--fs-1` à `--fs-4`, jamais une taille en dur.
- Ne pas faire : une bordure, une ombre ou un dégradé pour détacher un bloc.
- Ne pas faire : un deuxième bouton cuivre plein dans la même zone.
- Ne pas faire : des emoji à la place d'icônes.
