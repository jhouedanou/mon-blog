---
title: "2017款MacBook Pro上的Omarchy：用了三天"
createdAt: "2026-10-13T18:00:00Z"
image: "/images/articles/omarchy-macbook-pro-2017-deux-ecrans.webp"
description: "2017款MacBook Pro上的Omarchy，用了三天：效能、聲音、Hyprland、還不能用的東西（藍牙、外接顯示器），還有我的良心。"
searchIntent: "在2017款Intel MacBook Pro上日常使用Omarchy（Arch Linux + Hyprland）是什麼體驗：效能、音訊、藍牙、外接顯示器，以及怎麼看它的作者DHH？"
tags: ["linux", "omarchy", "hyprland", "蘋果", "開源", "觀點"]
---

先從最難的說起，我成了牆頭草。

10月8日星期四，我發了一篇文章，說我不會碰DHH的Linux發行版Omarchy，因為他寫的那些關於移民的東西。10日星期六，我就把它裝到了我那台2017款的舊MacBook Pro上。

有時候得承認自己錯了，也得承認自己什麼時候向恐懼低了頭，這一次，是害怕給他背書的恐懼。我把兩個問題混在了一起，一個是這個工具好不好，另一個是我怎麼看它的作者，而第一個問題，我連試都沒試就下了結論。

我已經解釋過[為什麼放棄抵制Omarchy](/zh-cn/20261008-omarchy-dhh-homme-dotfiles)，裡面有你們的反應，還有讓這台MacBook起死回生所需的調整。這一篇是在2017款MacBook Pro上用了三天Omarchy的總結。

## Omarchy是什麼？

Omarchy是一個基於Arch Linux的發行版，桌面用的是Hyprland。你不用拿滑鼠拖視窗，視窗會自己排好，你用鍵盤來操控。從快捷鍵到主題，一切都已經裝好、配置好。當前版本是4.0.4，9月15日釋出（[GitHub](https://github.com/omacom/omarchy/releases){target="_blank" rel="noopener"}）。

對舊Mac來說是好訊息，手冊承諾內建支援Intel Mac，安裝程式會自己加上博通（Broadcom）Wi-Fi驅動，以及2016和2017款MacBook Pro的鍵盤驅動（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}）。如果你還記得我那個[在Zorin OS下用不了的Wi-Fi](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)，讀到這裡真是鬆了一口氣。在我這邊，還是得[改一改我的CanalBox路由器的幾項設定](/zh-cn/20261008-omarchy-dhh-homme-dotfiles)，這個我已經解釋過了。

不過有一點要注意：Omarchy會清空整個硬碟。在Mac上，它不是那種可以跟macOS並排安裝的東西。

## 在2017款MacBook Pro上能用的

### 更靈敏的MacBook

這是最先注意到的，MacBook變靈敏了。Omarchy手冊說，在一台2019款MacBook Pro上，光是裝上這個系統，效能就提高了36%（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}），最重要的是，在我這台上，風扇安靜下來了。

在macOS下，只要開啟Chrome，風扇就全速狂轉。現在，只有我在Docker或[Lerd](https://lerd.sh){target="_blank" rel="noopener"}（Linux上相當於Laravel Herd的工具）上跑大專案的時候，風扇才會轉起來，也就是說，它有理由轉的時候才轉。

我甚至覺得續航也變長了。我沒有測過，所以不會給你數字，這只是一種感覺，但這種感覺揮之不去。

### 兩天才在Hyprland裡找到方向

Hyprland是另一種組織工作的方式。第一天，你到處找視窗，因為每個新應用都會擠到其他應用旁邊，把螢幕重新切一遍，你會想自己到底掉進了什麼坑。

兩天以後，你就找到方向了：一個工作區放一個應用，一切都用鍵盤，再也沒有視窗藏在另一個視窗後面。`Super + Space`開啟Omarchy選單，從那裡什麼都能找到。

### 想怎麼配就怎麼配

什麼都能配置。主題一次就能換掉終端、瀏覽器、狀態列、通知和鎖屏的樣子。Omarchy自帶22個主題，你也可以在`~/.config/omarchy/themes/`裡自己做（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/06-themes.md){target="_blank" rel="noopener"}）。

我當然沒忍住，跟Claude一起做了我的駭客帝國（Matrix）主題，一直做到啟動畫面：我輸入解鎖硬碟的密碼時，綠色的字元雨往下落。這個Plymouth主題已經放到網上，免費，採用MIT許可證：[omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"}。它會跟隨當前Omarchy主題的顏色，所以不一定非得是綠色。

![omarchy-matrix-plymouth啟動畫面：綠色字元雨上方是Omarchy標誌和密碼輸入框](/images/articles/omarchy-matrix-boot.webp)

### 聲音，裝對驅動就好了

第一個小麻煩，我沒有聲音。揚聲器一聲不響，可系統顯示的音訊輸出完全正常。

這是2016和2017款MacBook Pro的已知問題，它們的Cirrus Logic音訊晶片，Linux自帶的驅動支援得不好（[Arch Wiki](https://wiki.archlinux.org/title/Laptop/Apple){target="_blank" rel="noopener"}）。解決辦法是一個社群驅動[snd_hda_macbookpro](https://github.com/davidjo/snd_hda_macbookpro){target="_blank" rel="noopener"}，我裝上以後，聲音就回來了。我在上一篇文章裡[一步一步講了這個驅動怎麼裝](/zh-cn/20261008-omarchy-dhh-homme-dotfiles)。在Arch上，它也有AUR軟體包：

```bash
yay -S snd-hda-macbookpro-dkms-git
```

Omarchy目前還不會自己安裝它。這個問題從9月13日起就在GitHub上開著（[issue #11619](https://github.com/omacom/omarchy/issues/11619){target="_blank" rel="noopener"}）。

### 用Claude排查故障

跟我剛用Linux的那幾年相比，這可能是最大的變化。那時候，遇到一個硬體bug，就意味著整個晚上泡在論壇上，讀那些2014年的回答，而它們永遠跟我的機器對不太上。

現在，AI就在終端裡，而且Omarchy把它們內建了：Claude Code、Codex、Gemini，還有十來個別的，都可以直接用，一個快捷鍵就能啟動你預設的智慧體（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/17-ai.md){target="_blank" rel="noopener"}）。我用的是Claude。我描述問題，貼上錯誤資訊，然後我們一起弄清楚載入了哪個驅動、應該載入哪個、要改哪一行。AI代替不了文件，但它知道去哪裡找，而且幾秒鐘就能找到。對於一台被廠商拋棄的MacBook，這是我從來沒有指望過的幫助。

## 不能用的

### Magic Mouse和藍牙

Magic Mouse（妙控滑鼠）能用，但不會自己重新連線，其他藍牙裝置也一樣。開機時，或者從睡眠中醒來後，我得手動去把它找回來。

我還沒有解決，但有些線索，就跟你分享一下。首先，沒有PIN碼的滑鼠必須標記為「受信任」，否則可能不會自己重新連線（[Arch Wiki](https://wiki.archlinux.org/title/Bluetooth){target="_blank" rel="noopener"}）。把地址換成你滑鼠的地址：

```bash
bluetoothctl trust AA:BB:CC:DD:EE:FF
bluetoothctl info AA:BB:CC:DD:EE:FF
```

第二條命令應該顯示`Paired`、`Bonded`和`Trusted`都是`yes`。

接著，檢查藍牙是不是開機時就開啟，尤其是你的Omarchy早於第4版的話。更早的版本會往`/etc/bluetooth/main.conf`裡寫入`AutoEnable=false`。4.0版修正了這一點，因為程式碼裡留下的註釋自己也承認，這個設定唯一的作用就是讓藍牙每次開機都保持關閉（[Omarchy遷移指令碼](https://github.com/omacom/omarchy/blob/v4.0.4/migrations/1786380259.sh){target="_blank" rel="noopener"}）。如果你的機器上還有這一行，就把它註釋掉。你還可以在`[General]`部分加上`FastConnectable = true`來加快連線，代價是多耗一點電（[BlueZ](https://github.com/bluez/bluez/blob/master/src/main.conf){target="_blank" rel="noopener"}）。

這些我正在一個個試，哪個有用，我會告訴你。

### 外接顯示器

接外接顯示器沒問題，但要選它的解析度，還有它相對於MacBook螢幕的位置，就比較複雜了。預設情況下，你得在一個配置檔案`~/.config/hypr/monitors.lua`裡寫程式碼。對習慣了在macOS設定裡拖矩形的人來說，這有點狠。

所以你需要一個額外的工具。Omarchy手冊只提到了一個：[Hyprmon](https://github.com/erans/hyprmon){target="_blank" rel="noopener"}，它在終端裡把你的顯示器顯示成一張可以重新排列的地圖。它支援配置方案（家裡、辦公室），設定出錯時會自動退回（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}）。小心有個坑：在AUR裡，正確的軟體包叫`hyprmon-bin`。不帶字尾的`hyprmon`是另一個專案。

```bash
yay -S hyprmon-bin
```

我要試的就是這個。當你[從來不只用一塊螢幕工作](/zh-cn/20260810-double-moniteur-portable-blackview-dcm6)的時候，這可不是奢侈品。

### 我的良心

然後還有一個問題，沒有任何驅動能修好。

我對DHH寫的東西，看法沒有變。他關於移民的文章還在網上，還是一樣讓我不舒服，我啟動Omarchy的時候，也知道是誰創造了它。我不會假裝這種不安已經消失了。

變的是我怎麼對待它。Omarchy是自由軟體，採用MIT許可證，在GitHub上[有400多人為它做過貢獻](https://github.com/omacom/omarchy/graphs/contributors){target="_blank" rel="noopener"}。程式碼是開放的，我想拿它做什麼都行，我的快捷鍵、我的主題和我的啟動畫面就是這麼來的。Omarchy自稱是一個有主見的（*opinionated*）發行版，帶著作者的技術選擇釋出，但沒有人強迫你保留這些選擇。

對，寫這篇文章，我也在給Omarchy做一點宣傳，我知道。

我不知道這樣夠不夠，我寧願告訴你我沒有答案，也不想假裝這個問題不存在。

## 2017款MacBook又成了我的主力電腦

我沒想到會得出這個結論，但從星期六起，我每天都在用我的2017款MacBook Pro，用得甚至比M1 MacBook還多。

M1那台呢，自從我裝了macOS 27 「Golden Gate」，就感覺變慢了，我在[關於Mac和Linux的文章](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)裡提過。與此同時，這台在macOS Ventura之後就被蘋果放棄的機器，開啟Chrome毫不費力，一秒鐘換好主題，啟動時還下著《駭客帝國》的字元雨。你可以讓一台舊機器繼續活著，不用問任何人批不批准。我之前就已經這麼做了，把[舊iMac變成了副屏](/zh-cn/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)。

剩下的是大考，[熱敏印表機](/zh-cn/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude)，我還沒有時間試。

從紙面上看，Omarchy已經準備好了：CUPS列印服務已經安裝並啟用，在選單裡搜尋「Print Settings」就能新增印表機（[Omarchy常見問題](https://github.com/omacom/omarchy/blob/v4.0.4/manual/46-faq.md){target="_blank" rel="noopener"}）。不過，從4.0.2版起，網路印表機的自動發現被「暫時」停用了（[版本說明](https://github.com/omacom/omarchy/releases/tag/v4.0.2){target="_blank" rel="noopener"}），我可能得手動把地址填給它。

如果它能列印，我會告訴你；如果它不肯配合，我也會告訴你。反正我們已經知道，我錯了是會承認的。

## 資料來源

- Omarchy，[版本說明](https://github.com/omacom/omarchy/releases){target="_blank" rel="noopener"}，包括[4.0.0](https://github.com/omacom/omarchy/releases/tag/v4.0.0){target="_blank" rel="noopener"}和[4.0.2](https://github.com/omacom/omarchy/releases/tag/v4.0.2){target="_blank" rel="noopener"}
- Omarchy 4.0.4手冊：[AI](https://github.com/omacom/omarchy/blob/v4.0.4/manual/17-ai.md){target="_blank" rel="noopener"}、[Mac支援](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}、[主題](https://github.com/omacom/omarchy/blob/v4.0.4/manual/06-themes.md){target="_blank" rel="noopener"}、[顯示器](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}和[常見問題](https://github.com/omacom/omarchy/blob/v4.0.4/manual/46-faq.md){target="_blank" rel="noopener"}
- GitHub，[Omarchy issue #11619：Intel MacBook Pro上的音訊](https://github.com/omacom/omarchy/issues/11619){target="_blank" rel="noopener"}
- GitHub，[snd_hda_macbookpro](https://github.com/davidjo/snd_hda_macbookpro){target="_blank" rel="noopener"}，MacBook Pro的Cirrus Logic音訊驅動
- Arch Wiki，[Laptop/Apple](https://wiki.archlinux.org/title/Laptop/Apple){target="_blank" rel="noopener"}和[Bluetooth](https://wiki.archlinux.org/title/Bluetooth){target="_blank" rel="noopener"}
- BlueZ，[main.conf配置檔案](https://github.com/bluez/bluez/blob/master/src/main.conf){target="_blank" rel="noopener"}
- GitHub，[Hyprmon](https://github.com/erans/hyprmon){target="_blank" rel="noopener"}
- Lerd，[lerd.sh](https://lerd.sh){target="_blank" rel="noopener"}

_封面：我的2017款MacBook Pro，執行Omarchy，接著兩塊外接螢幕。啟動畫面：[omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"}，用倉庫裡的圖片重新合成（MIT許可證）。_

---
*[Jean-Luc Houédanou](https://houedanou.com)，可以兩面穿的外套*
