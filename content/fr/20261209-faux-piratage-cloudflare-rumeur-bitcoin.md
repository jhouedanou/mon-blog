---
title: "Cloudflare n'a pas été piraté, des bitcoiners étaient juste vexés"
createdAt: "2026-12-09T20:30:00Z"
image: "/images/articles/pexels-karolina-grabowska-5980888.webp"
description: "Un ingénieur introuvable, cinq « code red » sortis de nulle part et une panne d'Apple mise sur le dos de Cloudflare. D'où vient la rumeur du piratage, et pourquoi elle m'énerve."
searchIntent: "Cloudflare a-t-il été piraté en décembre 2026 ? D'où vient la rumeur, qui l'a lancée, et que répond Cloudflare ?"
tags: ["opinion", "sécurité", "cloudflare", "crypto"]
---

::scene
---
draw: ["radar", "non"]
steps:
  - "Une partie de X est persuadée que Cloudflare s'est fait pirater."
  - "Ce blog est hébergé chez Cloudflare, et mon VPN, WARP, est le sien."
  - "Alors avant de paniquer, j'ai vérifié."
  - "Je n'ai trouvé aucune preuve de piratage."
  - "Mais des comptes crypto en veulent à son patron depuis la chute du bitcoin."
---
::

Bon, depuis hier soir, une partie de X est persuadée que Cloudflare s'est fait pirater. Ce blog est hébergé chez Cloudflare, plusieurs de mes projets tournent sur Cloudflare Workers et mon VPN, c'est WARP, celui de Cloudflare, alors avant de paniquer, j'ai vérifié.

Je n'ai trouvé aucune preuve de piratage. Par contre, j'ai trouvé beaucoup de comptes crypto qui en veulent au patron de Cloudflare depuis que le bitcoin a chuté la semaine dernière.

![Une pièce de bitcoin dorée posée sur un téléphone qui affiche une courbe de cours en rouge](/images/articles/pexels-karolina-grabowska-5980888.webp)

::scene
---
draw: ["curve", "down", "14 %"]
steps:
  - "Le 2 décembre, la NSA dit qu'une partie de la cryptographie est touchée."
  - "Le soir même, le patron de Cloudflare écrit sur X « Ne l'ignorez pas. »"
  - "Le bitcoin repose sur les courbes elliptiques, que Prince dit concernées."
  - "Le lendemain matin, il perdait jusqu'à 14 %."
  - "Le 8 décembre, Prince en remet une couche."
---
::

## Tout part d'un message de Matthew Prince

Le 2 décembre, la NSA, la CISA et le bureau du directeur national de la cybersécurité, à la Maison-Blanche, publient une déclaration commune. Des découvertes faites avec des IA « touchent la sécurité d'une partie de la cryptographie utilisée aujourd'hui », mais elles « ne représentent pas une menace immédiate et généralisée », [rapporte Gizmodo](https://gizmodo.com/cloudflare-ceo-sparks-massive-crypto-sell-off-with-encryption-warning-2000848670){target="_blank" rel="noopener"}.

Le soir même, Matthew Prince, le patron de Cloudflare, écrit sur X « Ne l'ignorez pas. Ne le sous-estimez pas. » Quelqu'un lui demande ce qui est concerné, et il répond « Partez du principe que c'est tout ce qui utilise la cryptographie RSA ou à courbes elliptiques. » À un autre qui lui demande si RSA-2048 est cassé, il répond « Il y a pire que ça », puis il efface sa réponse.

Le bitcoin repose sur les courbes elliptiques, et le lendemain matin il perdait jusqu'à 14 %, de 59 300 à environ 50 900 dollars. Le même jour, Cloudflare annonçait qu'il passerait tout son réseau au chiffrement post-quantique d'ici 2027 au lieu de 2029, et son action [finissait la séance à +13,2 %](https://unusualwhales.com/news/cloudflare-stock-jumps-post-quantum-encryption-warning-2026-12-03){target="_blank" rel="noopener"}.

Et le 8 décembre, Prince en remet une couche. Sous un message sur le bitcoin et l'informatique quantique, il ajoute « Et il s'avère que ça ne demandera même pas d'ordinateur quantique… », [selon IBTimes](https://www.ibtimes.co.uk/cloudflare-hack-rumours-bitcoin-cryptography-warnings-1837652){target="_blank" rel="noopener"}.

::scene
---
draw: ["feed", "rumeurs", "piraté", "5 code red", "Apple"]
steps:
  - "Calle, un développeur crypto, « entend des rumeurs crédibles »."
  - "Le compte MDBitcoin affirme que Cloudflare a été « piraté par une IA »."
  - "Un « ingénieur senior chez Cloudflare » parle de 5 code red internes."
  - "Une heure après, il explique qu'il « fait juste passer »."
  - "Dans la nuit, Apple a une panne, et sur X, on accuse Cloudflare."
---
::

## Comment la rumeur a enflé

Le même jour, à 17 h 30 heure d'Abidjan, qui est aussi l'heure UTC, Calle, un développeur crypto connu sur X sous le nom de @callebtc, écrit qu'il « entend des rumeurs crédibles » sur des « vulnérabilités existentielles » dans les systèmes de Cloudflare. Son message dépasse le million de vues, [d'après The Bay Area Brief](https://thebayareabrief.com/articles/cloudflare-matthew-prince-bitcoin-vagueposting-crypto-backlash-fake-breach-rumors-stock-dec-9-2026){target="_blank" rel="noopener"}. Moins de trois heures plus tard, le compte MDBitcoin affirme en majuscules que Cloudflare a été « piraté par une IA ».

À 21 h 27, Cameron Winklevoss annonce qu'il a déménagé le site de Winklevoss Capital chez AWS, et que Gemini (la plateforme d'échange qu'il a fondée avec son frère, rien à voir avec l'IA de Google) va suivre. Une vingtaine de minutes plus tard, un compte qui se présente comme « ingénieur senior chez Cloudflare » parle de « 5 code red internes distincts ces dernières 24 heures », [raconte Cyber Kendra](https://www.cyberkendra.com/2026/12/cloudflare-hack-rumors-fact-check.html){target="_blank" rel="noopener"}. Le message fait [plus de 800 000 vues](https://www.fool.com/investing/2026/12/09/bitcoin-vs-cloudflare-what-investors-need-to-know-about-the-feud/){target="_blank" rel="noopener"}, et une heure après, le même compte explique qu'il a « entendu des choses » et qu'il « fait juste passer », [selon Android Authority](https://www.androidauthority.com/cloudflare-hacked-viral-claims-3744377/){target="_blank" rel="noopener"}. Personne n'a pu vérifier qu'il travaille chez Cloudflare, et Decrypt, cité par The Bay Area Brief, a parlé d'un « gag coordonné de Crypto Twitter ».

Dans la nuit, c'est Apple qui a des problèmes. À partir de 0 h 37, sa page de statut signale des soucis sur l'App Store, Apple Music et Apple TV, et sur X, on accuse Cloudflare. Calle écrit même que la « faille de Cloudflare a fait tomber Apple ». Apple n'a pas donné la cause de sa panne, et le seul incident affiché par Cloudflare cette nuit-là, un problème de configuration sur un de ses services réseau, était réglé depuis 0 h 07, une demi-heure plus tôt.

Pour finir, Changpeng Zhao, le fondateur de Binance, répond à un des messages sur les code red « Leur PDG s'inquiétait pour le bitcoin… », avec un émoji qui rigole, puis publie une liste d'alternatives à Cloudflare. Cyberattaque.org [a bien résumé l'emballement](https://x.com/CyberattaqueOrg/status/2130700342258020506){target="_blank" rel="noopener"} cet après-midi.

::scene
---
draw: ["server", "ok", "normalement"]
steps:
  - "Cloudflare s'est contenté d'une phrase, il « fonctionne normalement »."
  - "Sa page de statut n'affiche aucun incident de sécurité."
  - "L'action a perdu jusqu'à 5,7 % avant l'ouverture de Wall Street."
  - "Quand Cloudflare a un vrai problème, il le raconte sur son blog."
  - "J'ai du mal à croire qu'il cacherait un piratage."
---
::

## Ce que répond Cloudflare

Cloudflare s'est contenté d'une phrase. Un porte-parole a dit à Investing.com que l'entreprise « fonctionne normalement », et la page de statut n'affiche aucun incident de sécurité, seulement des incidents de routine et des maintenances prévues. L'action, elle, a perdu jusqu'à 5,7 % avant l'ouverture de Wall Street ce mercredi, et elle était encore à environ 3 % de baisse dans la matinée, d'après The Motley Fool.

Et quand Cloudflare a un vrai problème, il le raconte. Le 18 novembre 2025, quand [son réseau est tombé pendant plusieurs heures](https://blog.cloudflare.com/fr-fr/18-november-2025-outage/){target="_blank" rel="noopener"}, Cloudflare a publié un compte rendu détaillé sur son blog. Le 26 octobre dernier, il a même publié lui-même [une fuite de données dans Workers AI](https://blog.cloudflare.com/kv-cache-exposure-remediation/){target="_blank" rel="noopener"}, où 155 réponses d'un modèle contenaient des données d'autres clients. J'ai du mal à croire qu'une entreprise qui publie ce genre d'erreur cacherait un piratage où le trafic d'Internet serait déchiffré, comme l'a affirmé Calle sans rien montrer.

::scene
---
draw: ["mask", "ingénieur senior"]
steps:
  - "Alors oui, je sais, Matthew Prince l'a un peu cherché."
  - "Les comptes crypto, eux, ont inventé un incident et un témoin introuvable."
  - "Et il y a forcément quelqu'un qui déménage son site en pleine nuit."
  - "Un déménagement laisse des traces."
  - "Les bitcoiners disent « Don't trust, verify ». Ils ont fait confiance."
---
::

## Pourquoi ça m'énerve

Alors oui, je sais, Matthew Prince l'a un peu cherché. Dire « on a été briefés, c'est grave, mais je ne peux rien dire », effacer une réponse, puis revenir six jours plus tard avec une petite phrase sur le bitcoin, c'est entretenir le flou, et quand on dirige une entreprise de cette taille, le flou fait bouger les marchés. Je comprends qu'on soit vexé quand on a perdu 14 % en une matinée.

Mais Prince parlait d'une faiblesse dans des méthodes de chiffrement, et la NSA venait elle-même d'en avertir. Les comptes crypto, eux, ont inventé un incident chez Cloudflare, avec un témoin à l'intérieur que personne ne peut identifier.

Et cette rumeur ne touche pas que les traders. Si Cloudflare avait vraiment été piraté, j'aurais dû changer mes jetons d'API et les secrets de mes Workers, vérifier les journaux de chaque projet, prévenir les gens pour qui je travaille et me demander ce qui était passé par mon VPN. Quand Jen Zhu, une autre voix de la crypto sur X, [écrit](https://www.androidauthority.com/cloudflare-hacked-viral-claims-3744377/){target="_blank" rel="noopener"} qu'il est « urgent de tout sortir de Cloudflare pour votre propre sécurité », il y a forcément quelqu'un qui déménage son site en pleine nuit.

Un déménagement laisse des traces. Au printemps, quand ce blog est [passé de Vercel à Cloudflare](/fr/20260402-vercel-cloudflare-pages-migration) et que ses adresses ont changé, j'ai mis cinq mois à m'apercevoir que [les anciennes n'étaient plus redirigées](/fr/20261018-migration-wordpress-nuxt-referencement-perdu-recupere). Alors un déménagement fait en pleine nuit, sur la foi d'un compte anonyme, je n'ose pas imaginer.

Et puis la devise des bitcoiners, c'est « Don't trust, verify », ne faites pas confiance, vérifiez. Hier soir, ils ont fait confiance à un compte qu'aucun d'eux ne pouvait vérifier.

::scene
---
draw: ["shield"]
steps:
  - "Donc voilà, je ne déménage rien."
  - "Le blog reste chez Cloudflare, mes projets aussi, et WARP reste allumé."
  - "Si Cloudflare se fait vraiment pirater, je l'apprendrai sur son blog."
  - "Les « ingénieurs seniors », je les laisse aux bitcoiners."
---
::

## Je ne déménage rien

Donc voilà, je ne déménage rien. Le blog reste chez Cloudflare, mes Workers aussi, et WARP reste allumé. Si Cloudflare se fait un jour vraiment pirater, je l'apprendrai sur son blog, avec les heures, les causes et ce qu'il faut faire. Les « ingénieurs seniors » qui font juste passer ce qu'ils ont entendu, je les laisse aux bitcoiners.

_Photo : [Karolina Grabowska (Kaboompics)](https://www.pexels.com/photo/close-up-of-a-bitcoin-coin-lying-on-a-screen-displaying-a-stock-market-chart-5980888/){target="_blank" rel="noopener"}, sur Pexels._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
