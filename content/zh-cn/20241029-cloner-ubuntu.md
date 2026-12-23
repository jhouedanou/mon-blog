---
title: "把Ubuntu克隆到更大的SSD，连灵魂一起搬"
image: "/images/articles/pingui.webp"
createdAt: "2024-10-29"
updatedAt: "2026-10-08T12:00:00Z"
id: 2024-10-29
description: "用dd把Ubuntu克隆到更大的SSD：认清磁盘、运行脚本、扩展分区，并避开那些会把数据全部清空的错误。"
searchIntent: "如何把Ubuntu克隆到更大的SSD，又不丢数据、不弄坏系统？"
tags: ["教程", "开发", "科技"]
summary: "一步一步把Ubuntu克隆到更大的SSD：找对磁盘，用dd克隆，扩展分区，最后检查。"
---

当你Ubuntu电脑里的SSD开始咳嗽，“磁盘空间不足”成了你最常见的通知，那就该用`dd`把Ubuntu克隆到更大的SSD上了，什么都不用重装。对我来说，换成256 GB的SSD，能让我稍微喘口气（我的HP Pro x2也一样）。

## 你需要准备什么

- 一块新的SSD（我的是256 GB）
- 你现在正常运行的Ubuntu
- 一个可启动U盘（以防万一）
- 你的30分钟（外加喝咖啡的时间）

## 一步一步把Ubuntu克隆到更大的SSD

### 1. 认清磁盘

第一步，也是关键的一步，是在这个热闹的系统里搞清楚谁是谁：

```bash
sudo fdisk -l
```

在我的HP Pro x2上，源磁盘是`/dev/sda`，新SSD是`/dev/sdb`。

### 2. 克隆脚本

新建一个名为`clone-ubuntu.sh`的文件：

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

脚本里有两个细节需要解释。第一，如果一个已卸载的分区自上次挂载以来没有检查过，`resize2fs`会拒绝扩展它，并要求你先运行`e2fsck -f`（[resize2fs源代码](https://github.com/tytso/e2fsprogs/blob/master/resize/main.c){target="_blank" rel="noopener"}），所以脚本就是这么做的。第二，在NVMe SSD上，磁盘叫`/dev/nvme0n1`，它的第二个分区叫`/dev/nvme0n1p2`，而不叫`/dev/nvme0n12`，因为磁盘名以数字结尾时，Linux会加一个“p”（[Arch Linux维基](https://wiki.archlinux.org/title/Device_file#Partition){target="_blank" rel="noopener"}）。这两种情况脚本都会处理。

### 3. 运行脚本

最好从live会话（就是那个可启动U盘）里运行脚本，不要在你正在用的Ubuntu里运行。[Arch Linux关于dd的文档](https://wiki.archlinux.org/title/Dd#Disk_cloning_and_restore)建议从live环境克隆，这样就不会在复制的过程中，复制一个还在不断变化的系统。

```bash
sudo bash clone-ubuntu.sh
```

### 4. 检查

克隆完成后：

```bash
sudo fdisk -l
```

检查一下新分区是不是真的用上了所有可用空间。

## 克隆之前的重要事项

- 仔细核对每块硬盘对应的盘符；
- 备份：虽然我信得过自己的脚本，我还是事先做了备份。小心点总没错！
- 检查磁盘名称：我再说一遍，这是**绝对**不能弄错的地方；
- 耐心：克隆可能要花不少时间，看你有多少数据；
- 疲惫的磁盘：如果源磁盘有读取错误，不要指望脚本里的`conv=noerror,sync`选项。[Arch Linux文档](https://wiki.archlinux.org/title/Dd#Cloning_an_entire_hard_disk)在这种情况下不建议使用这些选项，推荐用ddrescue；
- 重复的标识符：dd什么都复制，连分区的UUID也一样（[同一来源](https://wiki.archlinux.org/title/Dd#Cloning_an_entire_hard_disk)）。从新磁盘重启之前，先把旧磁盘拔掉，免得系统把两块盘搞混。

也是在这台装着Linux的HP Pro x2上，我发现了[Ghostwriter，iA Writer的免费替代品](/zh-cn/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux)。至于Mac这边，对付一台硬盘老化的旧iMac，我走了另一条路：[把macOS装到外置SSD上](/zh-cn/20261014-installer-macos-ssd-externe-imac-2017)。如果你还要重装一台Windows电脑，可以看看[怎么不用微软账户安装Windows 11](/zh-cn/20260414-windows-sans-prise-de-tete)。

*2026年10月8日更新：增加了有出处的注意事项（从live会话克隆、源磁盘有读取错误、克隆后UUID相同）；修正了脚本：在`resize2fs`之前运行`e2fsck -f`，并在NVMe或eMMC磁盘上使用正确的分区名（用`/dev/nvme0n1p2`代替`/dev/nvme0n12`）。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，企鹅克隆师*
