---
name: scenes-billet
description: |
  Écrire l'animation d'un billet du blog : les blocs `::scene` posés dans le texte, qui résument
  le billet scène par scène avec la bibliothèque d'animations du blog. À utiliser pour TOUT
  nouveau billet (content/fr et content/en) et pour toute retouche des scènes d'un billet :
  plan des scènes, phrases courtes, choix des dessins, liens, vérifications.
---

# Les scènes d'un billet

L'animation d'un billet est un résumé en motion design : des scènes plein écran qui avancent
au défilement, faites avec la bibliothèque d'animations du blog. Ce n'est pas une vidéo, et on
n'en fabrique pas. Le lecteur choisit entre « Texte » et « Animation » : les scènes se suivent
seules, sans le texte du billet. Elles doivent donc se comprendre sans lui.

Le mot d'ordre de l'auteur est la **cohérence** : les scènes suivent le plan du billet, disent
ce que dit le billet, et le dessin montre ce que dit la phrase.

## Ce que le site fait tout seul

Ne pas l'écrire dans le billet :

- la **carte de titre** de chaque partie : l'intertitre en grand, avec son numéro (« 02 / 06 ») ;
- le **sommaire** dans chaque scène : la liste des parties, celle en cours, la barre d'avancement ;
- la **lecture automatique**, le choix « Texte | Animation », les fonds qui alternent.

Le site les tire des intertitres `##` du billet. Un intertitre clair fait donc une bonne carte
de titre et une bonne ligne de sommaire.

## Le plan

1. Une **scène d'ouverture**, en tête du texte, avant le premier paragraphe : de quoi on parle
   (qui, quoi, quand). Elle n'a pas de titre. La miniature est déjà sur le premier écran, à côté
   du titre : la scène d'ouverture prend un dessin ou une autre image, pas `["photo"]` seul.
2. Une **scène par partie**, posée juste avant son intertitre `##`. Son titre est cet intertitre.
3. Pas de scène pour « Sources » ni pour la FAQ.

Qui lit seulement les scènes doit comprendre le billet : les points de chaque partie, dans
l'ordre du texte, l'avis de l'auteur là où il le donne, et sa conclusion dans la dernière scène.

Repères selon le billet :

| Billet | Ce que les scènes doivent dire |
|---|---|
| Opinion | le fait, les détails, l'avis de l'auteur, quoi faire |
| Tutoriel | le problème, la cause, les étapes, la vérification |
| Test ou avis | le produit, le prix, les plus, les moins, le verdict |
| Alerte | ce qui arrive, comment ça marche, les signaux, quoi faire |

## Les phrases

- **2 à 5 phrases** par scène, **75 caractères au plus**. Viser 40 à 60. Une idée par phrase.
  Une phrase longue se coupe en deux.
- **Rien d'inventé** : chaque chiffre, date, nom et lien vient du billet.
- Un nom propre est expliqué à sa première apparition (« Hugging Face, où l'on partage des
  modèles d'IA »).
- La voix de l'auteur (`VOICE.md`) : reprendre ses mots, couper ses phrases plutôt que les
  réécrire. Pas de tiret cadratin. Passer le skill `signes-ecriture-ia`.
- Français et anglais : même nombre de scènes, mêmes dessins, même nombre de phrases.

Ces phrases sont écrites à la place de l'auteur : **lui en donner la liste complète**, en
français et en anglais, à chaque fois.

## Le bloc

```
::scene
---
draw: ["lock", "open"]
steps:
  - "Un humain."
  - "L'employé avait retiré la surveillance, sans autorisation."
  - "Il avait ouvert aux agents un accès partiel à internet."
---
::

## Qui a configuré ça ?
```

Phrases et listes toujours entre guillemets doubles. Champs facultatifs : `link`, `tone`
(`marine`, `creme`, `cuivre`, `nuit`, `peche`) et `flip` (dessin à gauche).

## Le dessin

Il doit montrer ce que disent les phrases. Dans l'ordre :

1. **Une image du billet.** Si la partie a une capture ou une photo, la scène la montre :
   `draw: ["photo", "/images/articles/omarchy-lens.webp"]`. `["photo"]` seul montre la miniature.
   Pas d'image prise ailleurs (logo, photo de presse) sans l'accord de l'auteur.
2. **Un dessin de la bibliothèque**, avec les mots du billet :
   `draw: ["robot", "après le mariage"]`.
3. **Un dessin fait pour le billet**, quand le sujet le mérite : un composant dans
   `components/animatics/`, déclaré dans `CUSTOM` (`components/content/Scene.vue`), comme
   `["mariage", "agents"]`.

La bibliothèque (`components/animatics/drawings/`) :

- appareils : `phone laptop watch screens fold blackout headphones printer pads vr disk cable`
- écrans : `terminal browser tiles versus swap number bars curve checklist chat mail flow layers
  folder cloud clean speed search pen bug`
- argent et sécurité : `lock hook shield bots server card transfer coins tag mask atm wifi
  scale house`
- monde : `calendar clock glass megaphone plane car metro parcel pin church meeting cinema
  stars radar feed bulb basket flower jacket penguin`
- idées : `robot vectors word chip shrink wave noel gears book sides photo`

Avant d'utiliser un dessin, lire sa fiche dans [`dessins.md`](dessins.md) : ce qu'il montre,
les mots qu'il affiche (`a[0]`, `a[1]`), ceux qu'il exige, leur longueur, et ses moments
(« 0,35 à 0,6 » : entre 35 % et 60 % de la scène). Un dessin ajouté ou changé : mettre sa fiche
à jour.

Les mots du dessin suivent la règle des phrases : ils viennent du billet, chiffres compris, et
ils sont écrits dans la langue du billet (« Go » en français, « GB » en anglais). Varier les
dessins dans un même billet.

**Caler le dessin sur les phrases.** Le dessin avance de 0 à 1 pendant les phrases : avec 5
phrases, la troisième occupe 0,4 à 0,6. Ce que le dessin montre à ce moment doit être ce que
la phrase dit : le compteur arrive au chiffre quand la phrase le donne, le cadenas s'ouvre
quand la phrase parle de la protection retirée. Sinon, changer l'ordre des phrases ou régler
le dessin.

## Le lien

Si la partie parle d'une application ou d'un fichier à télécharger, la scène porte un bouton :

```
link: ["Télécharger Blink", "https://shop.mercurialtones.com/products/blink"]
```

L'adresse est celle du billet, jamais une nouvelle. L'ouvrir avant, pour vérifier qu'elle
marche et qu'elle mène au bon endroit.

## Vérifier

1. `node scripts/check-scenes.mjs` (lancé aussi par `yarn build`) : place des blocs, nombre et
   longueur des phrases, français et anglais alignés, dessins connus avec les mots qu'ils
   exigent, images présentes, chiffres et liens présents dans le billet.
   `node scripts/check-scenes.mjs <bout du nom>` ne vérifie qu'un billet.
2. Regarder chaque scène dans le navigateur (`npx nuxt dev`), sur ordinateur et sur
   téléphone : aucune phrase coupée, le dessin dit la même chose que la phrase.
3. Essayer la lecture automatique, le sommaire, « Lire le texte », et le réglage
   « réduire les animations » du système.

Exemple complet : `content/fr/20261224-mariage-ia-openai-pas-mignon.md`.
