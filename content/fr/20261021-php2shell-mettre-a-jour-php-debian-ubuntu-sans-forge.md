---
title: "PHP2Shell : mettre à jour PHP sans Forge"
createdAt: "2026-10-21T21:30:00Z"
image: "/images/articles/pexels-panumas-nikhomkhai-1148820.webp"
description: "PHP2Shell : deux failles critiques de PHP déjà exploitées. Forge ne répond plus ? Voici la commande pour mettre à jour PHP en SSH sur Debian et Ubuntu."
searchIntent: "Comment corriger PHP2Shell (CVE-2026-109618, CVE-2026-109619) et mettre à jour PHP-FPM sur un serveur Debian ou Ubuntu, Laravel Forge compris, en SSH ?"
tags: ["tutoriel", "sécurité", "php", "linux", "dev"]
---

::scene
---
draw: ["lock", "open"]
steps:
  - "PHP2Shell, ce sont deux failles de PHP."
  - "Une seule requête donne la main sur un serveur, sans mot de passe."
  - "Corrigées ce mercredi 21 octobre, elles sont déjà exploitées."
  - "Sur un serveur Laravel Forge, PHP se met à jour à la main."
  - "Forge ne répond pas ce soir : voici ma commande, en SSH."
---
::

Deux failles de PHP, baptisées PHP2Shell, permettent de prendre la main sur un serveur web sans mot de passe, avec une seule requête. Elles sont corrigées depuis ce mercredi 21 octobre dans PHP 8.5.12, 8.4.27, 8.3.36 et 8.2.35, et déjà exploitées. Sur un serveur Laravel Forge, les mises à jour automatiques ne touchent pas à PHP, il faut donc le mettre à jour à la main. Comme Forge ne répond pas ce soir, voici la marche à suivre, en SSH, avec la commande que j'ai passée sur mes serveurs.

::scene
---
draw: ["number", 9.2, "sur 10"]
steps:
  - "Un attaquant envoie une requête piégée et exécute son code."
  - "Ni compte ni plugin vulnérable : tout passe avant votre application."
  - "Toutes les installations de PHP qui servent des pages web sont visées."
  - "Les deux failles sont notées 9,2 sur 10."
  - "La CISA américaine demande de corriger immédiatement."
---
::

## PHP2Shell, c'est quoi

Deux vulnérabilités, notées 9,2 sur 10 (CVSS 4.0) :

- **CVE-2026-109618** : quand PHP manque de mémoire au mauvais moment, il peut laisser une requête à moitié initialisée, puis la nettoyer comme si elle était valide.
- **CVE-2026-109619** : des données d'une requête survivent après avoir été libérées, et la requête suivante traitée par le même processus les réutilise.

Un attaquant envoie une requête piégée et exécute son code sur le serveur, avant même que votre application ne démarre, sans avoir besoin d'un compte ni d'un plugin vulnérable. Selon [Help Net Security](https://www.helpnetsecurity.com/2026/10/21/php2shell-php-vulnerabilities-patched-cve-2026-109618-cve-2026-109619/){target="_blank" rel="noopener"}, toutes les installations de PHP qui servent des pages web sont concernées : PHP-FPM, Apache avec mod_php, php-cgi, FrankenPHP, LiteSpeed. [watchTowr](https://watchtowr.com/intelligence/php-remote-code-execution-php2shell/){target="_blank" rel="noopener"} signale des exploitations réelles, Cloudflare a vu des tentatives avant même la publication du correctif, et l'agence américaine [CISA](https://www.cisa.gov/news-events/alerts/2026/10/21/critical-vulnerabilities-php-require-immediate-patching){target="_blank" rel="noopener"} demande de corriger immédiatement.

Les versions corrigées, d'après [l'annonce du projet PHP](https://www.php.net/archive/2026.php){target="_blank" rel="noopener"} :

| Branche | Version corrigée |
|---|---|
| PHP 8.5 | 8.5.12 |
| PHP 8.4 | 8.4.27 |
| PHP 8.3 | 8.3.36 |
| PHP 8.2 | 8.2.35 |
| PHP 8.1 et plus ancien | Pas de version officielle : fin de vie |

Pour PHP 8.1 et avant, le projet PHP a publié des correctifs à compiler soi-même, et certaines distributions en livrent. Le remède reste de passer à une version suivie. Et PHP 8.2 perd son support de sécurité le 31 décembre 2026.

::scene
---
draw: ["gears", "Mises à jour auto"]
steps:
  - "Les mises à jour automatiques d'Ubuntu ne suffisent pas."
  - "Forge installe PHP depuis les paquets d'Ondřej Surý, pas depuis Ubuntu."
  - "Il faut donc mettre PHP à jour soi-même, serveur par serveur."
  - "Forge recommande son bouton « Update PHP »."
  - "Sauf que ce soir, Forge ne répond pas, et il reste le SSH."
---
::

## Pourquoi votre serveur Forge n'est pas à jour

Un serveur avec les mises à jour automatiques d'Ubuntu n'est pas protégé pour autant, parce que Forge installe PHP depuis les paquets d'Ondřej Surý et non depuis Ubuntu, et que `unattended-upgrades` ne prend que les mises à jour de sécurité d'Ubuntu. [L'avis de Forge](https://laravel.com/forge/docs/knowledge-base/php-security-release-october-2026){target="_blank" rel="noopener"} le dit clairement : il faut mettre PHP à jour soi-même, serveur par serveur, version par version.

Forge recommande de passer par son tableau de bord, onglet PHP, bouton « Update PHP ». L'avantage, c'est qu'il répare au passage la source des paquets. Sauf que ce soir, Forge ne répond pas, et il reste le SSH.

::scene
---
draw: ["terminal", "sudo -i", "FIXED=\"8.5.12 8.4.27 8.3.36 8.2.35\"", "=== RÉSULTAT"]
steps:
  - "Connectez-vous en root, puis collez le bloc."
  - "Il tourne sur Ubuntu et Debian, avec Nginx ou Apache."
  - "Comptez quelques secondes de coupure par version de PHP."
  - "Dans le résultat, chaque version de PHP doit avoir sa coche."
  - "Et chaque domaine un code HTTP 200, 301 ou 302."
---
::

## La commande pour mettre à jour PHP en SSH

Connectez-vous en root (`sudo -i`), puis collez ce bloc. Il tourne sur Ubuntu et sur Debian, avec Nginx et PHP-FPM (la configuration d'un serveur Forge) ou avec Apache, en PHP-FPM comme en mod_php. Avec LiteSpeed, il ne convient pas : voir plus bas.

```bash
FIXED="8.5.12 8.4.27 8.3.36 8.2.35"
export DEBIAN_FRONTEND=noninteractive NEEDRESTART_MODE=a LC_ALL=C
echo "=== $(hostname) – $(lsb_release -ds 2>/dev/null)"
WEB=""; for w in nginx apache2 lsws; do systemctl is-active --quiet $w && WEB="$WEB $w"; done
echo "Serveur web :${WEB:- aucun détecté}"
MODPHP=$(ls /etc/apache2/mods-enabled/ 2>/dev/null | grep -oE '^php[0-9.]+\.load' | grep -oE '[0-9]+\.[0-9]+')
[ -n "$MODPHP" ] && echo "⚠️ Apache mod_php activé (PHP $MODPHP) – cas le plus risqué selon PHP"
echo "$WEB" | grep -q lsws && echo "⚠️ LiteSpeed détecté : PHP vient des paquets lsphp, utiliser la procédure LiteSpeed"
for f in $(grep -l 'launchpad.*ondrej/php' /etc/apt/sources.list.d/* 2>/dev/null); do cp "$f" /root/$(basename "$f").bak; sed -i 's#https\?://ppa\.launchpad\(content\)\?\.net/ondrej/php/ubuntu#https://ppa.setup-php.com/ondrej/php/ubuntu#' "$f"; echo "Source modifiée : $f"; done
apt-get update 2>&1 | grep -iE 'err.*php|gpg|no_pubkey'
for v in $(ls /etc/php); do
  C=$(apt-cache policy php$v-common | awk '/Candidate/ {print $2}' | cut -d- -f1)
  if [ -n "$C" ] && echo "$FIXED" | grep -qwF "$C"; then
    echo "PHP $v : installation de $C..."
    apt-get install -qq --only-upgrade -y -o Dpkg::Options::="--force-confold" $(dpkg -l "php$v*" "libapache2-mod-php$v*" 2>/dev/null | awk '/^ii/ {print $2}') >/dev/null
  else
    echo "PHP $v : ⚠️ PAS DE CORRECTIF (installé : $(dpkg-query -W -f='${Version}' php$v-common 2>/dev/null), candidat : $(apt-cache policy php$v-common | awk '/Candidate/ {print $2}')) – protection temporaire seulement"
  fi
done
sed -i 's/^;\?session.upload_progress.enabled.*/session.upload_progress.enabled = 0/' /etc/php/*/fpm/php.ini /etc/php/*/apache2/php.ini /etc/php/*/cgi/php.ini 2>/dev/null
for s in $(systemctl list-units --type=service --no-legend --plain 'php*-fpm*' | awk '{print $1}'); do systemctl restart "$s"; done
echo "$WEB" | grep -q apache2 && systemctl restart apache2
for a in $(ls /home/*/*/artisan /home/*/*/current/artisan 2>/dev/null); do sudo -u $(stat -c %U $a) php $a queue:restart >/dev/null 2>&1; done
echo "=== RÉSULTAT"
grep -H '^session.upload_progress.enabled' /etc/php/*/fpm/php.ini /etc/php/*/apache2/php.ini 2>/dev/null | sed 's#^/etc/php/#PROTECTION #'
FPMV=$(grep -rhoE 'php[0-9.]+-fpm' /etc/nginx/ /etc/apache2/ 2>/dev/null | grep -oE '[0-9]+\.[0-9]+' | sort -u)
[ -z "$FPMV$MODPHP" ] && echo "Aucun site n'utilise PHP : PHP n'est pas exposé sur le web sur ce serveur"
chk(){ if [ -n "$2" ] && echo "$FIXED" | grep -qwF "$2"; then echo "VERSION PHP ($1) : $2 ✅ corrigée"; else echo "VERSION PHP ($1) : $2 ❌ NON corrigée"; fi; }
for v in $FPMV; do chk "php-fpm $v" "$(/usr/sbin/php-fpm$v -v 2>/dev/null | head -1 | awk '{print $2}')"; done
for v in $MODPHP; do chk "mod_php $v" "$(dpkg-query -W -f='${Version}' libapache2-mod-php$v 2>/dev/null | cut -d- -f1)"; done
DOMS=$( { grep -RhE '^\s*server_name\s' /etc/nginx/sites-enabled/ /etc/nginx/conf.d/ 2>/dev/null | sed -E 's/^\s*server_name\s+//;s/;.*//'; grep -RhiE '^\s*(ServerName|ServerAlias)\s' /etc/apache2/sites-enabled/ 2>/dev/null | sed -E 's/^\s*\S+\s+//'; } | tr -s ' \t' '\n' | sed 's/:.*//' | grep -vE '^$|^_$|^localhost$|^[0-9.]+$|default|\*' | sort -u)
for d in $DOMS; do echo "DOMAINE : $d → HTTP $(curl -s -o /dev/null -m 10 -w '%{http_code}' https://$d)"; done
echo "DATE : $(date -u '+%d/%m/%Y à %H:%M') (UTC)"
```

Comptez quelques secondes de coupure par version de PHP, le temps que PHP-FPM redémarre. Si vous avez le choix de l'heure, prenez celle où il y a le moins de visiteurs.

Ce qu'on doit voir dans le résultat :

- `PROTECTION` : `session.upload_progress.enabled = 0` pour chaque fichier (fpm et/ou apache2).
- `✅` pour chaque version utilisée (php-fpm ou mod_php).
- HTTP `200`, `301` ou `302` pour chaque domaine.
- « LiteSpeed détecté » : ce script ne convient pas, il faut passer par la procédure lsphp (plus bas).

::scene
---
draw: ["checklist", "Serveur web", "Source des paquets", "Correctif présent", "Mise à jour", "Précaution", "Redémarrage", "Bilan"]
steps:
  - "Elle repère le serveur web et répare la source des paquets."
  - "Elle vérifie que le correctif est là, puis met à jour les paquets."
  - "Elle coupe une fonction de PHP par précaution, puis redémarre PHP-FPM."
  - "Elle fait le bilan : chaque version de PHP, puis chaque domaine."
  - "502, PHP-FPM ne tourne pas. 000, pas de réponse du tout."
---
::

## Ce que fait la commande, étape par étape

**1. Elle repère le serveur web.** Elle affiche ceux qui tournent parmi Nginx, Apache et LiteSpeed. Elle signale aussi mod_php, le cas le plus risqué selon PHP, parce que l'attaque passe avant même que le code de l'application ne s'exécute, dans le processus d'Apache lui-même. Et elle prévient si LiteSpeed tourne, parce que son PHP vient d'autres paquets, que ce script ne touche pas.

**2. Elle répare la source des paquets.** Les vieux serveurs Forge pointent encore vers Launchpad, l'adresse d'origine du dépôt `ondrej/php`. Forge utilise désormais `ppa.setup-php.com`, un miroir de ce dépôt. La boucle `for f in …` remplace l'une par l'autre, après avoir copié le fichier d'origine dans `/root/` (`.bak`). C'est l'étape que fait le bouton de Forge, et celle qu'on oublie en SSH.

**3. Elle vérifie que le correctif est bien là.** `apt-get update` n'affiche que les erreurs qui concernent PHP ou les clés GPG. Puis, pour chaque version installée (`ls /etc/php`), `apt-cache policy` donne la version que l'on va recevoir. Si elle ne figure pas dans la liste `FIXED`, la commande n'installe rien et le dit, en affichant la version installée et la version proposée. C'est volontaire, parce que ce soir, certains paquets n'avaient pas encore atteint les miroirs, surtout sur les serveurs ARM (8.4 et 8.5 sur arm64, selon [le mainteneur du miroir](https://github.com/shivammathur/setup-php/issues/1139){target="_blank" rel="noopener"}).

**4. Elle met à jour tous les paquets de cette version.** `--only-upgrade` n'installe rien de nouveau, `--force-confold` garde vos `php.ini` et vos pools PHP-FPM tels quels. Le module Apache (`libapache2-mod-php`) est mis à jour avec le reste. Les variables du début évitent qu'apt ou `needrestart` ne s'arrêtent pour poser une question. `LC_ALL=C` force apt à répondre en anglais : sur un serveur réglé en français, il écrit « Candidat » au lieu de « Candidate », et la commande ne trouverait aucune version.

**5. Elle coupe une fonction de PHP par précaution.** `session.upload_progress.enabled = 0` fait partie des parades temporaires recommandées par PHP, relayées par le [NCSC néerlandais](https://github.com/NCSC-NL/php2shell){target="_blank" rel="noopener"}. Elle protège en partie les versions pas encore corrigées. En contrepartie, les barres de progression d'envoi de fichiers basées sur cette fonction ne marchent plus. Si votre site n'en a pas, laissez-la coupée. La commande la coupe dans les `php.ini` de PHP-FPM, d'Apache et de CGI.

**6. Elle redémarre PHP-FPM, Apache et les files d'attente Laravel.** Tant qu'un processus n'a pas redémarré, il garde l'ancien PHP en mémoire. La commande redémarre tous les services `php*-fpm`, puis Apache s'il tourne (un `restart` complet, car avec mod_php un `reload` ne suffit pas), puis lance `php artisan queue:restart` pour chaque application Laravel trouvée dans `/home`, sous l'utilisateur propriétaire. Si vous utilisez Horizon, Reverb ou Octane, redémarrez-les aussi : `php artisan horizon:terminate`, `php artisan reverb:restart`, et pour Octane, un redémarrage complet de son programme Supervisor (`octane:reload` ne suffit pas).

**7. Elle fait le bilan.** D'abord la ligne de protection de l'étape 5, fichier par fichier. Ensuite, pour chaque version de PHP utilisée par Nginx ou Apache, la version de PHP-FPM ou de mod_php installée, avec ✅ ou ❌. Si aucun site n'utilise PHP, elle le dit : PHP n'est alors pas exposé sur le web sur ce serveur. Enfin, elle appelle chaque domaine déclaré dans la configuration de Nginx (`server_name`) et d'Apache (`ServerName`, `ServerAlias`) et affiche le code HTTP : `200`, `301` ou `302`, le site répond ; `502`, PHP-FPM ne tourne pas, allez voir ; `000`, pas de réponse du tout (domaine qui ne pointe plus vers ce serveur, certificat absent).

::scene
---
draw: ["flow", "Inventaire", "Vérifier", "Corriger"]
link: ["Voir Termius", "https://termius.com/"]
steps:
  - "Avec un parc entier, je fais l'inventaire avec l'API de Forge."
  - "Puis Termius vérifie en SSH sur tous les serveurs en même temps."
  - "Chaque site sort sur une ligne, avec sa version réelle de PHP."
  - "Les versions non corrigées se mettent à jour par l'API, sans SSH."
  - "Les files d'attente ne redémarrent pas toutes seules."
---
::

## Plusieurs serveurs Forge avec l'API et Termius

Avec un ou deux serveurs, on se connecte, on colle la commande, c'est fini. Avec un parc entier, il faut d'abord savoir quel site tourne sur quel PHP, puis vérifier partout. Je fais ça en deux temps : l'API de Forge pour l'inventaire et la mise à jour, [Termius](https://termius.com/){target="_blank" rel="noopener"} pour vérifier en SSH sur tous les serveurs en même temps.

### L'inventaire avec l'API Forge

Il faut un jeton : dans Forge, menu du profil, **API**, puis *Create token*. Les droits en lecture suffisent pour l'inventaire. Pour lancer la mise à jour par l'API, il faut aussi les droits de gestion des serveurs. La nouvelle API est découpée par organisation (`https://forge.laravel.com/api/orgs/{org}/…`). Les points d'entrée utiles, d'après [sa spécification OpenAPI](https://forge.laravel.com/api/docs.openapi){target="_blank" rel="noopener"} :

| Requête | Ce qu'elle donne |
|---|---|
| `GET /orgs` | Le `slug` de chaque organisation |
| `GET /orgs/{org}/servers` | IP, port SSH, version d'Ubuntu, PHP par défaut des sites et de la ligne de commande |
| `GET /orgs/{org}/servers/{id}/sites` | Chaque site, avec sa `php_version` |
| `GET /orgs/{org}/servers/{id}/php/versions` | Les versions de PHP installées, avec leur identifiant |
| `PUT /orgs/{org}/servers/{id}/php/versions/{php_id}` | Met cette version à jour vers le dernier correctif : le bouton « Update PHP », sans le tableau de bord |

Ce petit script Python fait le tour de tout, sans rien modifier. Il n'a besoin que de Python, déjà présent sur macOS et Linux :

```python
#!/usr/bin/env python3
# Inventaire PHP de tous les serveurs Forge (lecture seule).
# FORGE_TOKEN=... python3 forge-php.py         → serveurs, versions de PHP, sites
# FORGE_TOKEN=... python3 forge-php.py --ssh   → blocs ~/.ssh/config pour Termius
import json, os, sys, urllib.request

API = "https://forge.laravel.com/api"
TOKEN = os.environ["FORGE_TOKEN"]

def get(path):
    """GET paginé : renvoie tous les éléments de data[]."""
    items, url = [], f"{API}{path}?page[size]=100"
    while url:
        req = urllib.request.Request(url, headers={"Authorization": f"Bearer {TOKEN}", "Accept": "application/json"})
        with urllib.request.urlopen(req) as r:
            body = json.load(r)
        items += body.get("data", [])
        nxt = (body.get("links") or {}).get("next")
        url = (nxt if nxt.startswith("http") else "https://forge.laravel.com" + nxt) if nxt else None
    return items

for org in get("/orgs"):
    slug = org["attributes"]["slug"]
    for srv in get(f"/orgs/{slug}/servers"):
        a, sid = srv["attributes"], srv["id"]
        if "--ssh" in sys.argv:
            print(f"Host {a['name']}\n  HostName {a['ip_address']}\n  Port {a['ssh_port']}\n  User forge\n")
            continue
        php = get(f"/orgs/{slug}/servers/{sid}/php/versions")
        print(f"\n■ {a['name']}  {a['ip_address']}  Ubuntu {a['ubuntu_version']}  [org {slug}, serveur {sid}]")
        print("  PHP installés : " + ", ".join(f"{p['attributes']['version']} (id {p['id']})" for p in php))
        for site in get(f"/orgs/{slug}/servers/{sid}/sites"):
            print(f"  - {site['attributes']['name']:<40} {site['attributes'].get('php_version')}")
```

L'API a une limite, elle donne la branche (`php83`) sans le numéro de correctif. Elle dit qu'un site tourne en PHP 8.3, mais ne dit pas s'il est en 8.3.35 ou en 8.3.36. Pour ça, il faut aller voir sur le serveur.

### Vérifier partout avec Termius

Le même script, lancé avec `--ssh`, écrit une entrée SSH par serveur :

```bash
FORGE_TOKEN=votre_jeton python3 forge-php.py --ssh >> ~/.ssh/config
```

Dans Termius : **Hosts**, menu de **New Host**, **Import**, puis **~/.ssh** ([documentation](https://docs.termius.com/getting-started/import-existing-hosts/){target="_blank" rel="noopener"}). Tous les serveurs arrivent d'un coup. L'utilisateur est `forge` : votre clé SSH doit être enregistrée dans Termius et déclarée dans Forge pour ce compte.

Ensuite, **Vault**, **Snippets**, **New Snippet**, et ce script. Il n'a pas besoin de root :

```bash
FIXED="8.5.12 8.4.27 8.3.36 8.2.35"
for f in /etc/nginx/sites-enabled/*; do
  v=$(grep -ohE 'php[0-9.]+-fpm' "$f" | head -1 | grep -oE '[0-9]+\.[0-9]+'); [ -z "$v" ] && continue
  r=$(/usr/sbin/php-fpm$v -v 2>/dev/null | head -1 | awk '{print $2}')
  echo "$FIXED" | grep -qwF "$r" && e="✅" || e="❌"
  echo "$(hostname) | $(basename "$f") | PHP $r $e"
done
```

Ouvrez le snippet, cochez tous les serveurs et cliquez sur **Run** : Termius ouvre un onglet par serveur et y lance le script ([documentation des snippets](https://docs.termius.com/terminal/snippets.md){target="_blank" rel="noopener"}). **Save targets** garde la sélection pour la prochaine fois. Chaque site sort sur une ligne : serveur, site, version réelle de PHP-FPM, ✅ ou ❌.

### Corriger les ❌

Le plus simple passe par l'API, sans SSH ni mot de passe. L'identifiant de la version (`php_id`) est celui affiché par l'inventaire :

```bash
curl -X PUT -H "Authorization: Bearer $FORGE_TOKEN" -H "Accept: application/json" \
  https://forge.laravel.com/api/orgs/ORG/servers/SERVEUR/php/versions/PHP_ID
```

Forge répond tout de suite (`202`) et fait la mise à jour dans la foulée. Attendez une minute, puis relancez le snippet Termius. Pour passer plutôt la grande commande de ce billet via Termius, il faut être root : avec l'utilisateur `forge`, `sudo -i` demande le mot de passe sudo du serveur, celui que Forge affiche à sa création, différent pour chaque serveur. Sur tout un parc, l'API est plus simple.

Dans les deux cas, les files d'attente ne redémarrent pas toutes seules, il faut donc un dernier snippet avec `php artisan queue:restart` (et `horizon:terminate` avec Horizon) dans chaque application.

::scene
---
draw: ["sides", "Debian", "Ubuntu"]
steps:
  - "Sur Debian, c'est plus simple : le dépôt de sécurité livre le correctif."
  - "Mais sur Ubuntu, le correctif ne change pas le numéro de version."
  - "PHP 8.3 corrigé affiche toujours 8.3.6."
  - "La commande n'y voit pas de correctif. Vérifiez le journal du paquet."
  - "LiteSpeed et FrankenPHP ont leur propre PHP, à mettre à jour à part."
---
::

## Sans Forge : Debian et Ubuntu

Sur une Debian qui utilise le PHP de la distribution, c'est plus simple : les correctifs passent par le dépôt de sécurité de Debian, comme le reste. D'après [le récapitulatif de Mattias Geniar](https://ma.ttias.be/php-cve-2026-109618-patch/){target="_blank" rel="noopener"}, les paquets corrigés sont `8.4.27-1~deb13u1` pour Debian 13 et `8.2.35-1~deb12u1` pour Debian 12.

```bash
sudo apt-get update
apt-cache policy php8.4-fpm      # ou php8.2-fpm sur Debian 12
sudo apt-get install --only-upgrade $(dpkg -l 'php8.4*' 'libapache2-mod-php8.4' 2>/dev/null | awk '/^ii/ {print $2}')
sudo systemctl restart php8.4-fpm
```

Si `unattended-upgrades` est actif, il a peut-être déjà installé le correctif. Vérifiez quand même la version, et que PHP-FPM a bien redémarré. Avec Apache et mod_php, c'est `sudo systemctl restart apache2` : un `reload` ne suffit pas.

Si vous utilisez le dépôt `packages.sury.org` (plusieurs versions de PHP sur Debian), la commande du début fonctionne telle quelle : elle ne touche qu'aux sources Launchpad et compare la version candidate à la liste. Mais là aussi, ce soir, les paquets arm64 avaient du retard.

Un piège sur **Ubuntu sans Forge**, avec le PHP d'Ubuntu : la distribution reporte le correctif sur son ancienne version sans changer le numéro. PHP 8.3 corrigé sur Ubuntu 24.04 s'appelle `8.3.6-0ubuntu0.24.04.13`, et `php -v` affiche toujours 8.3.6. La commande du début n'y reconnaît pas une version corrigée : elle n'installe rien et affiche « PAS DE CORRECTIF ». Sur ces serveurs, passez par la méthode Debian juste au-dessus (en remplaçant `8.4` par `8.3`), puis vérifiez dans le journal du paquet que le correctif est bien là :

```bash
zgrep -E 'CVE-2026-10961[89]' /usr/share/doc/php8.3-fpm/changelog.Debian.gz
```

### Avec LiteSpeed ou CyberPanel

OpenLiteSpeed et LiteSpeed n'utilisent ni PHP-FPM ni mod_php, mais leurs propres paquets, `lsphp` (par exemple `lsphp83`), installés dans `/usr/local/lsws/`. C'est le cas de CyberPanel, que j'utilise sur un VPS Hostinger sous AlmaLinux (je l'ai raconté dans [ma migration de cPanel vers CyberPanel](/fr/20260327-cpanel-cyberpanel-migration)). La commande du début ne les voit pas. La procédure :

```bash
# AlmaLinux, Rocky
sudo dnf upgrade 'lsphp*'
# Ubuntu, Debian
sudo apt-get install --only-upgrade $(dpkg -l 'lsphp*' | awk '/^ii/ {print $2}')
# puis, dans les deux cas
sudo pkill lsphp
/usr/local/lsws/lsphp83/bin/php -v
```

`pkill lsphp` arrête les processus PHP : LiteSpeed les relance à la première visite, avec la nouvelle version. Vérifiez que celle-ci figure bien dans le tableau des versions corrigées : si le paquet n'est pas encore sorti, la parade `session.upload_progress` se règle dans le `php.ini` de chaque `lsphp` (`/usr/local/lsws/lsphp83/etc/php/8.3/litespeed/php.ini` sur Ubuntu, par exemple).

Dernier cas : FrankenPHP embarque son propre PHP, qu'apt ne met pas à jour. Il faut passer à FrankenPHP 1.13.2, ou reconstruire l'image Docker.

::scene
---
draw: ["clock", "Dans une heure"]
steps:
  - "Si la commande affiche « PAS DE CORRECTIF », relancez-la dans une heure."
  - "En attendant, la parade réduit le risque sans le supprimer."
  - "Cloudflare bloque les attaques connues, offre gratuite comprise."
  - "Mettre hors ligne un site vitrine reste l'option la plus sûre."
  - "En PHP 8.1 ou plus ancien, aucune attente ne servira."
---
::

## Si le correctif n'est pas encore disponible

Si la commande affiche « PAS DE CORRECTIF », comparez les deux versions entre parenthèses. Sauf sur Ubuntu avec le PHP d'Ubuntu (voir plus haut), le paquet corrigé n'a pas encore atteint votre miroir. Relancez-la dans une heure. En attendant :

- **La parade `session.upload_progress`** est déjà appliquée par la commande. Elle réduit le risque sans le supprimer.
- **Cloudflare** a déployé des règles de pare-feu contre les attaques connues, pour tous ses clients, offre gratuite comprise, selon [Help Net Security](https://www.helpnetsecurity.com/2026/10/21/php2shell-php-vulnerabilities-patched-cve-2026-109618-cve-2026-109619/){target="_blank" rel="noopener"}. Si votre site passe par Cloudflare, c'est une protection de plus. Le pare-feu de Cloudflare m'a déjà débarrassé de robots indésirables, quand [mon blog dépassait la limite CPU de Cloudflare Workers](/fr/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec).
- **Le NCSC britannique** conseille de mettre hors ligne ce qui ne peut pas être corrigé tout de suite. Pour un site vitrine qui peut attendre demain matin, c'est l'option la plus sûre.

Et si le serveur tourne encore en PHP 8.1 ou plus ancien, aucune attente ne servira : il faut installer une version suivie et y basculer les sites.

::scene
---
draw: ["bug"]
steps:
  - "Le bilan vérifie le PHP sur le disque, pas celui en mémoire."
  - "Une commande cherche les processus restés sur les anciens fichiers."
  - "Aucune ligne : tout va bien. Sinon, redémarrez le processus indiqué."
---
::

## Vérifier qu'aucun processus ne garde l'ancien PHP

Le bilan de la commande vérifie la version de PHP-FPM installée sur le disque, mais pas celle qui tourne en mémoire. Pour être sûr qu'aucun processus, PHP-FPM, un worker oublié ou un script lancé à la main, ne tourne encore avec les anciens fichiers :

```bash
sudo grep -lsE 'php.*\(deleted\)$' /proc/[0-9]*/maps
```

S'il n'y a aucune ligne en sortie, plus rien n'utilise l'ancienne version de PHP. Sinon, le numéro dans le chemin (`/proc/<numéro>/maps`) est celui du processus à redémarrer.

Tant que vous êtes en SSH sur un serveur WordPress, vérifiez aussi que Redis ne prend pas toute la mémoire : j'explique [comment vider et limiter une mémoire Redis pleine](/fr/20261031-redis-plein-vps-wordpress-vider-limiter).

::scene
---
draw: ["bots", "PHP"]
steps:
  - "Une faille qui donne la main sans mot de passe, des attaques en cours."
  - "Il n'y a pas grand-chose à analyser, il faut corriger."
  - "Les robots ne visent personne en particulier. Ils essaient tout, partout."
  - "Ce soir, ils essaient PHP2Shell."
  - "Je vous laisse, la nuit va être longue."
---
::

## Je vous laisse

Avec une faille qui donne la main sans mot de passe, sur le langage qui fait tourner une bonne partie du Web, et des attaques déjà en cours, il n'y a pas grand-chose à analyser, il faut corriger. J'expliquais hier à propos d'un [WordPress piraté](/fr/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre) que les robots ne visent personne en particulier et qu'ils essaient tout, partout. Ce soir, ils essaient PHP2Shell.

Je vous laisse… la nuit va être longue.

**Mise à jour du 20 novembre 2026** : un mois plus tard, PHP et nginx ont de nouveau des failles critiques. La suite est ici : [corriger les failles de session PHP et nginx2root sur Ubuntu](/fr/20261120-failles-php-nginx2root-corriger-serveur-ubuntu).

---

*Photo : [Panumas Nikhomkhai](https://www.pexels.com/photo/1148820/), Pexels.*

---
*[Jean-Luc Houédanou](https://houedanou.com), en SSH ce soir, un serveur après l'autre*
