---
title: "Logitech sous Omarchy, Omalogi, OmaOptions ou Solaar ?"
createdAt: "2027-01-01T12:00:00Z"
image: "/images/articles/omarchy-omaoptions.webp"
description: "Omalogi pour les souris de jeu, OmaOptions pour les MX et les Pebble, Solaar pour appairer et dépanner. Lequel installer pour votre Logitech sous Omarchy."
searchIntent: "Quel logiciel installer pour régler une souris ou un clavier Logitech sous Omarchy, entre Omalogi, OmaOptions et Solaar ?"
tags: ["linux", "omarchy", "logitech", "open-source", "hardware"]
---

::scene
---
draw: ["swap", "G HUB"]
steps:
  - "Logitech ne fait ni G HUB ni Options+ pour Linux."
  - "Votre souris marche, mais rien d'officiel pour régler ses boutons."
  - "Sous Omarchy, trois logiciels libres s'en chargent."
  - "Omalogi, OmaOptions et Solaar."
---
::

Bon, vous branchez votre souris Logitech sur un PC sous Omarchy, et elle marche. Ensuite, vous voulez régler le bouton sous le pouce, et là, plus personne, parce que Logitech ne fait ni [G HUB](https://itsfoss.com/openmouse/){target="_blank" rel="noopener"} ni [Options+](https://www.logitech.com/en-us/software/logi-options-plus.html){target="_blank" rel="noopener"} pour Linux. Trois logiciels libres s'en chargent à sa place, Omalogi, OmaOptions et Solaar, et le bon choix dépend surtout de ce que vous avez sous la main. Je compare ici ce qu'annoncent leurs documentations.

::scene
---
draw: ["photo", "/images/articles/omarchy-omalogi.webp"]
link: ["Voir Omalogi", "https://plugins.omarchy.org/plugin.html?id=io.github.elberacasa.omalogi"]
steps:
  - "Omalogi s'occupe des souris Logitech de la série G."
  - "On glisse une action sur un bouton, et c'est réglé."
  - "Les profils sont enregistrés dans la souris."
  - "Attention, un autre projet s'appelle aussi Omalogi."
---
::

## Omalogi, pour les souris de jeu

![Le panneau d'Omalogi, une souris G502 X au centre, chaque bouton relié à son action, et la liste des actions à gauche](/images/articles/omarchy-omalogi.webp)

[Omalogi](https://plugins.omarchy.org/plugin.html?id=io.github.elberacasa.omalogi){target="_blank" rel="noopener"} s'occupe des souris de la série G. Il affiche votre souris en grand, vous glissez une action sur un bouton, et c'est réglé. Il gère aussi la sensibilité (les DPI) et les profils enregistrés dans la souris. C'est le seul des trois qui est dans le catalogue de plugins d'Omarchy, donc une commande suffit :

```bash
omarchy plugin add https://github.com/elberacasa/omalogi.git --enable
```

Par contre, faites attention au nom. Un [autre Omalogi](https://trendshift.io/repositories/270942){target="_blank" rel="noopener"}, d'un autre auteur, règle aussi des souris Logitech sous Omarchy. Celui dont je parle est signé elberacasa.

::scene
---
draw: ["photo", "/images/articles/omarchy-omaoptions.webp"]
link: ["Voir OmaOptions", "https://github.com/andreinita21/omaoptions"]
steps:
  - "OmaOptions reprend l'idée de Logi Options+."
  - "Il règle la souris et le clavier, MX, Pebble et d'autres."
  - "La batterie de chaque appareil s'affiche dans la barre."
  - "Le bouton sous le pouce peut ouvrir le menu d'Omarchy."
  - "Il est jeune, et son installation demande votre mot de passe."
---
::

## OmaOptions, pour le bureau

![OmaOptions ouvert à droite de l'écran, avec la batterie d'une MX Master 3S et d'un MX Keys Mini, puis les réglages du pointeur](/images/articles/omarchy-omaoptions.webp)

[OmaOptions](https://github.com/andreinita21/omaoptions){target="_blank" rel="noopener"} reprend l'idée de Logi Options+, pour la souris et pour le clavier. Sa documentation cite les MX Master, les MX Keys, les Pebble et d'autres. La batterie de chaque appareil s'affiche dans la barre, et un clic ouvre les réglages.

Son avantage, c'est qu'il connaît Omarchy. Par défaut, un appui sur le bouton sous le pouce ouvre le menu d'Omarchy, et la molette du pouce passe d'un espace de travail à l'autre. Sur le clavier, vous réglez le rétroéclairage et les touches F1 à F12.

```bash
git clone https://github.com/andreinita21/omaoptions ~/.config/omarchy/plugins/andreinita21.omaoptions
bash ~/.config/omarchy/plugins/andreinita21.omaoptions/install.sh
```

Il lui faut Omarchy 4. Le projet est jeune, il n'est pas dans le catalogue, et son script demande votre mot de passe administrateur, alors lisez-le avant de le lancer.

::scene
---
draw: ["photo", "/images/articles/solaar-fenetre.webp"]
link: ["Voir Solaar", "https://pwr-solaar.github.io/Solaar/"]
steps:
  - "Solaar marche sur toutes les distributions Linux, ou presque."
  - "Il associe un clavier ou une souris à son récepteur USB."
  - "Il règle beaucoup d'appareils, dans une fenêtre très simple."
  - "Sous Omarchy, une partie de ses règles ne marche pas."
---
::

## Solaar, pour appairer et dépanner

![La fenêtre de Solaar, un récepteur Unifying et deux souris à gauche, la batterie et la sensibilité de la M510 à droite](/images/articles/solaar-fenetre.webp)

[Solaar](https://pwr-solaar.github.io/Solaar/){target="_blank" rel="noopener"} n'est pas fait pour Omarchy, il marche sur presque toutes les distributions. Il n'est pas très beau, mais il sait [associer un appareil à son récepteur USB](https://pwr-solaar.github.io/Solaar/usage){target="_blank" rel="noopener"} et l'en retirer si le récepteur le permet, et il règle des claviers, des souris, des trackballs et même des casques.

```bash
omarchy pkg add solaar
```

Son défaut, c'est qu'il préfère X11, alors qu'Omarchy tourne sous Wayland. Les réglages passent, mais [une partie de ses règles](https://pwr-solaar.github.io/Solaar/rules){target="_blank" rel="noopener"} ne marche pas, par exemple celles qui dépendent de l'application ouverte.

Et si vous installez OmaOptions, vous avez déjà Solaar, puisque c'est lui qui travaille derrière. Dans ce cas, ne touchez plus aux règles dans la fenêtre de Solaar, OmaOptions les écrit lui-même.

::scene
---
draw: ["checklist", "Série G : Omalogi", "MX : OmaOptions", "Récepteur : Solaar"]
steps:
  - "Une souris de jeu de la série G, prenez Omalogi."
  - "Une MX ou une Pebble, prenez OmaOptions."
  - "Un récepteur à associer, prenez Solaar."
  - "Moi, j'ai des Pebble, donc je commence par OmaOptions."
---
::

## Lequel installer

| Vous avez | Installez |
| --- | --- |
| une souris de jeu de la série G | Omalogi |
| une souris ou un clavier MX, ou des Pebble | OmaOptions |
| un récepteur USB à associer à un nouvel appareil | Solaar |
| un casque Logitech | Solaar |
| une souris qui marche déjà comme vous voulez | rien, allez travailler |

Donc voilà, moi j'ai [un clavier et une souris Pebble](/fr/20261225-mode-desktop-google-pixel-claude-fatigue), et je commence par OmaOptions.

_Images : aperçu d'[Omalogi](https://plugins.omarchy.org/plugin.html?id=io.github.elberacasa.omalogi){target="_blank" rel="noopener"} (licence MIT ou Apache-2.0), captures d'[OmaOptions](https://github.com/andreinita21/omaoptions){target="_blank" rel="noopener"} (licence MIT) et de [Solaar](https://github.com/pwr-Solaar/Solaar){target="_blank" rel="noopener"} (GPL-2.0), tirées de leurs projets._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
