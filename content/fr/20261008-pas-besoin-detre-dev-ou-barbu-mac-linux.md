---
title: "Mac ou Linux sans être dev (ni barbu)"
createdAt: "2026-10-08T21:00:00Z"
image: "/images/articles/pexels-mikhail-nilov-7681016.webp"
description: "Mac ou Linux, sans être développeur : ce qui marche (démarrage, mises à jour, sécurité, Zorin OS) et ce qui fâche (prix, Wi-Fi, support)."
searchIntent: "Faut-il être développeur pour utiliser un Mac ou Linux au quotidien, et quels sont les vrais avantages et limites de macOS et de Zorin OS ?"
tags: ["opinion", "apple", "macos", "linux", "open-source"]
---

::scene
---
draw: ["penguin", "beard"]
steps:
  - "Un cliché a la vie dure : Mac ou Linux, c'est pour les spécialistes."
  - "Linux, ce serait pour les barbus en sweat à capuche."
  - "Je suis développeur, c'est vrai, et je suis également barbu."
  - "Mais j'aime ces deux systèmes parce qu'ils me laissent travailler."
  - "Voici ce qui marche, et ce qui fâche."
---
::

Il y a un cliché qui a la vie dure, selon lequel Mac ou Linux, c'est pour les spécialistes. Le Mac, ce serait pour les graphistes et les développeurs, et Linux, pour les barbus en sweat à capuche qui tapent des lignes vertes sur fond noir.

Je suis développeur, c'est vrai, et je suis également barbu. Mais si j'aime ces deux systèmes, c'est pour une raison beaucoup plus bête, ils me laissent travailler.

Voici ce qui marche, et ce qui fâche.

::scene
---
draw: ["laptop", "Mac", "Apple Silicon"]
steps:
  - "Sur un Mac Apple Silicon, on soulève l'écran et on travaille."
  - "Pour les mises à jour, c'est vous qui décidez."
  - "macOS embarque déjà sa protection, et elle ne vous demande rien."
  - "Mais on ne colle jamais une commande parce qu'une page web le demande."
  - "Pour installer une app, on la glisse dans le dossier Applications."
---
::

## Sur Mac, ça démarre et tu travailles

### Tu ouvres, c'est prêt

Sur un Mac Apple Silicon, on soulève l'écran et on travaille. Apple l'avait promis dès 2020, au lancement des puces M1 : le Mac sort de veille instantanément, « comme un iPhone » ([Apple](https://www.apple.com/newsroom/2020/11/introducing-the-next-generation-of-mac/){target="_blank" rel="noopener"}). Je n'ai pas de chronomètre à vous montrer, mais c'est exactement ce que je vis au quotidien.

### Pas de mises à jour intempestives

Sur Mac, c'est vous qui décidez. Dans **Réglages Système > Général > Mise à jour de logiciels**, on choisit séparément de télécharger les mises à jour, d'installer les nouvelles versions de macOS, ou seulement les réponses de sécurité ([Apple](https://support.apple.com/guide/mac-help/keep-your-mac-up-to-date-mchlpx1065/mac){target="_blank" rel="noopener"}).

Les correctifs de sécurité urgents, eux, s'installent en arrière-plan, et Apple écrit qu'ils ne font pas redémarrer le Mac ([Apple](https://support.apple.com/en-us/101591){target="_blank" rel="noopener"}). Il n'y a donc pas de « Votre ordinateur va redémarrer dans 15 minutes » au milieu d'une présentation.

En face, Windows 11 a fait des efforts : depuis juillet 2026, Microsoft regroupe les mises à jour pour n'imposer qu'un redémarrage par mois, en dehors des heures d'activité. Mais on ne peut mettre les mises à jour en pause que 35 jours, et au bout du délai, Windows installe et redémarre ([Microsoft](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/07/kb5121772-one-restart-a-month-for-windows-updates){target="_blank" rel="noopener"}). C'est mieux qu'avant, mais ce n'est pas la même philosophie.

### Pas d'antivirus à configurer

macOS embarque déjà sa protection, et elle ne vous demande rien :

- **XProtect**, l'antivirus intégré, vérifie chaque jour s'il existe de nouvelles signatures et les installe tout seul, indépendamment des mises à jour du système ([Apple](https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web){target="_blank" rel="noopener"}) ;
- **Gatekeeper** vérifie qu'une app téléchargée vient d'un développeur identifié et qu'Apple l'a analysée avant de vous laisser l'ouvrir ([Apple](https://support.apple.com/en-us/102445){target="_blank" rel="noopener"}) ;
- la **protection de l'intégrité du système** empêche même un administrateur de modifier les fichiers vitaux de macOS ([Apple](https://support.apple.com/en-us/102149){target="_blank" rel="noopener"}).

Il n'y a pas de licence à renouveler ni de fenêtre orange qui clignote pour vous vendre la version Premium.

Attention quand même : « pas d'antivirus à configurer » ne veut pas dire « pas de virus ». En août 2026, Microsoft a décortiqué une campagne qui vise les Mac avec de fausses pages de téléchargement, où on vous demande de coller dans le Terminal une commande qui installe un voleur de mots de passe ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/08/05/macos-clickfix-campaign-learned-hide/){target="_blank" rel="noopener"}). Aucune protection ne résiste à quelqu'un qui lance lui-même la commande. On ne colle donc jamais une commande parce qu'une page web le demande. C'est le même réflexe que pour la [fausse page Bing Webmaster Tools](/fr/20260618-alerte-phishing-bing-webmaster-tools) ou le [faux mail de renouvellement Zoho](/fr/20260831-faux-mail-renouvellement-zoho-358-dollars).

### Installer une app, c'est enfantin

Depuis l'App Store, il suffit d'un clic. En dehors, on ouvre le fichier téléchargé et on glisse l'application dans le dossier **Applications**. Pour la désinstaller, Apple dit littéralement de la glisser dans la Corbeille ([Apple](https://support.apple.com/en-us/102610){target="_blank" rel="noopener"}). Il n'y a pas d'assistant d'installation en douze écrans ni de case précochée qui installe une barre d'outils.

Par contre, la Corbeille ne nettoie pas tout, parce que certaines apps laissent des fichiers derrière elles. Pour ça, il existe des outils gratuits, comme [PureMac](/fr/20260718-puremac-nettoyeur-mac-gratuit-open-source) ou [MacSai et Mole](/fr/20260901-macsai-mole-alternatives-gratuites-cleanmymac).

::scene
---
draw: ["checklist", "gratuit", "ressemble à Windows", "logiciels Windows", "2 Go de mémoire"]
link: ["Voir Zorin OS", "https://zorin.com/os/"]
steps:
  - "Pour débuter, je conseille Zorin OS, un Linux gratuit en version Core."
  - "Son interface ressemble à Windows dès l'installation."
  - "La plupart des logiciels Windows s'installent d'un double-clic."
  - "2 Go de mémoire suffisent pour l'installer."
  - "Et si un jour vous voulez coder, Linux est fait pour ça."
---
::

## Linux, sans être un spécialiste

### Zorin OS, le Linux qui ressemble à ce que vous connaissez

Si je devais conseiller une seule distribution à quelqu'un qui n'a jamais touché à Linux, ce serait [Zorin OS](https://zorin.com/os/){target="_blank" rel="noopener"}. Sa version 18 est sortie le 14 octobre 2025, le jour même de la fin du support de Windows 10, et elle a été téléchargée plus de 3,3 millions de fois en six mois ([Zorin](https://blog.zorin.com/2026/04/15/zorin-os-18.1-is-released/){target="_blank" rel="noopener"}).

Ce que ça donne concrètement :

- **gratuit**, dans sa version Core, avec des mises à jour de sécurité garanties au moins jusqu'en juin 2029 ;
- une interface qui ressemble à Windows dès l'installation, avec plusieurs dispositions au choix (celle qui imite macOS est réservée à la version Pro, payante) ;
- **Zorin Connect**, qui relie votre téléphone Android au PC pour les notifications, les SMS et les fichiers ;
- la plupart des logiciels Windows s'installent d'un double-clic sur le fichier .exe, et Zorin reconnaît les installeurs de plus de 240 applications Windows pour proposer, le cas échéant, une alternative ([Zorin](https://help.zorin.com/docs/apps-games/windows-app-support/){target="_blank" rel="noopener"}, [Zorin OS 18.1](https://blog.zorin.com/2026/04/15/zorin-os-18.1-is-released/){target="_blank" rel="noopener"}). Toutes les apps ne passent pas, Zorin le dit lui-même ;
- **2 Go de mémoire** suffisent pour l'installer ([Zorin](https://help.zorin.com/docs/getting-started/system-requirements/){target="_blank" rel="noopener"}). Le vieux PC rangé dans un placard parce qu'il « rame sous Windows » peut peut-être encore servir quelques années.

Et on n'est pas seuls, puisqu'en septembre 2026, Linux pesait 5,07 % des ordinateurs en Afrique, contre 4,54 % dans le monde ([StatCounter](https://gs.statcounter.com/os-market-share/desktop/africa){target="_blank" rel="noopener"}).

### La flexibilité, si vous en voulez

Sur ce point, Linux est imbattable. Tout se change : l'apparence, le bureau, le comportement des fenêtres, les applications par défaut. Rien ne vous y oblige, mais le jour où vous en avez envie, personne ne vous en empêche. En 2024, mon ordinateur principal était une tablette HP Pro x2 sous Zorin OS, et c'est là que j'ai découvert [Ghostwriter](/fr/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux), l'éditeur Markdown qui remplaçait iA Writer.

### Et si un jour vous voulez coder…

… alors Linux est fait pour ça. Linux fait tourner 62,7 % des sites web dont on connaît le système ([W3Techs](https://w3techs.com/technologies/details/os-linux){target="_blank" rel="noopener"}) et la totalité des 500 superordinateurs les plus puissants du monde depuis 2017 ([TOP500](https://www.top500.org/statistics/details/osfam/1/){target="_blank" rel="noopener"}). Même Microsoft a fini par intégrer un vrai Linux dans Windows, avec WSL, et l'a passé en open source en 2025 ([Microsoft](https://blogs.windows.com/windowsdeveloper/2025/05/19/the-windows-subsystem-for-linux-is-now-open-source/){target="_blank" rel="noopener"}), et si l'ennemi d'hier s'y met, c'est que l'outil est bon.

Apprendre Linux sur son ordinateur de tous les jours, c'est apprendre l'environnement sur lequel tourne une bonne partie d'internet. Et pour aller plus loin dans la personnalisation, il y a [Omarchy, que je boycottais pourtant](/fr/20261008-omarchy-dhh-homme-dotfiles) et que j'ai fini par installer sur mon vieux MacBook.

::scene
---
draw: ["tag", "599 $"]
steps:
  - "Le Mac est cher, et le reproche est mérité."
  - "Le moins cher, le MacBook Neo, est sorti à 599 dollars."
  - "Un Mac dure plus longtemps qu'Apple ne veut bien le soutenir."
  - "Depuis macOS 27, j'ai l'impression que mon MacBook M1 est plus lent."
  - "Sous Linux, le Wi-Fi de beaucoup de MacBook n'est pas activé d'office."
---
::

## Ce qui fâche

Je ne vais pas vous mentir, les deux systèmes ont leurs défauts.

### Le Mac est cher

C'est le reproche numéro un, et il est mérité. Le Mac le moins cher, le MacBook Neo, est sorti en mars 2026 à 599 dollars ([Apple](https://www.apple.com/newsroom/2026/03/say-hello-to-macbook-neo/){target="_blank" rel="noopener"}). Trois mois plus tard, Apple l'a augmenté de 100 dollars, en invoquant le prix de la mémoire ([MacRumors](https://www.macrumors.com/2026/06/25/apple-just-raised-macbook-neo-prices/){target="_blank" rel="noopener"}). En France, il démarre désormais à 799 euros ([Consomac](https://consomac.fr/bonplan-24426-le-macbook-neo-a-partir-de-699-100.html){target="_blank" rel="noopener"}), soit environ 524 000 FCFA avant les droits de douane et la marge du revendeur. À Abidjan, Apple n'affiche même pas de prix, il faut passer par un revendeur.

### Le support est limité, parfois artificiellement

Un Mac dure longtemps, plus longtemps qu'Apple ne veut bien le soutenir.

Mon MacBook Pro 2017 avec 16 Go de mémoire en est un bon exemple, puisqu'Apple l'a lâché après macOS Ventura. Le matériel tient encore la route, mais il n'a plus de mises à jour. Et ce n'est pas toujours une question de puissance, parce qu'en 2023, macOS Sonoma a abandonné les MacBook Pro et les iMac de 2017, mais a gardé l'iMac Pro… de 2017 ([Apple](https://support.apple.com/en-us/105113){target="_blank" rel="noopener"}).

Les bénévoles d'OpenCore Legacy Patcher ont prouvé que ces Mac pouvaient tourner sous des versions plus récentes : leur outil a permis d'installer Sonoma sur 83 modèles écartés par Apple ([GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases/tag/1.0.0){target="_blank" rel="noopener"}). La version 3, encore en test, vise macOS Tahoe, et les développeurs préviennent eux-mêmes qu'il faut s'attendre à des plantages ([GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases){target="_blank" rel="noopener"}). Je teste sur mon 2017, en connaissance de cause.

Pour être honnête, il y a aussi de vraies limites techniques. macOS 27, sorti le 14 septembre 2026, ne tourne que sur les Mac Apple Silicon ([Apple](https://support.apple.com/en-us/127255){target="_blank" rel="noopener"}), et ça, aucun bricolage ne le contournera. Les Mac Intel ont eu leur dernière grande version avec Tahoe.

### Une mise à jour peut aussi poser des problèmes

Être encore pris en charge ne garantit pas non plus que tout va bien. J'ai un MacBook M1 à la maison, et j'ai l'impression qu'il est plus lent depuis que j'ai installé macOS 27 « Golden Gate ». Sans parler des petites contrariétés : le trackball qu'il a fallu reconfigurer, et le contrôle du volume de mon moniteur, désormais grisé.

Rien de dramatique, mais ça rappelle que sur Mac aussi, une grosse mise à jour se prépare. Comme c'est vous qui décidez quand l'installer, rien ne vous oblige à le faire le jour de sa sortie.

### Sous Linux, le support matériel est couci-couça

Linux tourne presque partout, mais il reste des exceptions.

J'ai installé Zorin OS sur un MacBook. Tout s'est bien passé… jusqu'au moment de me connecter au Wi-Fi, qui ne fonctionnait pas, parce que beaucoup de MacBook utilisent une puce Wi-Fi Broadcom dont le pilote n'est pas libre ([Debian](https://wiki.debian.org/wl){target="_blank" rel="noopener"}). Il n'est donc pas activé d'office, et pour l'installer… il faut internet.

La solution existe, il faut brancher un câble Ethernet, ou partager la connexion de son téléphone en USB, puis ouvrir l'outil **Pilotes additionnels**. Le forum de Zorin est rempli de MacBook dans ce cas ([forum Zorin](https://forum.zorin.com/t/wi-fi-not-working-on-macbook-no-wi-fi-adapter-found/60470){target="_blank" rel="noopener"}). Mais quand on débute, c'est exactement le genre de blocage qui fait abandonner.

Le Wi-Fi n'est pas le seul piège. Les cartes graphiques NVIDIA demandent souvent un pilote à part ([Ubuntu](https://ubuntu.com/server/docs/how-to/graphics/install-nvidia-drivers/){target="_blank" rel="noopener"}), et beaucoup de lecteurs d'empreintes digitales ne sont pas reconnus ([fprint](https://fprint.freedesktop.org/supported-devices.html){target="_blank" rel="noopener"}). Avant d'installer Linux sur une machine, une recherche « nom de l'ordinateur + Linux » vous évitera des surprises.

::scene
---
draw: ["sides", "Mac", "Linux"]
steps:
  - "Si vous en avez les moyens, prenez un Mac. Il ne vous demande rien."
  - "Pour un système gratuit sur une vieille machine, essayez Linux."
  - "Il faut accepter de bricoler un peu au début."
  - "Commencez par Zorin OS, sur une clé USB, sans rien effacer."
  - "La barbe n'a jamais été obligatoire."
---
::

## Alors, Mac ou Linux ?

Si vous voulez un ordinateur qui démarre, qui se met à jour sans vous déranger et qui ne vous demande rien, et que vous en avez les moyens, prenez un Mac.

Si vous voulez un système gratuit, qui permet de réutiliser une vieille machine et qui vous laisse tout changer, et que vous acceptez de bricoler un peu au début, essayez Linux. Commencez par Zorin OS, sur une clé USB, sans rien effacer.

Et si vous hésitez encore, sachez qu'en ce moment, je passe pas mal de temps sur ChromeOS, sur l'ordinateur de ma nièce, comme quoi on peut changer de système en restant le même. La barbe n'a jamais été obligatoire.

## Sources

- Apple, [« Keep your Mac up to date »](https://support.apple.com/guide/mac-help/keep-your-mac-up-to-date-mchlpx1065/mac){target="_blank" rel="noopener"} et [Background Security Improvements](https://support.apple.com/en-us/101591){target="_blank" rel="noopener"}
- Apple Platform Security, [« Protecting against malware in macOS »](https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web){target="_blank" rel="noopener"}
- Microsoft, [KB5121772 : un redémarrage par mois pour les mises à jour Windows](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/07/kb5121772-one-restart-a-month-for-windows-updates){target="_blank" rel="noopener"}
- Microsoft Threat Intelligence, [campagne ClickFix sur macOS](https://www.microsoft.com/en-us/security/blog/2026/08/05/macos-clickfix-campaign-learned-hide/){target="_blank" rel="noopener"}, 5 août 2026
- Zorin, [Zorin OS 18.1](https://blog.zorin.com/2026/04/15/zorin-os-18.1-is-released/){target="_blank" rel="noopener"}, 15 avril 2026
- StatCounter, [parts de marché des systèmes en Afrique](https://gs.statcounter.com/os-market-share/desktop/africa){target="_blank" rel="noopener"}, septembre 2026
- W3Techs, [Linux sur le web](https://w3techs.com/technologies/details/os-linux){target="_blank" rel="noopener"}
- Apple, [MacBook Neo](https://www.apple.com/newsroom/2026/03/say-hello-to-macbook-neo/){target="_blank" rel="noopener"} et MacRumors, [hausse des prix](https://www.macrumors.com/2026/06/25/apple-just-raised-macbook-neo-prices/){target="_blank" rel="noopener"}
- Apple, [Mac compatibles avec macOS 27](https://support.apple.com/en-us/127255){target="_blank" rel="noopener"}
- Dortania, [OpenCore Legacy Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher/releases){target="_blank" rel="noopener"}
- Debian Wiki, [pilote Broadcom wl](https://wiki.debian.org/wl){target="_blank" rel="noopener"}

_Photo de couverture : [Mikhail Nilov](https://www.pexels.com/@mikhail-nilov/){target="_blank" rel="noopener"}, sur Pexels._

*Octobre 2026 : depuis, mon vieux MacBook Pro 2017 tourne sous Linux, et c'est redevenu mon ordinateur principal. Le bilan après trois jours : [Omarchy sur mon MacBook Pro 2017](/fr/20261013-retournement-de-veste-omarchy-macbook-pro-2017).*

---
*[Jean-Luc Houédanou](https://houedanou.com), la barbe est facultative*
