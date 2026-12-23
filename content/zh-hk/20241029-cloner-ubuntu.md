---
title: "將Ubuntu複製去大啲嘅SSD，連靈魂一齊搬"
image: "/images/articles/pingui.webp"
createdAt: "2024-10-29"
updatedAt: "2026-10-08T12:00:00Z"
id: 2024-10-29
description: "用dd將Ubuntu複製去大啲嘅SSD：認清楚邊隻碟係邊隻碟、行script、擴大分割區，同埋避開嗰啲會洗晒所有嘢嘅錯誤。"
searchIntent: "點樣將Ubuntu複製去大啲嘅SSD，又唔會唔見資料或者整壞個系統？"
tags: ["教學", "開發", "科技"]
summary: "一步一步教你將Ubuntu複製去大啲嘅SSD：搵啱隻碟，用dd複製，擴大分割區，最後檢查。"
---

當你部Ubuntu機入面隻SSD開始咳，「磁碟空間不足」變成你最常見嘅通知，就係時候用`dd`將Ubuntu複製去大啲嘅SSD喇，乜都唔使重裝。我自己就換咗隻256 GB嘅SSD，可以鬆返口氣（我部HP Pro x2都係）。

## 你要準備啲咩

- 一隻新SSD（我嗰隻係256 GB）
- 你而家用緊、運作正常嘅Ubuntu
- 一隻可開機嘅USB手指（以防萬一）
- 你30分鐘嘅時間（另加飲咖啡嘅時間）

## 一步一步將Ubuntu複製去大啲嘅SSD

### 1. 認清楚啲碟

第一步，亦都係好關鍵嘅一步，就係喺呢個熱鬧嘅系統入面搞清楚邊個打邊個：

```bash
sudo fdisk -l
```

以我部HP Pro x2為例，來源碟係`/dev/sda`，新SSD係`/dev/sdb`。

### 2. 複製用嘅script

開一個叫`clone-ubuntu.sh`嘅檔案：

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

個script有兩個細節要解釋吓。第一，如果一個卸載咗嘅分割區自從上次掛載之後未檢查過，`resize2fs`係唔肯擴大佢嘅，會叫你先行`e2fsck -f`（[resize2fs原始碼](https://github.com/tytso/e2fsprogs/blob/master/resize/main.c){target="_blank" rel="noopener"}），所以個script就係咁做。第二，喺NVMe SSD上面，隻碟叫`/dev/nvme0n1`，佢第二個分割區叫`/dev/nvme0n1p2`，唔係`/dev/nvme0n12`，因為碟名最尾係數字嘅話，Linux會加個「p」（[Arch Linux wiki](https://wiki.archlinux.org/title/Device_file#Partition){target="_blank" rel="noopener"}）。兩種情況個script都識處理。

### 3. 行script

最好喺live session（即係嗰隻可開機嘅USB手指）入面行個script，唔好喺你用緊嗰個Ubuntu度行。[Arch Linux關於dd嘅文件](https://wiki.archlinux.org/title/Dd#Disk_cloning_and_restore)建議喺live環境入面複製，咁就唔會一路複製，個系統一路仲喺度變。

```bash
sudo bash clone-ubuntu.sh
```

### 4. 檢查

複製完之後：

```bash
sudo fdisk -l
```

睇吓新分割區係咪真係用晒所有可用空間。

## 複製之前要留意嘅重點

- 每隻硬碟對應邊個代號，check多次；
- 備份：雖然我信得過自己個script，我都係事先做咗備份。小心啲冇蝕底！
- 檢查碟名：我再講多次，呢樣嘢你**絕對**唔可以搞錯；
- 耐性：複製可能要幾耐，睇你有幾多資料；
- 攰咗嘅碟：如果來源碟有讀取錯誤，唔好指望script入面個`conv=noerror,sync`選項。[Arch Linux文件](https://wiki.archlinux.org/title/Dd#Cloning_an_entire_hard_disk)話呢種情況唔建議用呢啲選項，推薦用ddrescue；
- 重複嘅識別碼：dd乜都照抄，連分割區嘅UUID都係（[同一個來源](https://wiki.archlinux.org/title/Dd#Cloning_an_entire_hard_disk)）。用新碟重新開機之前，記得拔咗隻舊碟先，費事個系統撈亂兩隻碟。

亦都係喺呢部行Linux嘅HP Pro x2上面，我發現咗[Ghostwriter，iA Writer嘅免費替代品](/zh-hk/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux)。至於Mac嗰邊，對住一部硬碟殘晒嘅舊iMac，我行咗另一條路：[將macOS裝落外置SSD](/zh-hk/20261014-installer-macos-ssd-externe-imac-2017)。如果你仲要重裝一部Windows電腦，可以睇吓[點樣唔使微軟帳戶都裝到Windows 11](/zh-hk/20260414-windows-sans-prise-de-tete)。

*2026年10月8號更新：加咗有出處嘅注意事項（喺live session複製、來源碟有讀取錯誤、複製之後UUID一樣）；修正咗script：行`resize2fs`之前先行`e2fsck -f`，同埋喺NVMe或者eMMC碟上面用返正確嘅分割區名（用`/dev/nvme0n1p2`代替`/dev/nvme0n12`）。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，企鵝複製師傅*
