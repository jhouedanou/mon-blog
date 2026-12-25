---
title: "Faux mail Zoho à 358,25 $ : n'appelez pas"
createdAt: "2026-08-31"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/zoho.webp"
description: "Faux mail Zoho : un renouvellement Backstage à 358,25 $, ni lien ni pièce jointe, juste un numéro à appeler. Comment marche l'arnaque, et que faire."
searchIntent: "Comment reconnaître un faux mail de renouvellement Zoho avec un numéro de téléphone, et que faire si on a déjà appelé."
tags: [sécurité, phishing, alerte]
---

::scene
---
draw: ["mail", "358,25 $"]
steps:
  - "Ce matin, un mail confirme un paiement de 358,25 dollars."
  - "Renouvellement traité, merci d'avoir choisi Zoho Backstage."
  - "Je n'ai jamais rien acheté chez Zoho, c'est donc un faux mail."
  - "Le premier réflexe est de chercher le bouton pour annuler."
  - "C'est exactement ce que les auteurs de ce mail attendent."
---
::

Ce matin, en ouvrant ma boîte mail, je tombe sur une confirmation de paiement : 358,25 dollars, renouvellement traité avec succès, transaction finalisée, merci d'avoir choisi Zoho Backstage.

Le problème, c'est que je n'ai jamais rien acheté chez Zoho Backstage, et que c'est donc un faux mail Zoho. Je n'ai pas de compte Zoho, je n'ai jamais organisé d'événement, et je n'ai jamais payé 358 dollars pour quoi que ce soit. Pourtant, le mail est là, avec un ton officiel et un logo qui a l'air authentique.

Le premier réflexe, celui que nous avons tous, est de chercher le bouton pour annuler. C'est exactement ce que les auteurs de ce mail attendent.

Le second réflexe, heureusement, a été de me souvenir que je n'ai pas l'habitude de laisser traîner des montants pareils sur mes cartes prépayées. Ça aide à rester calme.

::scene
---
draw: ["phone", "sans lien", "un numéro"]
steps:
  - "Ce mail n'a rien à cliquer, rien à télécharger."
  - "Juste un numéro de téléphone, glissé au milieu du texte."
  - "Les filtres anti-phishing analysent les liens et les domaines."
  - "Un numéro ne déclenche aucune alarme."
  - "C'est le refund scam, ou vishing. L'attaque se passe pendant l'appel."
---
::

## Ce qui rend ce faux mail Zoho différent

On répète les mêmes conseils depuis dix ans : ne cliquez pas sur les liens, ne téléchargez pas les pièces jointes, vérifiez l'adresse avant de vous connecter (c'était tout l'enjeu de la [fausse page Bing Webmaster Tools en tête de Google](/fr/20260618-alerte-phishing-bing-webmaster-tools)). Sauf que ce mail-là ne demande rien de tout ça. Il n'y a rien à cliquer, rien à télécharger, aucun formulaire de connexion. Le seul appel à l'action tient dans une ligne discrète, glissée au milieu du texte :

> Refund help is available through +1 (812) 552-8528 when a transaction appears without your consent

C'est un simple numéro de téléphone, et c'est justement pour cela que le message passe, parce que les filtres anti-phishing analysent les liens et les domaines, et qu'un numéro placé au milieu d'un bloc de texte ne déclenche aucune alarme, ni chez Gmail, ni chez vous.

Cette technique porte un nom, le refund scam, ou vishing (voice phishing). Le mail n'est qu'un prétexte pour vous faire décrocher votre téléphone, et l'attaque se passe pendant l'appel.

::scene
---
draw: ["flow", "remboursement", "AnyDesk", "virement"]
steps:
  - "Quelqu'un de très aimable propose de vous rembourser."
  - "Il faut d'abord installer un outil d'assistance à distance, AnyDesk."
  - "Il « se trompe » de montant, 3 580 $ au lieu de 358 $."
  - "Il panique et vous supplie de renvoyer la différence."
  - "Rien n'a été viré. Vous, vous envoyez un vrai virement."
---
::

## Ce qui se passe si vous appelez

Le scénario est rodé et il ne varie presque jamais.

1. Quelqu'un de très aimable décroche, confirme le débit, s'excuse et propose de vous rembourser immédiatement.
2. Pour « traiter le remboursement », il faut installer un petit outil d'assistance à distance, AnyDesk, TeamViewer ou UltraViewer. C'est standard, monsieur, c'est notre procédure.
3. Il vous fait ouvrir votre compte bancaire à l'écran, puis « se trompe » en tapant le montant : au lieu de 358 $, il vous aurait viré 3 580 $. Il panique et vous supplie de renvoyer la différence.
4. En réalité, rien n'a été viré. L'écran a été manipulé, ou l'argent provient d'un compte volé. Vous, en revanche, envoyez un vrai virement depuis un vrai compte, vers un compte qui aura disparu dans l'heure.

Et pendant tout ce temps, cette personne a la main sur votre machine.

::scene
---
draw: ["checklist", "numéro américain", "montant précis", "contenu incohérent", "jamais utilisé", "expéditeur réel", "rien sur le compte"]
steps:
  - "Un numéro américain à rappeler. Ce signal suffit à lui seul."
  - "Un montant précis, avec des centimes, parce que ça fait vrai."
  - "Deux messages mélangés, pour un service que vous n'avez jamais utilisé."
  - "Le nom affiche « Zoho Backstage », mais l'adresse réelle est différente."
  - "Ni numéro de facture ni nom du plan. Ils ne savent rien de vous."
---
::

## Les six signaux pour reconnaître un faux mail Zoho

1. Le numéro de téléphone américain. Aucun éditeur de logiciel sérieux ne met un numéro à rappeler dans un mail de facturation. Chez Zoho, Adobe ou Microsoft, le support passe par votre espace client, jamais par un numéro reçu dans un message non sollicité. Ce signal suffit à lui seul.

2. Le montant précis. 358,25 $, ni 350 ni 400, parce qu'un montant avec des centimes fait vrai. Il est calibré pour inquiéter tout en restant assez plausible pour qu'on ne se dise pas tout de suite « c'est impossible ».

3. L'incohérence du contenu. Le mail mélange une confirmation de paiement et une invitation à devenir Space Admin d'une marque. Ce sont deux messages complètement différents, que personne n'enverrait ensemble. On reconnaît des blocs copiés-collés depuis de vrais modèles.

4. Le service que vous n'avez jamais utilisé. Zoho Backstage est un outil de gestion d'événements. Si vous n'avez jamais organisé de conférence, vous n'avez rien à y renouveler. Les expéditeurs envoient ce mail à des millions d'adresses en sachant qu'une petite partie des destinataires aura un doute, et ce doute leur suffit.

5. L'expéditeur réel. Le nom affiché annonce « Zoho Backstage », mais l'adresse réelle est différente. Dans Gmail, cliquez sur la flèche à côté du nom, ou ouvrez Afficher l'original pour lire les en-têtes complets. Regardez le `Return-Path` et le résultat des vérifications SPF et DKIM. Si elles échouent, ou si le domaine n'est pas un domaine Zoho (`zoho.com`, `zohocorp.com` ou une déclinaison régionale comme `zoho.eu` ou `zoho.in`), le mail est un faux.

6. L'absence de tout élément de compte. Un vrai mail de facturation contient un numéro de facture, les quatre derniers chiffres de la carte, le nom du plan et la date d'échéance. Ici, il n'y a rien de tout cela, parce qu'ils ne savent rien de vous.

::scene
---
draw: ["feed", "Norton", "McAfee", "Geek Squad", "PayPal", "Zoho"]
steps:
  - "Les mêmes campagnes tournent depuis des années avec Norton ou PayPal."
  - "Des services que vous avez peut-être souscrits sans vous en souvenir."
  - "Elles exploitent l'envie, légitime, de récupérer son argent."
  - "Zoho entre dans la rotation parce que les PME l'utilisent beaucoup."
---
::

## Pourquoi Zoho, justement ?

Les mêmes campagnes tournent depuis des années avec Norton, McAfee, Geek Squad ou PayPal. Leur point commun, ce sont des services que vous avez peut-être souscrits sans vous en souvenir : un antivirus installé il y a trois ans, un compte créé pour un test, un abonnement d'équipe payé par un collègue.

Ces campagnes cherchent à vous convaincre que vous avez peut-être déjà payé, et elles exploitent l'envie, légitime, de récupérer son argent (l'[arnaque au faux Brad Pitt](/fr/20250115-l-histoire-danne), elle, misait sur les sentiments).

Zoho entre dans la rotation parce que la suite est très utilisée par les PME, y compris chez nous. Beaucoup d'entre nous ont un compte Zoho quelque part. Backstage, nettement moins, mais personne ne prend le temps de vérifier la différence en voyant 358 dollars partir.

::scene
---
draw: ["checklist", "ne pas appeler", "relevé bancaire", "taper zoho.com", "signaler", "prévenir l'équipe"]
steps:
  - "Ne pas appeler, jamais."
  - "Vérifier son relevé depuis l'application ou le site de sa banque."
  - "Si vous avez un compte Zoho, tapez vous-même zoho.com."
  - "Signaler le message à Zoho, puis le supprimer."
  - "Prévenir son équipe, ces mails arrivent aussi chez votre comptable."
---
::

## Que faire si vous recevez ce mail

- Ne pas appeler, jamais.
- Vérifier son relevé bancaire directement, depuis l'application ou le site de sa banque. S'il n'y a aucun débit, l'histoire s'arrête là.
- Si vous avez un vrai compte Zoho, tapez vous-même `zoho.com` dans la barre d'adresse et consultez vos factures depuis votre espace. Ne passez jamais par le mail.
- Signaler le message à `abuse@zohocorp.com`, [l'adresse indiquée par Zoho](https://help.zoho.com/portal/en/community/topic/phishing-alert-a-must-read-for-all-zoho-sign-users) pour le phishing, puis le supprimer.
- Prévenir son équipe, parce que ces mails arrivent aussi chez votre comptable, chez votre assistant, chez le collègue qui détient la carte bancaire de la boîte, et eux n'ont pas forcément le réflexe.

::scene
---
draw: ["wifi", "cut"]
steps:
  - "Ça arrive, et ce n'est pas dramatique si on réagit vite."
  - "Désinstallez le logiciel d'accès à distance, déconnectez la machine."
  - "Appelez votre banque pour faire surveiller le compte."
  - "Changez vos mots de passe depuis un autre appareil."
  - "Si un virement est parti, signalez-le à la banque dans l'heure."
---
::

## Si quelqu'un a déjà appelé

Ça arrive, et ce n'est pas dramatique à condition de réagir vite.

- Désinstallez immédiatement tout logiciel d'accès à distance installé pendant l'appel.
- Déconnectez la machine du réseau, puis faites-la analyser.
- Appelez votre banque pour signaler la tentative et faire surveiller le compte.
- Changez vos mots de passe depuis un autre appareil, jamais depuis celui qui a été partagé.
- Si un virement est parti, signalez-le à la banque dans l'heure. C'est la seule fenêtre où il reste une chance de le récupérer.

::scene
---
draw: ["hook", "un mail moche"]
steps:
  - "On sécurise des serveurs, on impose le MFA partout."
  - "L'attaque qui passe reste un mail moche, avec un numéro dedans."
  - "Tout tient à un montant bien choisi et à la panique."
  - "Un mail ne prouve jamais un débit, seule votre banque le prouve."
---
::

## La règle à retenir

On sécurise des serveurs, on impose le MFA partout, on fait des audits, on cherche [par où le pirate est entré dans un site WordPress](/fr/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre). Et l'attaque qui a le plus de chances de passer reste un mail moche, sans lien, avec un numéro de téléphone dedans. Tout tient à un montant bien choisi et au pari que la panique fera le reste.

Pour vous comme pour vos collègues, un mail ne prouve jamais un débit, seule votre banque le prouve.

*Mise à jour du 8 octobre 2026 : précision sur les domaines d'envoi légitimes de Zoho, qui ne se limitent pas à `zohocorp.com` (`zoho.com`, `zoho.eu`, `zoho.in`…), d'après [l'alerte phishing publiée par Zoho](https://help.zoho.com/portal/en/community/topic/phishing-alert-a-must-read-for-all-zoho-sign-users).*

---
[Jean-Luc Houédanou](https://houedanou.com) · le « service client » de Zoho Backstage ne m'a toujours pas rappelé 🙂
