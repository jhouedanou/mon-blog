---
title: "Vieil iMac en écran secondaire via Ethernet"
createdAt: "2026-09-29T20:30:00Z"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/sharp-imac-ecran-secondaire.webp"
description: "Vieil iMac en écran secondaire d'un Mac récent, même Apple Silicon, sans mode d'affichage cible : Sharp, gratuit, passe par Ethernet. Installation et limites."
searchIntent: "Comment utiliser un vieil iMac comme écran secondaire d'un MacBook ou d'un Mac Apple Silicon, sans Target Display Mode et sans acheter de câble ou d'adaptateur cher ?"
tags: ["tutoriel", "apple", "macos", "mac", "open-source", "matériel", "productivité"]
---

::scene
---
draw: ["screens", "iMac", "Mac"]
steps:
  - "Beaucoup d'entre nous ont un vieil iMac dans un coin."
  - "L'écran est encore très beau, mais l'ordinateur est devenu lent."
  - "L'idée est d'en faire l'écran secondaire d'un Mac plus récent."
  - "Sharp, une application gratuite, le fait avec un câble Ethernet."
---
::

Beaucoup d'entre nous ont un vieil iMac dans un coin. Si l'écran est encore très beau, l'ordinateur derrière, lui, est devenu lent, et macOS ne le met plus à jour.

L'idée est de faire du vieil iMac l'écran secondaire d'un Mac plus récent, y compris un Mac Apple Silicon. En pratique, c'était compliqué jusqu'à **Sharp**, une application gratuite et open source repérée sur [Reddit (r/iMac)](https://www.reddit.com/r/iMac/comments/1wsm7f8/use_your_imac_as_a_highresolution_display_over/), qui fait le travail avec un câble Ethernet.

![Un MacBook et un iMac affichent la même image grâce à Sharp, en mode recopie](/images/articles/sharp-imac-ecran-secondaire.webp)

::scene
---
draw: ["calendar", 2009, 2014]
steps:
  - "Le mode d'affichage cible d'Apple faisait d'un iMac un écran."
  - "Mais il marche seulement avec certains iMac de 2009 à 2014."
  - "Pas avec les Mac Apple Silicon, ni avec les iMac Retina 5K."
  - "AirPlay vers Mac demande un iMac de 2019 ou après."
  - "Restaient du matériel dédié, des logiciels payants ou des bricolages."
---
::

## Pourquoi le mode d'affichage cible ne suffit pas

Apple proposait le **mode d'affichage cible** (*Target Display Mode*), qui permettait d'utiliser un iMac comme écran, mais il a trois gros défauts :

- il marche seulement avec **certains iMac de 2009 à 2014** ;
- il ne marche **pas avec les Mac Apple Silicon** (M1, M2, M3…) ;
- les iMac Retina 5K n'ont **jamais** été compatibles.

L'autre piste est **AirPlay vers Mac**, mais l'iMac doit dater de 2019 ou après, et les plus anciens ne peuvent pas recevoir.

Il restait donc des solutions avec du matériel dédié (comme le boîtier Luna Display), des logiciels payants, ou des bricolages longs à mettre en place.

::scene
---
draw: ["laptop", "Sharp", "Ethernet"]
link: ["Voir Sharp sur GitHub", "https://github.com/amineross/sharp"]
steps:
  - "Sharp a été créé par le développeur Amine Rostane."
  - "La première bêta est sortie le 24 septembre 2026."
  - "Deux Mac reliés par un câble Ethernet, ou Thunderbolt depuis la bêta 2."
  - "Deux modes, Mirror pour le même bureau, Extend pour un écran en plus."
  - "C'est gratuit et open source, pour les Mac Intel et Apple Silicon."
---
::

## Ce que fait Sharp

Sharp a été créé par le développeur Amine Rostane. La première version, Sharp 1.0 Beta 1, est sortie le 24 septembre 2026, et l'application est toujours en bêta. Voici ce qu'elle propose :

- **deux Mac reliés par un câble Ethernet**, en direct (sans box ni routeur) ou branchés tous les deux sur le même switch ;
- depuis la bêta 2, un **câble Thunderbolt** marche aussi (via le pont Thunderbolt de macOS), et Sharp le préfère à l'Ethernet ;
- deux modes : **Mirror** (le même bureau sur les deux écrans) et **Extend** (l'iMac devient un écran en plus) ;
- le **son** peut sortir par les haut-parleurs de l'iMac ;
- **gratuit et open source** (licence GPLv3), avec le [code sur GitHub](https://github.com/amineross/sharp) ;
- un seul installateur pour les Mac **Intel et Apple Silicon**.

::scene
---
draw: ["shrink", "net"]
steps:
  - "L'Ethernet est trop lent pour l'image brute, il faut donc compresser."
  - "La compression vidéo rend les lettres floues et les bords baveux."
  - "Quand l'image bouge, Sharp envoie une vidéo compressée, fluide."
  - "Quand elle s'arrête, il envoie des carrés de 64 × 64 pixels sans perte."
  - "Le texte redevient net, pixel pour pixel."
---
::

## Pourquoi le texte reste net

Le nom *Sharp* veut dire « net » en anglais, et c'est le point fort de l'application.

Au départ, le problème est qu'un câble Ethernet classique (gigabit) est trop lent pour envoyer l'image brute. Une image 4K à 60 images par seconde demande environ douze fois plus de débit, il faut donc compresser.

La compression vidéo (H.264) suffit pour un film, mais sur du texte ou du code, elle rend les lettres floues et les bords baveux.

Sharp combine donc deux méthodes :

1. **Quand l'image bouge** (défilement, vidéo), il envoie une vidéo compressée. L'affichage reste fluide.
2. **Quand l'image s'arrête**, il envoie des petits carrés de 64 × 64 pixels **sans perte**. Ils remplacent la vidéo, morceau par morceau.

Quand vous faites défiler une page, c'est donc fluide, et quand vous vous arrêtez pour lire, le texte redevient net, pixel pour pixel.

Chaque carré porte un numéro de version, que Sharp compare à l'image affichée avant de le poser, si bien qu'un vieux carré ne peut pas recouvrir une image plus récente.

::scene
---
draw: ["checklist", "Mac : macOS 12.3", "iMac : macOS 10.15", "Câble Ethernet", "Adaptateur gigabit"]
steps:
  - "Le Mac qui envoie l'image tourne sous macOS 12.3 ou plus récent."
  - "L'iMac qui affiche, sous macOS 10.15, donc de fin 2012 ou plus récent."
  - "Un câble Ethernet ordinaire suffit, ou un câble Thunderbolt."
  - "Sans prise Ethernet, prenez un adaptateur USB-C gigabit."
  - "Les modèles à 100 Mbit/s, souvent les moins chers, sont trop lents."
---
::

## Ce qu'il vous faut

| Élément | Condition |
| --- | --- |
| Mac qui envoie l'image | macOS 12.3 (Monterey) ou plus récent |
| Son vers l'iMac | macOS 14.2 (Sonoma) ou plus récent sur le Mac qui envoie |
| iMac qui affiche | macOS 10.15 (Catalina) ou plus récent, soit un iMac de fin 2012 ou plus récent |
| iMac Intel plus ancien | macOS 10.13.6 (High Sierra), avec le récepteur dédié (depuis la bêta 2) |
| Câble | un câble Ethernet ordinaire (RJ45), ou un câble Thunderbolt si les deux Mac en ont |
| Adaptateur | un adaptateur USB-C vers Ethernet **gigabit**, si votre Mac n'a pas de prise Ethernet |

Deux remarques :

- **Prenez un adaptateur gigabit** (1 Gbit/s). Les modèles à 100 Mbit/s, souvent les moins chers, sont trop lents.
- **Le câble Ethernet ne coûte presque rien.** Vous en avez peut-être déjà un, livré avec votre box. Au total, comptez le prix d'un câble et, au besoin, d'un adaptateur. C'est bien moins cher que les câbles Thunderbolt et les adaptateurs Apple du mode d'affichage cible.

::scene
---
draw: ["browser", "aminerostane.com/sharp"]
link: ["Télécharger Sharp", "https://aminerostane.com/sharp"]
steps:
  - "Ouvrez aminerostane.com/sharp sur chaque Mac et téléchargez Sharp."
  - "Glissez-le dans Applications, et autorisez l'ouverture si macOS bloque."
  - "Sur le Mac récent, choisissez Send this Mac."
  - "Sur l'iMac, choisissez Use as a display."
  - "Branchez le câble, et si Sharp affiche Connected, l'image passe."
---
::

## Transformer l'iMac en écran secondaire en cinq étapes

L'application est en anglais, et les noms des boutons sont donc donnés tels qu'ils apparaissent.

### 1. Télécharger Sharp sur les deux Mac

Ouvrez [aminerostane.com/sharp](https://aminerostane.com/sharp) sur **chaque Mac** et téléchargez l'installateur. Il est aussi disponible dans les [versions publiées sur GitHub](https://github.com/amineross/sharp/releases).

Si votre iMac est resté sous macOS 10.13.6 (High Sierra), installez-y plutôt **Sharp-Receiver-High-Sierra**, un récepteur qui sert uniquement d'écran, proposé dans les versions GitHub.

### 2. Le mettre dans Applications

Ouvrez l'image disque. Glissez **Sharp** dans le dossier **Applications**, puis lancez-le depuis ce dossier. Faites-le sur les deux Mac.

Sharp doit être dans Applications pour rester disponible après un redémarrage.

### 3. Autoriser l'ouverture

Si macOS bloque le premier lancement, allez dans **Réglages Système → Confidentialité et sécurité**, puis cliquez sur **Ouvrir quand même** pour Sharp.

Sur les anciennes versions de macOS, c'est dans **Préférences Système → Sécurité et confidentialité**.

### 4. Choisir le rôle de chaque Mac

**Sur le Mac récent**, choisissez **Send this Mac** (envoyer ce Mac). Autorisez :

- l'**Enregistrement de l'écran** (obligatoire) ;
- l'**Audio système** (seulement si vous voulez le son sur l'iMac).

Si macOS le demande, rouvrez Sharp. Cliquez ensuite sur **Done**.

**Sur l'iMac**, choisissez **Use as a display** (utiliser comme écran).

Sur les deux Mac, acceptez l'accès au **réseau local** quand Sharp le demande. Si le pare-feu de macOS est activé, autorisez aussi les connexions entrantes pour Sharp.

### 5. Brancher le câble

Reliez les deux Mac avec le câble Ethernet (ou Thunderbolt). Sharp trouve l'autre Mac tout seul et choisit la bonne connexion.

Ouvrez Sharp dans la barre des menus. Si vous voyez **Connected** au-dessus du nom de l'autre Mac, c'est bon, l'image passe.

::scene
---
draw: ["sides", "Mirror", "Extend"]
steps:
  - "Sharp démarre en mode Mirror, le même bureau sur les deux écrans."
  - "Pour avoir plus de place, choisissez Extend."
  - "Dans Réglages Système, placez les écrans comme sur votre bureau."
  - "Il ne reste plus qu'à glisser une fenêtre vers l'iMac."
---
::

## Recopie ou écran étendu

Sharp démarre en mode **Mirror**, avec le même bureau sur les deux écrans.

Pour avoir plus de place, choisissez **Extend**. Ensuite, dans **Réglages Système → Moniteurs**, placez les écrans comme sur votre bureau. Il ne reste plus qu'à glisser une fenêtre vers l'iMac.

::scene
---
draw: ["gears", "Réglages"]
steps:
  - "Depuis la barre des menus, réglez la taille et la couleur de la souris."
  - "L'icône de haut-parleur choisit où sort le son, Mac ou iMac."
  - "Pause Sharp met le flux en pause, et vous reprenez au même endroit."
  - "Par défaut, la définition reste équivalente à 2560 × 1440."
  - "Un iMac 5K ne démarre donc pas en 5K."
---
::

## Les réglages utiles

Depuis la barre des menus :

- **Curseur** : deux curseurs règlent la taille et la couleur de la souris sur l'iMac.
- **Son** : l'icône de haut-parleur choisit où sort le son (Mac ou iMac).
- **Pause Sharp** : met le flux en pause. Vous reprenez au même endroit.

Dans la fenêtre des réglages (l'icône d'engrenage) :

- **Resolution** : les choix dépendent de l'écran de l'iMac. Par défaut, Sharp reste à une définition équivalente à **2560 × 1440**. Au-delà, les choix sont marqués **Experimental**. Un iMac 5K ne démarre donc pas en 5K par défaut.
- **Start Sharp when I log in** : lance Sharp à l'ouverture de session.
- **Advanced** : garde des réglages différents pour chaque Mac appairé, et permet de choisir la prise Ethernet si vous en avez plusieurs.
- **Reports → Create report** : crée un rapport à joindre à un signalement sur GitHub si quelque chose ne va pas.

::scene
---
draw: ["wifi", "cut"]
steps:
  - "Sharp est prometteur, mais il faut savoir ceci."
  - "Pas de Wi-Fi, un câble Ethernet ou Thunderbolt est obligatoire."
  - "Mac vers Mac uniquement, pas de PC Windows ni d'iPad."
  - "Le mode Extend est fragile, une mise à jour de macOS peut le casser."
  - "C'est encore une bêta, d'un seul développeur."
---
::

## Les limites

Sharp est prometteur, mais il faut savoir ceci :

- **Pas de Wi-Fi.** Un câble Ethernet ou Thunderbolt est obligatoire.
- **Mac vers Mac uniquement.** Pas de PC Windows, pas d'iPad. Pour un PC Linux ou une liaison en Wi-Fi, voyez [OpenDisplay, qui fait d'un vieil iMac l'écran d'un PC Linux ou d'un Mac](/fr/20261030-opendisplay-vieil-imac-ecran-mac-linux), au prix d'un texte moins net.
- **Les iMac d'avant fin 2012 sont limités.** Ils ne peuvent pas installer macOS Catalina. Seuls ceux qui tournent sous macOS 10.13.6 (High Sierra) peuvent servir d'écran, avec le récepteur dédié.
- **Le mode Extend est fragile.** Il utilise une fonction d'Apple qui n'est pas documentée, et une mise à jour de macOS peut le casser. Si ce mode échoue, Sharp repasse de lui-même en Mirror.
- **La 5K n'est pas garantie.** L'auteur n'a pas encore validé les performances à cette définition.
- **L'iMac reste un ordinateur allumé.** Il consomme plus qu'un simple écran. Si l'un des deux Mac se met en veille, le flux s'arrête, et il reprend au réveil.
- **C'est encore une bêta** (1.0 Beta 2.2 au 8 octobre 2026), d'un seul développeur. Attendez-vous à quelques bugs.

::scene
---
draw: ["tag", "câble"]
steps:
  - "Vous avez un iMac de 2012 à 2020 qui ne sert plus, et un Mac récent."
  - "Sharp vous donne un deuxième écran pour le prix d'un câble Ethernet."
  - "Pour relancer l'ordinateur lui-même, installez macOS sur un SSD externe."
  - "En déplacement, lisez mon retour sur le double moniteur portable."
---
::

## À qui Sharp est utile

Si vous avez chez vous un iMac de 2012 à 2020 qui ne sert plus, et un Mac plus récent, Sharp vous donne un deuxième écran pour le prix d'un câble Ethernet.

Et si c'est l'ordinateur lui-même que vous voulez relancer, [installez macOS sur un SSD externe](/fr/20261014-installer-macos-ssd-externe-imac-2017), ce qui rend un iMac 2017 de nouveau utilisable sans qu'on l'ouvre.

En déplacement, vous n'emporterez pas un iMac. Dans ce cas, lisez mon retour sur [le double moniteur portable](/fr/20260810-double-moniteur-portable-blackview-dcm6).

**Sources :**

- [Article de présentation de Sharp](https://aminerostane.com/articles/sharp/), par Amine Rostane
- [Code source de Sharp sur GitHub](https://github.com/amineross/sharp)
- [Discussion sur Reddit (r/iMac)](https://www.reddit.com/r/iMac/comments/1wsm7f8/use_your_imac_as_a_highresolution_display_over/)
- [Notes de version de Sharp sur GitHub](https://github.com/amineross/sharp/releases)

*Mise à jour du 8 octobre 2026 : Sharp est toujours en bêta (1.0 Beta 2.2). Depuis la bêta 2, il accepte aussi un câble Thunderbolt et propose un récepteur pour les Mac Intel sous macOS 10.13.6 ; il demande en plus l'accès au réseau local. Sources : [notes de version](https://github.com/amineross/sharp/releases) et [README](https://github.com/amineross/sharp).*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
