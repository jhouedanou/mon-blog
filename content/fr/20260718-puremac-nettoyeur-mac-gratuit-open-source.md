---
title: "PureMac : nettoyeur Mac gratuit, open source"
image: "/images/articles/puremac.webp"
createdAt: "2026-07-18"
updatedAt: "2026-10-08T12:00:00Z"
description: "PureMac, nettoyeur Mac gratuit et open source, sans télémétrie : ce qu'il nettoie, ce qu'il supprime pour de bon, et son face-à-face avec CleanMyMac."
searchIntent: "PureMac est-il un bon nettoyeur Mac gratuit et open source, sans télémétrie, pour libérer de la place et désinstaller proprement ses applis ?"
tags: ["macOS", "open-source", "nettoyeur", "PureMac", "logiciel gratuit", "Homebrew"]
---

::scene
---
draw: ["clean", "256 Go"]
steps:
  - "Apple vend des SSD soudés, souvent limités à 256 Go."
  - "Caches, logs et restes d'applis y prennent beaucoup de place."
  - "La plupart des gens se tournent vers des applis comme CleanMyMac."
  - "Le souci, c'est l'abonnement payant et la télémétrie."
  - "J'ai donc testé une alternative gratuite et open source, PureMac."
---
::

Si tu cherches un nettoyeur Mac gratuit et open source, c'est sans doute que tu as un Mac récent (Air, Mac mini, MacBook Pro d'entrée de gamme) et que tu connais le problème : Apple vend des disques SSD soudés, non extensibles, souvent limités à 256 Go. Chaque gigaoctet compte donc, et les fichiers cache, logs et restes d'applications désinstallées finissent par prendre beaucoup de place.

Pour régler ça, la plupart des gens se tournent vers des applis comme CleanMyMac. Le souci, c'est l'abonnement payant, la télémétrie activée par défaut et des alertes du style « 47 Go de fichiers dangereux détectés ! » qui te font paniquer pour rien. J'ai donc testé une alternative, PureMac.

---

::scene
---
draw: ["laptop", "PureMac", "open-source"]
steps:
  - "PureMac est un désinstalleur et nettoyeur macOS gratuit."
  - "Pas d'abonnement, pas de compte à créer, pas de télémétrie."
  - "Il est open-source, et l'appli ne « phone home » jamais."
  - "Le code est public, tu peux vérifier toi-même ce qu'elle fait."
---
::

## C'est quoi, PureMac ?

PureMac est un désinstalleur et nettoyeur macOS gratuit et open-source, sous licence MIT. Pas d'abonnement, pas de compte à créer, pas de télémétrie. L'appli ne « phone home » jamais.

Le code est public, donc si tu es développeur (ou juste curieux : [pas besoin d'être dev pour aimer Mac et Linux](/fr/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)), tu peux vérifier toi-même ce que l'appli fait avant de supprimer quoi que ce soit.

---

::scene
---
draw: ["terminal", "brew install --cask puremac"]
link: ["Télécharger PureMac", "https://github.com/momenbasel/PureMac/releases/latest"]
steps:
  - "Le plus simple, c'est Homebrew, dans le terminal."
  - "Sinon, télécharge le .dmg depuis la page Releases sur GitHub."
  - "Il est signé et notarisé par Apple, sans avertissement Gatekeeper."
  - "Tu peux aussi compiler toi-même depuis les sources."
---
::

## Installer PureMac

La méthode la plus simple, via Homebrew dans le terminal :

```bash
brew install --cask puremac
```

Sinon, tu peux télécharger le `.dmg` signé et notarisé par Apple directement depuis la [page Releases sur GitHub](https://github.com/momenbasel/PureMac/releases/latest) (version 3.1.0 au 8 octobre 2026), puis glisser l'appli dans `/Applications`. Comme elle est notarisée, pas d'avertissement Gatekeeper à contourner.

Le [dépôt du dev est sur GitHub](https://github.com/momenbasel/PureMac).

Et si tu préfères compiler toi-même depuis les sources :

```bash
brew install xcodegen
git clone https://github.com/momenbasel/PureMac.git
cd PureMac
xcodegen generate
xcodebuild -project PureMac.xcodeproj -scheme PureMac -configuration Release -derivedDataPath build build
open build/Build/Products/Release/PureMac.app
```

---

::scene
---
draw: ["checklist", "Désinstalleur", "Fichiers orphelins", "Caches Node", "Corbeille macOS"]
steps:
  - "Il désinstalle une appli et traque les fichiers qu'elle a laissés."
  - "Il repère les fichiers orphelins d'applis déjà supprimées."
  - "Il vide les caches système et ceux de npm, yarn et pnpm."
  - "Désinstallation, orphelins et doublons passent par la Corbeille."
  - "Le reste peut supprimer définitivement, relis bien ta sélection."
---
::

## Ce que ce nettoyeur Mac gratuit fait concrètement

- **Désinstalleur d'applis** : quand tu supprimes une appli, PureMac traque tous les fichiers qu'elle a laissés (préférences, cache, containers, logs) grâce à un moteur de correspondance en 10 niveaux.
- **Détecteur de fichiers orphelins** : repère les restes d'applis que tu as déjà supprimées autrement.
- **Nettoyeur système** : caches système, fichiers Mail, corbeille, restes de Xcode, cache Homebrew, Docker, etc.
- **Nettoyage des caches Node** : PureMac vide aussi les caches des gestionnaires de paquets JavaScript (npm, yarn et pnpm). Si tu es dev, ces caches gonflent vite (plusieurs Go), et les récupérer d'un clic fait une différence sur un SSD de 256 Go.
- **Nettoyage programmé** : tu peux automatiser des scans à intervalle régulier.

Attention : seules la désinstallation d'applis, la suppression des fichiers orphelins et celle des doublons passent par la Corbeille macOS. Le nettoyage par catégories, le nettoyage programmé, le vidage de la corbeille ou le ménage Docker et Xcode peuvent supprimer définitivement, d'après [la charte du projet](https://github.com/momenbasel/PureMac#our-promise). Donc relis bien ta sélection avant de valider. Le bon point, c'est que le projet l'écrit noir sur blanc au lieu de le cacher.

Autre point honnête, l'appli n'essaie pas de « libérer l'espace purgeable », contrairement à d'autres nettoyeurs. Cet espace est géré par macOS lui-même et aucune appli tierce ne peut le libérer de façon fiable. PureMac te le montre, sans le compter comme « à supprimer ».

---

::scene
---
draw: ["versus", "CleanMyMac", "PureMac"]
steps:
  - "PureMac est gratuit, CleanMyMac est à 40 $+/an, sur abonnement."
  - "PureMac n'a aucune télémétrie, CleanMyMac en a."
  - "Les deux font à peu près le même travail de nettoyage."
  - "L'écart se joue sur la confiance."
  - "Même accès complet au disque, mais seul PureMac montre son code."
---
::

## Comparatif PureMac vs CleanMyMac

| Critère | PureMac | CleanMyMac |
| --- | --- | --- |
| Prix | Gratuit | [40 $+/an](https://apps.apple.com/us/app/cleanmymac/id1339170533?mt=12){target="_blank" rel="noopener"} |
| Open-source | Oui (MIT) | Non |
| Télémétrie | Aucune | [Oui](https://macpaw.com/cleanmymac-privacy-policy){target="_blank" rel="noopener"} |
| Abonnement | Non | Oui |
| Signé et notarisé | Oui | Oui |
| Désinstalleur d'applis | Oui | Oui |
| Désinstallation via la corbeille | Oui | Partielle |
| Honnête sur l'espace purgeable | Oui | Non |

Les deux font à peu près le même travail de nettoyage, et l'écart se joue sur la confiance. CleanMyMac te demande l'accès complet au disque (Full Disk Access) alors que son code est fermé et que l'appli est payante. PureMac te demande la même permission, mais tout le code qui décide quoi supprimer est public et vérifiable.

---

::scene
---
draw: ["lock", "open"]
steps:
  - "PureMac a besoin de l'accès complet au disque."
  - "Sans cette permission, une partie du nettoyage reste hors de portée."
  - "L'onboarding au premier lancement t'accompagne pour l'activer."
  - "Si ça bloque, l'appli ouvre elle-même les réglages système."
---
::

## Les permissions demandées

PureMac a besoin de l'accès complet au disque (Full Disk Access) pour lire les dossiers protégés par macOS (Mail, Safari, containers d'applis). Sans cette permission, une partie des catégories de nettoyage et des containers d'applis reste hors de portée. L'onboarding au premier lancement t'accompagne pour l'activer, et si ça bloque, l'appli ouvre elle-même les réglages système et relance automatiquement le nettoyage une fois la permission accordée.

---

::scene
---
draw: ["tag", "gratuit", "abonnement"]
steps:
  - "Je gère des serveurs et plusieurs machines au quotidien."
  - "Ni abonnement ni confiance aveugle, c'est exactement ce qu'il faut."
  - "MacSai et Mole sont deux autres alternatives gratuites."
  - "Si tu veux tester, brew install --cask puremac."
---
::

## Mon avis

Pour quelqu'un qui gère des serveurs et plusieurs machines au quotidien (dont un [iMac 2017 relancé avec macOS sur un SSD externe](/fr/20261014-installer-macos-ssd-externe-imac-2017)), ce genre d'outil qui ne demande ni abonnement ni confiance aveugle, c'est exactement ce qu'il faut. Et si tu veux comparer, j'ai aussi parlé de [MacSai et Mole, deux autres alternatives gratuites à CleanMyMac](/fr/20260901-macsai-mole-alternatives-gratuites-cleanmymac).

Si tu veux tester : `brew install --cask puremac`.

*Mise à jour du 8 octobre 2026 : lien de téléchargement pointé vers la dernière version (3.1.0), et correction sur la suppression : seules la désinstallation, les orphelins et les doublons passent par la corbeille, le reste du nettoyage peut être définitif, d'après le [README de PureMac](https://github.com/momenbasel/PureMac#our-promise).*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
