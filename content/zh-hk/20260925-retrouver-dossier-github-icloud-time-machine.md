---
title: "Git儲存庫卡死喺iCloud雲碟：解決方法"
createdAt: "2026-09-25T19:30:00Z"
image: "/images/articles/pexels-jibarofoto-2148222.webp"
description: "自從開咗「桌面與文件檔案夾」，Git儲存庫就卡死喺iCloud雲碟？講吓點解Git頂唔順呢種同步，同埋點樣用Time Machine攞返晒所有嘢。"
searchIntent: "Mac上面嘅GitHub資料夾畀iCloud雲碟嘅「桌面與文件檔案夾」同步卡死咗，點樣用Time Machine還原？"
tags: ["教學", "蘋果", "macos", "icloud", "git", "開發"]
---

> **開始之前。** 有人問我最近點解咁多產，我答返你哋：係，我有用AI。呢幾個月嚟，佢一直幫我**執**啲文章，更重要嘅係，佢會去Pexels搵配圖，好似呢篇文章入面嗰啲。問題在於濫用AI。以我嚟講，佢幫我避開錯字，亦幫我改善front matter，即係每篇文章開頭嗰嚿資料（標題、日期、圖片、描述、標籤），因為[呢個網誌完全靠Markdown檔案運作](/zh-hk/20241021-pendaison-de-cremaillere)。更加唔使講，佢令我更容易整到新功能，好似[Koala Sampler嗰篇文章](/zh-hk/20260822-koala-sampler-gratuit-mac-boom-bap)入面嘅輪播同音訊播放器。

好啦，我唔係好信一個稱職嘅開發者會搞到Git儲存庫卡死喺iCloud雲碟，但呢種錯誤，幾有經驗嘅人都有機會犯。

我最近訂閱咗[iCloud嘅付費計劃](/zh-hk/20261006-icloud-plus-099-apple-tv-apple-arcade-murderbot-pluribus)，好大程度係因為個價錢：每月700非洲法郎，就有50 GB雲端儲存空間，仲可以睇Apple TV（以前叫Apple TV+）同玩Apple Arcade，[由9月開始，呢啲喺科特迪瓦都包埋喺iCloud+入面](https://www.apple.com/ci/newsroom/2026/09/icloud-plus-expands-to-include-apple-tv-and-apple-arcade/)。

跟住我開咗iCloud雲碟嘅「桌面與文件檔案夾」選項，佢會喺你幾部Mac之間同步桌面同「文件」資料夾入面嘅檔案同資料夾。一切都好好，直到我想由一個GitHub儲存庫拉代碼落嚟。個圈轉呀轉，轉極都唔停，就係唔更新。

問題係，畀iCloud雲碟同步嘅資料夾同Git唔相容。

以下就係我點樣用Time Machine攞返啲代碼資料夾。

## 點解iCloud雲碟會卡死Git

如果你用GitHub Desktop，你啲儲存庫預設係放喺`Documents/GitHub`。所以一開「桌面與文件檔案夾」，你所有儲存庫就會送晒去iCloud：代碼、存住成個歷史嘅隱藏資料夾`.git`，仲有啲依賴套件。喺一個JavaScript項目入面，單係`node_modules`資料夾好多時已經有幾萬個檔案。

Git嘅設計，唔適合喺一個同時畀另一個程式改緊嘅資料夾入面運作。每行一個指令（`pull`、`commit`、`checkout`），佢都會喺一秒都唔使嘅時間內，喺`.git`入面建立、修改同改名好多細檔案。而iCloud就會睇實資料夾入面每個檔案，好將佢上載去自己嘅伺服器。咁就有幾樣嘢可能會出事：

- **乜都慢晒。** Git建立或者改過嘅每個檔案都要跟住同步一次，有時iCloud連儲存庫嗰幾千個檔案都仲未上載完。
- **有啲檔案已經唔喺個硬碟度。** 如果開咗「最佳化Mac儲存空間」，而硬碟又就快冇位，macOS會將部分檔案淨係放喺iCloud。Git要讀佢哋嗰陣，就要等佢哋下載。網速慢嘅話，可能要等好耐，個圈就轉極都唔停。
- **儲存庫可能會損壞。** 同一個檔案嘅兩個版本有衝突嗰陣，iCloud唔會合併佢哋：佢兩個都留低，將其中一個改名，例如`index 2`或者`HEAD 2`。Git唔知呢啲檔案係咩嚟，個儲存庫就可能會讀唔到。

你啲代碼喺網上已經有一份副本，就係你推咗上GitHub嗰份，佢唔需要喺iCloud有多第二份。

![一部MacBook Air，編輯器入面顯示住代碼](/images/articles/pexels-duncanoluwaseun-226232.webp)

## 開始之前

- **一份喺開「桌面與文件檔案夾」之前做嘅Time Machine備份。** 入面有你個GitHub資料夾未入iCloud之前嘅樣。
- **備份硬碟，已經駁咗落部Mac度。**
- **心入面大概知道有咩嘢從來未推過上去。** 備份日期之後你推咗上GitHub嘅嘢，用`git pull`就攞得返（第5步）。從來未推過嘅commit同改動，就只係存在於留喺iCloud嗰份副本入面：你喺第6步用Git攞返佢哋。

如果你冇Time Machine備份，你推咗上GitHub嘅嘢都仲喺度。閂咗「桌面與文件檔案夾」（第1步），跟住將啲儲存庫重新clone去iCloud以外嘅資料夾（睇下面嘅「唔好再有下次」）。

## 用Time Machine攞返GitHub資料夾嘅6個步驟

### 1. 閂咗「桌面與文件檔案夾」

打開蘋果選單，跟住打開**系統設定**。撳你個名，再撳**iCloud**。撳**雲碟**（或者**iCloud雲碟**，睇你嘅macOS版本），閂咗**桌面與文件檔案夾**，跟住撳**完成**（[Apple](https://support.apple.com/en-us/126628){target="_blank" rel="noopener"}）。

你啲檔案唔會唔見，佢哋留喺iCloud雲碟入面，而macOS會喺你部Mac開返新嘅「桌面」同「文件」資料夾。你嘅「文件」資料夾又變返做本機資料夾，iCloud唔再同步佢。Time Machine就會將GitHub資料夾放返去呢度。

### 2. 喺「文件」資料夾打開Time Machine

駁返隻備份硬碟。用Finder開個視窗，去新嘅**文件**資料夾，跟住用Spotlight打開**Time Machine**（Cmd + 空白鍵，再打「Time Machine」）。

![一隻手揸住隻駁咗落手提電腦嘅外置硬碟](/images/articles/pexels-arina-krasnikova-5951748.webp)

### 3. 返去未入iCloud之前嘅備份

用視窗隔籬嘅箭嘴，或者螢幕右邊嘅時間線，返去過去。揀喺開「桌面與文件檔案夾」**之前**做嘅最近一次備份：越新，你要追返嘅嘢就越少。**GitHub**資料夾會再次喺「文件」入面出現。

### 4. 還原GitHub資料夾

揀**GitHub**資料夾，跟住撳**還原**。Time Machine會將佢放返去原本嘅位置`Documents/GitHub`，呢度又係本機資料夾喇（[Apple](https://support.apple.com/guide/mac-help/restore-files-mh11422/mac){target="_blank" rel="noopener"}）。

因為路徑冇變，GitHub Desktop會搵返你啲儲存庫。如果其中一個顯示「Can't find」，就撳**Locate…**，再指去嗰個儲存庫嘅資料夾。

### 5. 將儲存庫更新到最新

個備份係出事之前做嘅，所以爭咗之後推上GitHub嘅commit。每個儲存庫都打開「終端機」行：

```bash
cd ~/Documents/GitHub/project-name
git status
```

`git status`會檢查個儲存庫讀唔讀到，同埋顯示改過嘅檔案。如果冇，一個簡單嘅`git pull`就可以由GitHub攞返備份日期之後推過嘅所有嘢。喺GitHub Desktop入面，先撳**Fetch origin**再撳**Pull origin**，效果一樣。

如果有改過嘅檔案，就先將佢哋放埋一邊，唔係嘅話，只要其中一個檔案喺GitHub度都改過，Git就會拒絕`git pull`。

```bash
git stash push --include-untracked
git pull
git stash pop
```

`git stash pop`會將你嘅改動放返去，如果同一個檔案嘅同一部分兩邊都改過，佢會話你知有衝突。想完整檢查歷史，可以用`git fsck`驗證儲存庫係咪完整。

### 6. 攞返未推上去嘅嘢，再刪除iCloud副本

儲存庫嘅舊副本仲喺iCloud雲碟，喺**文件 > GitHub**下面。如果你有嘢從來未推過上GitHub，就係喺嗰度。唔好將嗰度嘅檔案抄過嚟冚住還原好嘅儲存庫，因為你會冚咗`git pull`啱啱攞返嚟嘅較新版本，仲會冇咗commit歷史。

**至於從來未推過嘅commit**，等Git攞返佢哋。喺還原好嘅儲存庫入面，將`main`換成你個分支嘅名，跟住行：

```bash
git fetch ~/Library/Mobile\ Documents/com~apple~CloudDocs/Documents/GitHub/project-name main:recup-icloud
git merge recup-icloud
git push
```

第一行將iCloud副本入面嘅commit抄去一個新分支`recup-icloud`。第二行將佢哋合併入你個分支，有衝突嘅話Git會話你知。第三行將佢哋送上GitHub。想條路徑冇錯，先打`git fetch `，再將項目資料夾由iCloud雲碟拖入「終端機」視窗。

**至於從來未commit過嘅改動**，將有關嘅檔案抄去儲存庫以外嘅一個獨立資料夾，同還原好嘅儲存庫入面嘅檔案對比咗先，再將你嘅改動搬過去。如果Git讀唔到iCloud副本，都係咁做。

一切正常之後，就刪除iCloud副本。你唔再需要佢，而且佢霸咗你50 GB嘅一部分。萬一刪錯咗，iCloud會喺iCloud.com嘅**最近刪除**入面再留多30日。

## 唔好再有下次

- **唔好將代碼放喺「桌面」同「文件」。** iCloud雲碟淨係同步佢自己嘅資料夾，開咗選項嘅話就再加「桌面」同「文件」。喺你嘅個人資料夾入面開個專用資料夾，例如`~/Developer`，就唔會畀佢同步到：

  ```bash
  mkdir -p ~/Developer
  mv ~/Documents/GitHub ~/Developer/
  ```

  跟住喺GitHub Desktop，每個儲存庫都撳**Locate…**，或者用**File > Add Local Repository**加返佢哋。

- **改咗GitHub Desktop嘅clone資料夾。** Clone嗰陣，喺**Local path**欄位將`Documents/GitHub`換成`~/Developer`。GitHub Desktop會記住你上次用嘅資料夾。
- **想用嘅話，可以開返「桌面與文件檔案夾」**，前提係啲代碼已經搬離咗「文件」。
- **繼續用Time Machine**，我就係靠佢攞返啲儲存庫。喺一部[靠外置SSD上面嘅macOS復活嘅iMac](/zh-hk/20261014-installer-macos-ssd-externe-imac-2017)，舊嘅內置硬碟甚至可以攞嚟做Time Machine硬碟：好過冇，但代替唔到真正嘅外置備份。仲有，要成日推上GitHub，因為commit一推咗出去，就唔再靠你部Mac喇。

---

_相片：[Luis Quintero](https://www.pexels.com/@jibarofoto/)、[Oluwaseun Duncan](https://www.pexels.com/@duncanoluwaseun/)同[Arina Krasnikova](https://www.pexels.com/@arina-krasnikova/)，嚟自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
