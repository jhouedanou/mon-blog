---
title: "2027, l'année de Linux ? Oui, pour les vieux PC"
createdAt: "2026-12-31T13:00:00Z"
image: "/images/articles/omarchy-matrix-boot.webp"
description: "Windows 10 perd ses correctifs le 12 octobre 2027. L'avis d'un développeur web freelance à Abidjan sur Linux, Omarchy et les vieux PC."
searchIntent: "2027 sera-t-elle l'année de Linux sur le bureau, et faut-il installer Linux ou Omarchy sur un vieux PC sous Windows 10 ?"
tags: ["opinion", "linux", "omarchy", "windows", "open-source"]
---

::scene
---
draw: ["penguin"]
steps:
  - "J'écris d'Abidjan, où peu de gens ont 870 000 FCFA pour un MacBook."
  - "On nous annonce l'année de Linux tous les ans."
  - "Et tous les ans, Windows reste devant."
  - "Cette fois, il y a une date : le 12 octobre 2027."
  - "Ce jour-là, Windows 10 perd ses correctifs de sécurité."
---
::

Avant de commencer, je précise que j'écris d'Abidjan et que mon analyse part de l'Afrique, où la majorité des gens n'ont pas les moyens de s'acheter un Framework Laptop ou un MacBook à 870 000 FCFA. En Côte d'Ivoire, ça fait plus de onze mois de [SMIG, qui est à 75 000 FCFA](https://africapaierh.com/blog/smig-cote-divoire-2026/){target="_blank" rel="noopener"}. Je parle donc des ordinateurs qu'on a déjà.

Bon, on nous annonce l'année de Linux sur le bureau tous les ans, et tous les ans, Windows reste devant. Pour 2027, la blague est déjà repartie. Mais cette fois, je suis tenté d'y croire, au moins pour les vieux PC, parce qu'il y a une date. Le 12 octobre 2027, Microsoft arrête les mises à jour de sécurité de Windows 10 pour les particuliers.

::scene
---
draw: ["calendar", 2025, 2027]
steps:
  - "Le support normal de Windows 10 s'est arrêté le 14 octobre 2025."
  - "Un particulier peut encore recevoir les correctifs de sécurité."
  - "Il lui faut un compte Microsoft, et inscrire son PC."
  - "Tout s'arrête le 12 octobre 2027."
---
::

## Windows 10 s'arrête en octobre 2027

Le support normal de Windows 10 a pris fin [le 14 octobre 2025](https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates){target="_blank" rel="noopener"}. Depuis, un particulier peut inscrire son PC aux mises à jour de sécurité étendues, [jusqu'au 12 octobre 2027](https://www.microsoft.com/windows/extended-security-updates){target="_blank" rel="noopener"}. C'est gratuit si vous synchronisez les réglages du PC avec votre compte Microsoft, sinon c'est 30 dollars ou 1 000 points Microsoft Rewards. Donc si vous êtes encore sous Windows 10, commencez par vérifier que votre PC est inscrit.

Et vous n'êtes pas seul, puisqu'en novembre 2026, Windows 10 faisait encore [25,7 % des visites](https://gs.statcounter.com/windows-version-market-share/desktop/worldwide){target="_blank" rel="noopener"} faites depuis un PC sous Windows. Une partie de ces PC pourra passer à Windows 11. Les autres n'ont pas ce qu'il demande, [une puce TPM 2.0](https://learn.microsoft.com/en-us/windows/whats-new/windows-11-requirements){target="_blank" rel="noopener"} par exemple, et leur propriétaire devra racheter un ordinateur, rester sans correctifs ou changer de système.

::scene
---
draw: ["bars", ["Monde", 6.12, "%"], ["Côte d'Ivoire", 8.68, "%"]]
steps:
  - "Windows reste loin devant, avec 80,18 % en Côte d'Ivoire."
  - "Linux y est à 8,68 %, contre 6,12 % dans le monde."
  - "Ce sont des visites sur des sites, comptées en novembre 2026."
---
::

## Linux est à 8,68 % en Côte d'Ivoire

Alors oui, je sais, Windows reste loin devant, avec 80,18 % en Côte d'Ivoire. Mais Linux y est à [8,68 % en novembre](https://gs.statcounter.com/os-market-share/desktop/cote-d'ivoire){target="_blank" rel="noopener"}, contre [6,12 % dans le monde](https://gs.statcounter.com/os-market-share/desktop/worldwide){target="_blank" rel="noopener"}. En septembre, quand je comparais [Mac et Linux](/fr/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux), le chiffre mondial était de 4,54 %.

StatCounter compte des visites sur des sites web, donc je prends ces chiffres avec prudence, et deux mois ne font pas une tendance.

::scene
---
draw: ["laptop", "Omarchy", "version 4.6.3"]
link: ["Voir Omarchy", "https://omarchy.org/"]
steps:
  - "Apple ne met plus à jour mon MacBook Pro 2017."
  - "Depuis octobre, il tourne sous Omarchy, la distribution de DHH."
  - "La version 4.6.3 est sortie le 24 décembre."
  - "Sur un PC, on l'essaie depuis la clé USB, sans toucher au disque."
  - "Sur un Mac Intel, l'installation efface macOS."
---
::

## Omarchy sur un vieil ordinateur

Mon vieil ordinateur à moi, c'est un MacBook Pro 2017 qu'Apple ne met plus à jour. En octobre, j'y ai installé [Omarchy](https://omarchy.org/){target="_blank" rel="noopener"}, la distribution de DHH basée sur Arch Linux, après l'avoir [boycottée pendant trois jours](/fr/20261008-omarchy-dhh-homme-dotfiles), et il est redevenu mon ordinateur principal. Le ventilateur s'est calmé, le son est revenu avec un pilote communautaire, et j'ai tout raconté dans [le bilan](/fr/20261013-retournement-de-veste-omarchy-macbook-pro-2017).

Depuis, Omarchy a avancé, et [la version 4.6.3](https://github.com/omacom/omarchy/releases/tag/v4.6.3){target="_blank" rel="noopener"} est sortie le 24 décembre. Sur un PC, on peut maintenant [l'essayer depuis la clé USB](https://omarchy.org/manual/getting-started/){target="_blank" rel="noopener"} sans toucher au disque, en appuyant sur Espace à l'écran d'accueil, et [l'installer à côté de Windows](https://omarchy.org/manual/dual-boot-install/){target="_blank" rel="noopener"} s'il reste de l'espace libre. Il faut d'abord désactiver Secure Boot, sinon la clé ne démarre pas.

Par contre, sur un Mac Intel, l'installation [efface tout le disque](https://omarchy.org/manual/mac-support/){target="_blank" rel="noopener"}, macOS compris. La même page donne les modèles pris en charge et leurs problèmes connus, donc lisez-la avant de vous lancer.

::scene
---
draw: ["checklist", "Jeu", "Graphisme", "Fortnite", "TPM 2.0"]
steps:
  - "Pour moi, deux choses freinent Linux : le jeu et le graphisme."
  - "Côté jeu, je parle de Fortnite et compagnie, pas des gros jeux AAA."
  - "Depuis le 2 décembre, Fortnite tourne sous Linux, en bêta."
  - "Il demande TPM 2.0 et Secure Boot, et les tournois sont fermés."
  - "Sur un vieux PC, n'y comptez pas trop."
---
::

## Le premier frein, c'est le jeu

Tout ça est bien beau, mais en ce qui me concerne, deux choses freinent encore le passage à Linux, le jeu et la création graphique. Et pour le jeu, je ne pense pas aux gros titres AAA, je pense plutôt à Fortnite et compagnie.

Fortnite, justement, était bloqué sous Linux par son anti-triche. Depuis le 2 décembre, [il y est, en bêta](https://linuxiac.com/fortnite-is-finally-playable-on-linux-thanks-to-easy-anti-cheat-v2/){target="_blank" rel="noopener"}, et Epic l'a testé sur cinq distributions, dont Omarchy. Mais il demande une puce TPM 2.0 et Secure Boot, et les tournois restent fermés aux joueurs sous Linux. Le site Starry Hope l'a essayé avec une préversion d'Omarchy 4.6 sur [un vieux Dell XPS 13](https://www.starryhope.com/linux/omarchy-4-6-whats-new/){target="_blank" rel="noopener"}, et le jeu plantait le plus souvent après une minute ou deux. Donc sur un vieux PC, n'y comptez pas trop.

::scene
---
draw: ["photo", "/images/articles/artcraft-photocraft.webp"]
link: ["Voir PhotoCraft", "https://getartcraft.com/apps/photocraft"]
steps:
  - "L'autre frein : Adobe n'a jamais sorti Photoshop sur Linux."
  - "PhotoCraft, d'ArtCraft, est une alternative très intéressante."
  - "C'est gratuit, et ça ouvre les fichiers PSD avec leurs calques."
  - "Il y a un paquet pour Arch Linux, la base d'Omarchy."
  - "C'est encore une alpha : essayez-la sur des copies."
---
::

## Le deuxième frein, c'est la création graphique

Pour la création graphique, le problème s'appelle Photoshop, qu'Adobe n'a jamais sorti sur Linux. Mais il y a maintenant une alternative très intéressante, [PhotoCraft](https://getartcraft.com/apps/photocraft){target="_blank" rel="noopener"}, qui fait partie d'ArtCraft, [la suite libre dont je vous parlais en octobre](/fr/20261009-artcraft-vibe-code-suite-adobe-saaspocalypse). C'est gratuit, ça reprend l'interface de Photoshop, et ça ouvre et enregistre les fichiers PSD avec leurs calques. [La version 0.25.0](https://github.com/storytold/photocraft/releases){target="_blank" rel="noopener"} est sortie le 28 décembre, avec un .deb pour Ubuntu et Zorin OS, et un paquet pour Arch Linux, la base d'Omarchy.

![PhotoCraft avec La Grande Vague de Kanagawa d'Hokusai ouverte : les outils à gauche, les calques à droite](/images/articles/artcraft-photocraft.webp)

Par contre, c'est encore une alpha, et [ses développeurs écrivent](https://github.com/storytold/photocraft){target="_blank" rel="noopener"} qu'elle ne remplace pas Photoshop pour un travail professionnel de tous les jours. Il manque surtout l'IA générative, les plug-ins et des réglages de typographie. Je n'ai pas trouvé de configuration minimale non plus, donc essayez-la sur votre vieux PC avec des copies de vos fichiers avant de résilier Adobe.

::scene
---
draw: ["checklist", "Copier ses fichiers", "Essayer sur clé", "Installer", "Mettre à jour"]
link: ["Voir Zorin OS", "https://zorin.com/os/"]
steps:
  - "Copiez vos fichiers sur un autre disque."
  - "Essayez Linux sur une clé USB : le Wi-Fi, le son, l'imprimante."
  - "Pour débuter, je conseille Zorin OS."
  - "Une fois installé, faites les mises à jour tout de suite."
---
::

## Par où commencer

Si vous n'avez jamais touché à Linux, je conseille toujours Zorin OS, qui ressemble à Windows et [s'essaie sur une clé USB](https://zorin.com/os/){target="_blank" rel="noopener"}. Il y a aussi Linux Mint 27, sorti le 18 décembre, qui [se contente de 2 Go de mémoire](https://hwbusters.com/news/linux-mint-27-brings-back-hibernation-and-trusts-wayland-just-not-enough-to-make-it-the-default/){target="_blank" rel="noopener"} et recevra des correctifs jusqu'en 2031. Omarchy, je le garde pour ceux qui veulent tout faire au clavier, et il faut deux jours pour prendre ses marques.

1. Copiez vos fichiers sur un autre disque.
2. Démarrez sur la clé USB et essayez le Wi-Fi, le son et l'imprimante.
3. Si tout marche, installez.
4. Faites les mises à jour tout de suite.

Le dernier point compte cette semaine, parce que [deux failles de sudo](https://www.justgeek.fr/linux-failles-securite-sudo-163517/){target="_blank" rel="noopener"}, la commande qui donne les droits d'administrateur, ont été rendues publiques les 17 et 18 décembre, avec une note de gravité de 7 sur 10. Ubuntu et Debian 13 ont leur correctif. Pour Arch Linux, la base d'Omarchy, [le paquet sudo](https://archlinux.org/packages/core/x86_64/sudo/){target="_blank" rel="noopener"} datait encore d'octobre au 31 décembre, donc surveillez la prochaine mise à jour.

::scene
---
draw: ["versus", "Win 10", "Linux"]
steps:
  - "Donc voilà, pour les vieux PC, je dis oui."
  - "Le vôtre est trop ancien pour Windows 11 ? Ne le jetez pas."
  - "Essayez Linux sur une clé USB avant octobre."
  - "Mon MacBook aura dix ans en 2027, et il tourne tous les jours."
---
::

## Pour les vieux PC, je dis oui

Donc voilà, 2027 peut être l'année de Linux sur les vieux PC. Si le vôtre est trop ancien pour Windows 11, ne le jetez pas, et essayez Linux sur une clé USB avant octobre, pendant que Windows 10 reçoit encore ses correctifs. Mon MacBook aura dix ans en 2027, et il tourne tous les jours.

_Couverture : l'écran de démarrage de mon thème [omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"}, recomposé à partir des images du dépôt (licence MIT). Capture : PhotoCraft (licence MIT ou Apache-2.0), avec [La Grande Vague de Kanagawa](https://commons.wikimedia.org/wiki/File:Tsunami_by_hokusai_19th_century.jpg){target="_blank" rel="noopener"} d'Hokusai, dans le domaine public._

**Sources :**

- [Windows 10 Extended Security Updates](https://www.microsoft.com/windows/extended-security-updates){target="_blank" rel="noopener"}, Microsoft
- [SMIG en Côte d'Ivoire en 2026](https://africapaierh.com/blog/smig-cote-divoire-2026/){target="_blank" rel="noopener"}, Africa Paie RH
- [Parts de marché des systèmes en Côte d'Ivoire](https://gs.statcounter.com/os-market-share/desktop/cote-d'ivoire){target="_blank" rel="noopener"}, StatCounter, novembre 2026
- [Omarchy 4.6.3](https://github.com/omacom/omarchy/releases/tag/v4.6.3){target="_blank" rel="noopener"}, 24 décembre 2026, et [le manuel d'Omarchy](https://omarchy.org/manual/getting-started/){target="_blank" rel="noopener"}
- [Fortnite Is Finally Playable on Linux Thanks to Easy Anti-Cheat v2](https://linuxiac.com/fortnite-is-finally-playable-on-linux-thanks-to-easy-anti-cheat-v2/){target="_blank" rel="noopener"}, Linuxiac, 2 décembre 2026
- [What's Coming in Omarchy 4.6](https://www.starryhope.com/linux/omarchy-4-6-whats-new/){target="_blank" rel="noopener"}, Starry Hope, 4 décembre 2026
- [PhotoCraft](https://getartcraft.com/apps/photocraft){target="_blank" rel="noopener"}, ArtCraft, et [les versions publiées](https://github.com/storytold/photocraft/releases){target="_blank" rel="noopener"} sur GitHub
- [Linux Mint 27 Brings Back Hibernation and Trusts Wayland](https://hwbusters.com/news/linux-mint-27-brings-back-hibernation-and-trusts-wayland-just-not-enough-to-make-it-the-default/){target="_blank" rel="noopener"}, Hardware Busters, 18 décembre 2026
- [Linux : deux failles de sécurité dans sudo](https://www.justgeek.fr/linux-failles-securite-sudo-163517/){target="_blank" rel="noopener"}, JustGeek, 30 décembre 2026

---
*[Jean-Luc Houédanou](https://houedanou.com)*
