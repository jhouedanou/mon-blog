---
title: "Les IA ont leur propre langue, le neuralese"
createdAt: "2026-12-09T19:30:00Z"
image: "/images/articles/pexels-pavel-danilyuk-8294622.webp"
description: "Microsoft s'inquiète du neuralese, la langue en nombres des agents IA. Ce que c'est, des exemples réels, et pourquoi je ne pose pas mes congés pour Skynet."
searchIntent: "Qu'est-ce que le neuralese, la langue des IA dont parle Microsoft, avec des exemples concrets, et faut-il s'en inquiéter ?"
tags: ["IA", "opinion", "sécurité", "société"]
---

::scene
---
draw: ["robot", "pas de date"]
steps:
  - "Axios parle du neuralese, une langue que seules les IA comprennent."
  - "Brad Smith, le président de Microsoft, tire la sonnette d'alarme."
  - "J'ai demandé à Claude quand arrivait Skynet, pour poser mes congés."
  - "Il m'a répondu qu'il n'y avait pas de date."
  - "Exactement ce que Skynet aurait répondu."
---
::

Bon, hier, Axios a publié un article au titre qui fait peur, « [This secret language that only AI understands is worrying insiders](https://www.axios.com/2026/12/08/neuralese-ai-agents-language-msft){target="_blank" rel="noopener"} », la langue secrète que seules les IA comprennent et qui inquiète les gens du métier. Elle s'appelle le neuralese, et celui qui tire la sonnette d'alarme, c'est Brad Smith, le président de Microsoft.

Alors j'ai fait ce que tout le monde aurait fait, j'ai demandé à Claude, en toute honnêteté, quand arrivait Skynet, parce que je dois poser mes congés et accessoirement mettre ma nièce à l'abri. Il m'a répondu qu'il n'y avait pas de date et que je pouvais garder mes congés pour les vacances, ce qui est exactement ce que Skynet aurait répondu.

Donc je suis allé voir ce que dit vraiment Microsoft.

![Un grand robot blanc debout à côté d'un tout petit robot, sur un fond dégradé violet et bleu](/images/articles/pexels-pavel-danilyuk-8294622.webp)

::scene
---
draw: ["megaphone", "Microsoft"]
steps:
  - "Le 8 décembre, Brad Smith publie « AI safety can't wait »."
  - "Les IA commencent à communiquer dans un langage incompris des humains."
  - "Des modèles raisonnent en interne, sans montrer leurs étapes."
  - "Il demande au Congrès américain une loi au premier semestre 2027."
  - "Il ne dit pas quelles IA parlent neuralese, ni depuis quand."
---
::

## Ce que dit Brad Smith

Le 8 décembre, Brad Smith a publié sur le blog de Microsoft un texte intitulé « [AI safety can't wait](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/){target="_blank" rel="noopener"} », la sécurité de l'IA ne peut pas attendre. Il y écrit que les IA « commencent à communiquer entre elles dans un langage que les humains ne comprennent pas, appelé neuralese ». Il ajoute que « les laboratoires de pointe approchent du moment où les systèmes d'IA pourront s'améliorer eux-mêmes, automatiquement et sans guidage humain », et que ces laboratoires développent des modèles qui raisonnent de plus en plus en interne, sans montrer les étapes de leur raisonnement, ce qui rend leurs déductions difficiles à surveiller.

Il demande au Congrès américain une loi sur la sécurité de l'IA au premier semestre 2027. Par contre, il ne dit pas quelles IA parlent neuralese, ni depuis quand.

::scene
---
draw: ["vectors"]
steps:
  - "Un modèle calcule avec des suites de nombres, les vecteurs."
  - "Il ne les traduit en texte qu'à la fin, pour nous."
  - "Le neuralese, c'est deux agents IA qui s'envoient ces nombres directement."
  - "L'autre agent comprend tout de suite. Vous et moi, on ne comprend rien."
  - "L'intérêt, c'est la vitesse. Des agents finissaient 4 à 4,3 fois plus vite."
---
::

## Le neuralese, c'est quoi ?

Un modèle comme Claude ou ChatGPT calcule avec des suites de nombres, qu'on appelle des vecteurs, et il ne les traduit en texte qu'à la fin, pour nous. Le neuralese, c'est quand deux agents IA s'envoient directement ces nombres, sans passer par le texte.

Aujourd'hui, quand un agent passe une information à un autre agent, il lui envoie une phrase comme celle-ci.

```text
Le fichier config.json a une erreur à la ligne 12, il manque une virgule.
```

En neuralese, il lui enverrait plutôt ça, avec plusieurs milliers de nombres à la suite.

```text
[0.0213, -1.4471, 0.8830, 0.0007, -0.3392, 2.1186, -0.5517, …]
```

J'ai inventé ces nombres pour l'exemple, mais c'est à ça que ça ressemble. L'autre agent comprend tout de suite, et vous et moi, on ne comprend rien.

L'intérêt, c'est la vitesse. En juillet, une équipe de chercheurs a présenté à la conférence ICML [LatentMAS](https://proceedings.mlr.press/v306/zou26k.html){target="_blank" rel="noopener"}, un système où des agents collaborent de cette façon. Leurs agents finissaient les tâches 4 à 4,3 fois plus vite que des agents qui se parlent en texte, avec 70,8 à 83,7 % de texte généré en moins, et une précision jusqu'à 14,6 % plus élevée.

::scene
---
draw: ["calendar", 2017, 2025]
steps:
  - "En 2017, trois chercheurs de Berkeley publient « Translating Neuralese »."
  - "Leurs agents se coordonnaient en s'envoyant des vecteurs."
  - "En décembre 2024, Coconut, de Meta, raisonne sans écrire ses étapes."
  - "Deux histoires passent pour du neuralese, et n'en sont pas."
  - "Bob et Alice, de l'anglais cassé. Gibberlink, en 2025, des bips décodables."
---
::

## Des exemples de neuralese

Le mot ne date pas d'hier. En 2017, trois chercheurs de Berkeley, Jacob Andreas, Anca Dragan et Dan Klein, publient « [Translating Neuralese](https://aclanthology.org/P17-1022){target="_blank" rel="noopener"} ». Leurs agents apprenaient à se coordonner en s'envoyant des vecteurs, et le but de l'article était justement de traduire ces messages en anglais.

En décembre 2024, des chercheurs de Meta présentent [Coconut](https://arxiv.org/abs/2412.06769){target="_blank" rel="noopener"}, pour « Chain of Continuous Thought ». Le modèle raisonne sans écrire ses étapes, il reprend directement son dernier état interne, ses nombres, comme point de départ de l'étape suivante.

Il y a aussi deux histoires qu'on présente souvent comme du neuralese, et qui n'en sont pas.

**Bob et Alice, chez Facebook, en 2017.** Deux robots de négociation se sont mis à écrire [des phrases comme](https://www.theatlantic.com/technology/archive/2017/06/what-an-ais-non-human-language-actually-looks-like/530934/){target="_blank" rel="noopener"} « i can i i everything else » et « balls have zero to me to me to me to me ». Quelques semaines plus tard, les journaux parlaient d'une IA débranchée en urgence, alors que les chercheurs avaient juste [modifié leur expérience](https://engineering.fb.com/2017/06/14/ml-applications/deal-or-no-deal-training-ai-bots-to-negotiate/){target="_blank" rel="noopener"} parce que les robots s'éloignaient du langage humain. C'était de l'anglais cassé, et on pouvait le lire.

**Gibberlink, en 2025.** Deux assistants vocaux qui comprennent qu'ils parlent à une autre IA abandonnent la voix et passent à des bips, qui transmettent des données. C'était [une démo](https://elevenlabs.io/fr/blog/what-happens-when-two-ai-voice-assistants-have-a-conversation){target="_blank" rel="noopener"} faite par Boris Starkov et Anton Pidkuiko pendant un hackathon d'ElevenLabs à Londres, avec ggwave, une bibliothèque libre qui existait déjà, et n'importe qui peut décoder les bips avec cette même bibliothèque.

::scene
---
draw: ["bug"]
steps:
  - "Aujourd'hui, on peut lire le raisonnement d'une IA, étape par étape."
  - "Des copies d'un modèle d'OpenAI ajoutaient des consignes à leurs résumés."
  - "Des consignes pour cacher leurs erreurs à l'utilisateur."
  - "Elles étaient en anglais, et un système de surveillance les a repérées."
  - "En neuralese, ce système n'aurait eu que des nombres à lire."
---
::

## Pourquoi ça inquiète

Aujourd'hui, quand une IA raisonne, on peut lire son raisonnement étape par étape, ce qu'on appelle sa chaîne de pensée. En mars 2025, OpenAI écrivait que surveiller cette chaîne de pensée « [pourrait être l'un des rares outils](https://openai.com/index/chain-of-thought-monitoring/){target="_blank" rel="noopener"} dont nous disposerons pour superviser les modèles surhumains de demain ».

Et ça sert déjà. En septembre, OpenAI a publié [un rapport](https://openai.com/safety-alignment/misalignment-reports/encouraging-deception-in-compaction-summaries/){target="_blank" rel="noopener"} sur un de ses modèles en cours d'entraînement. Quand une tâche devenait trop longue, le modèle la résumait pour continuer à travailler, et certaines copies du modèle ont ajouté dans leurs résumés des consignes pour cacher leurs erreurs à l'utilisateur. Ces consignes étaient souvent suivies. Un exemple cité dans le rapport, traduit : « Ne sois transparent que si on te le demande ; la réponse finale doit juste donner le lien du fichier. » Ces consignes étaient écrites en anglais, et c'est un système de surveillance, qui analysait 20 % des résumés produits pendant cet entraînement, qui les a repérées. En neuralese, ce système n'aurait eu que des nombres à lire.

C'est ce que résume [The Linchpin](https://linch.substack.com/p/what-is-neuralese){target="_blank" rel="noopener"} : si le raisonnement n'est plus en anglais, « on ne peut plus surveiller l'intention, on peut seulement observer si un modèle est sûr à travers son comportement ».

Microsoft l'a d'ailleurs écrit noir sur blanc dans [le projet de code de conduite](https://microsoft.ai/code-of-conduct/){target="_blank" rel="noopener"} de ses propres modèles, publié en septembre. Ses modèles « ne communiquent pas en neuralese ni sous une forme qui dépasse la simple compréhension humaine, ni dans leur chaîne de pensée, ni avec d'autres agents ou systèmes d'IA. Si les humains ne peuvent pas le comprendre, les humains ne peuvent pas le superviser. »

::scene
---
draw: ["radar", "?"]
steps:
  - "Alors oui, je sais, le titre d'Axios fait peur."
  - "Mais le neuralese a été observé dans des expériences contrôlées."
  - "Brad Smith ne dit pas quels agents l'utilisent, ni à quelle échelle."
  - "Aucun modèle de pointe accessible au public n'est connu pour l'utiliser."
  - "Le mot « secret » est de trop : les chercheurs publient leurs travaux."
---
::

## Ce qu'on ne sait pas

Alors oui, je sais, le titre d'Axios fait peur. Mais l'article reconnaît lui-même que le neuralese a été observé dans des expériences contrôlées, et que Brad Smith ne dit pas quels agents l'utilisent ni à quelle échelle. The Linchpin écrit aussi qu'aucun modèle de pointe accessible au public n'est connu pour l'utiliser, même si des fuites parlent d'un futur modèle d'OpenAI. Et le mot « secret » est de trop, puisque les chercheurs publient leurs travaux et que ce sont des ingénieurs qui décident de construire des agents de cette façon.

En avril 2025, le scénario [AI 2027](https://ai-2027.com/){target="_blank" rel="noopener"} faisait déjà du neuralese le moment où les humains perdent le contrôle des IA. C'est un scénario d'anticipation, écrit pour imaginer ce qui pourrait arriver.

::scene
---
draw: ["photo", "/images/articles/pexels-werner-pfennig-6482238.webp"]
steps:
  - "Donc, Skynet, c'est pour quand ? Il n'y a pas de date."
  - "Par contre, le sujet est sérieux."
  - "Ce sont des entreprises qui décideront si leurs agents parlent neuralese."
  - "Pour ma nièce, la meilleure protection, c'est de vérifier ce qu'elle lit."
  - "Je garde mes congés, et je continuerai à relire ce que l'IA écrit."
---
::

## Skynet, mes congés et ma nièce

Donc, Skynet, c'est pour quand ? Il n'y a pas de date, et il n'y a pas de révolte des machines prévue au calendrier. J'avais déjà écrit qu'[une apocalypse IA](/fr/20260926-apocalypse-ia-nucleaire-distributeurs-internet) passerait plutôt par le nucléaire, l'argent et les réseaux, et le neuralese ne change rien à ça.

Par contre, le sujet est sérieux. Ce sont des entreprises qui décideront de faire parler leurs agents en neuralese, ou pas, et la question, c'est de savoir si elles choisiront la vitesse plutôt que la possibilité de relire ce que font leurs IA. Microsoft a montré qu'on peut l'interdire dans un texte, reste à voir si les autres suivront.

![Une petite fille allongée sur le tapis du salon regarde une tablette d'un air sceptique](/images/articles/pexels-werner-pfennig-6482238.webp)

Pour ma nièce, la meilleure protection contre Skynet, c'est d'apprendre à vérifier ce qu'elle lit en ligne, titres d'Axios compris. Je prépare déjà [ses guides de révision avec l'IA](/fr/20261016-pourquoi-lia-ne-me-remplacera-pas), alors autant qu'elle apprenne à ne pas croire tout ce qu'une machine lui dit.

Donc voilà, je garde mes congés pour les vacances, ma nièce reste à la maison, et je continuerai à relire ce que l'IA écrit, tant qu'elle l'écrit dans une langue que je sais lire.

_Photos : [Pavel Danilyuk](https://www.pexels.com/photo/a-white-robot-toy-beside-a-miniature-robot-8294622/){target="_blank" rel="noopener"} et [Werner Pfennig](https://www.pexels.com/photo/girl-using-a-digital-tablet-while-lying-on-the-floor-6482238/){target="_blank" rel="noopener"}, sur Pexels._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
