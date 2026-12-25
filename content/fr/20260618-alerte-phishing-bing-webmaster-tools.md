---
title: "Faux Bing Webmaster Tools en tête de Google"
image: "/images/hazars.jpg"
createdAt: "2026-06-18"
updatedAt: "2026-10-08T12:00:00Z"
description: "Un faux Bing Webmaster Tools, en lien sponsorisé en tête de Google, vole les identifiants Microsoft et Google des webmasters. Comment le repérer et réagir."
searchIntent: "Comment reconnaître une fausse page Bing Webmaster Tools avant de communiquer ses identifiants Google ou Microsoft."
tags: [sécurité, seo, phishing, alerte]
---

::scene
---
draw: ["search", "bing webmaster tools", "Lien sponsorisé"]
steps:
  - "D'habitude, sur ce blog, je plaisante, mais pas cette fois."
  - "Ce matin, j'ai cherché « bing webmaster tools » sur Google."
  - "Le premier résultat est un lien sponsorisé."
  - "Il n'appartient pas à Microsoft."
  - "C'est une page de phishing, et elle est bien faite."
---
::

D'habitude, sur ce blog, je plaisante, mais pas cette fois, parce qu'un faux Bing Webmaster Tools s'affiche en tête de Google.

Ce matin, j'ai cherché « bing webmaster tools » sur Google. C'est une requête que je fais souvent pour le travail de mes clients. Le premier résultat, un lien sponsorisé placé au-dessus de tous les résultats organiques, n'appartient pas à Microsoft.

C'est une page de phishing, et elle est bien faite.

::scene
---
draw: ["photo", "/images/hazars.jpg"]
steps:
  - "L'adresse, camp.recettee.com, n'a aucun rapport avec Microsoft."
  - "Pourtant, la page copie fidèlement celle de Bing Webmaster Tools."
  - "Le piège, ce sont deux boutons de connexion, Microsoft et Google."
  - "Le vrai site accepte aussi Google, ces boutons ne prouvent rien."
  - "Quel que soit le bouton, les identifiants vont à l'attaquant."
---
::

## Ce que révèle la fausse page Bing Webmaster Tools

L'adresse est `camp.recettee.com`, sans aucun rapport avec Microsoft ni avec Bing. Pourtant, la page copie fidèlement la landing page officielle de Bing Webmaster Tools : logo Microsoft Bing, accroche « Want more users for your site? », promesse d'outils SEO/GEO gratuits, bandeau « 500 $ de crédit pub ».

Le piège vient ensuite, avec une fenêtre « Please sign in — Choose an account convenient to you » et deux options de connexion :

- Microsoft
- Google

Le vrai Bing Webmaster Tools propose lui aussi une connexion avec un compte Google, et ce depuis 2018 ([Search Engine Journal](https://www.searchenginejournal.com/bing-webmaster-tools-now-social-login-option/236569/)). Ces deux boutons ne prouvent donc rien à eux seuls, et c'est justement ce qui rend la copie crédible. Ici, ils servent à toucher plus de victimes. Quel que soit le bouton choisi, l'internaute transmet ses identifiants à l'attaquant.

Je vous aurais volontiers mis une vidéo, mais j'ai perdu le référencement de mon ancien blog après en avoir publié une similaire. Vous devrez vous contenter d'une capture d'écran.

![Capture d'écran de la fausse page Bing Webmaster Tools](/images/hazars.jpg)

::scene
---
draw: ["hook", "Un seul compte"]
steps:
  - "Ce phishing vise les professionnels du web."
  - "Leur compte donne la main sur l'indexation et sur Google Ads."
  - "Un seul compte compromis suffit à désindexer un site."
  - "Avec plusieurs sites clients, tous sont exposés d'un coup."
  - "Le plus inquiétant, l'attaquant a payé Google Ads pour passer en tête."
---
::

## Pourquoi cette attaque est particulièrement dangereuse

Ce phishing vise les professionnels du web : webmasters, consultants SEO, agences qui gèrent des sites pour des clients.

Dans ce métier, un compte Google ou Microsoft donne la main sur :

- Search Console et Bing Webmaster Tools, donc l'indexation de tous les sites gérés ;
- Google Ads, et par extension un moyen de paiement actif ;
- Analytics et Tag Manager ;
- souvent, l'accès au registrar du domaine, à l'hébergement et à la messagerie associée.

La compromission d'un seul de ces comptes suffit à désindexer un site, détourner son trafic, épuiser un budget publicitaire ou, au pire, prendre le contrôle complet de la présence en ligne d'une organisation. Pour un professionnel qui administre plusieurs sites clients, tous ses clients sont exposés d'un coup.

Le plus inquiétant, c'est que l'attaquant a payé Google Ads pour passer devant le site officiel de Microsoft. C'est le principe du *malvertising* : acheter un mot-clé pour occuper la première position, en pariant que la plupart des internautes cliquent sur le premier lien sans vérifier l'URL.

::scene
---
draw: ["browser", "bing.com/webmasters"]
steps:
  - "Vérifiez systématiquement l'URL."
  - "L'adresse officielle est bing.com/webmasters."
  - "Si le domaine n'est ni microsoft.com ni bing.com, fermez l'onglet."
  - "Ne vous fiez pas aux boutons, seul le domaine fait foi."
  - "Jamais de connexion via un résultat sponsorisé, passez par un favori."
---
::

## Comment repérer un faux Bing Webmaster Tools

- **Vérifier systématiquement l'URL.** L'adresse officielle est `bing.com/webmasters`. Si le domaine n'est ni `microsoft.com` ni `bing.com`, fermez l'onglet. `camp.recettee.com` n'a jamais hébergé un service Microsoft.
- **Ne pas se fier aux boutons de connexion.** Bing Webmaster Tools accepte réellement les comptes Microsoft, Google et Facebook, donc une page de phishing peut afficher exactement les mêmes options. Seul le domaine dans la barre d'adresse fait foi.
- **Ne jamais s'authentifier via un résultat sponsorisé.** Pour tout service qui demande un mot de passe (Search Console, Bing, banque, hébergeur), saisissez l'adresse à la main ou passez par un favori que vous avez enregistré vous-même. Ignorez les annonces. Même réflexe pour les e-mails : j'ai décortiqué un [faux mail de renouvellement Zoho à 358,25 $](/fr/20260831-faux-mail-renouvellement-zoho-358-dollars) qui utilise les mêmes procédés.

::scene
---
draw: ["checklist", "Mot de passe", "MFA", "Sessions actives", "Accès et dépenses"]
steps:
  - "Changez immédiatement le mot de passe Microsoft ou Google."
  - "Activez l'authentification à deux facteurs (MFA)."
  - "Révoquez les sessions actives, contrôlez les applications."
  - "Vérifiez Search Console, Bing Webmaster Tools et Google Ads."
  - "Signalez l'annonce à Google, et le site comme hameçonnage."
---
::

## Que faire après avoir saisi ses identifiants

Si les identifiants ont déjà été saisis, agissez sans attendre :

- Changez immédiatement le mot de passe Microsoft et/ou Google ;
- Activez l'authentification à deux facteurs (MFA) si ce n'est pas déjà fait. C'est la mesure qui protège même après une fuite de mot de passe ;
- Révoquez les sessions actives et contrôlez les applications connectées au compte ;
- Vérifiez dans Search Console, Bing Webmaster Tools et Google Ads qu'il n'y a aucun accès, site ou dépense non reconnus ;
- Si un site WordPress que vous gérez a changé dans votre dos, [cherchez dans les logs par où le pirate est entré](/fr/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre) ;
- Signalez l'annonce à Google et reportez le site comme tentative d'hameçonnage.

::scene
---
draw: ["lock", "open"]
steps:
  - "Nous passons nos journées à durcir des serveurs."
  - "Et un clic sur un résultat sponsorisé suffit à tout compromettre."
  - "Vérifiez vos onglets, alertez vos collègues."
  - "Prenez l'habitude de contrôler l'URL avant de cliquer."
---
::

## Avant de cliquer

Nous passons nos journées à durcir des serveurs, [corriger des failles PHP](/fr/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge) et sécuriser des configurations, et il suffit pourtant d'un clic sur un résultat sponsorisé, un matin, avant le café, pour tout compromettre.

Vérifiez vos onglets, alertez vos collègues, et prenez l'habitude de contrôler l'URL avant de cliquer.

*Mise à jour du 8 octobre 2026 : correction d'une erreur de ma part. Le vrai Bing Webmaster Tools accepte bien la connexion avec un compte Google ([Search Engine Journal](https://www.searchenginejournal.com/bing-webmaster-tools-now-social-login-option/236569/)) ; la présence de ce bouton n'est donc pas un signe de phishing en soi. Le domaine reste le seul indice fiable.*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
