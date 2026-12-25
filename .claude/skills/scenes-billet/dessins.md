# Les dessins de la bibliothèque

Référence pour choisir un dessin et ses mots sans relire le code. Elle décrit les 77 dessins de
`components/animatics/drawings/`, dans l'ordre de `FAMILIES` (`AnimaticDrawing.vue`), puis le
dessins faits main (`mariage`, `mpk`, `jensen`, `friends`, `pixel`). Tout vient du code. Ce qui n'a pas pu être tranché à la lecture est
marqué « à vérifier ».

## Comment lire cette page

**Les arguments.** Dans `draw: ["lock", "open"]`, `lock` est le nom du dessin. Ce qui suit, ce
sont ses arguments : `a[0]` est le premier (`"open"`), `a[1]` le deuxième, etc. Un nom inconnu
fait échouer `node scripts/check-scenes.mjs`.

**Le cadre.** Chaque dessin est un carré de 600 sur 600. Un mot peut être un texte, un chiffre
ou un emoji.

**La taille des mots.** Presque tous les mots sont ajustés par `fit` : le mot garde sa taille
maximale jusqu'à un certain nombre de caractères, puis il rétrécit pour tenir dans sa place.
Deux fois plus long, deux fois plus petit. Il n'est jamais coupé (sauf dans `terminal`). Dans
les fiches, « 7 car. » veut dire : pleine taille jusqu'à 7 caractères, espaces compris. C'est la
longueur conseillée.

**Les couleurs.** « En accent » : la couleur qui compte (`--hi`). « En retrait » : la couleur
qui reste derrière (`--soft`).

**Les exemples.** Les phrases données après « Ex. » sont inventées pour montrer le genre de
phrase. Ne pas les reprendre : les phrases d'une scène viennent du billet.

**Les nombres.** Un nombre s'écrit sans guillemets (`["number", 10.7, "Go"]`) : il reste un
nombre, et le dessin peut compter avec. Il est affiché selon la langue de la page (« 10,7 » en
français, « 10.7 » en anglais). `cable`, `stars`, `bars` et le comptage de `number` exigent de
vrais nombres. Vérifié dans l'analyseur des billets (`remark-mdc`) : les nombres et les listes
dans la liste gardent leur type. Aucun bloc `::scene` ne s'en sert encore : à vérifier à
l'écran au premier usage.

**Les mots, hors du français.** Sur une page qui n'est pas en français, `useDrawing.js`
transforme les arguments écrits en texte : « 70 % » devient « 70% », « 10,7 » devient « 10.7 »,
« 33 120 » devient « 33,120 », et les mots isolés « Go », « To », « Mo » deviennent « GB »,
« TB », « MB ». Attention : dans un billet anglais, le mot « Go » ou « To » écrit ainsi (avec
la majuscule) sera donc remplacé. `terminal` et le nom d'une barre de `bars` ne sont pas
transformés.

### La progression et les phrases

D'après `AnimaticScene.vue` :

- Le dessin reçoit une progression `p` qui va de 0 à 1 **pendant les phrases**.
- Une scène de partie s'ouvre sur sa carte de titre. Pendant la carte, le dessin est caché et
  ne bouge pas (`after(p)`) : il commence avec la première phrase. La scène d'ouverture n'a pas
  de carte : le dessin commence tout de suite.
- Dans les deux cas, avec `n` phrases, la phrase numéro `k` occupe la part `(k - 1) / n` à
  `k / n` de la progression du dessin.

| Phrases | 1re | 2e | 3e | 4e | 5e |
|---|---|---|---|---|---|
| 2 | 0 à 0,5 | 0,5 à 1 | | | |
| 3 | 0 à 0,33 | 0,33 à 0,67 | 0,67 à 1 | | |
| 4 | 0 à 0,25 | 0,25 à 0,5 | 0,5 à 0,75 | 0,75 à 1 | |
| 5 | 0 à 0,2 | 0,2 à 0,4 | 0,4 à 0,6 | 0,6 à 0,8 | 0,8 à 1 |

- Dans les fiches, « 0,35 à 0,6 » veut dire : entre 35 % et 60 % de cette progression
  (`s(0.35, 0.6)` dans le code, avec un départ et une arrivée en douceur).
- À la fin (`p` = 1), le dessin reste dans son état final avec la dernière phrase. Avec le
  réglage « réduire les animations », seul cet état final est montré (`useScrollScene.js`). Les
  fiches signalent les dessins dont l'état final efface quelque chose.

### Le rythme « un par un »

Beaucoup de dessins font arriver leurs éléments un par un avec `pop(i, n)`. Les moments ne
dépendent que du nombre d'éléments :

| Éléments | Moments d'arrivée |
|---|---|
| 1 | 0,08 à 0,57 |
| 2 | 0,08 à 0,33, puis 0,43 à 0,68 |
| 3 | 0,08 à 0,24, 0,31 à 0,48, 0,55 à 0,71 |
| 4 | 0,08 à 0,20, 0,26 à 0,38, 0,43 à 0,55, 0,61 à 0,73 |
| 5 | 0,08 à 0,18, 0,22 à 0,32, 0,36 à 0,46, 0,50 à 0,60, 0,64 à 0,74 |
| 8 | un toutes les 0,09 environ, de 0,08 à 0,75 |
| 9 | un toutes les 0,08 environ, de 0,08 à 0,76 |

Tout est en place avant 0,78.

### Le cas `photo`

`["photo", ...]` ne passe pas par la bibliothèque : `Scene.vue` affiche directement une image.

- `["photo", "/images/articles/x.webp"]` : cette image du billet. Le fichier doit exister dans
  `public/` (vérifié par `scripts/check-scenes.mjs`).
- `["photo"]` : la miniature du billet (`article.image`).
- L'image est montrée entière, jamais recadrée, avec des coins arrondis.
- Moments : 0 à 0,2, elle s'ouvre depuis son centre ; du début à la fin, elle recule un peu
  (de 1,08 à 1 fois sa taille).
- Pour : une partie qui a sa capture ou sa photo dans le billet.

### Les valeurs spéciales, en un coup d'œil

| Dessin | Argument | Valeur | Effet |
|---|---|---|---|
| `watch` | `a[0]` | `"off"` | l'écran reste éteint, rien n'est écrit |
| `curve` | `a[0]` | `"down"` | la courbe descend au lieu de monter |
| `folder` | `a[1]` | toute valeur non vide (usage : `"out"`) | les feuilles sortent du dossier au lieu d'y entrer |
| `lock` | `a[0]` | `"open"` | le cadenas s'ouvre au lieu de se fermer |
| `server` | `a[0]` | `"full"` | les jauges se remplissent au lieu de redescendre |
| `card` | `a[1]` | `"no"` | carte refusée au lieu de paiement sans contact |
| `wifi` | `a[0]` | `"cut"` | signal coupé et barré |
| `car` | `a[0]` | `"fly"` | la voiture décolle |
| `cinema` | `a[1]` | `"blur"` | le titre devient flou |
| `penguin` | `a[0]` | `"beard"` | une barbe pousse, puis disparaît |
| `word` | `a[1]` | toute valeur non vide | le mot passe en accent |

Valeurs que les dessins **ne reconnaissent pas** :

- `"up"` pour `curve` : même effet que rien (la courbe monte par défaut).
- `"ok"` pour `server` : même effet que toute valeur autre que `"full"`.
- `"thinking"` pour `robot` : le robot écrirait le mot « thinking » dans sa bulle.
- Les mots par langue (`{ fr: "NON", en: "NO" }`) : écrire le mot dans le billet de chaque langue.
- `terminal` et `checklist` sans argument :
  `["terminal"]` donne une fenêtre vide et `["checklist"]` quatre lignes grises.

Arguments obligatoires : `browser` (`a[0]`), `search` (`a[0]`), `cable` (deux nombres), `stars`
(deux nombres), `calendar` (deux nombres), `parcel` (deux étapes au moins), `bars` (une valeur
par barre).

## Appareils

`DrawDevices.vue` : `phone laptop watch screens fold blackout headphones printer pads vr disk cable`

### `phone`

- **Montre** : un téléphone qui monte dans le cadre, puis des bulles de message qui arrivent
  une par une. La dernière est en accent.
- **Arguments** : chaque argument est un message, une bulle (11 car.). 3 au plus : la 4e sort
  du téléphone. `""` donne une bulle sans texte. Sans argument : un téléphone vide.
- **Moments** : 0 à 0,12, le téléphone monte. Les bulles suivent le rythme « un par un » : avec
  3 messages, 0,08 à 0,24, 0,31 à 0,48, 0,55 à 0,71.
- **Pour** : une suite de notifications ou de SMS. Ex. : « Trois alertes en une heure. »

### `laptop`

- **Montre** : un ordinateur portable dont l'écran s'ouvre, puis une ou deux lignes qui se
  tapent à l'écran. La première est en grand et en accent.
- **Arguments** : `a[0]` la première ligne (7 car.), `a[1]` la seconde (13 car.). 2 lignes au
  plus : une 3e sort de l'écran. Sans argument : écran vide.
- **Moments** : 0 à 0,25, l'écran s'ouvre ; 0,25 à 0,5, la première ligne se tape ; 0,5 à
  0,75, la seconde.
- **Pour** : présenter un logiciel ou une machine. Ex. : « J'ai installé Omarchy sur le
  MacBook. »

### `watch`

- **Montre** : une montre ronde qui vibre, puis son écran s'allume en accent et affiche un mot.
  Deux anneaux s'écartent autour d'elle.
- **Arguments** : `a[0]` ce que l'écran affiche (6 car. ; un emoji convient). Valeur spéciale
  `"off"` : l'écran reste éteint, rien n'est écrit, et la montre vibre jusqu'à la fin. Absent :
  l'écran s'allume, vide.
- **Moments** : 0 à 0,35, la montre vibre, écran sombre ; 0,35 à 0,5, l'écran s'allume, le mot
  apparaît, la vibration s'arrête ; 0,4 à 0,7, les anneaux s'élargissent ; ils ont disparu à
  0,85.
- **Pour** : une notification au poignet. Ex. : « La montre vibre, l'écran reste noir. » (avec
  `"off"`)

### `screens`

- **Montre** : un écran d'ordinateur au centre. Un second, en accent, arrive par la droite et
  se range à côté. Un petit trait se dessine dessous.
- **Arguments** : `a[0]` le texte du premier écran (à gauche), `a[1]` celui du second (à
  droite). 7 car. chacun. Absent ou `""` : écran sans texte.
- **Moments** : 0 à 0,2, un seul écran ; 0,2 à 0,55, le second arrive ; 0,6 à 0,9, le trait.
- **Pour** : un deuxième écran qu'on branche. Ex. : « J'ai posé l'iMac à côté du Mac. »

### `fold`

- **Montre** : un téléphone pliable fermé qui se déplie. La seconde moitié, en accent, s'ouvre
  à droite.
- **Arguments** : `a[0]` le texte de la moitié gauche (visible dès le début), `a[1]` celui de
  la moitié droite. 5 car. chacun. Absent ou `""` : rien d'écrit.
- **Moments** : 0 à 0,2, fermé ; 0,2 à 0,65, il se déplie ; 0,6 à 0,75, `a[1]` apparaît ; 0,6 à
  0,8, un trait apparaît sous le téléphone.
- **Pour** : fermé puis ouvert, deux tailles, deux marques. Ex. : « 5,4 pouces fermé, 7,6
  ouvert. »

### `blackout`

- **Montre** : un écran allumé avec un mot. L'image devient noire. Dessous, neuf barres de son
  continuent de bouger.
- **Arguments** : `a[0]` le mot à l'écran (6 car.). Absent : écran allumé, vide.
- **Moments** : 0 à 0,35, écran allumé ; 0,35 à 0,45, il passe au noir ; les barres de son
  bougent du début à la fin. État final : écran noir, le mot n'est plus visible.
- **Pour** : une image qui disparaît alors que le son reste. Ex. : « Netflix : écran noir,
  mais le son continue. »

### `headphones`

- **Montre** : un casque audio. Des barres de son grandissent entre les deux écouteurs, puis
  battent.
- **Arguments** : `a[0]` une légende sous le casque (15 car.). Absent : pas de légende.
- **Moments** : 0,1 à 0,3, les barres grandissent ; ensuite elles battent jusqu'à la fin.
- **Pour** : un casque, une écoute. Ex. : « Le casque tient la journée. »

### `printer`

- **Montre** : une imprimante dont la page sort par le bas, avec un mot en tête de page et
  trois lignes. Un voyant clignote.
- **Arguments** : `a[0]` le mot imprimé (5 car.). Absent : la page avec ses lignes seules.
- **Moments** : 0,15 à 0,75, la page sort. Le mot sort de l'imprimante vers 0,5 à 0,6 (calcul
  d'après les coordonnées, à vérifier à l'écran). Le voyant clignote du début à la fin.
- **Pour** : une impression qui marche. Ex. : « L'imprimante sort enfin sa page sous Linux. »

### `pads`

- **Montre** : une boîte à rythmes de 16 pads qui s'allument en cadence.
- **Arguments** : `a[0]` une légende dessous (13 car.). Absent : pas de légende.
- **Moments** : pas de moment précis. Un motif de 8 temps tourne trois fois pendant la scène.
- **Pour** : la musique faite avec un sampler. Ex. : « Je fais mes boucles sur Koala. »

### `vr`

- **Montre** : un casque de réalité virtuelle. Cinq cubes grossissent et foncent vers le
  lecteur, en boucle.
- **Arguments** : `a[0]` une légende dessous (14 car.). Absent : pas de légende.
- **Moments** : pas de moment précis. La boucle des cubes passe trois fois.
- **Pour** : un jeu ou un casque de réalité virtuelle. Ex. : « Beat Saber reste le jeu à
  avoir. »

### `disk`

- **Montre** : deux disques côte à côte, chacun avec son étiquette. Neuf blocs sautent un par
  un du disque de gauche vers celui de droite.
- **Arguments** : `a[0]` l'étiquette du disque de départ (à gauche), `a[1]` celle du disque
  d'arrivée (à droite). 6 car. chacune. Absent : étiquette vide.
- **Moments** : 0,08 à 0,76, les neuf blocs passent, un toutes les 0,08 environ.
- **Pour** : une copie, un clonage, une sauvegarde. Ex. : « On clone le vieux disque sur le
  SSD. »

### `cable`

- **Montre** : un câble qui se branche, une jauge qui ne se remplit qu'en partie, et un
  compteur en watts. Le chiffre annoncé reste écrit en bas à droite.
- **Arguments** : `a[0]` la puissance annoncée (elle vaut la jauge pleine, affichée « 240 W »).
  `a[1]` la puissance réelle (le compteur monte jusque-là). Deux nombres sans guillemets, tous
  deux obligatoires : sans eux, le dessin écrit « NaN W ». Le « W » est ajouté par le dessin.
- **Moments** : 0 à 0,2, le câble descend ; 0,2 à 0,7, la jauge se remplit jusqu'à
  `a[1] / a[0]` et le compteur monte de 0 à `a[1]`.
- **Pour** : un chiffre promis et un chiffre réel, en watts. Ex. : « Le câble dit 240 W, le
  Mac en prend 87. »

## Écrans

`DrawScreens.vue` : `terminal browser tiles versus swap number bars curve checklist chat mail
flow layers folder cloud clean speed search pen bug`

### `terminal`

- **Montre** : une fenêtre de terminal sombre où des lignes se tapent l'une après l'autre.
- **Arguments** : chaque argument est une ligne. 9 lignes au plus (les suivantes sont
  ignorées). Une ligne de plus de 40 caractères est coupée (39 caractères, puis « … »). Pleine
  taille si la plus longue ligne fait 26 caractères au plus. Les lignes sont écrites telles
  quelles, dans toutes les langues. Sans argument : une fenêtre vide.
- **Moments** : les lignes se tapent à la suite et tout est écrit vers 0,8. 1 ligne : 0 à 0,72.
  2 lignes : 0 à 0,36, puis 0,4 à 0,76. 3 lignes : 0 à 0,24, 0,27 à 0,51, 0,53 à 0,77.
- **Pour** : une commande à lancer. Ex. : « Une commande suffit pour le savoir. »

### `browser`

- **Montre** : une fenêtre de navigateur. L'adresse se tape dans la barre. Puis, au choix : un
  grand mot ou un code remplit la page, ou une fausse page se construit (blocs sans texte).
- **Arguments** : `a[0]` l'adresse ou le nom du site (29 car.). Obligatoire : sans lui, le
  dessin tape « undefined ». `a[1]` le grand texte de la page, en accent (4 car. : « 503 »,
  « ! », « v2 »). Absent : la fausse page.
- **Moments** : 0 à 0,3, l'adresse se tape. Avec `a[1]` : 0,35 à 0,48, le grand texte arrive.
  Sans `a[1]` : 0,3 à 0,5, un bloc d'image ; 0,35 à 0,7, quatre lignes ; 0,52 à 0,86, trois
  cartes.
- **Pour** : un site qui répond, ou une erreur. Ex. : « Le site répond 503. »

### `tiles`

- **Montre** : un cadre d'écran où une fenêtre occupe toute la place, puis se partage : deux
  fenêtres, trois, puis quatre en mosaïque.
- **Arguments** : `a[0]` à `a[3]`, le texte de chaque fenêtre dans l'ordre d'arrivée. `a[0]`
  est la première, en accent ; elle finit en haut à gauche. `a[1]` finit en haut à droite,
  `a[2]` en bas à droite, `a[3]` en bas à gauche. 9 car. chacun. Absent : fenêtre sans texte.
- **Moments** : 0 à 0,1, une seule fenêtre ; 0,1 à 0,25, deux côte à côte ; 0,33 à 0,48, trois ;
  0,57 à 0,71, quatre.
- **Pour** : des fenêtres qui se rangent toutes seules, plusieurs applications à l'écran.
  Ex. : « Chaque fenêtre prend sa place sans la souris. »

### `versus`

- **Montre** : deux blocs l'un sur l'autre, un nom dans chacun. Celui du bas, en accent,
  grandit et prend la place de celui du haut.
- **Arguments** : `a[0]` le nom du haut, qui perd la place. `a[1]` le nom du bas, qui la
  prend. 7 car. chacun. Absent : bloc sans texte.
- **Moments** : 0 à 0,35, `a[0]` en grand et `a[1]` en petit ; 0,35 à 0,7, les tailles
  s'inversent ; ensuite `a[1]` est en grand.
- **Pour** : un produit qui en remplace un autre, un duel avec un gagnant. Ex. : « J'ai
  quitté Vercel pour Cloudflare. »

### `swap`

- **Montre** : un grand mot, barré d'un trait puis pâli. Si un second mot est donné, il monte
  dessous dans un bloc en accent.
- **Arguments** : `a[0]` le mot barré (7 car.). `a[1]` le mot qui le remplace (7 car.),
  facultatif : sans lui, seul le mot barré reste.
- **Moments** : 0 à 0,25, le mot seul ; 0,25 à 0,45, le trait le barre ; 0,45 à 0,6, il pâlit ;
  0,5 à 0,7, le second mot monte.
- **Pour** : une chose abandonnée, ou remplacée. Ex. : « Adieu WordPress, bonjour Nuxt. »

### `number`

- **Montre** : un très grand chiffre qui monte de 0 à sa valeur, une légende dessous, et une
  barre qui se remplit en même temps.
- **Arguments** : `a[0]` le chiffre (3 car. à pleine taille). Nombre sans guillemets : il
  compte de 0 à la valeur. Un entier compte sans décimale. Un décimal est arrondi à une
  décimale, même à l'arrivée (10.7 reste 10,7, mais 2.35 n'afficherait qu'une décimale).
  Texte entre guillemets : il est affiché fixe, sans comptage. `a[1]` l'unité ou la légende, en
  accent (12 car.). Absent : rien.
- **Moments** : 0,05 à 0,75, le chiffre monte et la barre se remplit. La valeur finale est
  atteinte à 0,75.
- **Pour** : le chiffre clé d'une partie. Ex. : « 62 % du trafic venait de robots. » (phrase à
  placer vers la fin, quand le compteur arrive)

### `bars`

- **Montre** : des barres horizontales à comparer. Chacune a son nom à gauche et sa valeur à
  droite. La dernière est en accent.
- **Arguments** : chaque argument est une liste `[nom, valeur, unité]`, par exemple
  `["bars", ["Seagate", 140, "Mo/s"], ["SSD", 1000, "Mo/s"]]`. `valeur` est un nombre sans
  guillemets, obligatoire : la plus grande valeur fait la barre pleine. `unité` est
  facultative. `nom` : 15 car. La valeur et l'unité sont en taille fixe : rester court (10
  caractères environ pour les deux). 4 barres au plus dans le cadre. Sans argument : rien.
- **Moments** : noms et valeurs sont écrits dès le début. Les barres grandissent en décalé :
  0,1 à 0,6, 0,25 à 0,75, 0,4 à 0,9. Une 4e barre (0,55 et après) s'arrête à 97 % de sa
  longueur.
- **Pour** : comparer des mesures. Ex. : « Le SSD va sept fois plus vite. »

### `curve`

- **Montre** : deux axes et une courbe qui se trace de gauche à droite. Elle monte, ou elle
  descend avec `"down"`.
- **Arguments** : `a[0]` : `"down"` pour une courbe qui tombe. Toute autre valeur, ou rien :
  elle monte. `a[1]` une étiquette (5 car.) dans le coin libre du haut. Absent : rien.
- **Moments** : 0,05 à 0,75, la courbe se trace ; 0,6 à 0,72, l'étiquette apparaît.
- **Pour** : une hausse ou une chute. Ex. : « Le cours a perdu 14 % en une heure. »

### `checklist`

- **Montre** : une liste de lignes avec des cases, cochées une par une.
- **Arguments** : chaque argument est une ligne (18 car.). 5 lignes à pleine hauteur ; au-delà,
  les lignes rapetissent. `""` : un trait gris à la place du texte. Sans argument : quatre
  lignes grises.
- **Moments** : rythme « un par un ». Avec 4 lignes : 0,08 à 0,20, 0,26 à 0,38, 0,43 à 0,55,
  0,61 à 0,73.
- **Pour** : des étapes à suivre, des points à vérifier. Ex. : « Trois réglages à faire. »

### `chat`

- **Montre** : des bulles de conversation qui arrivent tour à tour : à gauche (en retrait), à
  droite (en accent), à gauche.
- **Arguments** : chaque argument est le texte d'une bulle (12 car.), dans l'ordre. 3 au plus :
  la 4e sort du cadre. `""` : deux traits à la place du texte. Sans argument : trois bulles
  avec des traits.
- **Moments** : rythme « un par un ». Avec 3 bulles : 0,08 à 0,24, 0,31 à 0,48, 0,55 à 0,71.
- **Pour** : un échange, une discussion. Ex. : « Le client répond sur WhatsApp. »

### `mail`

- **Montre** : une enveloppe qui s'ouvre, et une lettre qui en sort avec un mot écrit dessus.
- **Arguments** : `a[0]` le mot sur la lettre (7 car.). Absent : une lettre avec un seul trait.
- **Moments** : 0,1 à 0,25, le rabat s'ouvre ; 0,2 à 0,6, la lettre monte.
- **Pour** : un courriel reçu. Ex. : « Un mail me réclame 358 dollars. »

### `flow`

- **Montre** : des cases empilées de haut en bas, une par étape, reliées par un trait. Elles
  s'allument l'une après l'autre. La dernière est en accent.
- **Arguments** : chaque argument est une étape (13 car.), de la première à la dernière. 3 au
  plus dans le cadre : avec 4, la pile dépasse un peu en haut et en bas. Les mots sont écrits
  dès le début, sur des cases éteintes.
- **Moments** : la première case s'allume tout de suite. 2 étapes : le trait se trace de 0,2 à
  0,5, la 2e case s'allume à 0,45. 3 étapes : la 2e case à 0,3, la 3e à 0,6 (traits : 0,13 à
  0,33 et 0,47 à 0,67).
- **Pour** : un passage d'un état à l'autre, une migration. Ex. : « De cPanel à CyberPanel. »

### `layers`

- **Montre** : des couches plates qui tombent et s'empilent de bas en haut. La dernière, tout
  en haut, est en accent.
- **Arguments** : chaque argument est une couche (15 car.), la première en bas. 5 au plus dans
  le cadre. Sans argument : rien.
- **Moments** : rythme « un par un ».
- **Pour** : des choses qui s'ajoutent l'une sur l'autre. Ex. : « Ubuntu, puis nginx, puis
  PHP. »

### `folder`

- **Montre** : un dossier avec son nom. Quatre feuilles y tombent une par une. Si `a[1]` est
  donné, elles en sortent, s'écartent et pâlissent.
- **Arguments** : `a[0]` le nom du dossier (10 car.). Absent : pas de nom. `a[1]` : toute
  valeur non vide (l'usage est `"out"`) fait sortir les feuilles au lieu de les faire entrer.
- **Moments** : rythme « un par un » pour 4 feuilles : 0,08 à 0,20, 0,26 à 0,38, 0,43 à 0,55,
  0,61 à 0,73.
- **Pour** : des fichiers qu'on range, ou qui s'échappent. Ex. : « Tout le dossier est sorti
  sur internet. » (avec `"out"`)

### `cloud`

- **Montre** : un nuage en accent avec un mot dedans. De petits fichiers montent vers lui, en
  boucle.
- **Arguments** : `a[0]` le mot dans le nuage (7 car.). Absent : nuage vide.
- **Moments** : pas de moment précis. La montée des fichiers passe deux fois.
- **Pour** : le stockage en ligne, un envoi vers un service. Ex. : « Tout part chez
  iCloud. »

### `clean`

- **Montre** : un anneau presque plein (92 %) qui se vide jusqu'à un tiers (32 %). Des points
  s'en échappent. Un mot au centre.
- **Arguments** : `a[0]` le mot au centre (6 car.). Absent : centre vide.
- **Moments** : 0 à 0,2, l'anneau est plein ; 0,2 à 0,75, il se vide et les points partent ;
  ils s'effacent entre 0,4 et 0,75.
- **Pour** : un disque nettoyé, un cache vidé. Ex. : « Redis vidé, la mémoire respire. »

### `speed`

- **Montre** : un compteur de vitesse. L'aiguille et l'arc montent de 12 % à 90 %. La légende
  change en cours de route.
- **Arguments** : `a[0]` la légende affichée avant 0,45. `a[1]` la légende affichée ensuite.
  11 car. chacune. Si `a[1]` est absent, la légende disparaît à 0,45.
- **Moments** : 0,2 à 0,7, l'aiguille monte ; à 0,45, la légende passe de `a[0]` à `a[1]`.
- **Pour** : un avant et un après, en vitesse. Ex. : « En Ethernet, plus de saccades. »

### `search`

- **Montre** : une barre de recherche où la requête se tape, puis trois résultats. Le premier,
  en accent, porte un texte.
- **Arguments** : `a[0]` la requête (17 car.). Obligatoire : sans elle, le dessin tape
  « undefined ». `a[1]` le texte du premier résultat (21 car.). Absent : des traits.
- **Moments** : 0 à 0,35, la requête se tape ; 0,38 à 0,48, le premier résultat ; 0,46 à 0,56,
  le deuxième ; 0,54 à 0,64, le troisième.
- **Pour** : ce qu'on trouve en cherchant. Ex. : « Le premier résultat est un piège. »

### `pen`

- **Montre** : l'outil plume d'un logiciel de dessin. Trois points d'ancrage avec leurs
  poignées apparaissent, et une courbe en accent se trace de l'un à l'autre.
- **Arguments** : `a[0]` une légende dessous (14 car.). Absent : pas de légende.
- **Moments** : 0,05 à 0,7, la courbe se trace. Les points arrivent à 0,02 à 0,1, 0,32 à 0,4
  et 0,62 à 0,7.
- **Pour** : le graphisme, le dessin vectoriel. Ex. : « Affinity fait le travail
  d'Illustrator. »

### `bug`

- **Montre** : 25 pastilles grises, comme des lignes de code. Une loupe se promène dessus,
  s'arrête, et un insecte en accent apparaît dedans.
- **Arguments** : aucun.
- **Moments** : 0 à 0,6, la loupe cherche ; 0,6 à 0,72, l'insecte apparaît ; ensuite il gigote.
- **Pour** : la recherche d'une panne. Ex. : « J'ai fini par trouver le coupable. » (phrase à
  placer après 0,6)

## Argent et sécurité

`DrawMoney.vue` : `lock hook shield bots server card transfer coins tag mask atm wifi scale house`

### `lock`

- **Montre** : un cadenas. Par défaut il est ouvert et il se ferme. Avec `"open"`, il est
  fermé et il s'ouvre.
- **Arguments** : `a[0]` : `"open"` pour qu'il s'ouvre. Toute autre valeur, ou rien : il se
  ferme. Aucun texte n'est écrit.
- **Moments** : sans `"open"` : 0 à 0,35, l'anse est levée ; 0,35 à 0,55, elle descend. Avec
  `"open"` : 0 à 0,35, fermé ; 0,35 à 0,6, l'anse se lève et pivote.
- **Pour** : ce qu'on verrouille, ou une protection retirée. Ex. : « L'employé avait retiré
  la surveillance. » (avec `"open"`)

### `hook`

- **Montre** : un champ de mot de passe où sept points s'écrivent. Un hameçon en accent
  descend dessus, puis remonte en emportant le champ.
- **Arguments** : `a[0]` une légende dessous, qui ne bouge pas (18 car.). Absent : pas de
  légende.
- **Moments** : 0,09 à 0,33, les sept points ; 0,2 à 0,5, l'hameçon descend ; 0,55 à 0,9, tout
  remonte.
- **Pour** : l'hameçonnage, un mot de passe volé. Ex. : « La fausse page prend votre mot de
  passe. »

### `shield`

- **Montre** : un bouclier en accent. Six flèches arrivent de tous les côtés, tapent dessus et
  repartent. Une coche se dessine sur le bouclier.
- **Arguments** : aucun.
- **Moments** : 0 à 0,3, le bouclier grandit. La première flèche touche à 0,28, la dernière à
  0,68, toutes sont reparties à 0,88. 0,5 à 0,75, la coche se dessine.
- **Pour** : une protection qui tient. Ex. : « La double authentification bloque
  l'attaque. »

### `bots`

- **Montre** : neuf petits robots avancent de gauche à droite. Une barrière en accent tombe.
  Trois sont passés, six restent bloqués devant. Un mot apparaît à droite de la barrière.
- **Arguments** : `a[0]` un mot très court, à droite de la barrière (2 car. à pleine taille, 5
  au plus : la place est étroite). Absent : pas de mot.
- **Moments** : 0 à 0,4, les robots avancent ; 0,4 à 0,6, la barrière tombe ; 0,6 à 0,7, le mot
  apparaît. Les trois robots passés continuent et sortent du cadre par la droite.
- **Pour** : des robots qu'on bloque. Ex. : « Cloudflare arrête les robots avant le
  serveur. »

### `server`

- **Montre** : quatre tiroirs de serveur, chacun avec une jauge et trois voyants qui
  clignotent. Avec `"full"`, les jauges se remplissent. Sinon, elles sont pleines au départ et
  redescendent à un quart.
- **Arguments** : `a[0]` : `"full"` pour des jauges qui se remplissent, du tiroir du bas vers
  celui du haut. Toute autre valeur (par exemple `"ok"`), ou rien : elles redescendent, du
  haut vers le bas. `a[1]` une légende dessous (13 car.). Absent : pas de légende. Pour une
  légende sans `"full"`, il faut quand même un `a[0]` (`"ok"`).
- **Moments** : avec `"full"` : 0,05 à 0,76 (tiroir du bas 0,05 à 0,4, tiroir du haut 0,41 à
  0,76). Sinon : 0,2 à 0,8 (tiroir du haut 0,2 à 0,5, tiroir du bas 0,5 à 0,8). Les voyants
  clignotent pareil dans les deux cas (le commentaire du code parle de voyants verts, le code
  ne le fait pas).
- **Pour** : un serveur saturé, ou une charge qui retombe. Ex. : « Redis a rempli toute la
  mémoire. » (avec `"full"`)

### `card`

- **Montre** : une carte bancaire qui monte en place, un nom en haut à droite. Avec `"no"` :
  elle tremble et une croix ronde en accent apparaît. Sinon : trois ondes de paiement sans
  contact.
- **Arguments** : `a[0]` le nom sur la carte (7 car.). Absent : pas de nom. `a[1]` : `"no"`
  pour une carte refusée. Toute autre valeur, ou rien : paiement sans contact.
- **Moments** : 0 à 0,2, la carte arrive. Avec `"no"` : 0,3 à 0,6, elle tremble ; 0,45 à 0,6,
  la croix. Sinon : les ondes à 0,42 à 0,52, 0,54 à 0,64 et 0,66 à 0,76.
- **Pour** : un paiement refusé, ou un paiement sans contact. Ex. : « Ma carte est refusée
  chez Adobe. » (avec `"no"`)

### `transfer`

- **Montre** : deux téléphones, un nom dans chacun. Un jeton rond en accent passe de celui de
  gauche à celui de droite, en arc. Une coche se dessine sur celui de droite.
- **Arguments** : `a[0]` l'expéditeur (à gauche), `a[1]` le destinataire (à droite). 6 car.
  chacun. `a[2]` le signe dans le jeton (1 ou 2 car., un emoji convient). Par défaut : « → ».
- **Moments** : 0,2 à 0,65, le jeton traverse ; 0,65 à 0,8, la coche.
- **Pour** : un envoi d'argent ou de données d'un compte à l'autre. Ex. : « L'argent passe
  de la banque à Orange. »

### `coins`

- **Montre** : neuf pièces tombent une à une et font une pile. Un mot au-dessus.
- **Arguments** : `a[0]` le mot ou le montant au-dessus (8 car.), écrit dès le début. Absent :
  pas de mot.
- **Moments** : 0,08 à 0,76, les pièces tombent.
- **Pour** : l'argent, un coût, un revenu. Ex. : « Au bout du compte, c'est l'argent qui
  décide. »

### `tag`

- **Montre** : une étiquette de prix en accent qui se balance au bout de son fil, de moins en
  moins fort. Le prix en grand. Si `a[1]` est donné, un ancien prix barré au-dessus.
- **Arguments** : `a[0]` le prix ou le mot en grand (4 car. à pleine taille ; « 700 FCFA »
  passe, en plus petit). `a[1]` l'ancien prix, plus petit et barré (7 car.), facultatif.
  Absent : étiquette vide.
- **Moments** : le balancement dure toute la scène et s'éteint à la fin. 0,3 à 0,5, le trait
  barre `a[1]`.
- **Pour** : un prix, une promotion, un produit gratuit. Ex. : « L'abonnement passe à 700
  FCFA. »

### `mask`

- **Montre** : une carte de compte avec son nom et six blocs pour le solde. Sous la carte, un
  œil se barre. Les six blocs deviennent des points, un par un.
- **Arguments** : `a[0]` le nom en haut de la carte (15 car.). Absent : pas de nom.
- **Moments** : 0,25 à 0,4, l'œil est barré ; 0,31 à 0,68, les blocs deviennent des points.
- **Pour** : une information qu'on cache. Ex. : « Le solde peut maintenant se masquer. »

### `atm`

- **Montre** : un distributeur de billets. Un rectangle en accent (une carte ou un billet, le
  code ne le dit pas) monte jusque sous la fente. Une croix « × » clignote à l'écran, puis
  reste allumée.
- **Arguments** : aucun.
- **Moments** : 0,05 à 0,3, le rectangle monte ; 0,4 à 0,85, la croix clignote ; après 0,85,
  elle reste allumée.
- **Pour** : un distributeur en panne, un service bancaire coupé. Ex. : « Plus aucun
  distributeur ne répond. »

### `wifi`

- **Montre** : le symbole du Wi-Fi, un point et trois arcs en accent. Par défaut, les arcs
  s'allument un à un et un texte se tape dessous. Avec `"cut"`, les arcs s'éteignent et un
  trait barre le symbole.
- **Arguments** : `a[0]` : `"cut"` pour la coupure (aucun texte). Tout autre texte : une
  légende tapée dessous (15 car.). Absent : les arcs seuls.
- **Moments** : par défaut : les arcs à 0,15 à 0,25, 0,3 à 0,4 et 0,45 à 0,55 ; le texte se
  tape de 0,4 à 0,75. Avec `"cut"` : les arcs s'éteignent du plus grand au plus petit, de 0,24
  à 0,58 ; le trait se trace de 0,55 à 0,75.
- **Pour** : une connexion qu'on règle, ou une coupure. Ex. : « Coupez le Wi-Fi pendant
  l'installation. » (avec `"cut"`)

### `scale`

- **Montre** : une balance à deux plateaux, un mot au-dessus de chacun. Elle hésite, puis
  penche à droite : le plateau droit, en accent, descend.
- **Arguments** : `a[0]` le mot du plateau gauche. `a[1]` le mot du plateau droit, celui qui
  pèse le plus à la fin. 5 car. chacun. Absent ou `""` : pas de mot.
- **Moments** : 0 à 0,3, elle oscille ; 0,3 à 0,7, elle se calme ; 0,4 à 0,75, elle penche à
  droite ; ensuite elle ne bouge plus.
- **Pour** : deux choix qu'on pèse, un arbitrage. Ex. : « Entre le prix et le confort, le
  prix l'emporte. » (le gagnant en `a[1]`)

### `house`

- **Montre** : une maison qui se construit : les murs, le toit en accent, la porte, deux
  fenêtres. Un mot sur le toit.
- **Arguments** : `a[0]` le mot sur le toit (4 car.). Absent : pas de mot.
- **Moments** : 0,05 à 0,35, les murs ; 0,3 à 0,55, le toit ; 0,5 à 0,6, la porte ; 0,55 à
  0,7, les fenêtres ; 0,6 à 0,75, le mot.
- **Pour** : ce qu'on construit, un emménagement. Ex. : « Le blog a une nouvelle maison. »

## Monde

`DrawWorld.vue` : `calendar clock glass megaphone plane car metro parcel pin church meeting
cinema stars radar feed bulb basket flower jacket penguin`

### `calendar`

- **Montre** : un calendrier mural dont le grand nombre défile d'une valeur à l'autre.
- **Arguments** : `a[0]` le nombre de départ, `a[1]` le nombre d'arrivée (des jours ou des
  années, en chiffres, avec ou sans guillemets). Obligatoires tous les deux : sinon le dessin
  écrit « NaN ». Pleine taille pour 2 chiffres ; une année (4 chiffres) passe, en plus petit.
- **Moments** : 0 à 0,12, `a[0]` ; 0,12 à 0,75, le nombre défile à vitesse constante ; `a[1]`
  est atteint à 0,75.
- **Pour** : du temps qui passe entre deux dates. Ex. : « Annoncée en 2017, toujours pas là
  en 2026. »

### `clock`

- **Montre** : une horloge dont les aiguilles tournent pendant toute la scène.
- **Arguments** : `a[0]` une légende dessous (12 car.). Avec elle, l'horloge remonte un peu
  pour lui faire de la place. Absent : pas de légende.
- **Moments** : pas de moment précis. La grande aiguille fait quatre tours, la petite un peu
  moins d'un tour.
- **Pour** : une attente, une durée. Ex. : « La réunion a duré deux heures. »

### `glass`

- **Montre** : un verre d'eau plein qui se vide en trois gorgées. Des bulles montent.
- **Arguments** : aucun.
- **Moments** : les gorgées à 0,15 à 0,25, 0,4 à 0,5 et 0,65 à 0,75. À la fin, il reste un
  peu plus d'un quart du verre.
- **Pour** : garder son calme, ou quelque chose qui baisse par paliers. Ex. : « Je bois un
  verre d'eau avant de répondre. »

### `megaphone`

- **Montre** : un porte-voix qui tremble. Trois ondes de bruit en accent apparaissent, puis
  battent.
- **Arguments** : `a[0]` une légende dessous, en accent (12 car.). Absent : pas de légende.
- **Moments** : les ondes à 0,15 à 0,25, 0,3 à 0,4 et 0,45 à 0,55 ; ensuite elles battent.
- **Pour** : une annonce, une polémique, du bruit. Ex. : « Tout le monde a donné son avis. »

### `plane`

- **Montre** : un avion en accent qui monte du bas à gauche vers le haut à droite, entre des
  nuages qui défilent. Il est secoué, puis vole droit.
- **Arguments** : `a[0]` une légende dessous (14 car.). Absent : pas de légende.
- **Moments** : 0 à 0,9, il monte. Les secousses sont fortes jusqu'à 0,55, puis se calment de
  0,55 à 0,85.
- **Pour** : un vol, un voyage mouvementé. Ex. : « Le vol a été secoué, puis tout s'est
  calmé. »

### `car`

- **Montre** : une voiture en accent qui roule, la route défile. Avec `"fly"`, elle se cabre
  et décolle, des flammes dessous.
- **Arguments** : `a[0]` : `"fly"` pour qu'elle décolle. Sinon elle roule. Aucun texte n'est
  écrit.
- **Moments** : 0 à 0,3, elle avance à sa place. Avec `"fly"` : les flammes dès 0,35 ; 0,35 à
  0,6, elle se cabre ; 0,35 à 0,8, elle monte.
- **Pour** : un trajet, ou une promesse de voiture volante. Ex. : « Elle devait même
  voler. » (avec `"fly"`)

### `metro`

- **Montre** : un métro de trois voitures, en accent, entre par la gauche sur un viaduc et
  s'arrête. Dessous, de l'eau ondule. Un mot en grand au-dessus.
- **Arguments** : `a[0]` le mot au-dessus (8 car.). Absent : pas de mot.
- **Moments** : 0 à 0,6, le métro arrive ; l'eau bouge du début à la fin.
- **Pour** : les transports, un chantier de ville. Ex. : « Le métro d'Abidjan roule déjà, en
  virtuel. »

### `parcel`

- **Montre** : un colis avance en sautillant le long d'une ligne. Les étapes de la ligne
  s'allument à son passage, leur nom écrit dessous.
- **Arguments** : chaque argument est une étape, dans l'ordre, du départ à l'arrivée. 2 au
  moins : avec une seule, le calcul des positions casse. Longueur : 10 car. pour 2 étapes, 7
  pour 3, 5 pour 4. Sans argument : la ligne et le colis seuls.
- **Moments** : 0,05 à 0,8, le colis avance. La première étape est allumée dès le début. Avec
  3 étapes, celle du milieu s'allume vers 0,42. La dernière s'allume vers 0,76. Le colis
  cesse de sautiller à 0,8.
- **Pour** : une livraison, un suivi de colis. Ex. : « Parti d'Amazon, attendu à Abidjan. »

### `pin`

- **Montre** : un plan de rues. Des cercles battent autour d'un point. Une épingle en accent
  tombe dessus. Le nom du lieu apparaît en bas à gauche.
- **Arguments** : `a[0]` le nom du lieu (6 car.). Absent : pas de nom.
- **Moments** : les cercles battent du début à la fin ; 0,3 à 0,55, l'épingle tombe ; 0,5 à
  0,65, le nom apparaît.
- **Pour** : un lieu qu'on trouve. Ex. : « Le téléphone est à Abobo. »

### `church`

- **Montre** : une église et sa croix. La cloche se balance. Deux fenêtres s'allument.
- **Arguments** : aucun.
- **Moments** : la cloche se balance du début à la fin ; 0,3 à 0,6, les fenêtres s'allument.
- **Pour** : une église, une paroisse. Ex. : « L'archidiocèse a son application. »

### `meeting`

- **Montre** : une table vue de dessus, un mot écrit dessus. Huit têtes viennent s'asseoir
  autour, une par une. L'une est en accent.
- **Arguments** : `a[0]` le mot sur la table (3 car.). Par défaut : « ? ».
- **Moments** : 0,08 à 0,75, les têtes arrivent.
- **Pour** : une réunion. Ex. : « Huit personnes pour une question d'un mail. »

### `cinema`

- **Montre** : une salle vue du fond, deux rangs de spectateurs. L'écran s'allume, un titre y
  apparaît. Avec `"blur"`, le titre devient flou.
- **Arguments** : `a[0]` le titre à l'écran (7 car.). Absent : écran allumé, vide. `a[1]` :
  `"blur"` pour flouter le titre.
- **Moments** : 0,05 à 0,25, l'écran s'allume ; 0,2 à 0,35, le titre apparaît ; avec `"blur"`,
  0,45 à 0,6, il se floute.
- **Pour** : un film, une série, ou des révélations qu'on cache. Ex. : « L'extension floute
  les titres. » (avec `"blur"`)

### `stars`

- **Montre** : cinq étoiles qui se remplissent de gauche à droite jusqu'à la note. La note en
  grand dessous (« 2,3/5 »).
- **Arguments** : `a[0]` la note, `a[1]` le maximum. Deux nombres sans guillemets,
  obligatoires. Il y a toujours cinq étoiles : la part remplie vaut `a[0] / a[1]`. La note est
  en taille fixe : 6 caractères au plus, barre comprise (« 7,5/10 »).
- **Moments** : la note est écrite dès le début ; 0,1 à 0,7, les étoiles se remplissent.
- **Pour** : une note, un avis. Ex. : « La critique lui donne 2,3 sur 5. »

### `radar`

- **Montre** : un écran radar. Le faisceau fait trois tours. Cinq échos apparaissent, puis
  s'effacent, et un signe apparaît au centre.
- **Arguments** : `a[0]` le signe au centre, en taille fixe (1 à 3 car.). Par défaut : « ? ».
- **Moments** : 0,1 à 0,43, les échos arrivent un par un ; 0,7 à 0,85, ils s'effacent ; 0,78 à
  0,92, le signe apparaît. État final : le signe seul, sans les échos.
- **Pour** : une alerte qui n'est pas ce qu'on croit. Ex. : « Le radar voit des missiles. Il
  n'y en a pas. »

### `feed`

- **Montre** : un téléphone dont le fil d'actualité défile vers le haut. Chaque publication a
  un avatar, un cœur et une barre de « j'aime » qui s'allonge.
- **Arguments** : chaque argument est un mot écrit sur une publication (11 car.). Les mots
  tournent sur les sept publications. Sans argument : des publications sans texte.
- **Moments** : 0 à 0,85, le fil défile (quatre publications environ passent) ; les barres
  s'allongent du début à la fin.
- **Pour** : les réseaux sociaux, un sujet dont tout le monde parle. Ex. : « Tout le fil ne
  parle que de GTA VI. »

### `bulb`

- **Montre** : une ampoule allumée avec ses rayons. Elle clignote, puis s'éteint.
- **Arguments** : aucun.
- **Moments** : 0 à 0,4, allumée ; 0,4 à 0,6, elle clignote ; à partir de 0,6, éteinte. État
  final : ampoule éteinte.
- **Pour** : une idée qui s'éteint, une coupure de courant. Ex. : « Puis le courant a
  sauté. » (phrase à placer vers 0,5)

### `basket`

- **Montre** : un panier de basket. Le ballon en accent part, tourne sur le cercle, puis
  retombe vers la gauche.
- **Arguments** : `a[0]` un mot en haut à gauche (6 car.). Absent : pas de mot.
- **Moments** : 0,05 à 0,5, le tir ; 0,5 à 0,7, le ballon tourne sur le cercle ; 0,7 à 0,95,
  il retombe.
- **Pour** : un échec de peu. Ex. : « Le code marche presque. Presque. »
- **À vérifier** : le commentaire du code dit que le ballon « sort » (tir raté), mais sa
  chute passe par la zone du cercle. Regarder à l'écran si le tir a l'air raté.

### `flower`

- **Montre** : une tige pousse, deux feuilles apparaissent, puis une fleur en accent s'ouvre
  en tournant.
- **Arguments** : aucun.
- **Moments** : 0 à 0,35, la tige ; 0,25 à 0,4, les feuilles ; 0,3 à 0,7, la fleur grandit ;
  elle tourne jusqu'à 0,9.
- **Pour** : quelque chose qui grandit, une fin heureuse. Ex. : « Et le téléphone est
  revenu. »

### `jacket`

- **Montre** : une veste qui se retourne et change de couleur.
- **Arguments** : `a[0]` une légende au-dessus (18 car.). Absent : pas de légende.
- **Moments** : 0,3 à 0,65, elle se retourne ; elle change de couleur à mi-course, vers 0,48.
- **Pour** : un retournement de veste, un changement d'avis. Ex. : « Hier contre, aujourd'hui
  pour. »

### `penguin`

- **Montre** : le manchot de Linux, qui se dandine et bouge les yeux. Avec `"beard"`, une
  barbe lui pousse, puis disparaît.
- **Arguments** : `a[0]` : `"beard"` pour la barbe. Aucun texte n'est écrit.
- **Moments** : il se dandine du début à la fin. Avec `"beard"` : 0,2 à 0,45, la barbe
  pousse ; 0,65 à 0,85, elle disparaît. État final : sans barbe.
- **Pour** : Linux, ou le cliché du barbu. Ex. : « Pas besoin d'être barbu pour passer à
  Linux. » (avec `"beard"`)

## Idées

`DrawIdeas.vue` : `robot vectors word chip shrink wave noel gears book sides photo`

### `robot`

- **Montre** : un robot qui se balance. Une bulle en accent s'ouvre au-dessus de lui et un
  texte s'y tape.
- **Arguments** : `a[0]` ce que dit le robot (12 car.). Par défaut : « … ». Pas de valeur
  spéciale.
- **Moments** : 0,15 à 0,3, la bulle s'ouvre ; 0,3 à 0,6, le texte se tape.
- **Pour** : une IA qui parle, ou qu'on nomme. Ex. : « Claude a écrit la moitié du code. »

### `vectors`

- **Montre** : deux têtes de robot face à face. Des nombres décimaux, avec ou sans signe
  moins, passent de celle de gauche à celle de droite, en boucle.
- **Arguments** : aucun. Les nombres sont fixés par le code.
- **Moments** : pas de moment précis. Le flux dure toute la scène.
- **Pour** : deux IA qui se parlent en nombres, pas en mots. Ex. : « Entre eux, les agents
  n'utilisent plus de mots. »

### `word`

- **Montre** : un mot énorme qui arrive en zoom, puis un trait en accent le souligne.
- **Arguments** : `a[0]` le mot (3 car. à pleine taille ; 6 caractères font un mot deux fois
  moins haut). `a[1]` : toute valeur non vide met le mot en accent.
- **Moments** : 0,03 à 0,3, le mot arrive ; 0,3 à 0,6, le trait.
- **Pour** : une réponse en un mot. Ex. : « La réponse est non. »

### `chip`

- **Montre** : une puce avec un mot dessus. Ses vingt pistes s'allument par vagues.
- **Arguments** : `a[0]` le mot sur la puce (3 car. à pleine taille ; « OpenAI » passe, en
  plus petit). Absent : puce sans mot.
- **Moments** : 0,1 à 0,76, les pistes s'allument.
- **Pour** : du matériel, du calcul, un modèle d'IA. Ex. : « Tout tourne dans le navigateur,
  avec WebGPU. »

### `shrink`

- **Montre** : neuf lignes de texte qui se rétractent une à une, de bas en haut. Puis un bloc
  en accent avec un mot apparaît au centre.
- **Arguments** : `a[0]` le mot du bloc (5 car.). Absent : bloc vide.
- **Moments** : 0,15 à 0,67, les lignes se rétractent ; 0,55 à 0,72, le bloc apparaît.
- **Pour** : ce qu'on réduit, ce qu'on résume. Ex. : « 72 % de mots en moins. » (phrase à
  placer après 0,55)

### `wave`

- **Montre** : une forme d'onde de 21 barres. Une tête de lecture la traverse de gauche à
  droite et les barres passent en accent derrière elle.
- **Arguments** : `a[0]` une légende dessous (14 car.). Absent : pas de légende.
- **Moments** : la tête avance à vitesse constante, de 0 à 1.
- **Pour** : du son, de la musique. Ex. : « Le sample tourne en boucle. »

### `noel`

- **Montre** : il neige. Un camion en accent, décoré de lumières qui clignotent, entre par la
  gauche et s'arrête. Un mot sur sa remorque.
- **Arguments** : `a[0]` le mot sur la remorque (5 car. à pleine taille ; « Coca-Cola » passe,
  en plus petit). Absent : pas de mot.
- **Moments** : 0 à 0,65, le camion arrive ; la neige et les lumières durent toute la scène.
- **Pour** : Noël, une publicité de fin d'année. Ex. : « La pub de Noël est faite par une
  IA. »

### `gears`

- **Montre** : deux engrenages, un grand et un petit en accent, qui tournent en sens inverse.
- **Arguments** : `a[0]` une légende dessous (17 car.). Absent : pas de légende.
- **Moments** : pas de moment précis. Le grand fait un tour pendant la scène.
- **Pour** : ce qui tourne sous le capot, une automatisation. Ex. : « Le script fait le reste
  tout seul. »

### `book`

- **Montre** : un livre ouvert dont une page tourne trois fois. Un titre en accent au-dessus.
- **Arguments** : `a[0]` le titre au-dessus (12 car.). Absent : pas de titre.
- **Moments** : la page passe d'un côté à l'autre à chaque tiers de la scène.
- **Pour** : une lecture, une formation, une documentation. Ex. : « Tout est dans la
  documentation. »

### `sides`

- **Montre** : deux panneaux séparés par une coupe en biais, un mot dans chacun : à gauche en
  retrait, à droite en accent. D'abord serrés, ils s'écartent un peu.
- **Arguments** : `a[0]` le mot de gauche, `a[1]` le mot de droite. 4 car. à pleine taille ; 9
  caractères font un mot deux fois moins haut. Absent : panneau sans mot.
- **Moments** : 0,2 à 0,5, les panneaux s'écartent.
- **Pour** : deux camps, deux options, sans gagnant montré. Ex. : « D'un côté le Mac, de
  l'autre Linux. »

### `photo`

- **Dans un bloc `::scene`**, `["photo", ...]` n'arrive jamais à ce dessin : `Scene.vue`
  l'intercepte et affiche une image entière (voir « Le cas `photo` » en tête).
- **Montre** : une image qui s'ouvre depuis le centre, recadrée dans un bandeau de 600 sur
  460, puis qui recule lentement.
- **Arguments** : `a[0]` l'adresse de l'image.
- **Moments** : 0 à 0,25, l'image s'ouvre ; du début à la fin, elle recule (de 1,14 à 1,02
  fois sa taille).
- **Pour** : rien à choisir ici. Pour une image, suivre « Le cas `photo` ».

## Le dessin `mariage`

`components/animatics/MariageIa.vue`, déclaré dans `CUSTOM` (`components/content/Scene.vue`).
Quatre dessins faits pour le billet `20261224-mariage-ia-openai-pas-mignon`. On les appelle par
`["mariage", "agents"]`, `["mariage", "milk"]`, `["mariage", "hacking"]` ou
`["mariage", "unknown"]`.

- Le second mot choisit le dessin. Il n'y a pas d'autre argument : aucun mot à passer.
- Les textes écrits dans les dessins sont dans `data/animatics/mariage-ia.js`, par langue. Les
  chiffres (17 agents, 71 alliances, 17 600 actions, 4,5 et 2,5 jours) sont dans le code : ces
  dessins ne conviennent qu'à un billet qui raconte les mêmes faits.
- La progression se cale sur les phrases comme pour la bibliothèque.

### `agents`

- **Montre** : 17 petits robots carrés à leurs bureaux, sur trois rangées (6, 5, 6). Ils font
  la fête, reçoivent un chapeau ou un voile, se rangent en cercle, puis 71 traits en accent
  les relient deux à deux.
- **Moments** : 0 à 0,24, au travail, immobiles ; 0,24 à 0,5, ils sautent et penchent (à fond
  de 0,3 à 0,46) ; 0,5 à 0,56, un robot sur deux reçoit un chapeau, les autres un voile (formes
  lues dans le tracé) ; 0,46 à 0,72, ils quittent les bureaux pour le cercle ; 0,7 à 0,99, les
  71 traits apparaissent un par un.
- **Pour** : poser les faits du mariage. Ex. : « 17 agents, 71 mariages. »

### `milk`

- **Montre** : une boutique en accent, son enseigne (« BOUTIQUE »), une pancarte « FERMÉ » sur
  la porte, et un quai de livraison à droite. Un robot arrive, trouve porte close, passe par
  le quai et repart avec une brique de lait (« LAIT »).
- **Moments** : 0 à 0,2, le robot arrive par la gauche jusqu'à la porte ; 0,2 à 0,5, il reste
  devant, la pancarte se balance, il s'agite de 0,28 à 0,46 ; 0,5 à 0,6, il va vers le quai et
  passe derrière le mur à 0,57 ; 0,6 à 0,72, il est à l'intérieur, caché en partie ; à 0,72,
  la brique apparaît ; 0,74 à 0,96, il repart vers la gauche avec elle.
- **Pour** : une IA qui contourne un obstacle. Ex. : « La boutique est fermée. Il passe par
  le quai. »

### `hacking`

- **Montre** : un grand compteur qui monte jusqu'à 17 600, la légende « actions, environ », et
  deux barres à la même échelle : « 4,5 jours en tout », puis en accent « 2,5 jours à
  l'intérieur ».
- **Moments** : 0,2 à 0,6, le compteur monte de 0 à 17 600, par dizaines ; 0,3 à 0,6, les deux
  barres s'allongent (la seconde s'arrête à 2,5 / 4,5 de la première).
- **Pour** : les chiffres du piratage. Ex. : « 17 600 actions en quatre jours et demi. »
  (phrase à placer vers 0,6)

### `unknown`

- **Montre** : deux points, « la tâche » en bas à gauche et « le résultat » en haut à droite,
  reliés par une ligne droite en pointillé. Un long trait en accent, plein de détours, part de
  la tâche et finit au résultat.
- **Moments** : les points, les mots et le pointillé sont là dès le début ; 0,03 à 0,85, le
  trait se trace à vitesse constante.
- **Pour** : un chemin qu'on ne maîtrise pas. Ex. : « Entre la tâche et le résultat, on ne
  sait pas ce qu'il fait. »

## Le dessin `mpk`

`components/animatics/MpkMini.vue`, déclaré dans `CUSTOM` (`components/content/Scene.vue`).
Quatre dessins faits pour le billet `20261222-akai-mpk-mini-reglages-velocite`. On les appelle par
`["mpk", "soft"]`, `["mpk", "hold"]`, `["mpk", "knobs"]` ou `["mpk", "curve"]`.

- Le second mot choisit le dessin. Il n'y a pas d'autre argument : aucun mot à passer.
- Les textes écrits dans les dessins sont dans `data/animatics/mpk-mini.js`, par langue (« Usine »,
  « Réglage A »), avec les valeurs des cinq potards (`KNOBS`). Les autres chiffres (vélocités 127,
  64, 8 et 100, compteur de 5 secondes) sont dans le code : ces dessins ne conviennent qu'à un
  billet qui raconte les mêmes faits.
- La progression se cale sur les phrases comme pour la bibliothèque. Les moments sont réglés pour
  les cinq phrases de chaque scène du billet.
- Chaque dessin a été fait pour un fond, donné à la ligne « Fond » : la scène le fixe avec `tone`.

### `soft`

- **Montre** : en haut, la vélocité en grand et une jauge graduée à 64, 100 et 127. En bas, sept
  touches blanches et cinq noires. La quatrième touche s'enfonce quatre fois (elle passe en
  accent), et le nombre monte chaque fois à une valeur : 127, 64, 8, puis 100.
- **Moments** : 0 à 0,04, « 1 », jauge vide ; 0,04 à 0,09, première frappe, le nombre monte à
  127 ; 0,23 à 0,28, deuxième frappe, 64 ; 0,41 à 0,46, troisième, 8 ; 0,52 à 0,57, quatrième,
  100. La touche reste enfoncée 0,07 puis remonte. Après 0,62, plus rien ne bouge : 100 reste
  affiché. À la toute fin (1), la touche est enfoncée.
- **Fond** : `peche`. Pas `cuivre` : la touche enfoncée y a la couleur des autres.
- **Pour** : un clavier qui envoie des vélocités basses. Ex. : « La plupart des pressions donnent
  moins de 64. » (phrase à placer vers 0,25)

### `hold`

- **Montre** : le bouton « FULL LEVEL » au centre d'un anneau, et un compteur dessous (« 0 s » à
  « 5 s »). Le bouton s'enfonce, l'anneau se remplit en accent pendant que le compteur monte, puis
  le bouton passe en accent. Plus tard, l'anneau se vide et le même appui recommence.
- **Moments** : 0,03 à 0,18, premier appui : l'anneau se remplit, le compteur va de 1 à 5, et le
  bouton passe en accent à 0,18 ; 0,2 à 0,6, anneau plein, « 5 s » ; à 0,6, l'anneau et le compteur
  reviennent à zéro ; 0,63 à 0,78, second appui ; ensuite anneau plein, « 5 s ».
- **Fond** : `nuit` ou `marine` seulement. Sur un fond clair, « FULL LEVEL » est écrit foncé sur
  foncé.
- **Pour** : l'appui long qui ouvre le mode caché, puis celui qui enregistre. Ex. : « Maintenez
  Full Level environ cinq secondes. » (première phrase sur cinq, et de nouveau la quatrième)

### `knobs`

- **Montre** : cinq potards, `v1`, `v2`, `v3` en haut, `v4` et `Black bal` en bas, chacun avec sa
  valeur écrite dessus et son nom dessous. Ils tournent l'un après l'autre, des valeurs d'usine
  (24.0, 6.0, 4.0, 2.4, 0.7x) à celles du réglage A (20.6, 20.4, 11.4, 7.0, 0.9x).
- **Moments** : 0 à 0,41, valeurs d'usine ; 0,41 à 0,6, ils tournent l'un après l'autre (`v1` de
  0,41 à 0,5, `Black bal` de 0,51 à 0,6) ; ensuite, réglage A.
- **Fond** : `creme`, `cuivre` ou `peche`. Pas `marine` ni `nuit` : les valeurs sont écrites en
  clair sur des potards qui y deviennent clairs.
- **Pour** : passer des valeurs d'usine au réglage A. Ex. : « Notez les valeurs d'usine. » (avant
  0,4), puis « Le mien, c'est le réglage A. » (0,4 à 0,6)

### `curve`

- **Montre** : quatre paires de barres, de `v1` à `v4` : la valeur d'usine, et à côté, en accent,
  celle du réglage A, qui pousse. En haut, la légende « Usine » et « Réglage A ».
- **Moments** : les barres d'usine et la légende sont là dès le début ; 0,03 à 0,3, les barres du
  réglage A montent l'une après l'autre (`v1` de 0,03 à 0,15, `v4` de 0,18 à 0,3) ; ensuite plus
  rien ne bouge.
- **Fond** : `marine`. Les autres conviennent.
- **Pour** : comparer les deux réglages : avec A, `v1` et `v2` sont presque à la même hauteur.
  Ex. : « Le clavier ne fait presque plus la différence. »

## Le dessin `jensen`

`components/animatics/JensenHuang.vue`, déclaré dans `CUSTOM` (`components/content/Scene.vue`).
Quatre dessins faits pour le billet `20261224-personnalite-tech-2026-jensen-huang`. On les appelle
par `["jensen", "return"]`, `["jensen", "pay"]`, `["jensen", "makers"]` ou `["jensen", "less"]`.

- Le second mot choisit le dessin. Il n'y a pas d'autre argument : aucun mot à passer.
- Les textes écrits dans les dessins sont dans `data/animatics/jensen-huang.js`, par langue : le
  mois (« novembre »), « 1 $ », et les sept noms avec leur projet. Les dates (12, 17, 23) sont dans
  le code : ces dessins ne conviennent qu'à un billet qui raconte les mêmes faits.
- La progression se cale sur les phrases comme pour la bibliothèque. Les moments sont réglés pour
  les scènes du billet (cinq phrases, trois pour `less`).
- Le billet n'appelle pas `pay` : sa partie n'a qu'une scène, et elle montre `return`.

### `return`

- **Montre** : à gauche, un calendrier, « novembre » et le jour en grand. À droite, une veste
  accrochée à un poteau, qui se balance. Le jour passe de 12 à 17, puis à 23, et la veste s'envole
  vers la droite : son propriétaire l'a reprise.
- **Moments** : 0 à 0,17, « 12 » ; 0,17 à 0,23, le jour monte à 17 ; 0,37 à 0,43, il monte à 23 ;
  jusqu'à 0,47, la veste se balance ; 0,47 à 0,57, elle part vers la droite et s'efface ; ensuite,
  le poteau vide et « 23 ».
- **Fond** : `creme`, où la veste est noire. Sur `marine` et `nuit`, elle devient claire.
- **Pour** : la démission, le refus du conseil, le retour. Ex. : « Et le 23, il était de nouveau
  PDG. » (phrase à placer de 0,4 à 0,6)

### `pay`

- **Montre** : une pile de pièces. Treize s'envolent une à une, celle du haut d'abord, d'un côté
  puis de l'autre. La dernière monte au centre et se redresse face à nous : « 1 $ » (« $1 » en
  anglais).
- **Moments** : 0,04 à 0,36, les pièces s'envolent ; 0,36 à 0,5, la dernière monte et se
  redresse ; 0,42 à 0,5, « 1 $ » apparaît ; ensuite plus rien ne bouge. Ces moments sont ceux de
  l'ancienne animation : à régler si une scène s'en sert.
- **Fond** : `marine` ou `nuit`. Pas `peche` : « 1 $ » y est écrit foncé sur foncé.
- **Pour** : un salaire ramené à 1 dollar. Ex. : « Nvidia a ramené son salaire à 1 dollar. »
  (phrase à placer vers 0,45)

### `makers`

- **Montre** : sept lignes alignées à gauche, le projet en grand et le nom dessous, en petit :
  MboaAI (Jessica Nono), SheIsTheCode (Jean-Patrick Ehouman), Ayana (Edith Brou), JooL
  International (Joseph-Olivier Biley), Laveiye (Yannick Boka), Djamo (Hassan Bourgi et Régis
  Bamba), HTS Partners (Hafou Touré). Chaque ligne arrive en glissant, une de la gauche, la
  suivante de la droite.
- **Moments** : 0 à 0,1, rien ; 0,1 à 0,17, la première ligne ; 0,22 à 0,37, la deuxième et la
  troisième ; 0,61 à 0,75, la quatrième et la cinquième ; 0,81 à 0,95, les deux dernières.
- **Fond** : `cuivre`. Les autres conviennent.
- **Pour** : nommer ceux qui créent, dans l'ordre du billet. Ex. : « Une minorité le fait quand
  même. » (0,2 à 0,4), puis une phrase par groupe de lignes.

### `less`

- **Montre** : quatre micros sur pied, qui rétrécissent jusqu'à disparaître. Puis cinq immeubles,
  de deux couleurs, poussent du sol.
- **Moments** : 0 à 0,33, les micros ; 0,33 à 0,62, ils rétrécissent l'un après l'autre, de
  gauche à droite ; 0,66 à 0,98, les immeubles poussent l'un après l'autre.
- **Fond** : `peche`. Sur `creme`, les cinq immeubles ont la même couleur.
- **Pour** : moins de conférences, plus de réalisations. Ex. : « Moins de symposiums. » (0,33 à
  0,67), « Plus de projets qui sortent. » (0,67 à 1)

## Le dessin `friends`

`components/animatics/InternetFriends.vue`, déclaré dans `CUSTOM` (`components/content/Scene.vue`).
Quatre dessins faits pour le billet `20261224-xkcd-internet-friends-peanut-butter-jelly-time`. On
les appelle par `["friends", "modem"]`, `["friends", "platforms"]`, `["friends", "models"]` ou
`["friends", "trust"]`.

- Le second mot choisit le dessin. Il n'y a pas d'autre argument : aucun mot à passer.
- Il n'y a pas de fichier de textes : les seuls mots sont les noms des cinq plateformes (YouTube,
  Facebook, Twitter, Instagram, TikTok), écrits dans le code. Aucun dessin de Randall Munroe n'est
  repris.
- La progression se cale sur les phrases comme pour la bibliothèque. Les moments sont réglés pour
  les cinq phrases de chaque scène du billet.

### `modem`

- **Montre** : en bas, un modem dont les six voyants clignotent. Huit bulles pleines de petits
  points, des gens, en sortent une à une et montent se placer dans le cadre.
- **Moments** : le modem clignote du début à la fin ; 0,2 à 0,6, les bulles montent l'une après
  l'autre ; à la toute fin (1), tous les voyants sont allumés.
- **Fond** : `marine`. Pas `cuivre` : un voyant allumé y a la couleur du modem.
- **Pour** : la connexion par modem, les salons et les forums. Ex. : « Chaque bulle est un salon
  de discussion ou un forum. » (0,4 à 0,6)

### `platforms`

- **Montre** : trente bulles en accent, et cinq trous noirs dont la spirale tourne. Les trous
  grossissent en aspirant les bulles, et leurs noms apparaissent : YouTube, Facebook, Twitter,
  Instagram, TikTok. Puis une toile d'araignée se tisse au centre, autour de Twitter.
- **Moments** : 0 à 0,2, les bulles et cinq petits trous sans nom ; 0,2 à 0,6, les trous
  grossissent et avalent les bulles une à une ; 0,24 à 0,34, les noms apparaissent ; 0,62 à 0,7,
  la toile d'araignée apparaît.
- **Fond** : `cuivre`, `creme` ou `peche`. Pas `marine` ni `nuit` : les noms sont écrits en clair
  sur des trous qui y deviennent clairs.
- **Pour** : les plateformes qui avalent les forums. Ex. : « YouTube, Facebook, Twitter, Instagram
  et TikTok aspirent les bulles. » (0,2 à 0,4)

### `models`

- **Montre** : un grand visage rond qui sourit, seul au centre. Il rapetisse, et 35 visages
  identiques sortent du centre pour former avec lui une grille de 36.
- **Moments** : 0 à 0,19, le grand visage seul ; 0,19 à 0,4, les visages se répandent ; ensuite,
  la grille.
- **Fond** : `creme` ou `peche`. Pas `cuivre` : les yeux et le sourire y ont la couleur du visage.
- **Pour** : une IA, puis des dizaines, toutes pareilles. Ex. : « Une case plus loin, il y en a
  des dizaines. » (0,2 à 0,4)

### `trust`

- **Montre** : neuf points : un grand à gauche (vous), trois proches, quatre plus loin, et un
  dernier à droite (l'inconnu). Des traits en accent partent de proche en proche, et chaque point
  atteint se coche.
- **Moments** : à 0,04, le grand point se coche ; 0,2 à 0,38, les traits vont aux trois proches,
  qui se cochent ; 0,39 à 0,6, de ceux-là aux quatre suivants ; 0,64 à 0,76, deux traits vont à
  l'inconnu, qui se coche.
- **Fond** : `nuit`. Les autres conviennent.
- **Pour** : la toile de confiance. Ex. : « Vous signez la clé des gens que vous connaissez. »
  (0,2 à 0,4), « Ils signent celle des gens qu'ils connaissent. » (0,4 à 0,6)

## Le dessin `pixel`

`components/animatics/PixelDesktop.vue`, déclaré dans `CUSTOM` (`components/content/Scene.vue`).
Trois dessins faits pour le billet `20261225-mode-desktop-google-pixel-claude-fatigue`. On les
appelle par `["pixel", "desktop"]`, `["pixel", "heat"]` ou `["pixel", "apps"]`.

- Le second mot choisit le dessin. Il n'y a pas d'autre argument : aucun mot à passer.
- Aucun texte ni chiffre dans les dessins : ils servent dans les deux langues, et ils conviennent
  à un autre billet sur un téléphone branché à un écran.

### `desktop`

- **Montre** : un téléphone qui vibre avec une alerte, puis un écran externe qui arrive à gauche.
  Un câble les relie, et trois fenêtres s'ouvrent sur l'écran.
- **Moments** : 0 à 0,12, le téléphone monte ; 0,25 à 0,42, l'alerte ; 0,46 à 0,68, l'écran arrive ;
  0,74 à 0,82, le câble ; 0,82 à 0,99, les fenêtres.
- **Pour** : un téléphone qui sert d'ordinateur. Réglé pour quatre phrases.

### `heat`

- **Montre** : un téléphone et une batterie. La batterie se vide, puis l'écran du téléphone prend la
  couleur d'accent, le thermomètre monte et des ondes de chaleur sortent.
- **Moments** : 0,02 à 0,2, la batterie descend ; 0,2 à 0,38, la chauffe monte, et elle reste.
- **Pour** : un appareil qui chauffe et se décharge. Réglé pour cinq phrases.

### `apps`

- **Montre** : un écran externe et un téléphone. La barre des tâches de l'écran clignote et
  disparaît. Une application s'ouvre sur le téléphone, un double-clic l'envoie sur l'écran.
- **Moments** : 0,03 à 0,46, la barre des tâches bugue ; 0,52 à 0,6, l'application s'ouvre ; 0,78 et
  0,82, les deux clics ; 0,86 à 0,95, elle passe sur l'écran.
- **Pour** : un bogue d'affichage entre deux écrans. Réglé pour quatre phrases.
