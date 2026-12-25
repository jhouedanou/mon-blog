---
title: "Deux alternatives gratuites à CleanMyMac"
createdAt: "2026-09-01"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/macao.webp"
description: "Deux alternatives gratuites à CleanMyMac : MacSai, qui le reprend fonction par fonction, et Mole, en ligne de commande. Et lequel choisir, PureMac compris."
searchIntent: "Quelles alternatives gratuites et open-source à CleanMyMac installer sur Mac en 2026 ?"
tags: ["macOS", "open-source", "nettoyeur", "logiciel gratuit", "Homebrew"]
---

::scene
---
draw: ["sides", "MacSai", "Mole"]
steps:
  - "Les SSD soudés d'Apple se remplissent vite."
  - "CleanMyMac demande un abonnement pour vider des caches."
  - "macOS sait très bien les vider tout seul."
  - "Deux alternatives gratuites ont retenu mon attention, MacSai et Mole."
---
::

En juillet, je vous parlais de [PureMac, un nettoyeur Mac gratuit et open source](/fr/20260718-puremac-nettoyeur-mac-gratuit-open-source), sans télémétrie. Le constat n'a pas changé depuis : les SSD soudés d'Apple se remplissent vite (on peut toujours [installer macOS sur un SSD externe](/fr/20261014-installer-macos-ssd-externe-imac-2017), mais c'est une autre histoire), et CleanMyMac demande un abonnement pour vider des caches que macOS sait très bien vider tout seul.

Depuis, deux autres alternatives gratuites à CleanMyMac ont retenu mon attention : MacSai et Mole. Ils ne se ressemblent pas du tout, et c'est justement pour ça que je vous en parle ensemble.

::scene
---
draw: ["clean", "5,66 Go"]
link: ["Télécharger MacSai", "https://github.com/iliyami/MacSai/releases/latest"]
steps:
  - "MacSai est gratuit, open-source, sans publicité ni télémétrie."
  - "Il veut reproduire chaque fonction importante de CleanMyMac."
  - "Sur mon MacBook, un Smart Scan a envoyé 5,66 Go à la corbeille."
  - "Rien n'est effacé définitivement."
  - "Il faut macOS 14 au minimum, et l'installation tient en une ligne."
---
::

## MacSai, le clone assumé de CleanMyMac

[MacSai](https://github.com/iliyami/MacSai) est un logiciel gratuit et open-source, sous licence BSD, écrit en Swift 6 et SwiftUI. Le projet veut reproduire chaque fonction importante de CleanMyMac, sans abonnement, sans publicité et sans télémétrie. Le code est public, l'application est notarisée par Apple, et le projet annonce plus de 480 tests automatisés.

On y retrouve tout ce qu'on attend d'un nettoyeur complet : caches et journaux système, un désinstalleur qui traque les fichiers oubliés par les applications (la Corbeille ne nettoie pas tout, je le rappelle dans [Pas besoin d'être dev pour aimer Mac et Linux](/fr/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)), un scanner de logiciels malveillants, la gestion des éléments de démarrage, la détection de doublons, et une carte visuelle du disque pour repérer les dossiers qui pèsent lourd. Je n'avais vu nulle part ailleurs l'amincissement des binaires universels, qui retire la partie Intel des applications sur les Mac Apple Silicon.

Au premier lancement sur mon MacBook, un Smart Scan a envoyé 5,66 Go à la corbeille, entre fichiers système inutiles et traces de navigation. Rien n'est effacé définitivement, tout passe par la Corbeille de macOS, ce qui laisse le temps de récupérer un fichier en cas de doute.

Il faut macOS 14 au minimum. L'installation tient en une ligne :

```bash
brew install --cask mac-sai
```

Le DMG est aussi disponible sur la [page Releases](https://github.com/iliyami/MacSai/releases/latest) du projet.

::scene
---
draw: ["terminal", "brew install mole", "mo clean", "mo uninstall", "mo analyze", "mo status"]
link: ["Voir Mole", "https://github.com/tw93/Mole"]
steps:
  - "Mole fait l'inverse, tout se passe dans le Terminal."
  - "Gratuit, open-source, et un seul binaire."
  - "Quatre commandes à retenir, clean, uninstall, analyze et status."
  - "Avec --dry-run, Mole montre ce qu'il compte supprimer avant d'y toucher."
  - "La version graphique est payante, environ 19 dollars."
---
::

## Mole, pour ceux qui vivent dans le Terminal

[Mole](https://github.com/tw93/Mole), développé par tw93, fait l'inverse, sans fenêtre ni boutons, puisque tout se passe dans le Terminal. Le projet est gratuit, open-source sous licence GPL, et il regroupe en un seul binaire ce que font CleanMyMac, AppCleaner, DaisyDisk et iStat Menus.

```bash
brew install mole
```

Une fois installé, la commande s'appelle `mo`. Voici les quatre à retenir :

```bash
mo clean       # nettoyage en profondeur des caches et restes d'applications
mo uninstall   # désinstallation complète d'une application
mo analyze     # explorateur visuel du disque
mo status      # tableau de bord système en temps réel
```

Ce qui m'a convaincu, c'est l'option `--dry-run` disponible sur chaque commande destructive : Mole vous montre ce qu'il compte supprimer avant de toucher au moindre fichier. Un journal des opérations est conservé, et vous pouvez protéger certains caches avec une liste blanche. Quand on passe ses journées dans un terminal, c'est plus rapide que n'importe quelle interface.

Le développeur propose aussi une version graphique, Mole pour Mac, qui organise les mêmes outils en « planètes » thématiques. Celle-là est payante, un achat unique d'environ 19 dollars sans abonnement, avec un essai gratuit où chaque outil fonctionne deux fois. La version Terminal, elle, reste gratuite.

::scene
---
draw: ["checklist", "MacSai", "Mole", "PureMac"]
steps:
  - "Pour une interface et l'équivalent complet, prenez MacSai."
  - "Si vous vivez dans le Terminal, prenez Mole."
  - "Pour un désinstalleur sans fioritures, PureMac fait très bien le travail."
  - "Le code est lisible, rien ne quitte votre machine, vous ne payez rien."
  - "CleanMyMac ne peut pas en dire autant."
---
::

## Quelle alternative gratuite à CleanMyMac choisir ?

Si vous voulez une interface et l'équivalent complet de CleanMyMac, prenez MacSai. Si vous vivez dans le Terminal, prenez Mole. Et si vous cherchez un désinstalleur propre et sans fioritures, [PureMac](/fr/20260718-puremac-nettoyeur-mac-gratuit-open-source) fait toujours très bien le travail.

Dans les trois cas, le code est lisible par n'importe qui, rien ne quitte votre machine, et vous ne payez rien. CleanMyMac ne peut pas en dire autant.

*Correction du 8 octobre 2026 : retrait du détail par catégorie du Smart Scan (4,42 Go et 2,96 Go), dont la somme ne correspondait pas au total de 5,66 Go envoyé à la corbeille.*

---
[Jean-Luc Houédanou](https://houedanou.com)
