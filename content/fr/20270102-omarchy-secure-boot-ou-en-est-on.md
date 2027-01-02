---
title: "Omarchy et Secure Boot, où en est-on ?"
createdAt: "2027-01-02T16:00:00Z"
image: "/images/articles/omarchy-matrix-boot.webp"
description: "Omarchy Secure Boot, ça marche depuis la 4.6, mais il faut encore vider les clés du BIOS. Le dossier pour la signature de Microsoft est en relecture depuis le 24 décembre."
searchIntent: "Peut-on démarrer Omarchy avec Secure Boot activé, et quand Omarchy sera-t-il signé par Microsoft pour marcher sans toucher au BIOS ?"
tags: ["linux", "omarchy", "sécurité", "open-source"]
---

::scene
---
draw: ["lock"]
steps:
  - "Jeudi, j'écrivais qu'il faut couper Secure Boot pour essayer Omarchy."
  - "C'est encore vrai pour la clé USB."
  - "Une fois installé, Omarchy sait démarrer avec Secure Boot."
  - "Il faut juste passer une fois par le BIOS."
  - "La version sans BIOS attend une signature de Microsoft."
---
::

Jeudi, dans mon billet sur [2027 et Linux sur les vieux PC](/fr/20261231-2027-annee-linux-vieux-pc-omarchy), j'écrivais qu'il faut désactiver Secure Boot pour démarrer Omarchy sur une clé USB. C'est toujours vrai, mais ce n'est qu'une partie de l'histoire. Depuis la version 4.6, sortie le 2 décembre, Omarchy installé sait démarrer avec Secure Boot activé, à condition de vider une fois les clés du BIOS. Pour que tout marche sans toucher au BIOS, il faut une signature de Microsoft, et le dossier qui y mène est en relecture depuis le 24 décembre. Voici où on en est.

::scene
---
draw: ["flow", "BIOS", "Démarreur", "Noyau"]
steps:
  - "Secure Boot vérifie chaque programme lancé au démarrage."
  - "Un programme sans signature reconnue est refusé."
  - "La plupart des PC ne font confiance qu'aux signatures de Microsoft."
  - "Fortnite sous Linux, par exemple, en a besoin."
---
::

## Ce que fait Secure Boot

Secure Boot est une fonction du BIOS des PC récents (on devrait dire UEFI, le logiciel qui démarre la machine avant le système). Elle vérifie la signature de chaque programme lancé au démarrage, et refuse ceux qu'elle ne reconnaît pas. Le problème, c'est que la plupart des PC sortent d'usine en ne faisant confiance qu'aux clés de Microsoft. Une distribution Linux qui veut démarrer sans rien changer doit donc passer par un petit programme appelé *shim*, signé par Microsoft, qui lance ensuite le reste.

Tant qu'on coupe Secure Boot, tout ça ne compte pas. Mais on en a besoin pour certains jeux, puisque [Fortnite sous Linux](https://linuxiac.com/fortnite-is-finally-playable-on-linux-thanks-to-easy-anti-cheat-v2/){target="_blank" rel="noopener"} demande une puce TPM 2.0 et Secure Boot, et c'est aussi une vraie protection contre les programmes qui s'installent avant le système.

::scene
---
draw: ["checklist", "PC x86", "TPM 2.0", "Vider les clés", "Une commande"]
steps:
  - "Depuis la 4.6, les nouvelles installations démarrent avec systemd-boot."
  - "Le démarreur et le noyau sont signés par Omarchy."
  - "Il faut un PC x86 avec une puce TPM 2.0."
  - "On vide une fois les clés du BIOS, puis une commande fait le reste."
---
::

## Ce qui marche déjà depuis Omarchy 4.6

D'après [l'annonce d'Omarchy 4.6](https://omarchy.org/news/2026/12/omarchy-4-6/){target="_blank" rel="noopener"}, les nouvelles installations en UEFI démarrent avec systemd-boot, un démarreur plus simple que GRUB, et le démarreur comme le noyau sont signés par Omarchy. Secure Boot est réservé aux machines x86 qui ont une puce TPM 2.0, donc pas aux Mac ni aux PC ARM.

Pour l'activer, l'annonce dit qu'il faut « aller une fois dans le BIOS pour effacer ses clés Secure Boot », puis lancer une commande qui ajoute celles d'Omarchy :

```bash
sudo omarchy-boot-secure enable
```

On peut aussi passer par le menu d'Omarchy, **Setup** > **Security** > **Secure Boot**. Vider les clés du BIOS, c'est le passage qui fait peur, parce que chaque constructeur range l'option ailleurs et lui donne un autre nom.

Si vous avez Windows à côté, lisez d'abord le [manuel d'installation en double démarrage](https://omarchy.org/manual/dual-boot-install/){target="_blank" rel="noopener"}. Il demande de « suspendre BitLocker avant de configurer Secure Boot », sinon Windows vous réclamera sa clé de récupération au prochain démarrage.

::scene
---
draw: ["calendar", 2, 24]
steps:
  - "Annoncé le 2 décembre, le shim est déposé le 24 pour relecture."
  - "Ce n'est pas encore chez Microsoft."
  - "Des bénévoles relisent d'abord le dossier."
  - "Un premier avis n'a trouvé aucun problème dans les fichiers."
---
::

## Le dossier déposé le 24 décembre

Dans son annonce du 2 décembre, Omarchy écrivait : « Nous allons bientôt soumettre notre shim à Microsoft pour signature. » Le 24 décembre, Krzysztof Wilczyński a ouvert [le dossier n° 606](https://github.com/rhboot/shim-review/issues/606){target="_blank" rel="noopener"} sur shim-review, au nom de l'Omacom Foundation, pour un shim 16.1 en x86_64 et en aarch64.

Une précision qui compte, shim-review est l'étape qui vient avant Microsoft. C'est un dépôt où des relecteurs, d'après [sa page de présentation](https://www.github.com/rhboot/shim-review){target="_blank" rel="noopener"}, « pour la plupart des bénévoles », vérifient le dossier avant qu'il parte chez Microsoft. Le dossier est accepté quand il reçoit l'étiquette « accepted ». Ensuite seulement, Microsoft signe le shim, aujourd'hui avec sa clé UEFI CA 2023.

Le jour même, un relecteur de la communauté a reconstruit les fichiers et écrit qu'il n'avait « trouvé aucun problème avec les binaires du shim ». Il a posé deux questions sur la configuration du noyau, en précisant qu'aucune ne bloque le shim. C'est une relecture de la communauté, pas un avis accrédité, donc le dossier attend toujours.

::scene
---
draw: ["clock", "2 à 3 mois"]
steps:
  - "Shim-review prévient qu'une relecture peut prendre 2 à 3 mois."
  - "Puis Microsoft doit encore signer."
  - "Ensuite seulement, la clé USB démarrera avec Secure Boot activé."
---
::

## Combien de temps ça va prendre

Shim-review prévient qu'« un délai d'attente raisonnable pour une relecture peut atteindre 2 à 3 mois ». Après l'acceptation, il reste l'envoi à Microsoft et la signature, dont personne n'a donné la durée. Je ne parierais donc pas sur une clé USB d'Omarchy qui démarre avec Secure Boot activé avant le printemps.

En attendant, rien ne change pour l'essai, il faut toujours couper Secure Boot pour démarrer la clé. Une fois Omarchy installé, on peut le réactiver avec la méthode du BIOS.

::scene
---
draw: ["sides", "BIOS", "Microsoft"]
steps:
  - "Si vous êtes à l'aise avec le BIOS, la 4.6 suffit."
  - "Sinon, attendez la signature de Microsoft."
  - "Moi, je ne le conseille pas encore à un débutant."
---
::

## Mon avis

Bon, je trouve la démarche sérieuse, parce qu'Omarchy passe par la même file d'attente que les grandes distributions au lieu de demander aux gens de bricoler leur BIOS pour toujours. Mais tant que la signature n'est pas là, vider les clés du BIOS reste une étape que je ne demanderais pas à quelqu'un qui découvre Linux. Donc voilà, si vous êtes à l'aise avec le BIOS, la 4.6 fait déjà le travail. Sinon, je vous conseille d'attendre la signature de Microsoft, et je mettrai ce billet à jour quand le dossier sera accepté.

_Couverture : l'écran de démarrage de mon thème [omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"}, recomposé à partir des images du dépôt (licence MIT)._

**Sources :**

- [Omarchy 4.6 runs local models, Fortnite, RTX Sparks, Snapdragons, China](https://omarchy.org/news/2026/12/omarchy-4-6/){target="_blank" rel="noopener"}, Omarchy, 2 décembre 2026
- [Omacom Foundation (Omarchy) shim 16.1 for x86_64 and aarch64](https://github.com/rhboot/shim-review/issues/606){target="_blank" rel="noopener"}, rhboot/shim-review, 24 décembre 2026
- [shim-review](https://www.github.com/rhboot/shim-review){target="_blank" rel="noopener"}, rhboot
- [Dual boot install](https://omarchy.org/manual/dual-boot-install/){target="_blank" rel="noopener"}, manuel d'Omarchy
- [Arch-Based Omarchy 4.6 Adds Secure Boot, Fortnite, and Local AI Support](https://linuxiac.com/arch-based-omarchy-4-6-adds-secure-boot-fortnite-and-local-ai-support/){target="_blank" rel="noopener"}, Linuxiac, 5 décembre 2026

---
*[Jean-Luc Houédanou](https://houedanou.com)*
