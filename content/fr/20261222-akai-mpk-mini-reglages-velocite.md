---
title: "Vélocité de l'Akai MPK Mini : mes réglages pour taper fort"
createdAt: "2026-12-22T11:50:00Z"
image: "/images/articles/akai-mpk-mini-mk3-bureau.webp"
description: "Vélocité de l'Akai MPK Mini MK3 : le mode caché de Full Level, les valeurs v1 à v4 que je recommande et ce qu'elles coûtent en nuances."
searchIntent: "Comment régler la vélocité des touches de l'Akai MPK Mini MK3 et quelles valeurs choisir pour faire de la musique électronique ?"
tags: ["tutoriel", "musique", "outils"]
---

::scene
---
draw: ["swap", "cours", "musique"]
steps:
  - "Pendant mes congés, j'ai voulu avancer dans mes cours de Vue.js."
  - "Sur le site Vue Mastery, toutes les pages affichaient « Site Not Found »."
  - "Bon, pas de cours, donc je me suis tourné vers la musique."
  - "Ça m'a mené d'un plug-in gratuit à un mode caché de mon Akai MPK Mini MK3."
---
::

Tout a commencé pendant mes congés, quand j'ai voulu aller sur [Vue Mastery](https://www.vuemastery.com/){target="_blank" rel="noopener"} pour avancer dans mes cours de Vue.js. Rien ne marchait. Toutes les pages affichaient « Site Not Found », et le site que [je vous conseillais encore le mois dernier](/fr/20261126-black-friday-vue-mastery-2026-claude-co-auteur) n'était plus là.

Bon, pas de cours, donc je me suis tourné vers la musique, et ça m'a mené d'un plug-in gratuit à un mode caché de mon Akai MPK Mini MK3. Si vous êtes venus seulement pour les réglages de vélocité, [ils sont ici](#les-valeurs-que-je-recommande).

::scene
---
draw: ["wave", "audio en MIDI"]
link: ["Télécharger Blink", "https://shop.mercurialtones.com/products/blink"]
steps:
  - "Le plug-in s'appelle Blink, et il transforme de l'audio en MIDI."
  - "C'est-à-dire en notes que votre clavier peut rejouer."
  - "Il est gratuit jusqu'au 25 décembre, puis il passe à 49 €."
  - "La copie récupérée pendant l'offre vous reste."
  - "On a envie de rejouer ces notes soi-même, et là le MPK Mini pose problème."
---
::

## Blink, gratuit jusqu'au 25 décembre

Le plug-in s'appelle [Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, il est fait par Mercurial Tones, et il transforme de l'audio en MIDI, c'est-à-dire en notes que votre logiciel ou votre clavier peut rejouer. Vous lui donnez un riff de synthé ou une prise de piano en mode **Single**, ou un morceau entier en mode **Multi**, et dans ce cas il sépare la voix, la musique et la basse sur trois pistes. [Cette vidéo](https://www.youtube.com/watch?v=KnhimCCFM_c){target="_blank" rel="noopener"} le montre en action.

Il est gratuit jusqu'au 25 décembre, puis il passe à 49 €, et l'éditeur précise que la copie récupérée pendant l'offre vous reste. Il tourne sur macOS 11 et plus, et sur Windows 10 et plus en 64 bits, en VST3, en AAX ou en application autonome, avec l'AU en plus sur Mac.

Une fois qu'on a les notes d'un morceau, on a envie de les rejouer soi-même, et c'est là que le MPK Mini pose problème.

::scene
---
draw: ["mpk", "soft"]
tone: peche
steps:
  - "Chaque touche envoie un chiffre de 1 à 127, la vélocité."
  - "En sortie de boîte, la plupart des pressions donnent moins de 64."
  - "Parfois 8, et une frappe franche dépasse rarement 100."
  - "Le bouton Full Level force la vélocité à 127, mais seulement sur les pads."
  - "Pour les touches, il faut passer par un mode dont Akai ne parle pas."
---
::

## Le clavier joue trop doucement

Chaque touche envoie au logiciel un chiffre de 1 à 127, la vélocité, qui dit avec quelle force vous avez frappé, et donc à quel volume jouer le son. En sortie de boîte, le MPK Mini MK3 envoie des chiffres bas. [Un utilisateur qui a relevé ses notes](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"} explique que la plupart des pressions donnent moins de 64, parfois 8, et qu'une frappe franche dépasse rarement 100.

Le bouton **Full Level** force la vélocité à 127, mais seulement sur les pads. Pour les touches, il faut passer par un mode dont Akai ne parle pas dans sa documentation, et que j'ai trouvé chez [un auteur japonais](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}. Il précise qu'on change ces valeurs à ses risques, mais on peut toujours remettre celles d'usine à la main.

::scene
---
draw: ["mpk", "hold"]
tone: nuit
steps:
  - "Maintenez Full Level environ cinq secondes."
  - "Tournez les potards K1 à K4 pour changer v1 à v4."
  - "Plus une valeur est haute, plus une pression donne une vélocité forte."
  - "Maintenez de nouveau Full Level environ cinq secondes pour enregistrer."
  - "Les quatre valeurs doivent toujours aller en descendant, de v1 à v4."
---
::

## Le mode caché de Full Level

Branchez le clavier en USB et ouvrez un logiciel qui joue un son, pour entendre ce que vous faites. Ensuite, il y a trois étapes.

1. Maintenez **Full Level** environ cinq secondes. Les potards K1 à K5 changent de rôle.
2. Tournez **K1 à K4** pour changer `v1` à `v4`, de 1.0 à 40.0. Plus une valeur est haute, plus une pression donne une vélocité forte. **K5** change `Black bal`, de 0.5x à 2.0x, la sensibilité des touches noires par rapport aux blanches.
3. Maintenez de nouveau **Full Level** environ cinq secondes pour enregistrer.

Les quatre valeurs doivent toujours aller en descendant, de `v1` à `v4`. Jouez pendant que vous tournez, le changement s'entend tout de suite.

::scene
---
draw: ["mpk", "knobs"]
tone: creme
steps:
  - "Les réglages A et B viennent d'un commentaire YouTube."
  - "Notez les valeurs d'usine, le clavier n'a aucun bouton pour y revenir."
  - "Le mien, c'est le réglage A."
  - "Une pression moyenne sort presque aussi fort qu'une frappe franche."
  - "Le réglage B ne monte que le milieu de la courbe."
---
::

## Les valeurs que je recommande

Les réglages A et B viennent d'un commentaire YouTube, qui les attribue à [une première vidéo](https://www.youtube.com/watch?v=WFDqQWKLc-U){target="_blank" rel="noopener"} et à [une seconde](https://www.youtube.com/watch?v=nhXld7YFEEw){target="_blank" rel="noopener"}. Notez aussi les valeurs d'usine, parce que le clavier n'a aucun bouton pour y revenir.

| Valeur | Usine | Réglage A (le mien) | Réglage B |
|---|---|---|---|
| `v1` | 24.0 | 20.6 | 24.0 |
| `v2` | 06.0 | 20.4 | 15.2 |
| `v3` | 04.0 | 11.4 | 08.2 |
| `v4` | 02.4 | 07.0 | 02.4 |
| `Black bal` | 0.7x | 0.9x | 0.7x |

Avec le réglage A, une pression moyenne sort presque aussi fort qu'une frappe franche, une pression légère reste audible, et les touches noires demandent à peine plus de force que les blanches. Le réglage B ne monte que le milieu de la courbe, pour ceux qui veulent un clavier moins mou sans tout écraser.

::scene
---
draw: ["mpk", "curve"]
tone: marine
steps:
  - "Avec le réglage A, presque plus de différence entre effleurer et frapper."
  - "Un piano, un Rhodes ou des cordes ont besoin de cette différence."
  - "Pour une ballade, gardez les valeurs d'usine ou prenez le réglage B."
  - "Par contre, en musique électronique, un kick doit sortir fort."
  - "Vous n'avez plus à corriger à la souris des notes trop faibles."
---
::

## Ce que ça coûte

Alors oui, je sais, avec le réglage A le clavier ne fait presque plus la différence entre une touche effleurée et une touche frappée. Un piano, un Rhodes ou des cordes ont besoin de cette différence, et une ballade jouée comme ça sort plate. Pour ce genre de morceau, gardez les valeurs d'usine ou prenez le réglage B.

Par contre, en musique électronique, un kick, une basse ou un accord de synthé doivent sortir fort et à un niveau régulier, et les écarts se règlent au mixage. Vous n'avez plus à corriger à la souris des notes enregistrées trop faibles.

::scene
---
draw: ["pads", "MPC Beats"]
steps:
  - "Je voulais réviser Vue.js et je me retrouve à régler un clavier."
  - "Le mien reste sur le réglage A, avec MPC Beats, le logiciel gratuit d'Akai."
  - "Je suis revenu au matériel parce que le feeling est meilleur."
  - "Quant aux clones de FL Studio, ne comptez pas sur moi pour les essayer."
  - "Si vous voulez FL Studio, prenez FL Studio."
---
::

## Je suis revenu au matériel

Donc voilà, je voulais réviser Vue.js et je me retrouve à régler un clavier. Le mien reste sur le réglage A, avec [MPC Beats, le logiciel gratuit d'Akai](https://jeanluchouedanou.blogspot.com/2021/09/mpc-beats-un-logiciel-de-creation.html){target="_blank" rel="noopener"}, et [Koala Sampler sur Mac](/fr/20260822-koala-sampler-gratuit-mac-boom-bap). Je suis revenu au matériel parce que le *feeling* est meilleur, et je préfère retoucher une note de temps en temps que d'appuyer de toutes mes forces pour entendre mes accords.

Quant aux clones de FL Studio, comme [celui de cette vidéo](https://www.youtube.com/watch?v=ZWYMtii1AdE){target="_blank" rel="noopener"}, ne comptez pas sur moi pour les essayer, même en congés. Si vous voulez FL Studio, prenez FL Studio.

_Photo de couverture : mon Akai MPK Mini MK3, sur mon bureau._

**Sources :**

- [Workarounds for velocity issues on a AKAI MPK mini3](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"}, incenp.org, 2022
- [Hardware: MPK mini MK3 (Velocity Curve Settings)](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}, ツキシロ, note.com
- [Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, Mercurial Tones

---
*[Jean-Luc Houédanou](https://houedanou.com)*
