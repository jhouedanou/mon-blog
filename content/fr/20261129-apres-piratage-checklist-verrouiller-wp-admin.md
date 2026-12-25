---
title: "Après un piratage : la checklist pour verrouiller wp-admin"
createdAt: "2026-11-29T09:00:00Z"
image: "/images/articles/pexels-5380664.webp"
description: "Sécuriser l'admin WordPress après un piratage : double authentification, fichiers Duplicator oubliés, WP File Manager à supprimer. Commandes incluses."
searchIntent: "Comment sécuriser l'admin WordPress (wp-admin) après un piratage, et quelles portes vérifier une fois le site nettoyé ?"
tags: ["tutoriel", "wordpress", "sécurité", "dev"]
---

::scene
---
draw: ["lock", "open"]
steps:
  - "Trouver par où le pirate est entré dans un site WordPress ne suffit pas."
  - "Il faut aussi vérifier qu'il ne reste pas d'autres portes."
  - "Trois restent souvent ouvertes."
  - "Un wp-admin sans double authentification, des fichiers Duplicator oubliés."
  - "Et le plugin WP File Manager encore installé."
---
::

En octobre, j'expliquais comment [trouver par où le pirate est entré dans un site WordPress](/fr/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre), et je promettais un billet sur la suite, parce que trouver la porte ne suffit pas, il faut aussi vérifier qu'il n'en reste pas d'autres. Trois restent souvent ouvertes : un wp-admin sans double authentification, des fichiers Duplicator oubliés sur le serveur et le plugin WP File Manager encore installé.

Voici la checklist, commandes comprises.

::scene
---
draw: ["checklist", "Double authentification", "Comptes et sessions", "Fichiers Duplicator", "WP File Manager", "wp-login.php", "Éditeur de fichiers"]
steps:
  - "Activer la double authentification pour chaque administrateur."
  - "Supprimer les comptes en trop et les fichiers de Duplicator."
  - "Désinstaller WP File Manager, réserver wp-login.php à vos adresses IP."
  - "Couper l'éditeur de fichiers depuis l'administration."
  - "Les commandes wp se lancent sans plugins ni thème."
---
::

## La checklist

1. Activer la double authentification pour chaque administrateur, et vérifier qu'ils l'ont vraiment configurée.
2. Supprimer les comptes administrateurs en trop et fermer toutes les sessions.
3. Supprimer les fichiers d'installation et les archives de Duplicator.
4. Désinstaller WP File Manager, ou tout autre gestionnaire de fichiers.
5. Réserver `wp-login.php` à vos adresses IP quand c'est possible, et bloquer `xmlrpc.php`.
6. Couper l'éditeur de fichiers et l'installation de plugins depuis l'administration.

Comme dans le billet précédent, les commandes `wp` se lancent sans plugins ni thème, tant que vous n'êtes pas sûr que le site est propre :

```bash
wp() { command wp --path=/var/www/monsite --skip-plugins --skip-themes "$@"; }
```

::scene
---
draw: ["terminal", "wp plugin install two-factor --activate", "AUCUNE 2FA"]
link: ["Voir Two Factor", "https://wordpress.org/plugins/two-factor/"]
steps:
  - "Elle ferme la porte même quand le mot de passe est connu."
  - "Le plus simple est le plugin Two Factor."
  - "Par contre, installer le plugin ne protège personne."
  - "Chaque utilisateur doit l'activer dans son profil."
  - "Un administrateur en « AUCUNE 2FA » la configure ou perd son rôle."
---
::

## 1. La double authentification, pour de vrai

Sur le site du billet précédent, c'est un mot de passe deviné qui a ouvert la porte, et la double authentification la ferme même quand le mot de passe est connu. Elle n'est pas intégrée à WordPress, il faut passer par un plugin. Le plus simple est [Two Factor](https://wordpress.org/plugins/two-factor/){target="_blank" rel="noopener"}, développé par des contributeurs de WordPress et [utilisé pour les comptes de WordPress.org eux-mêmes](https://make.wordpress.org/meta/2022/12/22/two-factor-auth-progress-for-wordpress-org/){target="_blank" rel="noopener"}.

```bash
wp plugin install two-factor --activate
```

Par contre, installer le plugin ne protège personne. Chaque utilisateur doit activer la double authentification dans son profil (une application d'authentification, un code par e-mail ou des codes de secours), et le plugin [n'a pas de réglage pour l'imposer](https://github.com/WordPress/two-factor/issues/255){target="_blank" rel="noopener"}. Il faut donc vérifier, compte par compte, qui l'a vraiment fait :

```bash
for id in $(wp user list --role=administrator --field=ID); do
  login=$(wp user get "$id" --field=user_login)
  methodes=$(wp user meta get "$id" _two_factor_enabled_providers --format=json 2>/dev/null)
  case "$methodes" in ''|'""'|'[]'|'null') echo "$login : AUCUNE 2FA" ;; *) echo "$login : $methodes" ;; esac
done
```

Un administrateur qui affiche « AUCUNE 2FA » garde la porte ouverte pour tout le monde. Soit il la configure aujourd'hui, soit il perd le rôle Administrateur. Et pensez aux codes de secours, parce qu'un rédacteur qui change de téléphone sans les avoir gardés ne pourra plus se connecter.

::scene
---
draw: ["clean", "admins"]
steps:
  - "C'est le ménage de base, mais je le refais à chaque fois."
  - "Listez les administrateurs, avec leur date de création."
  - "Un compte créé le jour de l'attaque est supprimé."
  - "Le rédacteur qui a le rôle Administrateur repasse Éditeur."
  - "Puis wp config shuffle-salts déconnecte tout le monde, pirate compris."
---
::

## 2. Moins d'administrateurs, plus aucune session

Ça, c'est le ménage de base, mais je le refais à chaque fois. Listez les administrateurs, avec leur date de création :

```bash
wp user list --role=administrator --fields=ID,user_login,user_email,user_registered
```

Un compte créé le jour de l'attaque, ou que personne ne reconnaît, est supprimé (en attribuant ses contenus à un vrai compte). Un rédacteur qui a le rôle Administrateur « parce que c'était plus simple » repasse Éditeur :

```bash
wp user delete <ID-suspect> --reassign=<ID-du-vrai-admin>
wp user set-role <identifiant> editor
```

Puis on déconnecte tout le monde, pirate compris, en changeant les clés secrètes de `wp-config.php` :

```bash
wp config shuffle-salts
```

::scene
---
draw: ["folder", "Duplicator", "out"]
steps:
  - "Duplicator crée une archive de tout le site et un fichier installer.php."
  - "Sans nettoyage, ils restent à la racine, accessibles à n'importe qui."
  - "En février 2020, plus de 60 000 tentatives de télécharger wp-config.php."
  - "Cherchez les restes, puis regardez dans les logs si quelqu'un est passé."
  - "Ensuite, on supprime, et on vérifie que installer.php répond bien 404."
---
::

## 3. Les fichiers Duplicator oubliés

[Duplicator](https://wordpress.org/plugins/duplicator/){target="_blank" rel="noopener"} sert à copier ou à déménager un site. Il crée une archive qui contient tout le site, base de données comprise, et un fichier `installer.php` qui la décompresse sur le nouveau serveur. Le problème, c'est l'après. Si personne ne clique sur « Remove Installation Files » à la fin de la migration, ces fichiers restent à la racine du site, accessibles à n'importe qui qui connaît leur nom. Et [supprimer le plugin ne les supprime pas](https://duplicator.com/knowledge-base/do-i-need-to-do-anything-after-step-4-is-completed/){target="_blank" rel="noopener"}.

Ce n'est pas une crainte théorique. Les anciennes versions de Duplicator ne nettoyaient pas correctement `installer.php`, ce qui permettait [d'exécuter du code sans être connecté](https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/duplicator/duplicator-130-unauthenticated-remote-code-execution){target="_blank" rel="noopener"}. En 2022, une autre faille donnait [l'adresse de l'archive complète à un visiteur anonyme](https://nvd.nist.gov/vuln/detail/CVE-2022-2551){target="_blank" rel="noopener"} (corrigée en version 1.4.7). Et en février 2020, Wordfence a bloqué [plus de 60 000 tentatives de téléchargement de `wp-config.php`](https://www.wordfence.com/blog/2020/02/active-attack-on-recently-patched-duplicator-plugin-vulnerability-affects-over-1-million-sites/){target="_blank" rel="noopener"} par une faille de Duplicator, sur un plugin installé sur plus d'un million de sites. Avec `wp-config.php`, le pirate a le mot de passe de la base de données.

Cherchez les restes, à la racine et dans les dossiers de sauvegarde du plugin :

```bash
cd /var/www/monsite
find . -maxdepth 3 \( -name 'installer.php' -o -name 'installer-backup.php' \
  -o -name 'installer-bootlog_*' -o -name '*_archive.zip' -o -name '*_archive.daf' \
  -o -name 'dup-installer' \) -print
ls -la wp-content/backups-dup-lite wp-content/backups-dup-pro wp-snapshots 2>/dev/null
```

Avant de les effacer, regardez dans les logs si quelqu'un est déjà passé les chercher :

```bash
zgrep -h -E 'installer(-backup)?\.php|_archive\.(zip|daf)|dup-installer|action=duplicator_download' ~/enquete/logs/*
```

Une ligne en `200` sur une archive, depuis une IP que vous ne connaissez pas, veut dire que quelqu'un a téléchargé une copie complète du site. Dans ce cas, changez aussi le mot de passe de la base de données (et mettez à jour `wp-config.php`), ainsi que tous les mots de passe et clés d'API qui étaient dans la base ou dans les réglages des plugins.

Ensuite, on supprime, et on vérifie que `https://votresite.com/installer.php` répond bien `404` :

```bash
rm -rf installer.php installer-backup.php installer-bootlog_* *_archive.zip *_archive.daf dup-installer
curl -s -o /dev/null -w '%{http_code}\n' https://votresite.com/installer.php
```

Si le site n'a plus de migration prévue, désinstallez aussi Duplicator. Les archives de `backups-dup-lite`, si vous voulez les garder, vont sur votre ordinateur ou sur un stockage externe, pas dans un dossier du site.

::scene
---
draw: ["swap", "WP File Manager", "SFTP"]
steps:
  - "WP File Manager ajoute un explorateur de fichiers dans l'administration."
  - "Tout compte administrateur, pirate compris, peut envoyer des fichiers PHP."
  - "Faille exploitée en septembre 2020. Il était sur plus de 700 000 sites."
  - "Désinstallez-le. SFTP ou SSH font le même travail."
  - "Faites de même pour les autres gestionnaires de fichiers."
---
::

## 4. WP File Manager, à désinstaller

[WP File Manager](https://wordpress.org/plugins/wp-file-manager/){target="_blank" rel="noopener"} ajoute un explorateur de fichiers dans l'administration. C'est pratique quand on n'a pas de FTP, mais ça veut dire que n'importe quel compte administrateur, y compris celui d'un pirate, peut lire, modifier et envoyer des fichiers PHP sur le serveur, sans passer par aucun des réglages de WordPress.

Et ce plugin a déjà servi de porte d'entrée sans même avoir besoin d'un compte. En septembre 2020, Wordfence a signalé une faille [exploitée sur un plugin installé sur plus de 700 000 sites](https://www.wordfence.com/blog/2020/09/700000-wordpress-users-affected-by-zero-day-vulnerability-in-file-manager-plugin/){target="_blank" rel="noopener"}. Un fichier d'exemple, `connector.minimal.php`, permettait d'envoyer un fichier PHP sans être connecté, et les pirates y déposaient des portes dérobées dans le dossier `lib/files` du plugin. C'est la [CVE-2020-25213](https://nvd.nist.gov/vuln/detail/CVE-2020-25213){target="_blank" rel="noopener"}, corrigée en version 6.9.

Si le plugin est sur le site, regardez d'abord s'il a servi :

```bash
zgrep -h -E 'wp-file-manager/lib/php/connector|wp-file-manager/lib/files/' ~/enquete/logs/*
find wp-content/plugins/wp-file-manager/lib/files -type f 2>/dev/null
```

Puis désinstallez-le. Pour les rares fois où il faut toucher un fichier, SFTP ou SSH font le même travail, avec une connexion qui n'a rien à voir avec WordPress.

```bash
wp plugin deactivate wp-file-manager && wp plugin delete wp-file-manager
```

Faites de même pour les autres gestionnaires de fichiers et les plugins qui permettent d'éditer du code depuis l'administration.

::scene
---
draw: ["browser", "wp-login.php", "403"]
steps:
  - "Si vos adresses IP ne changent pas, fermez wp-login.php au reste du monde."
  - "Ne fermez pas tout /wp-admin/ : admin-ajax.php sert aussi aux visiteurs."
  - "Testez depuis une autre connexion que la page répond bien 403."
  - "Si votre IP change tout le temps, comme en 4G, oubliez cette étape."
  - "Bloquez xmlrpc.php seulement si aucun service ne s'en sert."
---
::

## 5. Réserver la page de connexion

Si les administrateurs se connectent toujours depuis les mêmes adresses IP (le bureau, une IP fixe, un VPN), le plus efficace est de fermer `wp-login.php` au reste du monde. Sans connexion, pas de cookie d'administration, et wp-admin ne sert plus à rien. Sous Nginx, dans le bloc `server` du site :

```nginx
location = /wp-login.php {
    allow 203.0.113.10;   # IP du bureau
    allow 198.51.100.24;  # IP du VPN
    deny all;
    # reprenez ici les deux lignes de votre bloc « location ~ \.php$ »
    include snippets/fastcgi-php.conf;
    fastcgi_pass unix:/run/php/php8.3-fpm.sock;
}

location = /xmlrpc.php {
    deny all;
}
```

Ne fermez pas tout le dossier `/wp-admin/` de la même façon, parce que `admin-ajax.php`, qui s'y trouve, sert aussi aux visiteurs (formulaires, paniers, chargements). Vérifiez la configuration avec `sudo nginx -t` avant de recharger, et testez depuis une autre connexion que la page répond bien `403`.

Si votre IP change tout le temps, comme avec une connexion 4G, oubliez cette étape. La double authentification reste alors la vraie serrure, et un plugin qui limite les tentatives de connexion évite au moins de noyer les logs.

Pour `xmlrpc.php`, bloquez-le seulement si aucun service ne s'en sert, comme l'application mobile WordPress ou Jetpack.

::scene
---
draw: ["terminal", "define( 'DISALLOW_FILE_EDIT', true );"]
steps:
  - "Le pirate avait installé son propre plugin depuis l'administration."
  - "Dans wp-config.php, DISALLOW_FILE_EDIT désactive l'éditeur de fichiers."
  - "DISALLOW_FILE_MODS bloque aussi l'installation de plugins."
  - "Les mises à jour se font alors en SSH."
  - "Ces réglages ne concernent pas un gestionnaire de fichiers déjà installé."
---
::

## 6. Plus de code depuis l'administration

C'était la fin du billet précédent, et je le remets dans la liste parce que sur le site du billet précédent, le pirate a installé son propre plugin depuis l'administration. Dans `wp-config.php`, au minimum :

```php
define( 'DISALLOW_FILE_EDIT', true );
```

Ça désactive l'éditeur de fichiers des plugins et des thèmes. Pour aller plus loin, `DISALLOW_FILE_MODS` bloque aussi l'installation et la mise à jour des plugins depuis l'administration, avec la contrepartie que les mises à jour se font alors en SSH. Attention, ces réglages ne concernent que les outils de WordPress, et pas un gestionnaire de fichiers déjà installé, d'où l'étape 4.

::scene
---
draw: ["shield"]
steps:
  - "Aucune de ces trois portes ne demande un pirate de génie."
  - "Une migration sans nettoyage, un plugin oublié, un simple mot de passe."
  - "Les robots qui tournent sur tous les sites WordPress font le reste."
  - "Donc voilà, cette checklist, je la passe sur chaque site qu'on me confie."
  - "Piraté ou pas."
---
::

## Ce que j'en retiens

Aucune de ces trois portes ne demande une faille inconnue ou un pirate de génie. Une migration terminée sans nettoyage, un plugin installé une fois et oublié, des administrateurs protégés par un simple mot de passe, et les robots qui tournent sur tous les sites WordPress font le reste.

Donc voilà, cette checklist, je la passe maintenant sur chaque site WordPress qu'on me confie, piraté ou pas.

---

*Photo : [Pexels](https://www.pexels.com/photo/5380664/){target="_blank" rel="noopener"}.*

---
*[Jean-Luc Houédanou](https://houedanou.com), qui supprime les `installer.php` des autres*
