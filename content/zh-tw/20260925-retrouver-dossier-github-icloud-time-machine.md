---
title: "Git倉庫卡在iCloud雲盤裡：解決辦法"
createdAt: "2026-09-25T19:30:00Z"
image: "/images/articles/pexels-jibarofoto-2148222.webp"
description: "自從開啟「桌面與文稿資料夾」，Git倉庫就卡在iCloud雲盤裡？講講Git為什麼受不了這種同步，以及怎麼用時間機器把一切找回來。"
searchIntent: "Mac上的GitHub資料夾被iCloud雲盤的「桌面與文稿資料夾」同步卡住了，怎麼用時間機器恢復？"
tags: ["教學", "蘋果", "macos", "icloud", "git", "開發"]
---

> **開始之前。** 有人問我最近怎麼這麼高產，我來回答：對，我用AI。幾個月來，它一直在**修改**我的文章，更重要的是，它會去Pexels找配圖，比如這篇文章裡的這些。問題出在濫用AI。就我而言，它幫我避免錯別字，也幫我改進front matter，也就是每篇文章開頭的資訊塊（標題、日期、圖片、描述、標籤），因為[這個部落格完全靠Markdown檔案執行](/zh-tw/20241021-pendaison-de-cremaillere)。更不用說，它還讓我更容易做出新功能，比如[Koala Sampler那篇文章](/zh-tw/20260822-koala-sampler-gratuit-mac-boom-bap)裡的輪播圖和音訊播放器。

好吧，我不太相信一個稱職的開發者會讓Git倉庫卡在iCloud雲盤裡，但這種錯誤，再有經驗的人也可能犯。

我最近訂閱了[iCloud的付費方案](/zh-tw/20261006-icloud-plus-099-apple-tv-apple-arcade-murderbot-pluribus)，很大程度上是因為價格：每月700非洲法郎，就有50 GB雲端儲存，還能看Apple TV（以前叫Apple TV+）和玩Apple Arcade，[從9月起，這些在象牙海岸都包含在iCloud+裡](https://www.apple.com/ci/newsroom/2026/09/icloud-plus-expands-to-include-apple-tv-and-apple-arcade/)。

然後我打開了iCloud雲盤的「桌面與文稿資料夾」選項，它會在你的各台Mac之間同步桌面和「文稿」資料夾裡的檔案和資料夾。一切都很好，直到我想從一個GitHub倉庫拉取程式碼。小圈轉啊轉，轉個沒完，就是不更新。

問題在於，被iCloud雲盤同步的資料夾跟Git不相容。

下面就是我怎麼用時間機器（Time Machine）把程式碼資料夾找回來的。

## 為什麼iCloud雲盤會卡住Git

如果你用GitHub Desktop，你的倉庫預設存放在`Documents/GitHub`裡。所以一開啟「桌面與文稿資料夾」，你所有的倉庫就都被送到iCloud：程式碼、存著全部歷史的隱藏資料夾`.git`，還有依賴。在一個JavaScript專案裡，光是`node_modules`資料夾往往就有幾萬個檔案。

Git的設計，不適合在一個同時被另一個程式改動的資料夾裡工作。每執行一個命令（`pull`、`commit`、`checkout`），它都會在不到一秒的時間裡，在`.git`中建立、修改和重新命名很多小檔案。而iCloud會監視資料夾裡的每個檔案，好把它上傳到自己的伺服器。這樣就可能出幾種問題：

- **一切都變慢。** Git建立或修改的每個檔案都得跟著同步一遍，有時iCloud連倉庫裡的幾千個檔案都還沒傳完。
- **有些檔案已經不在硬碟上了。** 如果打開了「最佳化Mac儲存空間」，而硬碟空間又快不夠了，macOS就會讓一些檔案只留在iCloud裡。Git要讀取它們的時候，就得等它們下載。網速慢的話，可能要等很久，小圈就轉個沒完。
- **倉庫可能會損壞。** 同一個檔案的兩個版本發生衝突時，iCloud不會合並它們：它兩個都留著，給其中一個改名，例如`index 2`或`HEAD 2`。Git不知道這些檔案是什麼，倉庫就可能變得無法讀取。

你的程式碼在網上已經有一份副本，就是你推送到GitHub的那份，它不需要在iCloud裡再有第二份。

![一台MacBook Air，編輯器裡顯示著程式碼](/images/articles/pexels-duncanoluwaseun-226232.webp)

## 開始之前

- **一份在開啟「桌面與文稿資料夾」之前做的時間機器備份。** 裡面有你的GitHub資料夾在進iCloud之前的樣子。
- **備份硬碟，已經連線到Mac。**
- **心裡大概知道哪些東西從來沒有推送過。** 備份日期之後你推送到GitHub的東西，用`git pull`就能拿回來（第5步）。從來沒有推送過的提交和修改，只存在於留在iCloud裡的那份副本中：你在第6步用Git把它們找回來。

如果你沒有時間機器備份，你推送到GitHub的東西也都還在。關閉「桌面與文稿資料夾」（第1步），然後把倉庫重新克隆到iCloud之外的資料夾裡（見下面的「避免再次發生」）。

## 用時間機器恢復GitHub資料夾的6個步驟

### 1. 關閉「桌面與文稿資料夾」

開啟蘋果選單，然後開啟**系統設定**。點按你的姓名，再點按**iCloud**。點按**雲盤**（或**iCloud雲盤**，看你的macOS版本），關閉**桌面與文稿資料夾**，然後點按**完成**（[Apple](https://support.apple.com/en-us/126628){target="_blank" rel="noopener"}）。

你的檔案不會消失，它們留在iCloud雲盤裡，macOS會在你的Mac上新建「桌面」和「文稿」資料夾。你的「文稿」資料夾又變回了本地資料夾，iCloud不再同步它。時間機器會把GitHub資料夾放回這裡。

### 2. 在「文稿」資料夾上開啟時間機器

連線備份硬碟。在訪達裡開啟新的**文稿**資料夾視窗，然後用聚焦搜尋開啟**時間機器**（Cmd + 空格，然後輸入「Time Machine」）。

![一隻手拿著連線到筆記型電腦的外接硬碟](/images/articles/pexels-arina-krasnikova-5951748.webp)

### 3. 回到進iCloud之前的備份

用視窗旁邊的箭頭，或螢幕右側邊緣的時間線，回到過去。選擇在開啟「桌面與文稿資料夾」**之前**做的最近一次備份：越新，你要補的工作就越少。**GitHub**資料夾會重新出現在「文稿」裡。

### 4. 恢復GitHub資料夾

選中**GitHub**資料夾，然後點按**恢復**。時間機器會把它放回原來的位置`Documents/GitHub`，這裡又是本地資料夾了（[Apple](https://support.apple.com/guide/mac-help/restore-files-mh11422/mac){target="_blank" rel="noopener"}）。

因為路徑沒有變，GitHub Desktop又能找到你的倉庫。如果其中某個顯示「Can't find」，點按**Locate…**，再指定那個倉庫的資料夾。

### 5. 更新倉庫

備份是在出事之前做的，所以缺了從那以後推送到GitHub的提交。對每個倉庫，開啟「終端」，執行：

```bash
cd ~/Documents/GitHub/project-name
git status
```

`git status`會檢查倉庫能不能讀取，並顯示修改過的檔案。如果沒有，一個簡單的`git pull`就能從GitHub取回備份日期之後推送的所有東西。在GitHub Desktop裡，先點**Fetch origin**再點**Pull origin**，效果一樣。

如果有修改過的檔案，先把它們擱到一邊，否則只要其中有一個檔案在GitHub上也改過，Git就會拒絕`git pull`。

```bash
git stash push --include-untracked
git pull
git stash pop
```

`git stash pop`會把你的修改放回去，如果同一個檔案的同一部分兩邊都改過，它會報告衝突。要完整檢查歷史，可以用`git fsck`驗證倉庫的完整性。

### 6. 找回沒有推送的工作，然後刪除iCloud副本

倉庫的舊副本還在iCloud雲盤裡，在**文稿 > GitHub**下面。如果你有從來沒有推送到GitHub的工作，就在那裡。不要把那裡的檔案複製過來蓋住恢復好的倉庫，因為你會覆蓋`git pull`剛剛取回來的較新版本，還會丟掉提交歷史。

**對於從來沒有推送過的提交**，讓Git把它們找回來。在恢復好的倉庫裡，把`main`換成你的分支名，然後執行：

```bash
git fetch ~/Library/Mobile\ Documents/com~apple~CloudDocs/Documents/GitHub/project-name main:recup-icloud
git merge recup-icloud
git push
```

第一行把iCloud副本裡的提交複製到一個新分支`recup-icloud`。第二行把它們合併到你的分支，如果有衝突，Git會報告。第三行把它們傳送到GitHub。要讓路徑不出錯，先輸入`git fetch `，再把專案資料夾從iCloud雲盤拖進「終端」視窗。

**對於從來沒有提交過的修改**，把相關檔案複製到倉庫之外的一個單獨資料夾，先跟恢復好的倉庫裡的檔案對比，再把你的修改搬過去。如果Git讀不了iCloud副本，也這樣做。

一切正常之後，刪除iCloud副本。你不再需要它了，而且它佔用了你50 GB裡的一部分。萬一刪錯了，iCloud會在iCloud.com的**最近刪除**裡再保留30天。

## 避免再次發生

- **不要把程式碼放在「桌面」和「文稿」裡。** iCloud雲盤只同步它自己的資料夾，選項開啟時再加上「桌面」和「文稿」。在你的個人資料夾裡建一個專用資料夾，例如`~/Developer`，就不會被同步：

  ```bash
  mkdir -p ~/Developer
  mv ~/Documents/GitHub ~/Developer/
  ```

  然後在GitHub Desktop裡，對每個倉庫點按**Locate…**，或者用**File > Add Local Repository**新增它們。

- **更改GitHub Desktop的克隆資料夾。** 克隆的時候，在**Local path**欄位裡把`Documents/GitHub`換成`~/Developer`。GitHub Desktop會記住你上次用的資料夾。
- **想用的話，可以重新開啟「桌面與文稿資料夾」**，前提是程式碼已經搬出「文稿」。
- **繼續用時間機器**，我就是靠它把倉庫找回來的。在一台[靠外接SSD上的macOS復活的iMac](/zh-tw/20261014-installer-macos-ssd-externe-imac-2017)上，舊的內建硬碟甚至可以當時間機器的硬碟：總比沒有好，但代替不了真正的外部備份。還有，要經常推送到GitHub，因為提交一旦推送出去，就不再依賴你的Mac了。

---

_照片：[Luis Quintero](https://www.pexels.com/@jibarofoto/)、[Oluwaseun Duncan](https://www.pexels.com/@duncanoluwaseun/)和[Arina Krasnikova](https://www.pexels.com/@arina-krasnikova/)，來自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
