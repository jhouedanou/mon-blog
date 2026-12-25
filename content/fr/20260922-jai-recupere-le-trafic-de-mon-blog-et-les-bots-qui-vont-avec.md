---
title: "Limite CPU Cloudflare Workers : bots bloqués"
createdAt: "2026-09-22T19:30:00Z"
image: "/images/articles/worker-cpu-depassements-septembre-2026.webp"
description: "Limite CPU Cloudflare Workers dépassée cent fois par jour : des scanners cherchaient un WordPress disparu. Diagnostic, règles WAF, puis plus de Worker du tout."
updatedAt: "2026-10-18T20:45:00Z"
searchIntent: "Pourquoi un site sur Cloudflare Workers dépasse-t-il la limite de 10 ms de CPU du plan gratuit, comment identifier les bots et scanners qui le provoquent, et comment les bloquer avec des règles WAF sans passer au plan payant ?"
tags: ["dev", "tutoriel", "sécurité", "cloudflare", "nuxt"]
---

::scene
---
draw: ["flow", "WordPress", "Nuxt", "Cloudflare"]
steps:
  - "Ce blog a longtemps tourné sous WordPress."
  - "Depuis, il est passé à Nuxt, puis chez Cloudflare."
  - "Des centaines d'anciennes adresses sont restées dans l'index de Google."
  - "J'ai fini par faire le ménage, et le trafic est revenu."
  - "Avec lui, des bots qui poussaient mon site au-delà de la limite CPU."
---
::

> **Mise à jour du 23 septembre.** Depuis la publication de ce billet, j'ai carrément supprimé le Worker : le site est maintenant servi comme de simples fichiers, et le problème de CPU est parti avec lui. Ce qui suit raconte la première parade, telle que je l'avais mise en place le 22 septembre. La suite est en fin d'article.

> **Correction du 18 octobre.** Le paragraphe ci-dessous affirme que chaque ancienne URL redirige vers le bon article. C'était faux : seules neuf l'étaient. Les 42 autres le sont depuis le 18 octobre, je raconte comment dans [Migration WordPress → Nuxt : j'ai perdu mon référencement, voici comment je l'ai récupéré](/fr/20261018-migration-wordpress-nuxt-referencement-perdu-recupere).

Ce blog a longtemps tourné sous WordPress. Depuis, il est [passé à Nuxt](/fr/20241005-on-fait-un-peu-le-menage), puis [chez Cloudflare](/fr/20260402-vercel-cloudflare-pages-migration), et pendant tout ce temps des centaines d'anciennes adresses sont restées dans l'index de Google, dans des liens d'autres sites et dans les favoris de quelques lecteurs fidèles. Ces dernières semaines, j'ai fini par faire le ménage : chaque ancienne URL redirige vers le bon article, et tout ce qui appartenait à la mécanique WordPress répondait 410, la réponse qui dit à Google « cette page n'existe plus, arrête de la demander » (c'est devenu une 404 depuis, j'y reviens à la fin).

Le trafic est revenu, et avec lui des bots qui poussaient mon site au-delà de la limite CPU de Cloudflare Workers.

::scene
---
draw: ["mail", "Cloudflare"]
steps:
  - "Un matin, un courriel de Cloudflare dans ma boîte."
  - "La limite CPU a été dépassée au moins 100 fois en 24 heures."
  - "Le site était servi par un Worker, un petit programme chez Cloudflare."
  - "Le plan gratuit lui accorde 10 millisecondes par requête."
  - "Au-delà, Cloudflare coupe et renvoie une erreur au visiteur."
---
::

## Le courriel de Cloudflare sur la limite CPU

Un matin, ceci dans ma boîte :

```
Your Workers hit the free tier CPU time limit at least 100+ times in the past 24 hours
Upgrade to increase limit
```

Ce site était alors servi par un Worker Cloudflare, un petit programme qui tourne dans leurs centres de données. Le plan gratuit lui accorde 10 millisecondes de temps processeur par requête. Au-delà, Cloudflare coupe l'exécution en cours et renvoie une erreur au visiteur. Cent fois par jour, donc, quelqu'un tombait sur une page cassée.

La quasi-totalité de mes pages est générée à l'avance au moment du déploiement, et servie comme de simples fichiers, sans jamais réveiller le Worker. Il n'aurait donc dû tourner que pour quelques cas rares : le flux RSS, le plan du site, et les adresses qui ne correspondent à aucun fichier.

C'est ce dernier point qui m'a mis sur la piste.

::scene
---
draw: ["photo"]
steps:
  - "Soixante-deux pour cent des requêtes du Worker finissaient coupées."
  - "Sur le graphique, l'orange, c'est ce qui a été coupé."
  - "On me demandait /.git/HEAD, /wp-login.php ou /.aws/credentials."
  - "Aucun de ces fichiers n'a jamais existé sur ce site."
  - "Des scanners cherchent les mots de passe qu'on laisse traîner."
---
::

## Ce que disent les analytics

J'ai interrogé l'API d'analyse de Cloudflare sur les dernières 24 heures. Voici ce que le Worker avait vécu :

| Sort de la requête | Nombre |
|---|---|
| Servie normalement | 668 |
| Coupée pour dépassement de CPU | 1 201 |
| Visiteur parti avant la réponse | 61 |

Soixante-deux pour cent des requêtes qui atteignaient le Worker finissaient coupées. Le graphique en tête d'article montre la même chose jour par jour, depuis le 15 septembre : l'orange, c'est ce qui a été coupé.

Ensuite, j'ai regardé quelles adresses étaient demandées. Je m'attendais à des fautes de frappe dans des URL d'articles. Voici plutôt les plus fréquentes parmi celles qui ont échoué :

```
/.git/HEAD
/_nuxt/../.env
/ml/.env
/api/v1/keys
/wp-login.php
/blog/wp-login.php
/.env.production.bak
/privatekey.key
/dashboard%2F.env
/public_html/.env
/joomla/.env
/mysql/.env
/postgres/.env
/express/.env
/postmark/.env
/phpinfo.php
/.aws/credentials
/google-credentials.json
```

Aucun de ces fichiers n'a jamais existé sur ce site. Ces requêtes viennent de scanners qui testent, sur tous les domaines qu'ils croisent, la liste des fichiers que des développeurs pressés laissent parfois traîner : la configuration avec les mots de passe, le dépôt Git, les clés d'accès au cloud. Et, bien sûr, [la page de connexion de WordPress](/fr/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre), parce que WordPress fait tourner [près de quatre sites sur dix](https://w3techs.com/technologies/details/cm-wordpress){target="_blank" rel="noopener"} et que ça vaut toujours le coup d'essayer.

Les navigateurs déclarés par ces visiteurs valent le détour :

```
(vide)                                        421 requêtes
nginx-ssl early hints                         408
Mozilla/5.0 (compatible; MSIE 10.0; ...)      263
More Firefox 1.0 user agents strings -->>     222
```

Internet Explorer 10 n'existe plus depuis dix ans. Et « More Firefox 1.0 user agents strings -->> » n'est pas un navigateur mais le texte d'un lien sur une page qui recense des identifiants de navigateurs. Quelqu'un a copié la page entière dans son outil, ligne de titre comprise, et l'outil scanne le web en se présentant ainsi.

Côté géographie, les États-Unis, l'Allemagne, Singapour et la Chine arrivaient loin devant la France et la Côte d'Ivoire, qui sont pourtant, et de loin, là où vivent les gens qui me lisent.

::scene
---
draw: ["server", "full", "741 Ko"]
steps:
  - "Un fichier introuvable, ça devrait coûter presque rien."
  - "Sauf que Nuxt rend la page d'erreur, avec trois articles suggérés."
  - "Ce rendu pesait 741 Ko et dépassait à lui seul les 10 millisecondes."
  - "Chaque sonde réveillait le Worker, qui se faisait couper au milieu."
  - "Cloudflare finissait par couper aussi des requêtes légitimes."
---
::

## Pourquoi ça coûtait si cher

Un fichier introuvable, ça devrait coûter presque rien. Sauf que mon site est construit avec Nuxt, et que quand une adresse ne correspond à aucun article, Nuxt fait ce qu'on lui a demandé de faire et rend la page d'erreur, une belle page avec la mise en page du site, les traductions et les trois derniers articles suggérés au lecteur perdu. Pour produire ces trois suggestions, il charge la liste complète des articles.

Tout ça pour un robot qui cherchait `/postgres/.env` et qui ne lira jamais la réponse.

Le rendu de cette page pesait 741 Ko, et il dépassait à lui seul le budget de 10 millisecondes. Chaque sonde d'un scanner réveillait donc le Worker, qui commençait à rendre une page d'erreur, et se faisait couper au milieu. Plus grave, quand le Worker enchaîne les dépassements, Cloudflare finit par couper aussi des requêtes légitimes. Dans les analytics, j'ai trouvé des erreurs 522 sur la page d'accueil, donc des lecteurs pénalisés parce que des robots cherchaient un WordPress qui n'est plus là.

::scene
---
draw: ["bots", "WAF"]
link: ["Voir les règles WAF", "https://github.com/jhouedanou/mon-blog/blob/master/docs/cloudflare-waf.md"]
steps:
  - "D'abord, ne plus rendre une page pour qui ne la regardera pas."
  - "Les sondes de scanners recevaient un 404 de quatorze octets."
  - "Le plus efficace, ce sont trois règles de pare-feu en amont du site."
  - "Chemins de scanners, faux navigateurs, collecteurs de données."
  - "Enfin, robots.txt interdit /wp-login.php aux robots polis."
---
::

## Ce que j'ai changé

### Répondre vite dans le Worker

La première chose était de ne plus rendre une page pour quelqu'un qui ne la regardera pas. Les adresses de l'ancien WordPress ont d'abord reçu un 410 écrit à la main, 445 octets, sans passer par Nuxt. Les sondes de scanners, elles, recevaient un 404 encore plus sec. Voici ce que ça donnait le 22 septembre (aujourd'hui, c'est la page 404 du site qui s'affiche) :

```
$ curl -si https://houedanou.com/.env | head -4
HTTP/2 404
content-type: text/plain; charset=utf-8
cache-control: public, max-age=3600
x-robots-tag: noindex

404 Not Found
```

Quatorze octets, et un en-tête de cache pour que Cloudflare réponde lui-même à la prochaine sonde identique. Les motifs reconnus tenaient en quelques expressions régulières : un segment qui commence par un point (`.env`, `.git`, `.aws`), une extension de script ou de sauvegarde (`.php`, `.bak`, `.key`, `.sql`), un fichier statique qui n'existe pas (s'il existait, il aurait été servi sans réveiller le Worker), l'arborescence d'un autre CMS.

La page d'erreur de Nuxt, avec ses suggestions, restait en place pour les humains qui se trompent dans une URL d'article. J'y avais juste retiré le chargement du corps complet des articles, qui ne servait à rien pour afficher trois titres.

Au passage, la même enquête a fait tomber un autre gaspillage : les listes d'articles chargeaient le texte intégral des 48 billets pour n'afficher que des titres et des dates. Le temps de lecture, lui, était recalculé à chaque affichage en parcourant tout ce texte. Il est maintenant calculé une fois au déploiement, et rangé avec l'article.

### Bloquer les bots avec le WAF de Cloudflare

Répondre vite, c'est bien, mais le plus efficace, c'est encore de ne pas laisser ces requêtes arriver jusqu'au site. Cloudflare permet, même sur le plan gratuit, de créer cinq règles de pare-feu qui s'appliquent en amont. Une requête bloquée là ne réveillait pas le Worker, et ne coûtait donc rien. Ces règles sont d'ailleurs toujours en place.

J'en ai créé trois :

1. **Les chemins de scanners** : tout segment commençant par un point (sauf `/.well-known/`), les extensions `.php`, `.env`, `.bak`, `.key`, `.sql` et compagnie, tout ce qui contient `wp-`, `xmlrpc`, `phpinfo`, `phpmyadmin`. Avec une exception pour les robots vérifiés par Cloudflare, Googlebot en tête, pour qu'ils continuent de recevoir une réponse d'erreur sur les anciennes adresses et finissent par les oublier.
2. **Les faux navigateurs** : identifiant vide, « nginx-ssl early hints », « MSIE », et notre ami « More Firefox 1.0 user agents strings ».
3. **Les collecteurs de données** : les robots des outils SEO (Ahrefs, DotBot, Semrush), qui explorent le site pour vendre des rapports à d'autres, et les collecteurs des entreprises d'IA (CCBot, GPTBot, ClaudeBot, Bytespider, Amazonbot). Cloudflare propose d'ailleurs un interrupteur « Bloquer les bots IA » qui couvre ces derniers, et qui est tenu à jour à ma place.

Le langage de ces règles n'a pas d'expressions régulières sur le plan gratuit, il faut donc empiler des `contains` et des `ends_with`. Les trois règles complètes sont dans le dépôt du site, prêtes à coller : [docs/cloudflare-waf.md](https://github.com/jhouedanou/mon-blog/blob/master/docs/cloudflare-waf.md).

### Prévenir les robots polis dans robots.txt

Enfin, `robots.txt` interdit désormais explicitement `/wp-admin/`, `/wp-login.php` et les autres. Ça ne change rien pour les scanners, qui ne le lisent pas, mais ça évite aux robots respectueux de revenir vérifier tous les mois si WordPress est réapparu.

::scene
---
draw: ["bug"]
steps:
  - "Sur un plan gratuit, le budget se compte en millisecondes."
  - "Avant d'accuser son code, mieux vaut regarder qui consomme ce budget."
  - "Chez moi, c'étaient les scanners."
  - "Les redirections leur ont montré que le domaine répondait."
---
::

## Et maintenant ?

Sur un plan gratuit, le budget se compte en millisecondes plutôt qu'en euros, et avant d'accuser son propre code, mieux vaut regarder qui consomme ce budget, et chez moi c'étaient les scanners.

Les redirections ont bien ramené les visiteurs qui arrivaient par les anciennes adresses. Elles ont aussi montré aux scanners que le domaine répondait, ce qui les a encouragés à insister. Avec le recul, la solution était plus simple que tout ce qui précède, puisqu'un blog dont toutes les pages sont générées à l'avance n'a pas besoin d'un programme pour les servir. C'est l'objet de la mise à jour ci-dessous.

Je referai le point sur les compteurs dans quelques jours. Si l'orange du graphique n'est pas retombé à zéro, vous en entendrez parler 🙂

::scene
---
draw: ["swap", "Worker", "fichiers"]
steps:
  - "Le lendemain, Cloudflare m'a renvoyé le même courriel."
  - "Je me suis demandé à quoi servait ce Worker."
  - "Il ne servait pas à grand-chose, toutes les pages sont déjà générées."
  - "Le site est maintenant un ensemble de fichiers statiques."
  - "Cloudflare les sert sans limite de CPU sur le plan gratuit."
---
::

## Mise à jour du 23 septembre : plus de Worker du tout

Le lendemain, Cloudflare m'a renvoyé le même courriel. Certes, il porte sur les dernières 24 heures, donc une partie des dépassements datait d'avant les changements. Mais en refaisant quelques tests, j'ai trouvé deux trous que je n'avais pas bouchés. Une adresse de la forme `/api/_content/query/abc.json`, avec n'importe quoi à la place de `abc`, réveillait encore le Worker, qui répondait en envoyant tout le contenu du blog, soit 1,2 Mo de JSON, bien au-delà de 10 millisecondes de travail. Et une faute de frappe dans une URL d'article déclenchait toujours le rendu complet de la page d'erreur.

Plutôt que d'ajouter une exception de plus, je me suis demandé à quoi servait ce Worker, puisque toutes les pages sont déjà générées à l'avance, et il ne servait pas à grand-chose. Le site est donc maintenant publié comme un ensemble de fichiers statiques, sans programme derrière. Cloudflare sert les pages, applique les redirections des anciennes adresses et renvoie la page 404 tout seul, et ce travail-là n'a pas de limite de CPU sur le plan gratuit.

En contrepartie, les anciennes adresses WordPress répondent désormais 404 au lieu de 410. Pour Google, la différence est mince, il les oubliera quand même, juste un peu moins vite. Les règles de pare-feu restent en place, elles évitent toujours de servir des pages à des robots qui n'en feront rien.

---

*Graphique : invocations du Worker mon-blog du 15 au 22 septembre 2026, d'après l'API d'analyse de Cloudflare.*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
