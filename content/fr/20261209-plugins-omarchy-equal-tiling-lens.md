---
title: "Mes deux plugins préférés pour Omarchy, Equal Tiling et Lens"
createdAt: "2026-12-09T12:00:00Z"
image: "/images/articles/omarchy-equal-tiling.webp"
description: "Mes deux plugins préférés pour un Omarchy sans dock ni barre des tâches, Equal Tiling pour des tuiles de taille égale et Lens pour gagner de la place."
searchIntent: "Quels plugins Omarchy installer pour mieux travailler en tuiles sous Hyprland, à quoi servent Equal Tiling et Lens, et comment les installer ?"
tags: ["linux", "omarchy", "hyprland", "open-source", "productivité"]
---

Bon, ça fait deux mois que mon MacBook Pro 2017 tourne sous [Omarchy](/fr/20261013-retournement-de-veste-omarchy-macbook-pro-2017), qui a maintenant [un catalogue de plugins](https://plugins.omarchy.org/){target="_blank" rel="noopener"}. Deux d'entre eux sont devenus mes préférés, Equal Tiling et Lens, et ils servent tous les deux à la même chose, mieux travailler avec des fenêtres en tuiles.

## Pourquoi je laisse le dock de côté

Sur macOS comme sur Windows, les fenêtres se chevauchent, on les déplace à la souris, et on les retrouve avec le dock ou la barre des tâches. Ma préférence, c'est de sortir de ce modèle et d'essayer pour de bon l'organisation en tuiles réactives d'Omarchy, où chaque nouvelle fenêtre prend sa place et redécoupe l'écran toute seule.

Le manuel d'Omarchy le dit lui-même, dans son chapitre pour ceux [qui viennent de Mac ou de Windows](https://github.com/omacom/omarchy/blob/v4.6.0/manual/fr/03-coming-from-mac-or-windows.md){target="_blank" rel="noopener"} : « vous ne déplacez pas les fenêtres à la souris et vous ne les accrochez pas à une moitié de l'écran ». Et un peu plus loin, « donnez d'abord une vraie chance au pavage ».

Je n'y suis pas arrivé du premier coup, et mes dotfiles en gardent la trace. Le 12 octobre, deux jours après l'installation, j'avais déjà un dock, nwg-dock-hyprland. Fin octobre, je l'ai remplacé par un autre dock, que j'ai désactivé début novembre. Omarchy a maintenant son propre dock, qui reste visible tant qu'un espace de travail est vide et qui se cache dès qu'une fenêtre s'ouvre ([manuel d'Omarchy](https://github.com/omacom/omarchy/blob/v4.6.0/manual/fr/04-navigation.md){target="_blank" rel="noopener"}). Chez moi, il ne sort que dans ce cas-là, et le reste se fait au clavier, avec `Super + Espace` pour le menu et une application par espace de travail.

## Ce qui me gênait avec la disposition par défaut

La disposition par défaut d'Omarchy s'appelle dwindle, elle range les fenêtres dans un arbre binaire ([wiki d'Hyprland](https://wiki.hypr.land/Configuring/Layouts/Dwindle-Layout/){target="_blank" rel="noopener"}), et chaque nouvelle fenêtre coupe en deux celle qui a le focus. Avec deux fenêtres, chacune a la moitié de l'écran. Avec quatre, la première garde sa moitié et les deux dernières se retrouvent avec un huitième chacune. Le manuel prévient d'ailleurs que dwindle garde toutes les fenêtres visibles, « même si elle doit les réduire pour cela ».

## Equal Tiling, des tuiles de la même taille

![L'aperçu d'Equal Tiling, trois colonnes, un historique Git, du code et un panneau de raccourcis, la colonne de droite partagée en trois tuiles](/images/articles/omarchy-equal-tiling.webp)

[Equal Tiling](https://plugins.omarchy.org/plugin.html?id=ralphsmith80.equal-tiling){target="_blank" rel="noopener"} est un plugin de Ralph Smith qui reprend le pavage égal de [COSMIC, le bureau de Pop!_OS](https://system76.com/cosmic){target="_blank" rel="noopener"}. Chaque nouvelle fenêtre reçoit une part égale de son groupe, et les tailles réglées à la main sont gardées. Le plugin compile une version modifiée de [hy3](https://github.com/outfoxxed/hy3){target="_blank" rel="noopener"}, un plugin de pavage pour Hyprland, et ne touche pas aux fichiers de configuration ([dépôt du plugin](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"}).

| Raccourci | Action |
| --- | --- |
| `Super + flèches` | passer d'une fenêtre à l'autre |
| `Super + Shift + flèches` | déplacer la fenêtre d'un groupe à l'autre |
| `Super + Alt + P` | donner la moitié de l'écran à la colonne du milieu, ou remettre toutes les tuiles à égalité |
| `Super + L` | passer à la disposition suivante, le pavage égal puis celles d'Omarchy |

Dans l'exemple du README, avec trois colonnes, A, D, puis B et C empilées à droite, on se place sur D et on appuie deux fois sur `Super + Shift + →`. D rejoint la colonne de droite, entre B et C, et les trois se partagent la moitié droite à parts égales.

Il faut d'abord installer de quoi compiler, puis le plugin :

```bash
omarchy pkg add base-devel cmake ninja python curl pixman libdrm pango libinput wayland libxkbcommon
omarchy plugin add https://github.com/r4lphio/omarchy-equal-tiling --enable --yes
```

Le premier lancement compile hy3 en arrière-plan, comptez quelques minutes. Ensuite, `hyprctl plugin list` doit afficher `hy3`. La version actuelle est la 0.4.1, sous licence GPL-3.0. Elle a été testée avec Hyprland 0.56.2, et sur Hyprland 0.57.2, celui d'Omarchy 4.6, l'auteur précise que le plugin tourne sur un bureau, mais que le test qui vérifie son installation, son activation et sa suppression n'y a pas encore tourné.

## Lens, plus de place dans la même tuile

![L'aperçu de Lens, la même fenêtre de chat dans une tuile étroite, sans Lens à gauche, avec Lens à droite, où la zone de saisie apparaît](/images/articles/omarchy-lens.webp)

Le deuxième, [Lens](https://plugins.omarchy.org/plugin.html?id=io.github.dumpsteredition.omarchy-lens){target="_blank" rel="noopener"}, est arrivé dans le catalogue le 6 décembre. Il règle un problème qu'on ne rencontre qu'avec des tuiles, l'application trop à l'étroit dont les boutons sortent du cadre. Son auteur, Dumpster Edition, l'explique dès la première ligne [du README](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"} : « Vous est-il déjà arrivé de déplacer un séparateur juste pour atteindre un bouton, de cliquer, puis de remettre le séparateur en place ? C'est pour ça que Lens existe. »

Lens réduit l'échelle des applications dans les tuiles étroites, sans bouger les séparateurs ni changer l'échelle de l'écran. Une tuile de 581 × 625 pixels passe à environ 90 %, les plus étroites descendent jusqu'à 75 %, et une tuile assez grande reste à 100 %. Le texte et les boutons rapetissent aussi, forcément. Les fenêtres flottantes ne sont pas touchées, et une application en plein écran reste à 100 %.

On l'installe depuis le menu, dans **Setup → Plugins → Add Plugin**, en collant l'adresse du dépôt, ou dans un terminal avec cette commande, qui demande l'adresse :

```bash
omarchy plugin add --enable
```

Il compile aussi un module au premier lancement, et il lui faut un compilateur C++23, `make`, `pkg-config` et les en-têtes d'Hyprland. Pour avoir son icône dans la barre, à côté des indicateurs :

```bash
omarchy bar put io.github.dumpsteredition.omarchy-lens --after omarchy.indicators
```

Un clic sur cette icône active ou coupe Lens. La version actuelle est la 0.2.0, sous licence MIT, présentée comme un aperçu communautaire. Lens vérifie la version et le commit d'Hyprland au démarrage, et ne se charge que sur Omarchy 4.5.0 ou 4.6.0.

## Avant de les installer

Alors oui, je sais, installer deux plugins qui compilent du code exécuté dans Hyprland, sur un MacBook de 2017, c'est prendre un risque. Les deux tournent sans bac à sable, le catalogue les classe en installation manuelle, et le README d'Equal Tiling conseille lui-même de lire le code avant de l'activer. Après une mise à jour d'Hyprland, il faut se déconnecter et se reconnecter pour qu'Equal Tiling se recompile, alors que Lens ne se charge plus du tout tant qu'une version compatible n'est pas sortie.

Par contre, ils se désactivent en une commande chacun, et Omarchy [prend un instantané du système](https://github.com/omacom/omarchy/blob/v4.6.0/manual/fr/47-system-snapshots.md){target="_blank" rel="noopener"} à chaque mise à jour.

```bash
omarchy plugin disable ralphsmith80.equal-tiling
omarchy plugin disable io.github.dumpsteredition.omarchy-lens
```

## Mes dotfiles

Le reste de ma configuration, avec mes thèmes, mes raccourcis et mes plugins maison pour le câble de l'iMac, [l'imprimante thermique](/fr/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude) et le ventilateur du MacBook, est dans [mes dotfiles sur GitHub](https://github.com/jhouedanou/dotfiles){target="_blank" rel="noopener"}. Ils se synchronisent tout seuls une fois par jour.

## Pas de retour au dock

Donc voilà, je garde Equal Tiling et Lens, et je ne reviendrai ni au dock ni à la barre des tâches. Si vous venez de macOS ou de Windows, faites ce que demande le manuel d'Omarchy dans sa section « Donnez-lui deux semaines », et laissez ce temps aux tuiles avant de réinstaller un dock.

_Images : aperçus d'[Equal Tiling](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"} (GPL-3.0) et de [Lens](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"} (licence MIT), tirés des dépôts des plugins._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
