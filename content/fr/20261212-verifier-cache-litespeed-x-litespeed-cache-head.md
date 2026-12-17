---
title: "Vérifier le cache LiteSpeed : le piège de curl -I"
createdAt: "2026-12-12T15:00:00Z"
image: "/images/articles/pexels-serveur-disques-1148820.webp"
description: "Vérifier le cache LiteSpeed avec l'en-tête x-litespeed-cache : ce que veulent dire hit et miss, et pourquoi curl -I peut afficher miss alors que la page est en cache."
searchIntent: "Comment vérifier que le cache LiteSpeed fonctionne sur un site WordPress, lire l'en-tête x-litespeed-cache, et pourquoi une requête HEAD (curl -I) peut donner un faux miss ?"
tags: ["tutoriel", "sysadmin", "wordpress", "dev", "linux"]
---

Bon, je suis [développeur web freelance à Abidjan](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}, et mes sites WordPress tournent sur un VPS sous [CyberPanel et OpenLiteSpeed](/fr/20260327-cpanel-cyberpanel-migration), avec le plugin LiteSpeed Cache. Pour vérifier que le cache marchait, j'ai lancé `curl -I` sur une page, et la réponse disait `miss`. J'ai cru que le cache ne servait à rien, alors qu'en GET, la même page sortait bien du cache.

Pour vérifier le cache LiteSpeed, il faut lire l'en-tête `x-litespeed-cache` d'une vraie requête GET, deux fois de suite, sans être connecté au site.

![Une rangée de disques durs dans une baie de serveur, avec leurs voyants verts allumés](/images/articles/pexels-serveur-disques-1148820.webp)

## Ce que dit l'en-tête x-litespeed-cache

Quand LiteSpeed Cache est actif, chaque page renvoie l'en-tête `x-litespeed-cache`. La [documentation de LiteSpeed](https://docs.litespeedtech.com/lscache/lscwp/installation/){target="_blank" rel="noopener"} donne les valeurs à connaître :

- **`miss`** : la page n'était pas encore en cache, et LiteSpeed vient de la stocker. C'est normal à la première visite, ou juste après une purge.
- **`hit`** : la page vient du cache, PHP et la base de données n'ont pas travaillé.
- **`x-litespeed-cache-control: no-cache`** : la page a été servie sans cache, volontairement, à cause d'une règle d'exclusion.
- **Pas d'en-tête du tout** : d'après la doc, la configuration du cache a un problème.

Si le site passe par le CDN QUIC.cloud, l'en-tête à regarder s'appelle `x-qc-cache`, avec les mêmes valeurs `hit` et `miss`.

## Le piège de curl -I

`curl -I` envoie une requête HEAD. D'après [MDN](https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Methods/HEAD){target="_blank" rel="noopener"}, une requête HEAD demande les en-têtes que le serveur aurait renvoyés pour un GET, sans le contenu de la page. En théorie, on devrait donc voir la même chose.

Chez moi, ce n'était pas le cas. En HEAD, `curl -I` répondait `miss` à chaque fois, alors que le navigateur, en GET, recevait `hit`. La documentation de LiteSpeed ne dit rien sur les requêtes HEAD, et sur le site de QUIC.cloud, qui tourne aussi sous LiteSpeed, `curl -I` renvoie bien `hit`. Ça dépend donc de la configuration, et c'est justement pour ça qu'on ne peut pas se fier à `curl -I` pour vérifier le cache.

## Vérifier le cache LiteSpeed en GET

Cette commande envoie une vraie requête GET, jette le contenu de la page et n'affiche que les en-têtes de cache :

```bash
curl -s -o /dev/null -D - https://exemple.com/ | grep -i x-litespeed
```

Lancez-la deux fois. La première réponse peut être `miss`, puisque la page vient peut-être d'être mise en cache. La deuxième doit être `hit`. Si elle reste à `miss`, le cache ne garde pas la page, et il faut chercher du côté des règles d'exclusion du plugin.

Deux précautions :

- **Ne soyez pas connecté.** D'après [la documentation du plugin](https://docs.litespeedtech.com/lscache/lscwp/cache/){target="_blank" rel="noopener"}, les pages des utilisateurs connectés vont dans un cache privé, rangé par adresse IP et par session. `curl` n'envoie pas vos cookies, mais un navigateur connecté à l'administration de WordPress, si. Faites le test dans une fenêtre de navigation privée.
- **Testez la bonne adresse.** Avec ou sans `www`, en `http` ou en `https`, ce ne sont pas les mêmes pages pour le cache, et une redirection renvoie ses propres en-têtes.

## Sans terminal

Dans le navigateur, ouvrez les outils de développement, puis l'onglet Réseau, rechargez la page et cliquez sur la première ligne : l'en-tête `x-litespeed-cache` est dans les en-têtes de réponse. C'est la méthode que donne la documentation de LiteSpeed, toujours sans être connecté.

LiteSpeed propose aussi un outil en ligne, [check.lscache.io](https://check.lscache.io/){target="_blank" rel="noopener"}, qui dit si la page est en cache et affiche les en-têtes.

## Plus de curl -I pour le cache

Donc voilà, `curl -I` reste pratique pour voir un code de retour ou une redirection, mais pour le cache de LiteSpeed, je ne m'en sers plus. Je vérifie en GET, deux fois, sans être connecté, et je regarde `x-litespeed-cache`.

_Photo de couverture : [Pexels](https://www.pexels.com/photo/1148820/){target="_blank" rel="noopener"}._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
