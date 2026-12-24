---
title: "把Ubuntu克隆到更大的SSD，連靈魂一起搬"
image: "/images/articles/pingui.webp"
createdAt: "2024-10-29"
updatedAt: "2026-10-08T12:00:00Z"
id: 2024-10-29
description: "用dd把Ubuntu克隆到更大的SSD：認清磁碟、執行指令碼、擴充套件分割槽，並避開那些會把資料全部清空的錯誤。"
searchIntent: "如何把Ubuntu克隆到更大的SSD，又不丟資料、不弄壞系統？"
tags: ["教學", "開發", "科技"]
summary: "一步一步把Ubuntu克隆到更大的SSD：找對磁碟，用dd克隆，擴充套件分割槽，最後檢查。"
---

當你Ubuntu電腦裡的SSD開始咳嗽，「磁碟空間不足」成了你最常見的通知，那就該用`dd`把Ubuntu克隆到更大的SSD上了，什麼都不用重灌。對我來說，換成256 GB的SSD，能讓我稍微喘口氣（我的HP Pro x2也一樣）。

## 你需要準備什麼

- 一塊新的SSD（我的是256 GB）
- 你現在正常執行的Ubuntu
- 一個可啟動隨身碟（以防萬一）
- 你的30分鐘（外加喝咖啡的時間）

## 一步一步把Ubuntu克隆到更大的SSD

### 1. 認清磁碟

第一步，也是關鍵的一步，是在這個熱鬧的系統裡搞清楚誰是誰：

```bash
sudo fdisk -l
```

在我的HP Pro x2上，源磁碟是`/dev/sda`，新SSD是`/dev/sdb`。

### 2. 克隆指令碼

新建一個名為`clone-ubuntu.sh`的檔案：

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

腳本裡有兩個細節需要解釋。第一，如果一個已解除安裝的分割槽自上次掛載以來沒有檢查過，`resize2fs`會拒絕擴充套件它，並要求你先執行`e2fsck -f`（[resize2fs原始碼](https://github.com/tytso/e2fsprogs/blob/master/resize/main.c){target="_blank" rel="noopener"}），所以指令碼就是這麼做的。第二，在NVMe SSD上，磁碟叫`/dev/nvme0n1`，它的第二個分割槽叫`/dev/nvme0n1p2`，而不叫`/dev/nvme0n12`，因為磁碟名以數字結尾時，Linux會加一個「p」（[Arch Linux維基](https://wiki.archlinux.org/title/Device_file#Partition){target="_blank" rel="noopener"}）。這兩種情況指令碼都會處理。

### 3. 執行指令碼

最好從live會話（就是那個可啟動隨身碟）裡執行指令碼，不要在你正在用的Ubuntu裡執行。[Arch Linux關於dd的文件](https://wiki.archlinux.org/title/Dd#Disk_cloning_and_restore)建議從live環境克隆，這樣就不會在複製的過程中，複製一個還在不斷變化的系統。

```bash
sudo bash clone-ubuntu.sh
```

### 4. 檢查

克隆完成後：

```bash
sudo fdisk -l
```

檢查一下新分割槽是不是真的用上了所有可用空間。

## 克隆之前的重要事項

- 仔細核對每塊硬碟對應的磁碟機代號；
- 備份：雖然我信得過自己的指令碼，我還是事先做了備份。小心點總沒錯！
- 檢查磁碟名稱：我再說一遍，這是**絕對**不能弄錯的地方；
- 耐心：克隆可能要花不少時間，看你有多少資料；
- 疲憊的磁碟：如果源磁碟有讀取錯誤，不要指望腳本裡的`conv=noerror,sync`選項。[Arch Linux文件](https://wiki.archlinux.org/title/Dd#Cloning_an_entire_hard_disk)在這種情況下不建議使用這些選項，推薦用ddrescue；
- 重複的識別符號：dd什麼都複製，連分割槽的UUID也一樣（[同一來源](https://wiki.archlinux.org/title/Dd#Cloning_an_entire_hard_disk)）。從新磁碟重啟之前，先把舊磁碟拔掉，免得系統把兩塊盤搞混。

也是在這台裝著Linux的HP Pro x2上，我發現了[Ghostwriter，iA Writer的免費替代品](/zh-tw/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux)。至於Mac這邊，對付一台硬碟老化的舊iMac，我走了另一條路：[把macOS裝到外接SSD上](/zh-tw/20261014-installer-macos-ssd-externe-imac-2017)。如果你還要重灌一台Windows電腦，可以看看[怎麼不用微軟帳戶安裝Windows 11](/zh-tw/20260414-windows-sans-prise-de-tete)。

*2026年10月8日更新：增加了有出處的注意事項（從live會話克隆、源磁碟有讀取錯誤、克隆後UUID相同）；修正了指令碼：在`resize2fs`之前執行`e2fsck -f`，並在NVMe或eMMC磁碟上使用正確的分割槽名（用`/dev/nvme0n1p2`代替`/dev/nvme0n12`）。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，企鵝克隆師*
