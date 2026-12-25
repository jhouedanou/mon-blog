---
title: "Lemon Studio, clone de FL Studio : couci-couça"
createdAt: "2026-10-26T18:30:00Z"
updatedAt: "2026-10-28T15:00:00Z"
image: "/images/articles/lemon-studio.webp"
description: "J'ai testé Lemon Studio, le clone gratuit de FL Studio codé avec Claude : il est très loin de l'original. MorningDAW, lui, mise sur l'originalité."
searchIntent: "Que vaut Lemon Studio, le clone gratuit et open source de FL Studio codé avec l'aide de l'IA, et quel logiciel de musique gratuit et original choisir à la place ?"
tags: ["opinion", "musique", "IA", "open-source", "vibe coding"]
---

::scene
---
draw: ["wave", "Lemon Studio"]
steps:
  - "Je vous parlais d'ArtCraft, la suite Adobe refaite avec Claude."
  - "Cette fois, c'est le logiciel de musique FL Studio qui a son clone gratuit."
  - "Il est open source et s'appelle Lemon Studio."
  - "Je l'ai testé, et mon verdict est en fin de billet."
---
::

Début octobre, je vous parlais d'[ArtCraft, la suite Adobe refaite avec Claude](/fr/20261009-artcraft-vibe-code-suite-adobe-saaspocalypse). Cette fois, c'est FL Studio qui a son clone gratuit et open source, et il s'appelle Lemon Studio.

_Mise à jour du 28 octobre 2026 : je l'ai testé. Mon verdict est en fin de billet._

::scene
---
draw: ["photo", "/images/articles/lemon-studio.webp"]
steps:
  - "Lemon Studio est un logiciel de musique gratuit et open source."
  - "Il est écrit en Rust et vise Windows, macOS et Linux."
  - "Son interface reprend celle de FL Studio."
  - "D'après sa documentation, il ouvre les projets FL Studio et les VST3."
  - "De nombreux commits sont co-signés par Claude."
---
::

## Lemon Studio, c'est quoi ?

Lemon Studio est un logiciel de musique (une station audionumérique, ou DAW) gratuit et open source, sous licence GPL-3.0. Il est écrit en Rust et vise Windows, macOS et Linux. L'interface reprend celle de FL Studio : la Playlist, le Channel rack, le Piano roll, les menus. Sur le papier, si vous avez déjà ouvert FL Studio, vous savez vous en servir.

Ce qu'il sait faire, d'après sa documentation :

- ouvrir les projets enregistrés avec FL Studio 24.2 ou plus récent ;
- charger les plug-ins VST2, VST3 et CLAP. Sur la capture, c'est le RX1200 d'Inphonik, une émulation du sampleur SP-1200 ;
- fournir ses propres instruments, Lemon Sampler, Lemon Trio et Citrus, et une dizaine d'effets.

Comme pour ArtCraft, de nombreux commits sur GitHub sont co-signés par Claude.

Le projet n'a aucun lien avec Image-Line, l'éditeur de FL Studio, et sa documentation le précise.

::scene
---
draw: ["basket", "pre-alpha"]
steps:
  - "D'après ce que j'en ai vu, ça fonctionne couci-couça."
  - "Le projet le dit lui-même : « Lemon Studio is pre-alpha software. »"
  - "Pas de version à télécharger, il faut compiler le code source."
  - "Si j'étais un peu moins noyé de travail, je l'essaierais bien."
---
::

## Ça marche couci-couça

D'après ce que j'en ai vu, ça fonctionne couci-couça, et le projet le dit lui-même : « Lemon Studio is pre-alpha software. » Plusieurs fonctions sont incomplètes, et il n'y a pas de version à télécharger, il faut compiler le logiciel depuis le code source.

Si j'étais un peu moins noyé de travail, je l'essaierais bien.

::scene
---
draw: ["disk", "FL Studio", "Lemon"]
steps:
  - "Je ne sais pas si j'aime la direction que prend l'industrie."
  - "On prend un logiciel connu et on le refait avec l'IA."
  - "L'auteur de Lemon Studio demande que son code n'aille pas dans ArtCraft."
  - "Celui qui clone FL Studio ne veut pas qu'on reprenne son clone."
  - "Tout le monde copie tout le monde, et personne ne veut être copié."
---
::

## Mais ça ne me botte plus tant que ça

Ça ne me botte plus tant que ça, et je ne sais pas si j'aime la direction que prend l'industrie.

Fin septembre, c'était la suite Adobe, et aujourd'hui c'est FL Studio. Le schéma est le même, on prend un logiciel connu et on le refait avec l'IA, avec la même interface, les mêmes menus et les mêmes habitudes.

Dans sa documentation, l'auteur de Lemon Studio demande que son code ne soit pas repris dans ArtCraft, en précisant que c'est une demande et non une condition de la licence. Celui qui clone FL Studio ne veut pas qu'on reprenne son clone.

Je comprends sa demande, mais elle montre que quand copier devient facile, tout le monde copie tout le monde, et personne ne veut être copié.

::scene
---
draw: ["lock", "open"]
steps:
  - "Les barrières du développement logiciel peuvent tomber."
  - "Seul avec Claude, on refait un logiciel construit pendant des années."
  - "C'est une bonne nouvelle pour ceux qui n'ont pas les moyens."
  - "Mais si tout le monde peut tout refaire, refaire ne suffit plus."
  - "L'IA rend la copie facile, mais pas la qualité ni l'originalité."
---
::

## Les barrières du développement tombent

À l'avenir, les barrières du développement logiciel peuvent tomber. Un développeur seul, avec Claude, peut refaire un logiciel qu'une entreprise a construit pendant des années. FL Studio existe depuis 1998, quand il s'appelait encore FruityLoops.

C'est une bonne nouvelle pour ceux qui n'ont pas les moyens. Je l'écrivais à propos de [Koala Sampler, le sampleur gratuit sur Mac](/fr/20260822-koala-sampler-gratuit-mac-boom-bap) : beaucoup achètent des cracks de FL Studio dans les groupes Facebook, qui contiennent souvent des logiciels espions. Un clone gratuit et légal vaut mieux que ça.

Mais si tout le monde peut tout refaire, refaire ne suffit plus. Il faudra miser sur deux choses :

- la qualité, c'est-à-dire un logiciel qui ne plante pas en pleine session, qui ouvre vos anciens projets, et qui sera encore maintenu dans cinq ans ;
- l'originalité, c'est-à-dire une idée nouvelle plutôt que la copie d'un logiciel qui existe déjà.

L'IA rend la copie facile, mais pas la qualité ni l'originalité. C'est mon avis.

::scene
---
draw: ["versus", "Lemon", "FL Studio"]
steps:
  - "J'ai fini par trouver le temps d'essayer Lemon Studio."
  - "Il est très loin de FL Studio."
  - "Les VST3 ne fonctionnent pas chez moi."
  - "Mon plug-in favori, le RX1200, plante dès que j'édite un sample."
---
::

## Je l'ai testé (mise à jour du 28 octobre)

J'ai fini par trouver le temps d'essayer Lemon Studio, et il est très loin de FL Studio.

- **Les VST3 ne fonctionnent pas chez moi.** La documentation les annonce pourtant comme utilisables.
- **Mon plug-in favori plante.** Le RX1200 d'Inphonik, une émulation du sampleur SP-1200, plante dès que j'édite un sample.

::scene
---
draw: ["pads", "MorningDAW"]
link: ["Télécharger MorningDAW", "https://www.morningdaw.com/"]
steps:
  - "Regardez plutôt MorningDAW, de Mattias et Nicklas Holmgren."
  - "Il est gratuit, sans période d'essai, sur macOS, Windows et Linux."
  - "Lui aussi a l'air vibe codé, certes."
  - "Mais il est original et ne copie pas un logiciel existant."
  - "Il a des menus circulaires, un tracker et ses propres synthés."
---
::

## MorningDAW, si vous cherchez un logiciel de musique gratuit

Regardez plutôt [MorningDAW](https://www.morningdaw.com/){target="_blank" rel="noopener"}, développé par Mattias et Nicklas Holmgren, de Morningdew Media. Il est gratuit, sans période d'essai ni limite de temps, sur macOS, Windows et Linux. Il faut seulement créer un compte pour le télécharger.

Lui aussi a l'air [vibe codé](/fr/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite), certes. [Bedroom Producers Blog](https://bedroomproducersblog.com/2026/10/24/morningdew-media-releases-morningdaw-a-free-daw-for-macos-windows-and-linux/){target="_blank" rel="noopener"} trouve que son interface montre « certains signes courants de l'esthétique vibe codée ». Et il intègre un assistant qui fonctionne avec votre propre compte Claude Code. Ses développeurs ne disent pas comment ils l'ont codé.

Mais MorningDAW est original et ne copie pas un logiciel existant :

- des menus circulaires s'ouvrent sous la souris, pour éviter les allers-retours dans les menus ;
- un même morceau s'édite dans plusieurs vues : arrangement, piano roll, patterns, partition, et même un tracker pour la musique chiptune ;
- il exporte des clips vidéo avec des visualiseurs, pour publier sa musique en vidéo ;
- il a ses propres synthés, Wyvern et Ember.

D'après son site, il accepte les plug-ins VST3 et CLAP, et les Audio Units sur Mac.

## Sources

- GitHub, [Lemon Studio](https://github.com/ItsAlphaNeon/Lemon-Studio){target="_blank" rel="noopener"}, dépôt et documentation, consultés le 26 et le 28 octobre 2026
- Morningdew Media, [MorningDAW](https://www.morningdaw.com/){target="_blank" rel="noopener"}, site officiel, consulté le 28 octobre 2026
- Bedroom Producers Blog, [« Morningdew Media releases MorningDAW, a FREE DAW for macOS, Windows, and Linux »](https://bedroomproducersblog.com/2026/10/24/morningdew-media-releases-morningdaw-a-free-daw-for-macos-windows-and-linux/){target="_blank" rel="noopener"}, 24 octobre 2026

_Capture de couverture : Lemon Studio, avec le plug-in RX1200 d'Inphonik._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
