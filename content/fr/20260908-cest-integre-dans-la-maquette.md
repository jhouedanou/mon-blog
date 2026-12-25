---
title: "Vérifier un handoff : c'est intégré ? Non."
draft: true
createdAt: "2026-09-08T20:17:00Z"
image: "/images/articles/maquette-integree-non.webp"
description: "Vérifier un handoff avec grep : deux écrans « intégrés » sur quatre l'étaient vraiment. Et cinq pièges de projet web que je gère autrement."
searchIntent: "Comment vérifier un livrable de handoff annoncé comme terminé, et comment éviter les pièges classiques d'un projet web : lots de retours, contenus non finalisés, validation sans délai, accès DNS refusé, secrets partagés dans un Drive."
tags: ["gestion de projet", "développement", "handoff", "méthode", "opinion"]
---

::scene
---
draw: ["chat", "huit manques", "c'est intégré"]
steps:
  - "Je récupère un dossier de handoff, j'ai neuf jours pour livrer."
  - "Après une première lecture, je liste huit manques."
  - "Deux jours plus tard, on m'annonce quatre points corrigés."
  - "La maquette intégrerait le bandeau cookies et le consentement."
  - "Parfait, me dis-je. Sauf que non."
---
::

Il y a des phrases qui devraient nous faire tendre l'oreille, comme « Fais-moi confiance », « ça prend deux minutes », ou « on peut faire un call pour en parler ? ». Depuis la semaine dernière, j'ai ajouté « c'est intégré » à ma liste. Un livrable de handoff annoncé comme terminé, ça se vérifie.

Je récupère un dossier de handoff pour un projet client, avec cahier des charges, matrice de scoring, maquettes HTML, design system, kit graphique et plan de tracking. Le pack a l'air sérieux, il a même une table des matières, et j'ai neuf jours pour livrer.

Après une première lecture, je liste huit manques. La réponse arrive deux jours plus tard, sur un ton de mission accomplie : quatre points corrigés, la maquette intègre désormais la politique de confidentialité, les mentions légales, le bandeau cookies et le consentement dans les formulaires.

Parfait, me dis-je. Sauf que non.

::scene
---
draw: ["terminal", "grep -n -i -E \"cookie\" *.dc.html"]
steps:
  - "Avant d'ouvrir un éditeur, j'ouvre un terminal."
  - "Un grep sur les maquettes, puis une deuxième passe, plus large."
  - "Les deux pages légales sont en pied de page, et rien d'autre."
  - "Aucun bandeau cookies ni aucune case de consentement."
  - "Deux points sur quatre. Je renvoie le constat avec les numéros de ligne."
---
::

## Vérifier un livrable de handoff en trente secondes

Avant d'ouvrir un éditeur, j'ouvre un terminal. C'est une habitude que j'ai prise avec le temps.

```bash
grep -n -i -E "confidentialit|mentions l|cookie|consentement|RGPD" *.dc.html
```

Dix lignes remontent, avec « Politique de confidentialité » et « Mentions légales » en pied de page, sur trois planches, et rien d'autre.

Je fais une deuxième passe, plus large, au cas où le bandeau cookies se serait caché sous un autre nom :

```bash
grep -n -i -o -E ".{0,90}(cookie|consent|données personnelles|j'accepte).{0,90}" *.dc.html
```

Un seul résultat, et c'est un interrupteur d'administration : « Autoriser l'export de données personnelles ». Il n'y a aucun bandeau cookies ni aucune case de consentement, et le mot « cookie » n'apparaît nulle part dans les [fichiers de maquette](/fr/20260519-comment-installer-adobe-xd-en-2026).

Deux points sur quatre, donc. J'ai renvoyé le constat avec les numéros de ligne et les noms de planches. C'est fou comme un numéro de ligne coupe court aux débats, parce qu'on ne peut pas faire un call pour en parler avec `grep`.

::scene
---
draw: ["clock"]
steps:
  - "Deux écrans manquants, ça se rattrape en une journée, peut-être deux."
  - "Avant, quand on me disait « c'est fait », j'intégrais."
  - "Maintenant j'ouvre les fichiers, à chaque annonce."
  - "Ce temps-là, personne ne l'a chiffré."
  - "Une seule annonce non vérifiée m'a coûté la confiance."
---
::

## Le coût d'une annonce non vérifiée

Deux écrans manquants, ça se rattrape en une journée, peut-être deux. Ce qui coûte, c'est ce qui change après.

Avant, quand on me disait « c'est fait », j'intégrais. Maintenant j'ouvre les fichiers, à chaque annonce, même quand on me dit « c'est vraiment fait cette fois ». Ce temps-là, personne ne l'a chiffré, il n'apparaît dans aucun planning, aucun devis, aucune ligne Excel, et il est désormais permanent sur ce projet.

Une seule annonce non vérifiée m'a coûté la confiance, bien plus que les deux écrans, et la confiance fait gagner un temps qu'on ne remplace par rien.

::scene
---
draw: ["layers", "lots de retours", "contenus", "validation", "zone DNS", "secret"]
steps:
  - "Des lots de retours, c'est refaire l'intégration trois fois."
  - "Contenus non finalisés. J'envoie le fichier vide avec la demande."
  - "Validation sans délai. Demandez quarante-huit heures ouvrées."
  - "Pas d'accès DNS. Proposez une délégation NS du seul sous-domaine."
  - "Un jeton d'API posé dans le Drive partagé est compromis."
---
::

## Cinq pièges de projet web servis en une semaine

Ils ne sont pas propres à mon client, je les ai croisés partout. Vous les reconnaîtrez sûrement.

### 1. « Pour éviter les allers-retours, je te fais des lots de retour. »

L'intention est bonne, mais le résultat est l'inverse. Un lot fonctionne quand les éléments sont indépendants. Ici, les écrans de consentement touchent les mêmes formulaires et les mêmes pages que le reste, donc les livrer en trois fois, c'est refaire l'intégration trois fois.

Plutôt que de refuser, il vaut mieux reformuler en dépendances, en disant ce qui bloque quoi et ce qui peut avancer en parallèle. Un lot d'éléments indépendants, oui, mais un lot de prérequis, non.

### 2. « Les contenus ne sont pas finalisés. »

C'est la réponse classique quand on demande une arborescence, et elle est de bonne foi, parce que votre interlocuteur entend « contenu » alors que vous demandiez « structure ».

Le problème vient de la demande. « La liste des chapitres et les notions abordées » se lit comme une commande de contenu rédactionnel, donc comme trois semaines de travail, donc comme « on verra ». Il vaut mieux nommer l'objet exact qu'on veut recevoir : un tableau, une ligne par chapitre, avec les colonnes listées et une ligne d'exemple remplie, provisoire accepté. Là, il n'y a plus d'interprétation possible.

Depuis, j'envoie le fichier vide avec la demande. Ça a divisé mes allers-retours par trois.

### 3. « Aucun délai de validation n'est imposé à ce stade. »

Celui-là est vicieux, parce qu'il ressemble à de la souplesse. En réalité, votre livraison a une date, mais la validation de votre livraison n'en a pas. Si la recette fonctionnelle traîne cinq jours, ces cinq jours sortent de votre temps de correction, et c'est vous qui ratez l'échéance.

Demandez une fenêtre. Quarante-huit heures ouvrées à compter de la livraison, c'est raisonnable, et personne ne peut le refuser sans s'expliquer.

### 4. « Aucun accès à notre zone DNS ne peut être communiqué. »

C'est classique et souvent légitime, parce que le client ne veut pas ouvrir sa zone à un prestataire, et il a raison.

Sauf que sans accès, chaque enregistrement devient un ticket. Entre la validation du sous-domaine, le certificat TLS, SPF, DKIM et DMARC, on en a facilement une dizaine, chacun avec un aller-retour et une attente. Ça peut prendre une semaine sur un projet qui en compte deux.

La solution, c'est une délégation NS du seul sous-domaine, qui tient en une ligne dans leur zone. Ils gardent la maîtrise complète du domaine principal, ne donnent aucun accès, et peuvent révoquer la délégation quand ils veulent. Vous, vous gérez les enregistrements du sous-domaine sans demander la permission à chaque fois. C'est exactement leur exigence de contrôle, satisfaite autrement. Proposez-la avant d'accepter le mode ticket, dans la moitié des cas ça passe.

### 5. Le secret posé dans le Drive partagé

Dans le pack consolidé, on m'annonce que le jeton de l'API Conversions a été « renseigné dans le dossier de handoff ». Il a donc été posé dans un document Drive partagé avec une dizaine de personnes, dont le lien circule par mail depuis deux semaines.

Un jeton d'API n'est pas une donnée de projet. Il ne se transmet pas dans un livrable, il ne se stocke pas à côté du cahier des charges, et une fois qu'il y est passé, il est à considérer comme compromis. Demandez sa régénération et un canal séparé, sans drame, mais par écrit.

::scene
---
draw: ["swap", "analyse", "dates"]
steps:
  - "J'ai longtemps répondu par de l'analyse. Personne ne lisait mes mails."
  - "En retour, « on peut faire un call pour en parler ? »."
  - "Ce qui marche, ce sont des dépendances et des dates."
  - "Ce qui est bloqué et par quoi, ce qui est reçu et quand."
  - "Tout par écrit, dans un canal visible par tout le monde."
---
::

## Des dépendances et des dates

Sur ce genre de dossier, j'ai longtemps répondu par de l'analyse, avec des mails argumentés, précis, avec des titres, des puces et des annexes, qui expliquaient pourquoi telle chose bloquait telle autre. Personne ne les lisait. En retour, j'avais droit au grand classique : « Je ne vois pas trop, on peut faire un call pour en parler ? ». J'ai déjà consacré [un article entier à cette réunion « pour en parler »](/fr/20260326-lareunionpourenparler), qui ressemble à « c'est intégré », puisque dans les deux cas on préfère l'oral parce qu'à l'écrit, on peut vérifier.

Ce qui marche, ce sont des dépendances et des dates, et c'est plus court et moins fatigant.

- Ce qui est bloqué, et par quoi exactement.
- Ce qui est reçu, et quand.
- Le décompte démarre à réception, pas à l'annonce.

Ça se lit comme un fait et non comme un reproche, donc ça ne se discute pas.

Et surtout, tout par écrit, dans un canal visible par tout le monde, sans [message privé sur WhatsApp](/fr/20261028-whatsapp-nest-pas-un-moyen-de-communication-professionnel) ni ailleurs sur les sujets qui engagent une date, parce que le jour où l'échéance saute, la seule chose qui vous protège, c'est un historique daté que personne ne peut réécrire.

::scene
---
draw: ["checklist", "vérifier", "gabarit vide", "fenêtre chiffrée", "dépendances, dates"]
steps:
  - "Je vérifie chaque annonce dans les fichiers avant d'intégrer."
  - "J'envoie le gabarit vide avec la demande."
  - "Je demande une fenêtre de validation chiffrée."
  - "Je réponds en dépendances et en dates, jamais en call."
  - "Un livrable annoncé n'est pas un livrable reçu."
---
::

## Ce que je fais maintenant, systématiquement

1. Je vérifie chaque annonce dans les fichiers avant d'intégrer. Trente secondes.
2. J'envoie le gabarit vide avec la demande, au lieu de décrire ce que je veux.
3. Je demande une fenêtre de validation chiffrée.
4. Je propose la délégation de sous-domaine avant d'accepter le mode ticket.
5. Je réponds en dépendances et en dates, jamais en analyse, et jamais en call.

Je fais tout ça parce que j'ai compris qu'un livrable annoncé n'est pas un livrable reçu. Vérifiez, ça prend trente secondes.

---
*Photo : [Ketut Subiyanto](https://www.pexels.com/photo/4584385/), Pexels.*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
