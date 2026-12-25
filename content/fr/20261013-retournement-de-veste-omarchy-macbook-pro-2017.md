---
title: "Omarchy sur MacBook Pro 2017 : le bilan"
createdAt: "2026-10-13T18:00:00Z"
image: "/images/articles/omarchy-macbook-pro-2017-deux-ecrans.webp"
description: "Omarchy sur MacBook Pro 2017, trois jours après : performances, son, Hyprland, ce qui coince (Bluetooth, écrans externes), et ma conscience."
searchIntent: "Comment se passe Omarchy (Arch Linux + Hyprland) au quotidien sur un MacBook Pro Intel de 2017 : performances, son, Bluetooth, écrans externes, et que penser de son créateur DHH ?"
tags: ["linux", "omarchy", "hyprland", "apple", "open-source", "opinion"]
---

::scene
---
draw: ["jacket", "Omarchy"]
steps:
  - "Je vais commencer par le plus difficile, j'ai retourné ma veste."
  - "Jeudi, je refusais de toucher à Omarchy, la distribution Linux de DHH."
  - "À cause de ce qu'il écrit sur l'immigration."
  - "Samedi, je l'installais sur mon vieux MacBook Pro 2017."
  - "J'avais tranché sur l'outil sans jamais l'avoir essayé."
---
::

Je vais commencer par le plus difficile, j'ai retourné ma veste.

Jeudi 8 octobre, j'ai publié un billet pour dire que je ne toucherais pas à Omarchy, la distribution Linux de DHH, à cause de ce qu'il écrit sur l'immigration. Samedi 10, je l'installais sur mon vieux MacBook Pro 2017.

Il faut parfois savoir reconnaître ses torts, et reconnaître quand on a cédé à la peur, la peur de cautionner en l'occurrence. J'avais mélangé deux questions, ce que vaut l'outil et ce que je pense de son auteur, et j'avais tranché la première sans jamais l'avoir essayé.

J'ai déjà raconté [pourquoi j'ai renoncé à boycotter Omarchy](/fr/20261008-omarchy-dhh-homme-dotfiles), avec vos réactions et les réglages qu'il m'a fallu pour faire revivre le MacBook. Ici, je fais le bilan de trois jours d'Omarchy sur un MacBook Pro de 2017.

::scene
---
draw: ["tiles", "Omarchy", "Arch Linux", "Hyprland", "Mac Intel"]
link: ["Voir Omarchy", "https://github.com/omacom/omarchy/releases"]
steps:
  - "Omarchy est une distribution basée sur Arch Linux."
  - "Son bureau, Hyprland, range les fenêtres toutes seules en mosaïque."
  - "On les pilote au clavier, et tout est réglé d'avance."
  - "Le manuel annonce une prise en charge intégrée des Mac Intel."
  - "Attention quand même : Omarchy efface tout le disque."
---
::

## Omarchy, c'est quoi ?

Omarchy est une distribution basée sur Arch Linux, avec Hyprland comme bureau. Les fenêtres ne se traînent pas à la souris, elles se rangent toutes seules en mosaïque et on les pilote au clavier. Tout est installé et réglé d'avance, des raccourcis aux thèmes. La version actuelle est la 4.0.4, sortie le 15 septembre ([GitHub](https://github.com/omacom/omarchy/releases){target="_blank" rel="noopener"}).

Bonne surprise pour les vieux Mac, le manuel annonce une prise en charge intégrée des Mac Intel, et l'installeur ajoute tout seul les pilotes Wi-Fi Broadcom et le pilote du clavier des MacBook Pro 2016 et 2017 ([manuel d'Omarchy](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}). Quand on se souvient de mon [Wi-Fi qui ne marchait pas sous Zorin OS](/fr/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux), ça fait plaisir à lire. Chez moi, il a quand même fallu [toucher aux réglages de ma CanalBox](/fr/20261008-omarchy-dhh-homme-dotfiles), comme je l'ai déjà raconté.

Attention quand même : Omarchy efface tout le disque. Ce n'est pas un système qu'on installe à côté de macOS sur un Mac.

::scene
---
draw: ["photo", "/images/articles/omarchy-matrix-boot.webp"]
link: ["Voir le thème Matrix", "https://github.com/jhouedanou/omarchy-matrix-plymouth"]
steps:
  - "Le MacBook est plus réactif, et le ventilateur s'est calmé."
  - "Il faut deux jours pour prendre ses marques avec Hyprland."
  - "Avec Claude, j'ai monté mon thème Matrix, jusqu'à l'écran de démarrage."
  - "Je n'avais pas de son : un pilote communautaire l'a fait revenir."
  - "Pour le dépannage, les IA sont dans le terminal. Moi, c'est Claude."
---
::

## Ce qui marche sur le MacBook Pro 2017

### Un MacBook plus réactif

C'est la première chose qu'on remarque, le MacBook est plus réactif. Le manuel d'Omarchy, lui, annonce 36 % de performances en plus sur un MacBook Pro de 2019, rien qu'en installant le système ([manuel d'Omarchy](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}), et surtout, chez moi, le ventilateur s'est calmé.

Sous macOS, il suffisait d'ouvrir Chrome pour que le ventilateur tourne à fond. Maintenant, le ventilateur ne se lance que quand je fais tourner un gros projet sur Docker ou sur [Lerd](https://lerd.sh){target="_blank" rel="noopener"}, l'équivalent de Laravel Herd pour Linux, donc quand il a une raison de tourner.

Je pense même avoir gagné en autonomie. Je n'ai pas fait de mesure, donc je ne vous donnerai pas de chiffre, c'est une impression, mais elle est tenace.

### Deux jours pour prendre ses marques avec Hyprland

Hyprland, c'est une autre façon de s'organiser. Le premier jour, on cherche ses fenêtres, parce que chaque nouvelle application vient se caser à côté des autres et redécoupe l'écran, et on se demande ce qu'on fait là.

Au bout de deux jours, on prend ses marques, avec une application par espace de travail, tout au clavier, et plus de fenêtre perdue derrière une autre. `Super + Espace` ouvre le menu d'Omarchy, et à partir de là, on trouve tout.

### Configurable à volonté

Tout se configure. Les thèmes changent d'un coup le terminal, le navigateur, la barre, les notifications et l'écran de verrouillage. Omarchy en fournit 22, et on peut créer les siens dans `~/.config/omarchy/themes/` ([manuel d'Omarchy](https://github.com/omacom/omarchy/blob/v4.0.4/manual/06-themes.md){target="_blank" rel="noopener"}).

Évidemment, je n'ai pas résisté, et avec Claude j'ai monté mon thème Matrix, jusqu'à l'écran de démarrage, où la pluie de caractères verts tombe pendant que je tape le mot de passe qui déchiffre le disque. Le thème Plymouth est en ligne, gratuit et sous licence MIT : [omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"}. Il reprend les couleurs du thème Omarchy actif, donc il ne reste pas forcément vert.

![L'écran de démarrage omarchy-matrix-plymouth : le logo Omarchy et le champ du mot de passe, sur une pluie de caractères verts](/images/articles/omarchy-matrix-boot.webp)

### Le son, réglé avec le bon pilote

Premier pépin, je n'avais pas de son. Les haut-parleurs restaient muets, alors que le système affichait une sortie audio tout à fait normale.

C'est un problème connu des MacBook Pro 2016 et 2017, dont la puce audio Cirrus Logic n'est pas gérée correctement par le pilote livré avec Linux ([Arch Wiki](https://wiki.archlinux.org/title/Laptop/Apple){target="_blank" rel="noopener"}). La solution, c'est un pilote communautaire, [snd_hda_macbookpro](https://github.com/davidjo/snd_hda_macbookpro){target="_blank" rel="noopener"}, que j'ai installé, et le son est revenu. J'ai détaillé [l'installation du pilote, pas à pas](/fr/20261008-omarchy-dhh-homme-dotfiles) dans le billet précédent. Sur Arch, il existe aussi en paquet AUR :

```bash
yay -S snd-hda-macbookpro-dkms-git
```

Omarchy ne l'installe pas encore tout seul. Le sujet est ouvert sur GitHub depuis le 13 septembre ([issue #11619](https://github.com/omacom/omarchy/issues/11619){target="_blank" rel="noopener"}).

### Claude pour le dépannage

C'est peut-être le plus gros changement par rapport à mes premières années sous Linux. Avant, un bug matériel, c'était une soirée sur des forums, à lire des réponses de 2014 qui ne correspondaient jamais tout à fait à ma machine.

Maintenant, les IA sont dans le terminal, et Omarchy les intègre d'office : Claude Code, Codex, Gemini et une dizaine d'autres sont prêts à l'emploi, et un raccourci lance l'agent par défaut ([manuel d'Omarchy](https://github.com/omacom/omarchy/blob/v4.0.4/manual/17-ai.md){target="_blank" rel="noopener"}). Moi, c'est Claude. Je décris le problème, je colle le message d'erreur, et on cherche ensemble quel pilote est chargé, lequel devrait l'être et quelle ligne changer. L'IA ne remplace pas la documentation, mais elle sait où chercher, et elle le fait en quelques secondes. Pour un MacBook que son fabricant a abandonné, c'est une aide inespérée.

::scene
---
draw: ["bug"]
link: ["Voir Hyprmon", "https://github.com/erans/hyprmon"]
steps:
  - "La Magic Mouse ne se reconnecte pas toute seule. J'ai mes pistes."
  - "Pour placer un écran externe, il faut ajouter un outil, Hyprmon."
  - "Et puis il y a le problème qu'aucun pilote ne règle."
  - "Je n'ai pas changé d'avis sur ce qu'écrit DHH."
  - "Omarchy est un logiciel libre. Je ne sais pas si ça suffit."
---
::

## Ce qui coince

### La Magic Mouse et le Bluetooth

La Magic Mouse fonctionne, mais elle ne se reconnecte pas toute seule, comme les autres appareils Bluetooth d'ailleurs. Au démarrage, ou après la mise en veille, il faut aller la rechercher à la main.

Je n'ai pas encore réglé le problème, mais j'ai mes pistes, et je vous les donne. D'abord, une souris sans code PIN doit être déclarée « de confiance », sinon elle risque de ne pas se reconnecter d'elle-même ([Arch Wiki](https://wiki.archlinux.org/title/Bluetooth){target="_blank" rel="noopener"}). Remplacez l'adresse par celle de votre souris :

```bash
bluetoothctl trust AA:BB:CC:DD:EE:FF
bluetoothctl info AA:BB:CC:DD:EE:FF
```

La deuxième commande doit afficher `Paired`, `Bonded` et `Trusted` à `yes`.

Ensuite, vérifier que le Bluetooth s'allume au démarrage, surtout si votre Omarchy date d'avant la version 4. Les anciennes versions écrivaient `AutoEnable=false` dans `/etc/bluetooth/main.conf`. La version 4.0 l'a corrigé, puisque, de l'aveu même du commentaire laissé dans le code, ce réglage ne faisait que garder le Bluetooth éteint à chaque démarrage ([migration d'Omarchy](https://github.com/omacom/omarchy/blob/v4.0.4/migrations/1786380259.sh){target="_blank" rel="noopener"}). Si la ligne est toujours là chez vous, il faut la commenter. On peut aussi y ajouter `FastConnectable = true`, dans la section `[General]`, pour accélérer les connexions, au prix d'un peu de batterie ([BlueZ](https://github.com/bluez/bluez/blob/master/src/main.conf){target="_blank" rel="noopener"}).

Je teste tout ça, et je vous dirai ce qui a marché.

### Les écrans externes

Brancher un écran externe, ça marche, mais choisir sa résolution et sa position par rapport à l'écran du MacBook, c'est plus compliqué. Par défaut, il faut écrire des lignes dans un fichier de configuration, `~/.config/hypr/monitors.lua`. Pour quelqu'un qui a l'habitude de glisser des rectangles dans les Réglages de macOS, c'est rude.

Il faut donc ajouter un outil. Le manuel d'Omarchy n'en cite qu'un : [Hyprmon](https://github.com/erans/hyprmon){target="_blank" rel="noopener"}, qui affiche les écrans dans le terminal sous forme de plan qu'on réorganise. Il gère des profils (maison, bureau) et revient en arrière si le réglage tourne mal ([manuel d'Omarchy](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}). Attention au piège : dans l'AUR, le bon paquet s'appelle `hyprmon-bin`. Le paquet `hyprmon` tout court est un autre projet.

```bash
yay -S hyprmon-bin
```

C'est celui que je vais essayer. Quand on [ne travaille jamais sur un seul écran](/fr/20260810-double-moniteur-portable-blackview-dcm6), ce n'est pas un luxe.

### Ma conscience

Et puis il y a le problème qu'aucun pilote ne règle.

Je n'ai pas changé d'avis sur ce qu'écrit DHH. Ses billets sur l'immigration sont toujours en ligne et ils me posent toujours le même problème, et quand je lance Omarchy, je sais qui l'a créé. Ce malaise-là, je ne vais pas faire comme s'il avait disparu.

Ce qui a changé, c'est ce que je fais de ce malaise. Omarchy est un logiciel libre, sous licence MIT, auquel [plus de 400 personnes ont contribué](https://github.com/omacom/omarchy/graphs/contributors){target="_blank" rel="noopener"} sur GitHub. Le code est ouvert, je peux en faire ce que je veux, et c'est ce que j'ai fait avec mes raccourcis, mon thème et mon écran de démarrage. Omarchy se présente comme une distribution *opinionated*, livrée avec les choix techniques de son créateur, mais rien n'oblige à garder ces choix-là.

Et oui, en écrivant ce billet, je fais aussi un peu de publicité à Omarchy, et je le sais.

Je ne sais pas si ça suffit, et je préfère vous dire que je n'ai pas la réponse plutôt que de faire comme si la question n'existait pas.

::scene
---
draw: ["laptop", "2017", "Omarchy"]
steps:
  - "Depuis samedi, j'utilise mon MacBook Pro de 2017 tous les jours."
  - "Plus que le MacBook M1, qui me semble plus lent depuis macOS 27."
  - "On peut garder une vieille machine en vie sans demander la permission."
  - "Reste le grand test, l'imprimante thermique."
  - "On a déjà vu que je savais reconnaître mes torts."
---
::

## Le MacBook de 2017 est redevenu mon ordinateur principal

Je ne m'attendais pas à cette conclusion, mais depuis samedi, j'utilise mon MacBook Pro de 2017 tous les jours, plus que le MacBook M1 même.

Le M1, lui, me semble plus lent depuis que j'ai installé macOS 27 « Golden Gate », comme je le racontais dans mon [billet sur Mac et Linux](/fr/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux). Pendant ce temps, la machine qu'Apple a lâchée après macOS Ventura ouvre Chrome sans souffler, change de thème en une seconde et affiche la pluie de *Matrix* au démarrage. On peut garder une vieille machine en vie sans demander la permission à personne. C'est déjà ce que je faisais avec mon [vieil iMac recyclé en écran secondaire](/fr/20260929-sharp-vieil-imac-ecran-secondaire-ethernet).

Reste le grand test, [l'imprimante thermique](/fr/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude), que je n'ai pas encore eu le temps d'essayer.

Sur le papier, Omarchy est prêt : le service d'impression CUPS est installé et activé, et on ajoute une imprimante en cherchant « Print Settings » dans le menu ([FAQ d'Omarchy](https://github.com/omacom/omarchy/blob/v4.0.4/manual/46-faq.md){target="_blank" rel="noopener"}). Par contre, depuis la version 4.0.2, la détection automatique des imprimantes réseau est désactivée « temporairement » ([notes de version](https://github.com/omacom/omarchy/releases/tag/v4.0.2){target="_blank" rel="noopener"}), et il faudra peut-être lui donner l'adresse à la main.

Si elle imprime, je vous le dirai, et si elle ne veut rien savoir, je vous le dirai aussi. On a déjà vu que je savais reconnaître mes torts.

## Sources

- Omarchy, [notes de version](https://github.com/omacom/omarchy/releases){target="_blank" rel="noopener"}, dont la [4.0.0](https://github.com/omacom/omarchy/releases/tag/v4.0.0){target="_blank" rel="noopener"} et la [4.0.2](https://github.com/omacom/omarchy/releases/tag/v4.0.2){target="_blank" rel="noopener"}
- Manuel d'Omarchy 4.0.4 : [IA](https://github.com/omacom/omarchy/blob/v4.0.4/manual/17-ai.md){target="_blank" rel="noopener"}, [prise en charge des Mac](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}, [thèmes](https://github.com/omacom/omarchy/blob/v4.0.4/manual/06-themes.md){target="_blank" rel="noopener"}, [écrans](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"} et [FAQ](https://github.com/omacom/omarchy/blob/v4.0.4/manual/46-faq.md){target="_blank" rel="noopener"}
- GitHub, [Omarchy, issue #11619 : le son des MacBook Pro Intel](https://github.com/omacom/omarchy/issues/11619){target="_blank" rel="noopener"}
- GitHub, [snd_hda_macbookpro](https://github.com/davidjo/snd_hda_macbookpro){target="_blank" rel="noopener"}, pilote audio Cirrus Logic pour MacBook Pro
- Arch Wiki, [Laptop/Apple](https://wiki.archlinux.org/title/Laptop/Apple){target="_blank" rel="noopener"} et [Bluetooth](https://wiki.archlinux.org/title/Bluetooth){target="_blank" rel="noopener"}
- BlueZ, [fichier de configuration main.conf](https://github.com/bluez/bluez/blob/master/src/main.conf){target="_blank" rel="noopener"}
- GitHub, [Hyprmon](https://github.com/erans/hyprmon){target="_blank" rel="noopener"}
- Lerd, [lerd.sh](https://lerd.sh){target="_blank" rel="noopener"}

_Couverture : mon MacBook Pro 2017 sous Omarchy, relié à deux écrans externes. Écran de démarrage : [omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"}, recomposé à partir des images du dépôt (licence MIT)._

---
*[Jean-Luc Houédanou](https://houedanou.com), veste réversible*
