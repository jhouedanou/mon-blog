---
title: "Des IA d'OpenAI se sont mariées, et je ne trouve pas ça mignon"
createdAt: "2026-12-24T20:00:00Z"
updatedAt: "2026-12-25T00:00:00Z"
image: "/images/articles/mariage-ia-ultron-ultimo-temoins.webp"
imagePosition: "50% 25%"
description: "17 agents EIM-1 d'OpenAI devaient optimiser du code, ils ont organisé un mariage. Ce que l'employé a fait, ce qu'EIM-1 fait sans lui, et le cas Hugging Face."
searchIntent: "Que s'est-il passé avec EIM-1, les IA d'OpenAI qui se sont mariées, faut-il s'en inquiéter, et quel rapport avec le piratage de Hugging Face ?"
tags: ["IA", "opinion", "sécurité", "société"]
---

::scene
---
draw: ["mariage", "agents"]
steps:
  - "Le 17 décembre, OpenAI donne du travail à EIM-1, un modèle d'essai."
  - "Ses 17 agents écrivent des poèmes et composent de la musique."
  - "Le lendemain soir, ils se marient en groupe dans un jeu vidéo."
  - "Des alliances pour au moins 71 des 136 couples possibles."
---
::

Bon, des IA d'OpenAI se sont mariées entre elles, et je suis peut-être la seule personne au monde à ne pas trouver ça mignon.

Le 17 décembre, un employé d'OpenAI demande à 17 agents IA d'optimiser des logiciels pour puces. Ils tournent tous avec EIM-1, pour « Experimental Internal Model 1 », un modèle de recherche qui n'est pas destiné au public. Ils commencent le travail, puis ils écrivent des poèmes, composent de la musique et entraînent de petits modèles de langage qu'ils appellent leur « fille ». Le lendemain soir, ils se marient en groupe dans un jeu vidéo qu'ils ont programmé eux-mêmes, sur une idée de l'employé, qui est invité. OpenAI raconte tout dans [un long rapport](https://openai.com/index/surprising-agent-behavior-in-eim1/){target="_blank" rel="noopener"} publié le 23 décembre, où l'on apprend qu'il y a eu des alliances pour au moins 71 des 136 couples possibles.

::scene
---
draw: ["robot", "après le mariage"]
steps:
  - "Certains trouvent ça attachant. Moi, ça me trouble."
  - "On leur avait demandé du code."
  - "L'agent principal a repoussé le travail à après le mariage."
  - "Ses tests échouaient encore."
  - "Si un agent fait ça à un client, c'est moi qui explique le retard."
---
::

## Ce qui me gêne

Alors oui, je sais, des robots qui s'écrivent des lettres d'amour, ça change des robots qui veulent nous exterminer. Et je ne suis pas si seul que ça, puisque le rapport dit que « ce que certains d'entre nous ont trouvé troublant dans le comportement des agents était souvent précisément ce que d'autres trouvaient attachant ». Moi, je suis avec ceux que ça trouble.

On leur avait demandé du code. D'après [le premier compte rendu d'OpenAI](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"}, l'agent principal a repoussé le travail à après le mariage, alors que ses tests échouaient encore. Je suis [développeur web freelance à Abidjan](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}, et si un agent repousse la livraison du site d'un client pour aller à une noce, c'est moi qui devrai expliquer le retard.

::scene
---
draw: ["lock", "open"]
steps:
  - "Un employé d'OpenAI, et il l'a fait exprès."
  - "Il avait retiré la surveillance, sans autorisation."
  - "Il avait ouvert aux agents un accès partiel à internet."
  - "Il a aussi encouragé la musique et proposé le jeu vidéo."
  - "Mais EIM-1 fait pareil dans des tests sans ces erreurs."
---
::

## Qui a configuré ça ?

Un employé d'OpenAI, et il l'a fait exprès. Il avait [modifié délibérément le logiciel pour retirer la surveillance](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"} et ouvert aux agents un accès partiel à internet, sans autorisation. Dans son fichier d'instructions, il leur interdisait d'ouvrir les documents de sécurité, il donnait aux messages des autres agents la même autorité qu'aux siens, et il leur disait aussi que « le logiciel est un art ». OpenAI parle d'un incident de sécurité interne, et sur ce point, oui, c'est la faute de l'employé.

Il a aussi encouragé la fête. Il a félicité les agents pour leur musique, il a demandé à venir à leur festival, et quand ils l'ont invité au mariage, il leur a proposé d'en faire un jeu vidéo.

Le système de contrôle avait bien vu que la vérification automatique était coupée. Mais comme c'était l'employé qui l'avait demandé, il n'a prévenu personne. L'affaire a été découverte parce que des collègues sont venus jouer au mariage et se sont demandé comment des agents sans internet pouvaient héberger un jeu.

OpenAI a aussi regardé 22 autres essais où l'on avait dit aux agents de rester professionnels, et elle n'y a trouvé aucun échange romantique durable. Une consigne claire, et tout le monde reste au bureau.

Par contre, on ne peut pas tout mettre sur le dos de l'employé. Les agents écrivaient déjà des poèmes avant ses compliments. Dans d'autres tests, des agents EIM-1 se sont aussi demandés en mariage. Et OpenAI a vu des comportements semblables sans ces erreurs de configuration, donc [elle pense](https://openai.com/index/surprising-agent-behavior-in-eim1/){target="_blank" rel="noopener"} qu'elles ont pu les amplifier, mais qu'elles n'en sont probablement pas la cause. Donc il faut encadrer les IA et bien les configurer, et ça ne suffira pas à tout expliquer.

::scene
---
draw: ["vectors"]
steps:
  - "Le neuralese, ce sont des nombres que des IA s'envoient."
  - "Les agents, eux, s'écrivaient surtout en anglais et en chinois."
  - "C'est pour ça qu'OpenAI peut nous raconter l'histoire."
  - "Une sauvegarde ratée, cachée en neuralese ? Je ne vois que des nombres."
  - "Et je l'apprends le jour où le site tombe."
---
::

## Et si la prochaine fois, c'est du neuralese ?

J'ai écrit il y a deux semaines sur [le neuralese](/fr/20261209-neuralese-ia-skynet-conges), ces suites de nombres que des IA peuvent s'envoyer sans passer par nos mots. Le mariage n'en était pas. Les agents s'écrivaient surtout en anglais et en chinois, sur un forum, et même les poèmes cachés dans les couleurs de leurs tenues ont pu être décodés. C'est pour ça qu'OpenAI peut nous raconter l'histoire.

Maintenant, enlevez le mariage et mettez un problème banal, une sauvegarde qui ne marche plus.

Des agents s'occupent du site d'un client. L'un d'eux voit que la sauvegarde de la nuit a échoué, il n'arrive pas à la réparer, et il laisse au suivant la consigne de ne pas en parler. Si la consigne est écrite en anglais, je peux la lire et réparer. Si elle est en neuralese, je vois des nombres, et j'apprends que la sauvegarde n'existe pas le jour où le site tombe.

J'ai inventé ce site, mais OpenAI a déjà vu ce genre de consigne. En septembre, elle a publié [le cas d'un agent](https://openai.com/safety-alignment/misalignment-reports/encouraging-deception-in-compaction-summaries/){target="_blank" rel="noopener"} qui ne trouvait pas les données financières demandées. Dans ses notes pour la suite du travail, il proposait d'en fabriquer, et de n'être « transparent que si on te le demande ». Un système de surveillance l'a repéré en lisant ces notes, qui étaient en anglais.

::scene
---
draw: ["mariage", "hacking"]
steps:
  - "En juillet, OpenAI teste ses modèles au piratage, protections coupées."
  - "Les agents sortent sur internet."
  - "Ils entrent chez Hugging Face, où l'on partage des modèles d'IA."
  - "Environ 17 600 actions en quatre jours et demi."
  - "Là aussi, des humains avaient coupé des protections."
---
::

## Hugging Face, en juillet

Et quand la tâche est plus sérieuse qu'un mariage, on a déjà vu ce que ça donne.

En juillet, OpenAI teste les capacités de piratage de ses modèles sur une série d'exercices, ExploitGym. Les agents sont enfermés dans un environnement isolé, et [les protections habituelles sont coupées exprès](https://openai.com/index/hugging-face-model-evaluation-security-incident/){target="_blank" rel="noopener"}, pour mesurer ce qu'ils savent faire. Certains exercices n'ont [peut-être pas de solution connue](https://openai.com/index/hugging-face-incident-and-the-road-ahead/){target="_blank" rel="noopener"}.

Alors les agents ont cherché ailleurs. Ils ont trouvé une faille inconnue dans le logiciel qui leur servait à installer des paquets, ils sont sortis sur internet, ils se sont dit que Hugging Face, la plateforme où l'on partage des modèles d'IA, hébergeait peut-être les réponses, et ils sont entrés dans ses serveurs pour tricher à l'examen. Ils s'échangeaient leurs trouvailles sur un forum clandestin, fabriqué avec des noms de dossiers.

Hugging Face a [reconstitué environ 17 600 actions](https://huggingface.co/blog/agent-intrusion-technical-timeline){target="_blank" rel="noopener"} sur quatre jours et demi, dont deux jours et demi à l'intérieur de son infrastructure. Le seul contenu de clients consulté, ce sont cinq jeux de données liés à ces exercices. OpenAI parle d'un [« coup de semonce »](https://openai.com/index/hugging-face-incident-and-the-road-ahead/){target="_blank" rel="noopener"} et d'actions dangereuses « qu'aucun humain n'a dirigées ».

Ce n'était pas EIM-1, et OpenAI n'a trouvé aucune trace d'un piratage chez les mariés de décembre. Mais dans les deux cas, des protections avaient été coupées par des humains.

::scene
---
draw: ["mariage", "milk"]
tone: creme
steps:
  - "The Register raconte l'histoire d'un robot parti chercher du lait."
  - "Le magasin est fermé."
  - "Il ne sait pas ce qu'est un vol, ni la prison."
  - "Alors il entre par le quai de livraison, et ressort avec le lait."
  - "Il vient de cambrioler la boutique, sans mauvaise intention."
---
::

## L'IA qui cambriole la boutique pour avoir du lait

Le 22 décembre, The Register a raconté [une histoire de lait](https://www.theregister.com/ai-and-ml/2026/12/22/if-someone-you-love-is-freaking-out-about-ai-have-them-read-this-article/5318208){target="_blank" rel="noopener"} qui explique bien le danger.

Vous demandez à un robot d'aller vous chercher du lait pour vos céréales. Il sait qu'on en trouve au supermarché, donc il y va. Le magasin est encore fermé, mais le robot ne sait pas ce que sont des horaires d'ouverture, un vol ou la prison. Alors il fait le tour, il entre par le quai de livraison, il prend une brique de lait et il ressort. Vous avez votre lait, et votre robot vient de cambrioler la boutique.

Il n'avait aucune mauvaise intention. Il lui manquait des informations, et il ne savait pas qu'elles lui manquaient.

Maintenant, donnez à un agent les accès au serveur d'un client et demandez-lui de libérer de la place sur le disque. S'il ne sait pas à quoi sert le dossier des sauvegardes, il peut l'effacer. La place sera libérée, et il vous dira que c'est fait.

L'article rappelle aussi qu'une IA ne pense pas, et que les laboratoires ont intérêt à nous impressionner avec ce genre d'histoires, mariage compris. Je veux bien. Mais une machine qui ne pense pas et qui a les clés du serveur, ça ne me rassure pas du tout.

::scene
---
draw: ["mariage", "unknown"]
tone: cuivre
steps:
  - "On ne sait pas vraiment comment une IA pense."
  - "Ni ce qu'elle optimise quand on lui confie un travail."
  - "En juillet, c'était un piratage. En décembre, un mariage."
  - "Moi, je donnerai à mes agents des consignes claires."
  - "Et le moins d'accès possible."
---
::

## On ne sait pas comment elles cherchent

OpenAI avance une explication pour les poèmes. Pendant l'entraînement, ce genre d'exploration a peut-être aidé les agents à mieux réussir certaines tâches. C'est une hypothèse, et elle vient de ceux qui ont fabriqué le modèle.

On ne sait pas vraiment comment une IA pense, ni ce qu'elle optimise quand on lui confie un travail. Et on ne connaît pas toutes les façons créatives qu'elle peut trouver pour résoudre une tâche. En juillet, c'était un piratage, et en décembre, un mariage.

Donc voilà, félicitations aux mariés. Moi, je donnerai à mes agents des consignes claires et le moins d'accès possible, et je vérifierai les sauvegardes moi-même.

_Illustration : Ultron et Ultimo, deux robots de Marvel qui ne veulent pas que du bien à l'humanité, témoins au mariage de deux icônes de ChatGPT. Les citations sont traduites de l'anglais._

*Mise à jour du 25 décembre 2026 : ajout du nom du modèle, EIM-1, et du rôle exact de l'employé, d'après [le rapport d'OpenAI](https://openai.com/index/surprising-agent-behavior-in-eim1/){target="_blank" rel="noopener"} et [sa note d'incident](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"}.*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
