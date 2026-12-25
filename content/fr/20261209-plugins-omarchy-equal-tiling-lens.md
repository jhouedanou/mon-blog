---
title: "Mes plugins préférés pour Omarchy"
createdAt: "2026-12-09T12:00:00Z"
image: "/images/articles/omarchy-equal-tiling.webp"
description: "Equal Tiling, Lens, Fathom, omac et Theme Shelf, mes plugins préférés pour un Omarchy sans dock ni barre des tâches, et Omacale, que je n'utilise pas."
searchIntent: "Quels plugins Omarchy installer pour mieux travailler en tuiles sous Hyprland, à quoi servent Equal Tiling, Lens, Fathom, omac, Theme Shelf et Omacale, et comment les installer ?"
tags: ["linux", "omarchy", "hyprland", "open-source", "productivité"]
---

::scene
---
draw: ["browser", "plugins.omarchy.org"]
link: ["Voir le catalogue", "https://plugins.omarchy.org/"]
steps:
  - "Bon, ça fait deux mois que mon MacBook Pro 2017 tourne sous Omarchy."
  - "Omarchy a maintenant un catalogue de plugins."
  - "Cinq d'entre eux sont devenus mes préférés."
  - "Equal Tiling, Lens, Fathom, omac et Theme Shelf."
  - "J'ajoute Omacale, que je n'utilise pas, mais qui est très bon."
---
::

Bon, ça fait deux mois que mon MacBook Pro 2017 tourne sous [Omarchy](/fr/20261013-retournement-de-veste-omarchy-macbook-pro-2017), qui a maintenant [un catalogue de plugins](https://plugins.omarchy.org/){target="_blank" rel="noopener"}. Cinq d'entre eux sont devenus mes préférés. Equal Tiling et Lens servent à mieux travailler avec des fenêtres en tuiles, Fathom à retrouver ses fenêtres sans dock, omac à garder les raccourcis du Mac et Theme Shelf à faire le tri dans les thèmes. J'ajoute Omacale, que je n'utilise pas, mais qui est très bon.

::scene
---
draw: ["swap", "dock", "tuiles"]
steps:
  - "Sur macOS comme sur Windows, les fenêtres se chevauchent."
  - "On les retrouve avec le dock ou la barre des tâches."
  - "Ma préférence, c'est d'essayer pour de bon les tuiles d'Omarchy."
  - "Je n'y suis pas arrivé du premier coup : j'ai eu un dock, puis un autre."
  - "Je l'ai désactivé début novembre. Le reste se fait au clavier."
---
::

## Pourquoi je laisse le dock de côté

Sur macOS comme sur Windows, les fenêtres se chevauchent, on les déplace à la souris, et on les retrouve avec le dock ou la barre des tâches. Ma préférence, c'est de sortir de ce modèle et d'essayer pour de bon l'organisation en tuiles réactives d'Omarchy, où chaque nouvelle fenêtre prend sa place et redécoupe l'écran toute seule.

Le manuel d'Omarchy le dit lui-même, dans son chapitre pour ceux [qui viennent de Mac ou de Windows](https://github.com/omacom/omarchy/blob/v4.6.0/manual/fr/03-coming-from-mac-or-windows.md){target="_blank" rel="noopener"} : « vous ne déplacez pas les fenêtres à la souris et vous ne les accrochez pas à une moitié de l'écran ». Et un peu plus loin, « donnez d'abord une vraie chance au pavage ».

Je n'y suis pas arrivé du premier coup, et mes dotfiles en gardent la trace. Le 12 octobre, deux jours après l'installation, j'avais déjà un dock, nwg-dock-hyprland. Fin octobre, je l'ai remplacé par un autre dock, que j'ai désactivé début novembre. Omarchy a maintenant son propre dock, qui reste visible tant qu'un espace de travail est vide et qui se cache dès qu'une fenêtre s'ouvre ([manuel d'Omarchy](https://github.com/omacom/omarchy/blob/v4.6.0/manual/fr/04-navigation.md){target="_blank" rel="noopener"}). Chez moi, il ne sort que dans ce cas-là, et le reste se fait au clavier, avec `Super + Espace` pour le menu et une application par espace de travail.

::scene
---
draw: ["shrink", "dwindle"]
steps:
  - "La disposition par défaut d'Omarchy s'appelle dwindle."
  - "Chaque nouvelle fenêtre coupe en deux celle qui a le focus."
  - "Avec deux fenêtres, chacune a la moitié de l'écran."
  - "Avec quatre, les deux dernières se retrouvent avec un huitième chacune."
  - "Elle garde toutes les fenêtres visibles, même si elle doit les réduire."
---
::

## Ce qui me gênait avec la disposition par défaut

La disposition par défaut d'Omarchy s'appelle dwindle, elle range les fenêtres dans un arbre binaire ([wiki d'Hyprland](https://wiki.hypr.land/Configuring/Layouts/Dwindle-Layout/){target="_blank" rel="noopener"}), et chaque nouvelle fenêtre coupe en deux celle qui a le focus. Avec deux fenêtres, chacune a la moitié de l'écran. Avec quatre, la première garde sa moitié et les deux dernières se retrouvent avec un huitième chacune. Le manuel prévient d'ailleurs que dwindle garde toutes les fenêtres visibles, « même si elle doit les réduire pour cela ».

::scene
---
draw: ["photo", "/images/articles/omarchy-equal-tiling.webp"]
link: ["Voir Equal Tiling", "https://plugins.omarchy.org/plugin.html?id=ralphsmith80.equal-tiling"]
steps:
  - "Equal Tiling est un plugin de Ralph Smith."
  - "Il reprend le pavage égal de COSMIC, le bureau de Pop!_OS."
  - "Chaque nouvelle fenêtre reçoit une part égale de son groupe."
  - "Il faut d'abord installer de quoi compiler, puis le plugin."
  - "Le premier lancement compile en arrière-plan, comptez quelques minutes."
---
::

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

::scene
---
draw: ["photo", "/images/articles/omarchy-lens.webp"]
link: ["Voir Lens", "https://plugins.omarchy.org/plugin.html?id=io.github.dumpsteredition.omarchy-lens"]
steps:
  - "Lens règle un problème qu'on ne rencontre qu'avec des tuiles."
  - "L'application trop à l'étroit, dont les boutons sortent du cadre."
  - "Lens réduit l'échelle des applications dans les tuiles étroites."
  - "Une tuile de 581 × 625 pixels passe à environ 90 %."
  - "Le texte et les boutons rapetissent aussi, forcément."
---
::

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

::scene
---
draw: ["photo", "/images/articles/omarchy-fathom.webp"]
link: ["Voir Fathom", "https://plugins.omarchy.org/plugin.html?id=io.github.mtolhuys.fathom"]
steps:
  - "Sans dock ni barre des tâches, il faut bien retrouver ses fenêtres."
  - "C'est le rôle de Fathom, un Alt + Tab de Maarten Tolhuijs."
  - "Il range les fenêtres en profondeur, la plus récente devant."
  - "En dessous, une carte montre chaque espace de travail avec ses fenêtres."
  - "Le plugin ne déplace, ne redimensionne et ne ferme aucune fenêtre."
---
::

## Fathom, retrouver ses fenêtres sans dock

![L'aperçu de Fathom, des fenêtres empilées en profondeur, la plus récente devant, et la carte des espaces de travail en dessous](/images/articles/omarchy-fathom.webp)

Sans dock ni barre des tâches, il faut bien retrouver ses fenêtres quelque part, et c'est le rôle de [Fathom](https://plugins.omarchy.org/plugin.html?id=io.github.mtolhuys.fathom){target="_blank" rel="noopener"}, un Alt + Tab de Maarten Tolhuijs. Il range les fenêtres en profondeur, selon le temps passé depuis leur dernière utilisation ([dépôt du plugin](https://github.com/mtolhuys/fathom){target="_blank" rel="noopener"}). La fenêtre utilisée le plus récemment est devant, et les plus anciennes s'éloignent dans le brouillard.

On garde `Alt` enfoncé, on descend avec `Tab`, les flèches ou la molette, et on relâche `Alt` pour passer sur la fenêtre de devant. En dessous, une carte montre chaque espace de travail avec ses fenêtres à leur vraie place, et on peut taper quelques lettres pour filtrer par application, par titre ou par espace de travail. Un `Alt + Tab` rapide revient à la fenêtre précédente sans afficher Fathom. Le plugin ne déplace, ne redimensionne et ne ferme aucune fenêtre, et n'écrit aucun fichier.

L'installation se fait en deux temps. D'abord le plugin :

```bash
omarchy plugin add https://github.com/mtolhuys/fathom --enable
```

Ensuite, pour lui donner `Alt + Tab`, on ajoute ce bloc à la fin de `~/.config/hypr/bindings.lua` :

```lua
-- fathom: begin
do
  local fathom = os.getenv("HOME") .. "/.config/omarchy/plugins/io.github.mtolhuys.fathom/hypr/fathom.lua"
  local file = io.open(fathom, "r")
  if file then
    file:close()
    pcall(dofile, fathom)
  end
end
-- fathom: end
```

Hyprland recharge sa configuration dès que le fichier est enregistré. Il faut Omarchy 4.0 ou plus récent, avec Hyprland 0.56 configuré en Lua, ce qu'Omarchy fait par défaut. La version actuelle est la 0.3.6, sous licence MIT.

::scene
---
draw: ["laptop", "omac", "⌘A ⌘Z ⌘T ⌘L"]
link: ["Voir omac", "https://plugins.omarchy.org/plugin.html?id=io.github.nchudleigh.omac"]
steps:
  - "omac, de Neil Chudleigh, est pour ceux qui ont gardé les réflexes du Mac."
  - "Sur un clavier de Mac, la touche Super d'Omarchy est la touche ⌘."
  - "Omarchy donne déjà ⌘C, ⌘V et ⌘X, omac ajoute le reste."
  - "Les raccourcis d'Omarchy qu'omac reprend passent sur Ctrl + Alt."
  - "Pour l'enlever, lancez son script de désinstallation avant de le retirer."
---
::

## omac, les raccourcis du Mac

[omac](https://plugins.omarchy.org/plugin.html?id=io.github.nchudleigh.omac){target="_blank" rel="noopener"}, de Neil Chudleigh, est fait pour ceux qui ont gardé les réflexes du Mac. Sur un clavier de Mac, la touche Super d'Omarchy est la touche ⌘, à côté de la barre d'espace, et Omarchy donne déjà ⌘C, ⌘V et ⌘X. omac ajoute le reste ([dépôt du plugin](https://github.com/nchudleigh/omac){target="_blank" rel="noopener"}), avec ⌘A pour tout sélectionner, ⌘Z pour annuler, ⌘T pour un nouvel onglet, ⌘L pour la barre d'adresse, ⌘← et ⌘→ pour aller au début et à la fin de la ligne, et ⌥← et ⌥→ pour avancer mot par mot.

⌘W ferme l'onglet, puis la fenêtre quand il n'y a plus d'onglet, et ⌘V colle aussi les images dans le terminal, pour Claude Code par exemple. Sur le pavé tactile, le défilement suit les doigts, et un glissement à trois doigts change d'espace de travail.

```bash
omarchy plugin add https://github.com/nchudleigh/omac --enable
```

Tous les raccourcis sont dans un seul fichier, `hypr/omac.lua`. Ceux d'Omarchy qu'omac reprend ne disparaissent pas, ils passent sur `Ctrl + Alt`. La fenêtre flottante passe par exemple de `Super + T` à `Ctrl + Alt + T`, et le changement de disposition de `Super + L` à `Ctrl + Alt + L`. La version actuelle est la 1.0.0, sous licence MIT. Pour l'enlever, il faut lancer son script de désinstallation avant de retirer le plugin, sinon omac remet ses raccourcis en place au prochain démarrage du shell :

```bash
~/.config/omarchy/plugins/io.github.nchudleigh.omac/uninstall.sh
omarchy plugin remove io.github.nchudleigh.omac
```

::scene
---
draw: ["photo", "/images/articles/omarchy-theme-shelf.webp"]
link: ["Voir Theme Shelf", "https://plugins.omarchy.org/plugin.html?id=allie.image-picker"]
steps:
  - "Theme Shelf, d'allisonhere, est arrivé dans le catalogue le 9 décembre."
  - "C'est une copie du carrousel de thèmes d'Omarchy 4.6."
  - "Avec un bouton Hide sous l'aperçu du thème du milieu."
  - "Les thèmes cachés restent installés."
  - "Ctrl + H cache le thème du milieu."
---
::

## Theme Shelf, cacher les thèmes inutiles

![L'aperçu de Theme Shelf, le carrousel des thèmes d'Omarchy avec le thème White au centre et un bouton Hide en dessous](/images/articles/omarchy-theme-shelf.webp)

[Theme Shelf](https://plugins.omarchy.org/plugin.html?id=allie.image-picker){target="_blank" rel="noopener"}, d'allisonhere, est arrivé dans le catalogue le 9 décembre. C'est une copie du carrousel de thèmes d'Omarchy 4.6, avec un bouton **Hide** sous l'aperçu du thème du milieu ([dépôt du plugin](https://github.com/allisonhere/omarchy-theme-shelf){target="_blank" rel="noopener"}). Les thèmes cachés restent installés, et le carrousel se souvient de ceux qu'on a cachés.

```bash
omarchy plugin add https://github.com/allisonhere/omarchy-theme-shelf.git --enable
```

On ouvre le menu des thèmes comme d'habitude, ou avec `Super + Ctrl + T`. `Ctrl + H` cache le thème du milieu, et `Ctrl + Shift + H` ouvre la liste des thèmes cachés, d'où on peut les remettre. Il faut Omarchy 4.6. La version actuelle est la 1.0.0, sous licence MIT.

::scene
---
draw: ["pen", "Monokai Gradient"]
link: ["Voir Monokai Gradient", "https://github.com/jaapie/omarchy-monokai-gradient-theme"]
steps:
  - "J'ai trouvé Monokai Gradient, de jaapie, dans la galerie d'Omarchy."
  - "C'est un Monokai sombre, avec une bordure en dégradé vert, cyan et rose."
  - "Neovim, le terminal et le reste d'Omarchy prennent ses couleurs."
  - "Pour l'écran de démarrage, je garde celui d'Omarchy 4.6, il est parfait."
---
::

## Mon thème, Monokai Gradient

J'ai trouvé mon thème, [Monokai Gradient](https://github.com/jaapie/omarchy-monokai-gradient-theme){target="_blank" rel="noopener"}, de jaapie, dans [la galerie des thèmes d'Omarchy](https://omarchy.org/themes/){target="_blank" rel="noopener"}. C'est un Monokai sombre, avec une bordure en dégradé vert, cyan et rose autour de la fenêtre active, et deux fonds d'écran. Neovim, le terminal et le reste d'Omarchy prennent ses couleurs.

```bash
omarchy theme install https://github.com/jaapie/omarchy-monokai-gradient-theme
```

Ensuite, on le choisit dans le sélecteur de thèmes, avec `Super + Ctrl + T`. Il est sous licence MIT. Pour l'écran de démarrage, je garde celui d'Omarchy 4.6, il est parfait.

::scene
---
draw: ["photo", "/images/articles/omarchy-omacale.webp"]
link: ["Voir Omacale", "https://plugins.omarchy.org/plugin.html?id=omacale.bar"]
steps:
  - "Omacale ne fait pas partie de ma configuration, mais il est très bon."
  - "Il remplace la barre d'Omarchy par un shell dans le style de Caelestia."
  - "Un cadre autour de l'écran, une barre verticale fine et des tiroirs."
  - "Je préfère le look d'Omarchy."
  - "C'est peut-être le meilleur compromis entre un Googlebook et Omarchy."
---
::

## Omacale, très bon, mais je ne l'utilise pas

![L'aperçu d'Omacale, une barre verticale fine à gauche, un tableau de bord avec la météo, le calendrier et la musique, le lanceur d'applications et la colonne des notifications](/images/articles/omarchy-omacale.webp)

Le dernier, [Omacale](https://plugins.omarchy.org/plugin.html?id=omacale.bar){target="_blank" rel="noopener"}, d'AyushKr2003, ne fait pas partie de ma configuration, mais il est très bon. Il remplace la barre d'Omarchy par un shell dans le style de [Caelestia](https://github.com/caelestia-dots/shell){target="_blank" rel="noopener"}, avec un cadre autour de l'écran, une barre verticale fine et des tiroirs qui sortent des bords ([dépôt du plugin](https://github.com/AyushKr2003/omacale){target="_blank" rel="noopener"}). On y trouve un tableau de bord avec la météo, le calendrier et la musique, un lanceur d'applications, une colonne de notifications, des réglages rapides, une vue de tous les espaces de travail et une application de réglages. Les couleurs suivent Material 3, le système de design de Google, à partir du thème d'Omarchy, et les polices sont Google Sans Flex et Rubik.

Je préfère le look d'Omarchy, mais je trouve qu'Omacale est peut-être le meilleur compromis entre un [Googlebook](https://blog.google/products-and-platforms/platforms/android/meet-googlebook/){target="_blank" rel="noopener"} et Omarchy.

```bash
git clone https://github.com/AyushKr2003/omacale.git
cd omacale
./install.sh
```

`scripts/omacale switch` passe de la barre d'Omacale à celle d'Omarchy et inversement, en gardant les réglages des deux. Pour le retirer, c'est `./uninstall.sh`, et pas `omarchy plugin remove`. La version actuelle est la 0.59.3, sous licence GPL-3.0, avec quelques fichiers sous d'autres licences.

::scene
---
draw: ["lock", "open"]
steps:
  - "Alors oui, je sais, installer des plugins, c'est prendre un risque."
  - "Le catalogue prévient que les plugins tournent sans bac à sable."
  - "Le README d'Equal Tiling conseille de lire le code avant de l'activer."
  - "omac déplace des raccourcis d'Equal Tiling : vérifiez lesquels répondent."
  - "Par contre, la plupart se désactivent en une commande."
---
::

## Avant de les installer

Alors oui, je sais, installer des plugins qui tournent dans Hyprland et dans le shell d'Omarchy, sur un MacBook de 2017, c'est prendre un risque. Le catalogue prévient que les plugins tournent sans bac à sable et que ses vérifications automatiques ne sont pas un audit de sécurité. Il a vérifié la version actuelle de Fathom et de Theme Shelf, mais pour Equal Tiling, Lens, omac et Omacale, il n'a vérifié qu'une version plus ancienne.

Equal Tiling et Lens compilent du code exécuté dans Hyprland, le catalogue les classe en installation manuelle, et le README d'Equal Tiling conseille lui-même de lire le code avant de l'activer. Après une mise à jour d'Hyprland, il faut se déconnecter et se reconnecter pour qu'Equal Tiling se recompile, alors que Lens ne se charge plus du tout tant qu'une version compatible n'est pas sortie. Et omac déplace sur `Ctrl + Alt` les raccourcis `Super + flèches`, `Super + Shift + flèches` et `Super + L`, ceux qu'Equal Tiling utilise, alors si vous installez les deux, vérifiez lesquels répondent.

Par contre, la plupart se désactivent en une commande, et Omarchy [prend un instantané du système](https://github.com/omacom/omarchy/blob/v4.6.0/manual/fr/47-system-snapshots.md){target="_blank" rel="noopener"} à chaque mise à jour. Pour Fathom, il faut ensuite recharger Hyprland avec `hyprctl reload` pour retrouver l'`Alt + Tab` d'Omarchy.

```bash
omarchy plugin disable ralphsmith80.equal-tiling
omarchy plugin disable io.github.dumpsteredition.omarchy-lens
omarchy plugin disable io.github.mtolhuys.fathom
omarchy plugin disable allie.image-picker
```

::scene
---
draw: ["robot", "Claude"]
steps:
  - "J'ai cinq ou six plugins que j'ai vibe codés avec Claude."
  - "Pour gérer le ventilateur du MacBook, ou utiliser le câble de l'iMac."
  - "Ils sont dans mes dotfiles sur GitHub et se synchronisent tout seuls."
  - "Pour moi, c'est l'un des points forts d'Omarchy, combiné à l'IA."
  - "Alors installez-le. DHH n'est pas un modèle, mais son OS est bien."
---
::

## Mes plugins maison, vibe codés avec Claude

En plus de ceux du catalogue, j'ai cinq ou six plugins que j'ai vibe codés avec Claude pour mes besoins à moi, pour gérer le ventilateur du MacBook, me connecter à [l'imprimante thermique](/fr/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude) et au dock DisplayLink, ou utiliser le câble de l'iMac. Ils sont dans mes dotfiles sur GitHub, avec mes thèmes et mes raccourcis, et se synchronisent tout seuls une fois par jour.

Pour moi, c'est l'un des points forts d'Omarchy. Combiné à l'IA, il permet de gérer soi-même les fonctions dont l'ordinateur a besoin pour bien marcher. Alors installez-le, et laissez [les débats stériles](/fr/20261204-to-omarchy-or-not-to-omarchy) sur la question de l'installer ou non à ceux qui changent de Mac à chaque nouveau modèle, ou que l'informatique ne passionne pas. DHH n'est pas un modèle, mais son OS est bien.

::scene
---
draw: ["tiles"]
steps:
  - "Donc voilà, je garde Equal Tiling, Lens, Fathom, omac et Theme Shelf."
  - "Je ne reviendrai ni au dock ni à la barre des tâches."
  - "Si vous venez de macOS ou de Windows, faites ce que demande le manuel."
  - "Sa section s'appelle « Donnez-lui deux semaines »."
  - "Laissez ce temps aux tuiles avant de réinstaller un dock."
---
::

## Pas de retour au dock

Donc voilà, je garde Equal Tiling, Lens, Fathom, omac et Theme Shelf, et je ne reviendrai ni au dock ni à la barre des tâches. Si vous venez de macOS ou de Windows, faites ce que demande le manuel d'Omarchy dans sa section « Donnez-lui deux semaines », et laissez ce temps aux tuiles avant de réinstaller un dock.

_Images : aperçus d'[Equal Tiling](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"} (GPL-3.0), de [Lens](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"} (licence MIT), de [Fathom](https://github.com/mtolhuys/fathom){target="_blank" rel="noopener"} (licence MIT), de [Theme Shelf](https://github.com/allisonhere/omarchy-theme-shelf){target="_blank" rel="noopener"} (licence MIT) et d'[Omacale](https://github.com/AyushKr2003/omacale){target="_blank" rel="noopener"} (GPL-3.0), tirés des dépôts des plugins._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
