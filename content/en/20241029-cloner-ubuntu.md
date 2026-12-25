---
title: "Clone Ubuntu to a bigger SSD, soul included"
image: "/images/articles/pingui.webp"
createdAt: "2024-10-29"
updatedAt: "2026-10-08T12:00:00Z"
id: 2024-10-29
description: "Cloning Ubuntu to a bigger SSD with dd: identify the disks, run the script, grow the partition and avoid the mistakes that wipe everything out."
searchIntent: "How to clone Ubuntu to a bigger SSD without losing data or breaking the installation."
tags: ["tutorial", "dev", "tech"]
summary: "A step-by-step tutorial for cloning Ubuntu to a bigger SSD: find the right disks, clone with dd, grow the partition and run the checks."
---

::scene
---
draw: ["number", 256, "GB"]
steps:
  - "Your Ubuntu SSD keeps saying 'insufficient disk space'."
  - "It's time to clone it to a bigger SSD with dd."
  - "Without reinstalling anything."
  - "In my case, I'm moving to a 256 GB SSD."
---
::

When the SSD in your Ubuntu machine starts coughing and "insufficient disk space" messages become your most frequent notification, it's time to clone Ubuntu to a bigger SSD with `dd`, without reinstalling anything. In my case, moving to a 256 GB SSD will let me breathe a little (and my HP Pro x2 too).

::scene
---
draw: ["checklist", "New SSD", "Working Ubuntu", "Bootable USB stick", "30 minutes"]
steps:
  - "A new SSD and your current, working Ubuntu."
  - "A bootable USB stick, just in case."
  - "And 30 minutes of your time, plus coffee time."
---
::

## What You Will Need

- A new SSD (in my case, 256 GB)
- Your current, working Ubuntu
- A bootable USB stick (just in case)
- 30 minutes of your time (plus coffee time)

::scene
---
draw: ["disk", "sda", "sdb"]
steps:
  - "sudo fdisk -l identifies the disks: here /dev/sda and /dev/sdb."
  - "The clone-ubuntu.sh script copies everything with dd."
  - "Then it grows the partition, after an e2fsck -f."
  - "Ideally, run it from a live session, the bootable USB stick."
  - "Check that the partition uses all the available space."
---
::

## Clone Ubuntu to a Bigger SSD, Step by Step

### 1. Identifying the Disks

The first step, a crucial one, is figuring out who's who in our merry system:

```bash
sudo fdisk -l
```

In my case, with the HP Pro x2, the source disk is `/dev/sda` and the new SSD is `/dev/sdb`.

### 2. The Cloning Script

Create a file called `clone-ubuntu.sh`:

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

Two details in the script need explaining. First, `resize2fs` refuses to grow an unmounted partition that hasn't been checked since it was last mounted, and asks you to run `e2fsck -f` first ([resize2fs source code](https://github.com/tytso/e2fsprogs/blob/master/resize/main.c){target="_blank" rel="noopener"}), so the script does exactly that. Second, on an NVMe SSD the disk is called `/dev/nvme0n1` and its second partition `/dev/nvme0n1p2`, not `/dev/nvme0n12`, because when the disk name ends with a digit, Linux adds a "p" ([Arch Linux wiki](https://wiki.archlinux.org/title/Device_file#Partition){target="_blank" rel="noopener"}). The script handles both cases.

### 3. Running It

Ideally, run the script from a live session (that bootable USB stick) rather than from the Ubuntu you are currently using. The [Arch Linux documentation on dd](https://wiki.archlinux.org/title/Dd#Disk_cloning_and_restore) recommends cloning from a live environment, which avoids copying a system that keeps changing during the copy.

```bash
sudo bash clone-ubuntu.sh
```

### 4. Checking

Once the cloning is finished:

```bash
sudo fdisk -l
```

Check that the new partition really uses all the available space.

::scene
---
draw: ["shield"]
steps:
  - "Check the disk names: this is the part you can't get wrong."
  - "I made a backup beforehand, even though I trust my script."
  - "If the source disk has read errors, use ddrescue instead."
  - "dd also copies the partition UUIDs."
  - "Unplug the old disk before rebooting on the new one."
---
::

## Important Points Before Cloning

- Double-check the letters assigned to each hard drive;
- Backup: even though I trust my script, I still made a backup beforehand. You can never be too careful!
- Checking the disk names: I repeat.
  This is THE part you can't get wrong;
- Patience: cloning can take a while, depending on how much data you have;
- Tired disk: if the source disk has read errors, do not rely on the script's `conv=noerror,sync` option. The [Arch Linux documentation](https://wiki.archlinux.org/title/Dd#Cloning_an_entire_hard_disk) advises against these options in that case and recommends ddrescue;
- Duplicate identifiers: dd copies everything, partition UUIDs included ([same source](https://wiki.archlinux.org/title/Dd#Cloning_an_entire_hard_disk)). Unplug the old disk before rebooting on the new one, so the system does not mix the two up.

It was on this same HP Pro x2, running Linux, that I discovered [Ghostwriter, the free iA Writer alternative](/en/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux). On the Mac side, for an old iMac with a worn-out drive, I went another way: [installing macOS on an external SSD](/en/20261014-installer-macos-ssd-externe-imac-2017). And if you also have to reinstall a Windows PC, here is how to [install Windows 11 without a Microsoft account](/en/20260414-windows-sans-prise-de-tete).

*Updated October 8, 2026: added sourced precautions (cloning from a live session, source disk with read errors, identical UUIDs after cloning); script fixed: `e2fsck -f` before `resize2fs`, and correct partition name on NVMe or eMMC disks (`/dev/nvme0n1p2` instead of `/dev/nvme0n12`).*

---
*[Jean-Luc Houédanou](https://houedanou.com), cloner of penguins*
