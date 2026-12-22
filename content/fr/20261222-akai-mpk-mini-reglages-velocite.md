---
title: "Vélocité de l'Akai MPK Mini : mes réglages pour taper fort"
createdAt: "2026-12-22T11:50:00Z"
image: "/images/articles/akai-mpk-mini-mk3-bureau.webp"
description: "Vélocité de l'Akai MPK Mini MK3 : le mode caché de Full Level, les valeurs v1 à v4 que je recommande et ce qu'elles coûtent en nuances."
searchIntent: "Comment régler la vélocité des touches de l'Akai MPK Mini MK3 et quelles valeurs choisir pour faire de la musique électronique ?"
tags: ["tutoriel", "musique", "outils"]
---

Sur l'Akai MPK Mini MK3, la vélocité des touches se règle dans un mode caché. On maintient le bouton **Full Level** environ cinq secondes, on tourne les potards K1 à K4 pour changer les valeurs `v1` à `v4` et K5 pour `Black bal`, puis on maintient **Full Level** cinq secondes de plus pour enregistrer. Les valeurs que je recommande sont `v1` 20.6, `v2` 20.4, `v3` 11.4, `v4` 07.0 et `Black bal` 0.9x, et elles font sortir presque chaque note fort, au prix des nuances.

Voici la méthode, avec les valeurs d'usine pour revenir en arrière.

## Des touches qui sonnent trop doucement

La vélocité est le chiffre MIDI, de 1 à 127, qui dit au logiciel avec quelle force vous avez frappé la touche, et donc à quel volume jouer le son. En sortie de boîte, le MPK Mini MK3 envoie des vélocités basses. [Un utilisateur qui a relevé ses notes](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"} explique que la plupart des pressions donnent moins de 64, parfois 8, et qu'une frappe franche dépasse rarement 100.

Le bouton **Full Level** règle le problème sur les pads en forçant la vélocité à 127, mais il ne touche pas au clavier.

Akai ne parle pas de ce mode dans sa documentation, et [l'auteur japonais qui le décrit](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"} précise qu'on change ces valeurs à ses risques. Bon, en pratique, on ne casse rien, puisqu'on peut toujours remettre les valeurs d'usine à la main.

## Avant de commencer

- Un MPK Mini MK3 branché en USB à l'ordinateur.
- Un logiciel qui joue un son quand vous appuyez sur une touche, pour entendre l'effet pendant le réglage. J'utilise [MPC Beats, le logiciel gratuit d'Akai](https://jeanluchouedanou.blogspot.com/2021/09/mpc-beats-un-logiciel-de-creation.html){target="_blank" rel="noopener"}, mais n'importe quel logiciel de musique fait l'affaire.
- Les valeurs d'usine notées quelque part (elles sont plus bas), parce que le clavier n'a aucun bouton pour y revenir.

## 1. Entrer dans le mode de réglage de la vélocité

Maintenez **Full Level** environ cinq secondes. Le clavier passe dans le mode de réglage de la courbe de vélocité, et les potards K1 à K5 changent de rôle.

## 2. Régler la courbe de vélocité

- **K1 à K4** changent `v1` à `v4`, de 1.0 à 40.0. Ce sont les quatre points de la courbe qui transforme la force de votre frappe en vélocité. Plus une valeur est haute, plus une pression donne une vélocité forte.
- **K5** change `Black bal`, de 0.5x à 2.0x. C'est la sensibilité des touches noires par rapport aux blanches. À 1.0x, une touche noire réagit comme une blanche.

Les quatre valeurs doivent toujours aller en descendant, `v1` au-dessus de `v2`, `v2` au-dessus de `v3`, `v3` au-dessus de `v4`. Jouez pendant que vous tournez les potards, le changement s'entend tout de suite.

## 3. Enregistrer

Maintenez de nouveau **Full Level** environ cinq secondes. Le clavier enregistre la courbe et revient à son fonctionnement normal.

## Les réglages de vélocité que je recommande

J'ai trouvé deux jeux de valeurs dans un commentaire YouTube, qui les attribue à [une première vidéo](https://www.youtube.com/watch?v=WFDqQWKLc-U){target="_blank" rel="noopener"} et à [une seconde](https://www.youtube.com/watch?v=nhXld7YFEEw){target="_blank" rel="noopener"}. Le même commentaire donne les valeurs d'usine, qui sont aussi [celles relevées par l'auteur japonais](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}.

| Valeur | Usine | Réglage A (je recommande) | Réglage B |
|---|---|---|---|
| `v1` | 24.0 | 20.6 | 24.0 |
| `v2` | 06.0 | 20.4 | 15.2 |
| `v3` | 04.0 | 11.4 | 08.2 |
| `v4` | 02.4 | 07.0 | 02.4 |
| `Black bal` | 0.7x | 0.9x | 0.7x |

Le réglage A fait passer `v2` de 6.0 à 20.4 et `v4` de 2.4 à 7.0, donc une pression moyenne sort presque aussi fort qu'une frappe franche, et même une pression légère reste audible. Avec `Black bal` à 0.9x, les touches noires demandent à peine plus de force que les blanches.

Le réglage B garde `v1` et `v4` d'usine et ne monte que le milieu de la courbe. C'est un compromis pour ceux qui veulent des touches moins molles sans tout écraser.

## Ce que vous perdez en nuances

Alors oui, je sais. Avec le réglage A, le clavier ne fait presque plus la différence entre une touche effleurée et une touche frappée, et c'est justement cette différence qui donne l'expression à un piano, à un Rhodes ou à des cordes. Une ballade jouée avec ces valeurs sort plate, toutes les notes au même niveau.

Si vous jouez ce genre de morceau, restez sur les valeurs d'usine ou prenez le réglage B.

## Fait pour la musique électronique

Par contre, si vous faites de la musique électronique, la nuance compte souvent moins que la *loudness*, le volume perçu d'un morceau. Un kick, une basse, un accord de synthé ou un sample de batterie doivent sortir fort et à un niveau régulier, et les écarts de volume se règlent ensuite au mixage.

Dans ce cas, des touches qui envoient des vélocités hautes à chaque frappe vous font gagner du temps, parce que vous n'avez plus à corriger à la souris des notes enregistrées trop faibles.

## Blink, un plug-in gratuit jusqu'au 25 décembre

[Blink, de Mercurial Tones](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, transforme de l'audio en MIDI, c'est-à-dire en notes que votre clavier ou votre logiciel peut rejouer. Vous lui donnez un riff de synthé, une prise de piano ou même un morceau entier, et en mode **Multi** il sépare la voix, la musique et la basse sur trois pistes MIDI. Pour un seul instrument, vous choisissez le mode **Single**. Le plug-in est présenté dans [cette vidéo](https://www.youtube.com/watch?v=KnhimCCFM_c){target="_blank" rel="noopener"}.

Il est gratuit jusqu'au 25 décembre, puis il passe à 49 €, et la page de l'éditeur précise que la copie récupérée pendant l'offre vous reste. Il tourne sur macOS 11 et plus (VST3, AU, AAX et en application autonome) et sur Windows 10 et plus en 64 bits (VST3, AAX et application autonome). Une fois le MIDI sorti, vous pouvez rejouer la partie sur votre MPK Mini avec le réglage de vélocité de votre choix.

## Mon choix

Donc voilà, je suis revenu à [MPC Beats](https://jeanluchouedanou.blogspot.com/2021/09/mpc-beats-un-logiciel-de-creation.html){target="_blank" rel="noopener"}, je garde [Koala Sampler sur Mac](/fr/20260822-koala-sampler-gratuit-mac-boom-bap), et surtout je suis revenu au matériel, parce que le *feeling* est meilleur. Mon MPK Mini reste sur le réglage A, et je préfère retoucher une note de temps en temps plutôt que d'appuyer de toutes mes forces sur chaque touche pour entendre mes accords.

Par contre, ne comptez pas sur moi pour les clones de FL Studio, comme [celui de cette vidéo](https://www.youtube.com/watch?v=ZWYMtii1AdE){target="_blank" rel="noopener"}. Je ne passerai pas mon temps précieux à les essayer. Si vous voulez FL Studio, prenez FL Studio.

_Photo de couverture : mon Akai MPK Mini MK3, sur mon bureau._

**Sources :**

- [Workarounds for velocity issues on a AKAI MPK mini3](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"}, incenp.org, 2022
- [Hardware: MPK mini MK3 (Velocity Curve Settings)](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}, ツキシロ, note.com
- [Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, Mercurial Tones

---
*[Jean-Luc Houédanou](https://houedanou.com)*
