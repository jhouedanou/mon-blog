---
title: "Vercel vers Cloudflare Pages : zéro facture"
image: "/images/articles/cloudflarevercel.webp"
createdAt: "2026-04-02"
description: "Migrer un site Nuxt de Vercel vers Cloudflare Pages : bande passante illimitée, zéro facture, et les quatre erreurs de déploiement que j'ai dû franchir."
updatedAt: "2026-11-08T12:00:00Z"
searchIntent: "Comment migrer un projet Nuxt de Vercel vers Cloudflare Pages pour réduire ses coûts d’hébergement."
tags: ["tutoriel", "dev", "afrique"]
---

::scene
---
draw: ["flow", "Vercel", "Cloudflare"]
steps:
  - "Vous lancez votre petit projet perso sur Vercel, tout va bien."
  - "Jusqu'à votre première facture."
  - "Voici comment j'ai migré ce blog Nuxt vers Cloudflare Pages."
  - "Jusqu'à une facture d'hébergement de 0 FCFA."
  - "Si je dois choisir mes outils, autant que ce soit gratuit, et bon."
---
::

Vous lancez votre petit projet perso sur Vercel, tout va bien… jusqu'à votre première facture.

Moi aussi, j'ai connu ça, et voici comment j'ai migré ce blog Nuxt de Vercel vers Cloudflare Pages, jusqu'à une facture d'hébergement de 0 FCFA.

> **Avertissement** : cet article contient des quantités déraisonnables de messages d'erreur, de frustration, et au moins un formulaire web qui refuse de fonctionner. Âmes sensibles, s'abstenir.

Sauf qu'après [ma migration forcée de cPanel vers CyberPanel](/fr/20260327-cpanel-cyberpanel-migration) et l'impossible paiement des licences (merci Tonton Donald 🫡… enfin non, il n'y était pour rien : c'était le bras de fer entre le GIM-UEMOA et Visa/Mastercard), je me suis dit : **si je dois choisir mes outils, autant que ce soit gratuit, et autant que ce soit bon.**

C'est comme ça que j'ai découvert qu'on n'avait pas vraiment besoin de payer pour avoir du hosting qui déménage.

---

::scene
---
draw: ["server", "full", "100 Go"]
steps:
  - "Vercel, c'est très confortable."
  - "Mais le tier gratuit, c'est 100 Go de bande passante par mois."
  - "Au-delà, c'est le plus souvent 30 jours d'attente, ou Pro à 20 $ par mois."
  - "Je dois héberger plusieurs projets perso, et l'addition s'accumule."
  - "Vercel n'est pas mauvais, mais il est fait pour les startups financées."
---
::

## Le problème avec Vercel (et pourquoi je dois bouger)

Vercel, c'est très confortable.

- Déploiement depuis GitHub en trois clics
- HTTPS gratuit
- CDN monde
- Edge Functions gratuites

Mais le tier gratuit, c'est **100 Go de bande passante par mois**. Et une fois que vous dépassez (ou que vous approchez), les prix montent vite. Sur l'offre gratuite (Hobby), un dépassement oblige le plus souvent à attendre 30 jours avant de réutiliser la ressource ; pour continuer tout de suite, il faut passer à l'offre Pro, à 20 $ par mois et par membre ([offre Hobby de Vercel](https://vercel.com/docs/plans/hobby){target="_blank" rel="noopener"}).

Sachant que je dois héberger plusieurs projets perso (incluant ce blog, [passé de WordPress à Nuxt en 2024](/fr/20241005-on-fait-un-peu-le-menage), et d'autres expériences numériques), l'addition s'accumule.

Vercel n'est pas mauvais, mais il est fait pour les startups financées plus que pour les développeurs africains qui veulent garder leur indépendance.

---

::scene
---
draw: ["checklist", "Bande passante", "SSR complet", "CDN très rapide", "100 000 requêtes"]
steps:
  - "Bande passante illimitée, contre 100 Go par mois chez Vercel."
  - "SSR complet, avec des edge functions gratuites."
  - "Un CDN très rapide, donc moins de latence pour nos utilisateurs locaux."
  - "100 000 requêtes par jour, et mon blog en a consommé 492 le premier jour."
  - "Pour ce que je fais, c'est le meilleur rapport qualité/prix gratuit."
---
::

## Pourquoi Cloudflare Pages ?

Bon, d'abord, Cloudflare n'est pas parfait, mais pour ce que je fais, c'est le meilleur rapport qualité/prix gratuit que j'ai trouvé.

Voici pourquoi :

### 1. **Bande passante illimitée**

Avec Vercel : 100 Go/mois (gratuit), puis ça coûte cher.
Avec Cloudflare Pages : **illimité**.

Si votre blog explose en visibilité (hypothèse optimiste), vous ne paierez rien de plus.

### 2. **SSR complet** (Edge Functions gratuites)

Contrairement à GitHub Pages (qui ne fait que du statique), Cloudflare Pages supporte les **edge functions** gratuitement.

Concrètement, je peux servir du contenu dynamique, des API calls, du rendu côté serveur, sans coût supplémentaire.

Mon Nuxt 3 en SSR y tourne sans problème.

### 3. **CDN très rapide**

Cloudflare gère [l'un des plus grands réseaux](https://www.cloudflare.com/network/){target="_blank" rel="noopener"} de data centers du monde. Votre site est servi depuis le serveur Cloudflare le plus proche de l'utilisateur.

**Moins de latence pour nos utilisateurs locaux**.

### 4. **100 000 requêtes par jour (gratuites)**

Mon blog vient d'être migré, et le premier jour sur Cloudflare Pages il a consommé **492 requêtes sur les 100 000 autorisées par jour**, donc on est large.

Vercel limite la bande passante, Cloudflare limite les requêtes, mais à 100 000/jour, il faut que votre site devienne viral pour atteindre cette limite.

### 5. **Configuration ridicule**

- 3 000 minutes de build/mois (gratuit, et avec seulement 27 minutes utilisées après plusieurs déploiements, on est très large). C'est le quota de [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/){target="_blank" rel="noopener"} ; un projet de type Pages est compté en builds, 500 par mois ([limites de Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/){target="_blank" rel="noopener"})
- Connexion directe à GitHub
- Auto-déploiement à chaque push
- Certificats SSL auto-renouvelés
- 200 000 événements d'observabilité/jour (logs, traces)

C'est presque trop simple, en théorie du moins, donc lisez la section « Les pièges » plus bas avant de vous réjouir. 😬

### 6. **Le prix du domaine personnalisé**

Cloudflare ne facture rien pour pointer un domaine personnalisé. Vous gardez votre registrar (Namecheap, GoDaddy, peu importe), et Cloudflare vous fournit les DNS.

C'est gratos.

---

::scene
---
draw: ["terminal", "preset: 'cloudflare-pages'", "wrangler.toml", "npx wrangler deploy"]
link: ["Voir Cloudflare Pages", "https://pages.cloudflare.com"]
steps:
  - "Dans la config Nuxt, passez le preset Nitro à cloudflare-pages."
  - "Créez un wrangler.toml, selon que le projet est Pages ou Workers."
  - "Connectez votre repo GitHub et indiquez la commande de build."
  - "Pointez votre domaine, de préférence avec les nameservers Cloudflare."
  - "L'option CNAME ne marche que pour un sous-domaine comme www."
---
::

## Comment j'ai migré de Vercel vers Cloudflare Pages (et comment le faire)

### Step 1 : Modifier le preset Nitro

Dans `nuxt.config.js` (ou `nuxt.config.ts`) :

```js
export default defineNuxtConfig({
  nitro: {
    preset: 'cloudflare-pages'
  }
})
```

C'est tout ce que vous devez changer dans votre config Nuxt.

### Step 2 : Créer le fichier `wrangler.toml`

À la racine de votre projet. **Attention** : la config dépend de comment votre projet a été créé chez Cloudflare.

**Si votre projet est de type Pages** (créé via Cloudflare Pages) :

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
pages_build_output_dir = "./dist"
```

**Si votre projet est de type Workers** (ou si le dashboard vous force à utiliser `npx wrangler deploy`) :

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
main = "dist/_worker.js/index.js"

[assets]
directory = "./dist"
```

Comment savoir ? Essayez de modifier la commande de déploiement dans le dashboard. Si vous ne pouvez pas la changer, c'est un projet Workers, donc utilisez la deuxième config.

### Step 3 : Connecter votre repo GitHub

1. Allez sur [Cloudflare Pages](https://pages.cloudflare.com)
2. « Create a project » → « Connect to Git »
3. Sélectionnez votre repo GitHub
4. Build command : `yarn run build` (ou `npm run build`)
5. Deploy command : `npx wrangler deploy` (imposé par Cloudflare si projet Workers)
6. Build output directory : vérifié automatiquement via `wrangler.toml`

**Attention** : le formulaire « Build configuration » dans le dashboard Cloudflare peut être capricieux. J'ai eu des erreurs `An internal error prevented the form from submitting` en essayant de changer la commande de déploiement. Si ça vous arrive, ne forcez pas, adaptez votre `wrangler.toml` à la place.

### Step 4 : Pointer votre domaine

Chez votre registrar DNS (GoDaddy dans mon cas) :

**Option A** (recommandée), utiliser les nameservers Cloudflare :
- Remplacer les nameservers par ceux de Cloudflare
- Cloudflare gère le reste

**Option B**, CNAME seul :
- Ajouter un CNAME : `www` → `votre-projet.pages.dev`
- Cloudflare vous donne l'URL exacte

Vous pouvez garder vos DNS chez GoDaddy et juste ajouter un CNAME, ou tout basculer chez Cloudflare (c'est gratuit aussi).

Attention, l'option B ne marche que pour un sous-domaine comme `www`, sur un projet Pages. Un domaine nu (`exemple.com`) exige les nameservers de Cloudflare ([domaines personnalisés de Pages](https://developers.cloudflare.com/pages/configuration/custom-domains/){target="_blank" rel="noopener"}), et le domaine personnalisé d'un projet Workers, une zone active chez Cloudflare ([Custom Domains de Workers](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/){target="_blank" rel="noopener"}). Dans ces deux cas, c'est l'option A.

---

::scene
---
draw: ["bug"]
steps:
  - "Configurez toutes vos variables d'environnement dans le dashboard."
  - "Cloudflare utilise _redirects ou _headers au lieu de vercel.json."
  - "Le wrangler.toml m'a coûté des heures à tourner en rond."
  - "Quatre erreurs de déploiement pour en arriver à un echo."
  - "Ne vous battez pas avec le formulaire du dashboard, il va gagner."
---
::

## Les pièges (parce qu'il y en a toujours)

### 1. **Les variables d'environnement**

Assurez-vous que toutes vos envvars sont configurées dans le dashboard Cloudflare Pages. J'ai failli laisser mon API key en clair… 😅

### 2. **Les redirects et rewrites**

Cloudflare utilise `_redirects` ou `_headers` au lieu de `vercel.json`. C'est simple à adapter, mais faut le savoir.

Exemple `_redirects` :

```
/old-page /new-page 301
/api/* https://api.example.com/:splat 200
```

Et profitez-en pour rediriger en 301 vos anciennes adresses. Sur ce blog, je ne l'ai fait que des mois plus tard, et je raconte ce que ça m'a coûté dans [mon billet sur le SEO perdu après la migration](/fr/20261018-migration-wordpress-nuxt-referencement-perdu-recupere).

### 3. **Le `wrangler.toml`**

Celui-là m'a coûté des heures à tourner en rond entre des messages d'erreur cryptiques et un dashboard Cloudflare buggé.

**Première erreur** : j'avais dans mon `wrangler.toml` une config `[site]` avec `bucket = "./dist"`, un vestige de l'ancienne méthode Workers Sites. Wrangler cherchait donc un fichier `workers-site/index.js` qui n'existait pas :

```
✘ [ERROR] The entry-point file at "workers-site/index.js" was not found.
```

**Deuxième erreur** : j'ai remplacé par `pages_build_output_dir = "./dist"`, la bonne config pour Cloudflare **Pages**. Sauf que ma commande de déploiement dans le dashboard était `npx wrangler deploy`, une commande pour **Workers**, pas pour Pages, ce qui a donné :

```
▲ [WARNING] It seems that you have run `wrangler deploy` on a Pages project,
  `wrangler pages deploy` should be used instead.

✘ [ERROR] Missing entry-point to Worker script or to assets directory
```

**Troisième erreur** : j'ai voulu changer la commande de déploiement dans le dashboard Cloudflare pour `npx wrangler pages deploy dist/`. Mais le formulaire me renvoyait systématiquement :

```
An internal error prevented the form from submitting. Please try again.
Invalid request body
```

Même `npx wrangler pages deploy` sans argument donnait la même erreur, et le formulaire refusait tout sauf `npx wrangler deploy`, ce qui était frustrant.

**La solution finale** : puisque le dashboard m'imposait `npx wrangler deploy`, j'ai adapté le `wrangler.toml` pour que **cette commande** fonctionne. C'est-à-dire le configurer comme un projet Workers qui sert des assets :

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
main = "dist/_worker.js/index.js"

[assets]
directory = "./dist"
```

- `main` pointe vers le worker SSR que Nuxt génère automatiquement dans `dist/_worker.js/index.js`
- `[assets]` indique à Wrangler de servir les fichiers statiques depuis `./dist`

Je pensais que c'était fini, mais non.

**Quatrième erreur** : le build passe, Wrangler lit la config, commence à scanner les 515 fichiers du dossier `dist/`… et panique parce qu'il trouve le dossier `_worker.js/` dedans. Il refuse de l'uploader comme un asset public (logique, puisque c'est du code serveur privé) :

```
✘ [ERROR] Uploading a Pages _worker.js directory as an asset.
  This could expose your private server-side code to the public Internet.
```

La solution consiste à créer un fichier `.assetsignore` dans `dist/` qui contient `_worker.js`. Sauf que `dist/` est régénéré à chaque build, donc il faut le créer automatiquement. J'ai modifié mon script de build dans `package.json` :

```json
"build": "nuxt build && echo _worker.js > dist/.assetsignore"
```

Quatre erreurs de déploiement pour en arriver à un `echo`.

Il y a un flou entre les projets « Pages » et « Workers » chez Cloudflare. Si votre projet a été créé côté Workers, le dashboard vous force à utiliser `wrangler deploy`. Adaptez votre `wrangler.toml` en conséquence, n'oubliez pas le `.assetsignore`, et surtout **ne vous battez pas avec le formulaire du dashboard**, parce qu'il va gagner.

### 4. **Les erreurs 404 pendant le prerendering**

Pendant le build, vous allez voir des `[404] Document not found!` dans les logs. Ne paniquez pas.

C'est normal si vous utilisez `documentDriven: true` dans Nuxt Content. Le crawler essaie de trouver un document markdown pour chaque route, y compris `/manifest.json` ou `/robots.txt`, qui ne sont évidemment pas des articles.

Ajoutez `failOnError: false` dans votre config Nitro pour que ces erreurs ne bloquent pas le build :

```js
nitro: {
  preset: 'cloudflare-pages',
  prerender: {
    crawlLinks: true,
    failOnError: false,
    routes: ['/sitemap.xml', '/feed.xml', '/robots.txt', '/'],
  },
},
```

### 5. **Les builds qui échouent silencieusement**

Parfois, Cloudflare construit votre site sans erreur… mais le résultat est cassé. Lisez toujours les logs de build.

### 6. **L'authentification GitHub**

Assurez-vous que Cloudflare a les bonnes permissions sur votre repo. Si votre build rate-limite, c'est souvent là le problème.

---

::scene
---
draw: ["versus", "Vercel", "Cloudflare"]
steps:
  - "Le coût reste à 0 $, mais la bande passante devient illimitée."
  - "1 million de requêtes par mois chez Vercel, 100 000 par jour ici."
  - "Le setup est moins facile, 4 erreurs et un echo plus tard."
  - "J'y gagne zéro stress financier."
  - "Les performances sont identiques ou meilleures."
---
::

## Ce que j'ai gagné en passant de Vercel à Cloudflare Pages

| Métrique | Vercel | Cloudflare |
|----------|--------|-----------|
| Coût | $0 (100 Go/mois) | $0 (illimité) |
| SSR | ✅ | ✅ |
| Vitesse | ⚡⚡⚡ | ⚡⚡⚡⚡ |
| Bande passante | 100 Go/mois | Illimitée |
| Requêtes incluses | 1 million par mois | 100 000 par jour (492 utilisées le 1er jour) |
| Build minutes/mois | 6 000 | 3 000 (27 utilisées en 2 jours) |
| Edge functions | Quelques gratuites | Incluses (100 000 requêtes/jour) |
| Facilité de setup | ⭐⭐⭐ | ⭐ (4 erreurs et un `echo` plus tard) |
| Support | Bon | Excellent |

J'y gagne zéro stress financier, pour des performances identiques ou meilleures.

---

::scene
---
draw: ["layers", "GitHub Pages", "Netlify", "Render", "Cloudflare"]
steps:
  - "GitHub Pages est gratuit, mais statique uniquement, sans SSR."
  - "Netlify est solide, avec un SSR complet et 300 crédits gratuits."
  - "Render est gratuit, mais le service « dort » après inactivité."
  - "Face à ces trois-là, Cloudflare Pages gagne à chaque fois."
---
::

## Et les autres alternatives gratuites à Vercel ?

Pour être exhaustif :

- **GitHub Pages** : Gratuit, mais statique uniquement (pas de SSR). Bon pour un portfolio ou un blog simple.
- **Netlify** : Solide, SSR complet, offre gratuite à 300 crédits (la bande passante est décomptée en crédits). Bonne alternative à Cloudflare.
- **Render** : Gratuit mais le service « dort » après inactivité. Pas idéal pour un blog.

Mais face à ces trois-là, Cloudflare Pages gagne à chaque fois.

---

::scene
---
draw: ["speed", "4 erreurs", "120 ms"]
steps:
  - "Mon après-midi du 2 avril 2026, dans l'ordre : quatre erreurs, un echo."
  - "Cloudflare, votre formulaire de configuration de build est cassé."
  - "Une fois configuré, ça donne un TTFB d'environ 120 ms et 0 FCFA de facture."
  - "Les outils gratuits et open source font le travail."
  - "Pour un développeur africain, un outil gratuit qui marche n'a pas de prix."
---
::

## Le moment où j'ai réalisé que c'était bon

Mon après-midi du 2 avril 2026, dans l'ordre :

1. ❌ `workers-site/index.js` introuvable (config Workers Sites obsolète)
2. ❌ `Missing entry-point` (conflit Pages vs Workers)
3. ❌ Dashboard Cloudflare qui refuse de sauvegarder (`An internal error prevented the form from submitting`)
4. ❌ `_worker.js` uploadé comme asset public (code serveur exposé sur Internet)
5. ✅ Un `echo _worker.js > dist/.assetsignore` et tout marche

Si quelqu'un de Cloudflare lit ceci : **votre formulaire de configuration de build est cassé**. Et la distinction entre Pages et Workers n'est pas claire du tout.

Mais une fois que c'est configuré, franchement, voilà ce que ça donne :

TTFB : ~120 ms\
Pages rendues : instantanées\
Facture : 0 FCFA

Depuis ma migration de cPanel vers CyberPanel, j'ai compris que **les outils gratuits et open source font le travail, même s'ils sont parfois pénibles à configurer.**

Cloudflare Pages, c'est un excellent service dont la mise en route est pénible, mais une fois que ça tourne, vous ne regrettez rien.

Et pour un développeur africain qui doit jongler avec les conversions de devises, les frais bancaires, et les ruptures de paiement aléatoires, **un outil gratuit qui marche, ça n'a pas de prix**, même si la mise en route vous coûte quelques cheveux (pas grave en ce qui me concerne, vu le peu qu'il me reste).

*Mise à jour du 8 octobre 2026 : l'exemple de l'étape 1 a été corrigé, la clé de configuration Nitro est `preset` (au singulier, une simple chaîne), comme dans l'exemple du piège n° 4 ([documentation Nitro](https://nitro.build/deploy/providers/cloudflare)). La ligne « Edge functions » du tableau indique maintenant la limite du plan gratuit, 100 000 requêtes par jour ([tarifs Cloudflare Workers](https://developers.cloudflare.com/workers/platform/pricing/)). Netlify est passé à une tarification par crédits : l'offre gratuite donne 300 crédits, et la bande passante en consomme 20 par Go ([tarifs Netlify](https://www.netlify.com/pricing/)). Enfin, la documentation de Nitro recommande désormais Cloudflare Workers plutôt que Pages pour les nouveaux déploiements, et ce blog n'utilise plus de Worker du tout : il est servi en fichiers statiques ([je raconte pourquoi ici](/fr/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)).*

*Correction du 8 novembre 2026 : « merci Tonton Donald » était injuste. Le blocage des paiements par carte venait de la décision n° 31 du GIM-UEMOA, qui a fixé à Visa et Mastercard un ultimatum au 31 mars 2026 ([Financial Afrik](https://www.financialafrik.com/2026/01/29/uemoa-les-cartes-visa-et-mastercard-ont-90-jours-pour-se-conformer/){target="_blank" rel="noopener"}). Dans le tableau, Vercel publie bien un quota de requêtes pour son offre gratuite : 1 million par mois ([offre Hobby](https://vercel.com/docs/plans/hobby){target="_blank" rel="noopener"}), et non « non communiqué ». Ajouts du même jour : ce qui se passe quand on dépasse l'offre gratuite de Vercel, la différence entre le quota de build de Workers et celui de Pages, et les limites de l'option CNAME.*

---
*[Jean-Luc Houédanou](https://houedanou.com), toujours à la chasse aux outils qui ne cassent pas la tirelire*
