---
title: "CSS persistant dans DevTools : au-delà du F5"
createdAt: "2026-04-01"
image: "/images/articles/dev/01.webp"
description: "Vos retouches CSS disparaissent au rafraîchissement ? Pour un CSS persistant, Chrome DevTools a les Local Overrides et les Workspaces. Configuration pas à pas."
updatedAt: "2026-10-08T12:00:00Z"
searchIntent: "Comment rendre des modifications CSS persistantes dans Chrome DevTools avec Local Overrides et Workspaces."
tags: ["tutoriel", "dev"]
---

::scene
---
draw: ["laptop", "Chrome", "DevTools"]
steps:
  - "Tout ce que vous modifiez dans DevTools disparaît au rafraîchissement."
  - "Deux fonctions rendent votre CSS persistant."
  - "Les Local Overrides gardent une copie locale des fichiers d'un site."
  - "Les Workspaces écrivent directement dans les fichiers de votre projet."
  - "Il vous faut Chrome à jour et, pour la phase 2, un projet servi en local."
---
::

Par défaut, tout ce que vous modifiez dans Chrome DevTools disparaît au prochain rafraîchissement. Deux fonctions rendent votre CSS persistant : les **Local Overrides**, qui gardent une copie locale des fichiers d'un site et la réinjectent à chaque chargement, et les **Workspaces**, qui écrivent directement dans les fichiers de votre projet.

**Prérequis** : Google Chrome à jour et, pour la phase 2, un projet servi en local (par exemple sur `http://localhost:3000`).

::scene
---
draw: ["photo", "/images/articles/dev/03.webp"]
steps:
  - "Dans Sources puis Overrides, choisissez un dossier vide et autorisez."
  - "Modifiez la règle body dans Elements, la page devient bleu clair."
  - "Le petit point violet confirme que Chrome utilise une copie locale."
  - "Rafraîchissez avec F5, le fond reste bleu clair."
  - "Une règle venue d'une balise style du HTML n'est pas enregistrée."
---
::

## Phase 1 : Rendre le CSS persistant avec les « Local Overrides »

Cette méthode est la plus simple pour conserver vos modifications « live », même si vous rafraîchissez la page.

### Étape 1 : préparation de l'environnement

Il faut d'abord donner à DevTools un dossier local où ranger les fichiers que vous allez modifier.

Action : Ouvrez l'inspecteur (F12), allez dans l'onglet **Sources**, puis localisez le sous‑onglet **Overrides**. Pour l'instant, cet onglet est vide. Préparez un dossier vide sur votre bureau (ici nommé `devtools_overrides`).

![Chrome DevTools ouvert sur l'onglet Sources > Overrides, encore vide, avec un dossier devtools_overrides sur le bureau](/images/articles/dev/01.webp)

### Étape 2 : activer les Overrides et valider la sécurité

Chrome a besoin de votre permission explicite pour écrire sur votre disque dur.

Action : Cliquez sur le bouton **+ Select folder for overrides** (Sélectionner un dossier pour les overrides). Choisissez le dossier `devtools_overrides` créé à l'étape 1. Une barre jaune apparaît en haut de Chrome : cliquez sur **Autoriser (Allow)**.

![Bouton Select folder for overrides dans DevTools et barre jaune demandant l'accès au dossier, avec les boutons Allow et Deny](/images/articles/dev/02.webp)

### Étape 3 : vérifier la persistance après un refresh

Une fois l'autorisation donnée, vos modifications CSS sont automatiquement sauvegardées en local.

Action : Modifiez, par exemple, la règle `body { background-color: lightblue; }` dans l'onglet **Elements**. La page devient bleu clair. Observez le petit point violet dans la barre de navigation DevTools : il confirme que Chrome utilise une copie locale active.

![Page passée en bleu clair après modification de la règle body dans l'onglet Elements, avec le point violet de l'override actif](/images/articles/dev/03.webp)

Rafraîchissez la page (F5) : le fond reste bleu clair, car Chrome a injecté votre fichier local au lieu du fichier distant.

Une limite à connaître : si la règle CSS vient d'une balise `<style>` dans le fichier HTML, DevTools n'enregistre pas la modification faite dans le panneau Styles ([documentation Chrome](https://developer.chrome.com/docs/devtools/overrides)). Dans ce cas, modifiez le HTML dans l'onglet **Sources**.

::scene
---
draw: ["photo", "/images/articles/dev/05.webp"]
steps:
  - "Les Workspaces modifient directement votre projet local, dans Chrome."
  - "Dans Sources, onglet Workspace, ajoutez le dossier de votre projet."
  - "Modifiez la couleur du h1 dans style.css, depuis Chrome."
  - "Tant que vous ne faites pas Ctrl+S, rien n'est écrit sur le disque."
  - "Dès que vous sauvegardez, VS Code affiche la nouvelle version."
---
::

## Phase 2 : Workspaces, intégrer DevTools et VS Code (avancé)

Les Workspaces vous permettent de modifier directement votre projet local, en direct dans Chrome. Avec les frameworks modernes (Vue, Nuxt), il faut un workflow plus avancé (Vite, Webpack). C'est le cas de ce blog, [passé de WordPress à Nuxt](/fr/20241005-on-fait-un-peu-le-menage) pour devenir [un blog sans base de données](/fr/20241021-pendaison-de-cremaillere).

### Étape 1 : connecter le dossier du projet

Contrairement aux Local Overrides qui remplacent un fichier, les Workspaces fusionnent un dossier de fichiers réseaux (localhost:3000) avec votre dossier de fichiers locaux (`my-project`).

Action : Ouvrez Chrome sur votre projet local (ex : `http://localhost:3000`). Dans DevTools → **Sources**, allez sur l'onglet **Workspace** (il s'appelait **Filesystem** dans les anciennes versions de Chrome, comme sur la capture). Cliquez sur **Add folder manually**, choisissez votre dossier de projet `my-project`, puis autorisez l'accès. Chrome va automatiquement mapper (associer) vos fichiers réseaux aux fichiers locaux. Le petit point vert sur le fichier `style.css` confirme que le mapping a réussi.

![Onglet Filesystem de DevTools associant le dossier my-project au site localhost:3000, avec un point vert sur style.css](/images/articles/dev/04.webp)

### Étape 2 : le workflow non-destructif, Chrome ↔ VS Code

Vous pouvez maintenant travailler en « live-editing », sans quitter le navigateur, tout en gardant la main sur ce qui est écrit dans votre projet.

Action : Le projet tourne sur Chrome (gauche) et est ouvert dans VS Code (droite). Modifiez la couleur du `h1` dans le fichier `style.css`, depuis l'onglet **Sources** de Chrome. Le changement s'applique tout de suite à la page, et un astérisque signale dans DevTools que le fichier n'est pas encore enregistré.

![Chrome et VS Code côte à côte : la couleur du h1 passe à coral dans le fichier style.css mappé](/images/articles/dev/05.webp)

Tant que vous ne faites pas `CTRL+S` (sauvegarder) dans Chrome DevTools, rien n'est écrit sur le disque : vos essais ne cassent rien. Dès que vous sauvegardez, DevTools écrit dans le fichier source, et VS Code affiche la nouvelle version ([documentation Chrome](https://developer.chrome.com/docs/devtools/workspaces)).

---

::scene
---
draw: ["checklist", "Source Maps", "CSS/SCSS classique"]
steps:
  - "Avec Nuxt ou Vite, la persistance repose souvent sur les Source Maps."
  - "Assurez-vous que votre bundler génère les .map."
  - "Le CSS-in-JS et les styles calculés peuvent mal se mapper."
  - "Pour tester la persistance, restez sur du CSS/SCSS classique."
---
::

## Notes techniques et limites

- **Source Maps** : dans un workflow moderne (Nuxt, Vite), la persistance repose souvent sur la présence de Source Maps. Assurez‑vous que votre bundler génère les `.map` pour garder le mapping entre code source et code exécuté.
- **HMR / CSS-in-JS** : certaines transformations (CSS-in-JS, styles calculés dynamiquement) peuvent ne pas se mapper proprement. Pour tester la persistance, restez sur du CSS/SCSS classique.

::scene
---
draw: ["layers", "Local Overrides", "Workspaces"]
steps:
  - "Local Overrides pour du debug rapide."
  - "Workspaces pour le développement actif."
  - "DevTools sait aussi simuler d'autres tailles d'écran."
---
::

## Conclusion

Local Overrides pour du debug rapide, Workspaces pour le développement actif. DevTools sait aussi simuler d'autres tailles d'écran, par exemple pour [tester un site sur l'iPhone Duo](/fr/20260911-site-responsive-iphone-duo).

*Mise à jour du 8 octobre 2026 : dans les versions récentes de Chrome, l'onglet **Filesystem** s'appelle **Workspace**, et la connexion d'un dossier se fait via **Add folder manually**. Chrome peut aussi connecter le dossier automatiquement si votre serveur de développement sert un fichier `.well-known/appspecific/com.chrome.devtools.json` ([documentation Chrome sur les Workspaces](https://developer.chrome.com/docs/devtools/workspaces)). La phase 2 précise aussi que les modifications ne sont écrites sur le disque qu'au `Ctrl+S`, et la phase 1 signale que les styles déclarés dans le HTML ne sont pas enregistrés depuis le panneau Styles.*

---
*[Jean-Luc Houédanou](https://houedanou.com), distributeur officiel de Ctrl+S · #CtrlSLeRetour*
