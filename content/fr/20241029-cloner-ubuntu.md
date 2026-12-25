---
title: "Cloner Ubuntu vers un SSD plus grand avec dd"
image: "/images/articles/pingui.webp"
createdAt: "2024-10-29"
updatedAt: "2026-10-08T12:00:00Z"
id: 2024-10-29
description: "Cloner Ubuntu vers un SSD plus grand avec dd : identifier les disques, lancer le script, agrandir la partition et éviter les erreurs qui effacent tout."
searchIntent: "Comment cloner Ubuntu vers un SSD plus grand sans perdre ses données ni casser son installation."
tags: ["tutoriel", "dev", "tech"]
summary: "Un tutoriel pas à pas pour cloner Ubuntu vers un SSD plus grand : repérer les disques, cloner avec dd, agrandir la partition et faire les vérifications."
---

::scene
---
draw: ["number", 256, "Go"]
steps:
  - "Le SSD de votre Ubuntu affiche « espace disque insuffisant »."
  - "Il est temps de le cloner vers un SSD plus grand avec dd."
  - "Sans rien réinstaller."
  - "Dans mon cas, je passe à un SSD de 256 Go."
---
::

Quand le SSD de votre ordinateur sous Ubuntu commence à tousser et que les messages « espace disque insuffisant » deviennent la notification la plus fréquente, il est temps de cloner Ubuntu vers un SSD plus grand avec `dd`, sans rien réinstaller. Dans mon cas, passer à un SSD de 256 Go va me permettre de respirer un peu (et à mon HP Pro x2 aussi).

::scene
---
draw: ["checklist", "Nouveau SSD", "Ubuntu fonctionnel", "Clé USB bootable", "30 minutes"]
steps:
  - "Un nouveau SSD et votre Ubuntu actuel fonctionnel."
  - "Une clé USB bootable, au cas où."
  - "Et 30 minutes de votre temps, plus le temps du café."
---
::

## Ce dont vous aurez besoin

- Un nouveau SSD (dans mon cas, 256 Go)
- Votre Ubuntu actuel fonctionnel
- Une clé USB bootable (au cas où)
- 30 minutes de votre temps (plus le temps du café)

::scene
---
draw: ["disk", "sda", "sdb"]
steps:
  - "sudo fdisk -l identifie les disques : ici /dev/sda et /dev/sdb."
  - "Le script clone-ubuntu.sh copie tout avec dd."
  - "Puis il agrandit la partition, après un e2fsck -f."
  - "Lancez-le plutôt depuis une session live, la clé USB bootable."
  - "Vérifiez que la partition utilise tout l'espace disponible."
---
::

## Cloner Ubuntu vers un SSD plus grand, étape par étape

### 1. Identification des disques

La première étape, cruciale, est d'identifier qui est qui dans notre joyeux système :

```bash
sudo fdisk -l
```

Dans mon cas, avec le HP Pro x2, le disque source est `/dev/sda` et le nouveau SSD est `/dev/sdb`.

### 2. Le script de clonage

Créez un fichier `clone-ubuntu.sh` :

```bash
#!/bin/bash

# Vérification des privilèges root
if [ "$EUID" -ne 0 ]; then
  echo "Ce script doit être exécuté en tant que root (utilisez sudo)"
  exit 1
fi

# Configurez ces variables selon vos disques
DISQUE_SOURCE="/dev/sda"
DISQUE_DESTINATION="/dev/sdb"

# Vérifications de sécurité
if [ ! -b "$DISQUE_SOURCE" ] || [ ! -b "$DISQUE_DESTINATION" ]; then
    echo "Erreur: Un des disques n'existe pas"
    exit 1
fi

echo "ATTENTION: Cette opération va effacer toutes les données sur $DISQUE_DESTINATION"
echo "Disque source: $DISQUE_SOURCE"
echo "Disque destination: $DISQUE_DESTINATION"
read -p "Êtes-vous sûr de vouloir continuer? (o/N) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Oo]$ ]]; then
    exit 1
fi

# Clonage
echo "Clonage en cours... Parfait moment pour un café ☕"
dd if=$DISQUE_SOURCE of=$DISQUE_DESTINATION bs=64K conv=noerror,sync status=progress

# Extension de la partition
echo "Extension de la partition..."
parted $DISQUE_DESTINATION resizepart 2 100%

# Nom de la partition : /dev/sdb2, mais /dev/nvme0n1p2 ou /dev/mmcblk0p2
# (si le nom du disque finit par un chiffre, Linux ajoute un « p »)
if [[ $DISQUE_DESTINATION =~ [0-9]$ ]]; then
    PARTITION="${DISQUE_DESTINATION}p2"
else
    PARTITION="${DISQUE_DESTINATION}2"
fi

# resize2fs refuse souvent d'agrandir une partition démontée non vérifiée
e2fsck -f "$PARTITION"
resize2fs "$PARTITION"

echo "Clonage terminé ! 🎉"
```

Deux détails du script méritent une explication. D'abord, `resize2fs` refuse d'agrandir une partition démontée qui n'a pas été vérifiée depuis son dernier montage, et demande de lancer `e2fsck -f` au préalable ([code source de resize2fs](https://github.com/tytso/e2fsprogs/blob/master/resize/main.c){target="_blank" rel="noopener"}), et c'est ce que fait le script. Ensuite, sur un SSD NVMe, le disque s'appelle `/dev/nvme0n1` et sa deuxième partition `/dev/nvme0n1p2`, pas `/dev/nvme0n12`, parce que quand le nom du disque finit par un chiffre, Linux ajoute un « p » ([wiki Arch Linux](https://wiki.archlinux.org/title/Device_file#Partition){target="_blank" rel="noopener"}). Le script gère les deux cas.

### 3. Exécution

Idéalement, lancez le script depuis une session live (la fameuse clé USB bootable) plutôt que depuis l'Ubuntu en cours d'utilisation. La [documentation d'Arch Linux sur dd](https://wiki.archlinux.org/title/Dd#Disk_cloning_and_restore) recommande de cloner depuis un environnement live, ce qui évite de copier un système qui se modifie pendant la copie.

```bash
sudo bash clone-ubuntu.sh
```

### 4. Vérification

Une fois le clonage terminé :

```bash
sudo fdisk -l
```

Vérifiez que la nouvelle partition utilise bien tout l'espace disponible.

::scene
---
draw: ["shield"]
steps:
  - "Vérifiez les noms des disques : il ne faut pas se tromper."
  - "J'ai fait une sauvegarde avant, même si je fais confiance au script."
  - "Si le disque source a des erreurs de lecture, prenez ddrescue."
  - "dd copie aussi les UUID des partitions."
  - "Débranchez l'ancien disque avant de redémarrer sur le nouveau."
---
::

## Points importants avant de cloner

- Vérifiez les lettres correspondant à chaque disque dur ;
- Sauvegarde : même si je fais confiance à mon script, j'ai tout de même fait une sauvegarde avant. On n'est jamais trop prudent !
- Vérification des noms de disques : je répète.
  C'est LA partie où il ne faut pas se tromper ;
- Patience : le clonage peut prendre un certain temps, selon la taille de vos données ;
- Disque fatigué : si le disque source présente des erreurs de lecture, ne comptez pas sur l'option `conv=noerror,sync` du script. La [documentation d'Arch Linux](https://wiki.archlinux.org/title/Dd#Cloning_an_entire_hard_disk) déconseille ces options dans ce cas et recommande ddrescue ;
- Identifiants en double : dd copie tout, y compris les UUID des partitions ([même source](https://wiki.archlinux.org/title/Dd#Cloning_an_entire_hard_disk)). Débranchez l'ancien disque avant de redémarrer sur le nouveau, pour que le système ne confonde pas les deux.

C'est sur ce même HP Pro x2, sous Linux, que j'ai découvert [Ghostwriter, l'alternative gratuite à iA Writer](/fr/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux). Côté Mac, pour un vieil iMac au disque fatigué, j'ai pris une autre voie : [installer macOS sur un SSD externe](/fr/20261014-installer-macos-ssd-externe-imac-2017). Et si vous devez aussi réinstaller un PC sous Windows, voici comment [installer Windows 11 sans compte Microsoft](/fr/20260414-windows-sans-prise-de-tete).

*Mise à jour du 8 octobre 2026 : ajout de précautions sourcées (clonage depuis une session live, disque source avec erreurs de lecture, UUID identiques après le clonage) ; script corrigé : `e2fsck -f` avant `resize2fs`, et nom de partition correct sur les disques NVMe ou eMMC (`/dev/nvme0n1p2` au lieu de `/dev/nvme0n12`).*

---
*[Jean-Luc Houédanou](https://houedanou.com), clonneur de manchots*
