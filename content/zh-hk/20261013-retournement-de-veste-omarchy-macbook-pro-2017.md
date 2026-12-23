---
title: "2017年MacBook Pro上面嘅Omarchy：用咗三日"
createdAt: "2026-10-13T18:00:00Z"
image: "/images/articles/omarchy-macbook-pro-2017-deux-ecrans.webp"
description: "2017年MacBook Pro上面嘅Omarchy，用咗三日：效能、聲音、Hyprland、仲未用得嘅嘢（藍牙、外置螢幕），仲有我嘅良心。"
searchIntent: "喺2017年Intel MacBook Pro上面日常用Omarchy（Arch Linux + Hyprland）係點嘅體驗：效能、音訊、藍牙、外置螢幕，同埋點睇佢嘅作者DHH？"
tags: ["linux", "omarchy", "hyprland", "蘋果", "開源", "觀點"]
---

由最難嗰樣講起先，我轉咗軚。

10月8號星期四，我出咗篇文話唔會掂DHH嘅Linux發行版Omarchy，因為佢寫嗰啲關於移民嘅嘢。10號星期六，我就將佢裝咗落我部2017年嘅舊MacBook Pro度。

有時要認自己錯，亦要認自己幾時向恐懼低頭，今次就係驚自己好似幫佢背書。我將兩個問題撈埋咗一齊，一個係呢件工具好唔好，另一個係我點睇佢嘅作者，而第一個問題，我連試都未試過就落咗定論。

我已經解釋過[點解放棄杯葛Omarchy](/zh-hk/20261008-omarchy-dhh-homme-dotfiles)，入面有你哋嘅反應，仲有要做啲咩調整先救得返部MacBook。呢篇就係喺2017年MacBook Pro上面用咗三日Omarchy嘅總結。

## Omarchy係咩嚟？

Omarchy係一個基於Arch Linux嘅發行版，桌面用Hyprland。你唔使攞滑鼠拖啲視窗，佢哋自己會排好，你用鍵盤嚟控制。由捷徑鍵到主題，所有嘢都已經裝好晒、設定好晒。而家嘅版本係4.0.4，9月15號出嘅（[GitHub](https://github.com/omacom/omarchy/releases){target="_blank" rel="noopener"}）。

對舊Mac嚟講係好消息，手冊話內置支援Intel Mac，安裝程式會自己加埋Broadcom Wi-Fi驅動程式，同埋2016同2017年MacBook Pro嘅鍵盤驅動程式（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}）。如果你記得我嗰個[喺Zorin OS下面用唔到嘅Wi-Fi](/zh-hk/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)，睇到呢度真係鬆一口氣。我呢邊就仲係要[改吓我個CanalBox路由器嘅設定](/zh-hk/20261008-omarchy-dhh-homme-dotfiles)，呢樣我已經解釋過。

不過有樣嘢要小心：Omarchy會清空成個硬碟。喺Mac上面，佢唔係嗰種可以同macOS並排裝嘅嘢。

## 喺2017年MacBook Pro上面用得嘅嘢

### 部MacBook爽手咗

呢樣係最先留意到嘅，部MacBook爽手咗。Omarchy手冊話，喺一部2019年嘅MacBook Pro上面，單係裝咗呢個系統，效能就提升咗36%（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}），最緊要嘅係，喺我部機度，把風扇靜返晒。

喺macOS下面，只要開Chrome，把風扇就會轉到盡。而家，淨係我喺Docker或者[Lerd](https://lerd.sh){target="_blank" rel="noopener"}（Linux上面等於Laravel Herd嘅工具）行大項目嗰陣，把風扇先會郁，即係佢有理由轉嗰陣先轉。

我甚至覺得電池都用得耐咗。我冇度過，所以唔會畀數字你，呢個只係一種感覺，但係呢種感覺趕極都唔走。

### 用兩日先摸熟Hyprland

Hyprland係另一種安排工作嘅方式。第一日，你會四圍搵啲視窗，因為每個新app都會迫埋去其他app隔籬，將個螢幕重新切過，你會諗自己到底搞咗啲乜出嚟。

兩日之後，你就摸熟晒：一個工作區放一個app，所有嘢用鍵盤搞掂，再冇視窗匿喺另一個視窗後面。`Super + Space`打開Omarchy選單，由嗰度開始，乜都搵得到。

### 想點設定就點設定

乜都設定得。主題一次過就可以換晒終端機、瀏覽器、狀態列、通知同鎖定畫面嘅樣。Omarchy自帶22個主題，你亦可以喺`~/.config/omarchy/themes/`入面自己整（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/06-themes.md){target="_blank" rel="noopener"}）。

我梗係忍唔住手，同Claude一齊整咗我嘅廿二世紀殺人網絡（Matrix）主題，一直整到開機畫面：我打解鎖硬碟嘅密碼嗰陣，綠色嘅字元雨會跌落嚟。呢個Plymouth主題已經放咗上網，免費，用MIT授權：[omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"}。佢會跟住而家用緊嘅Omarchy主題嘅顏色，所以唔一定要係綠色。

![omarchy-matrix-plymouth開機畫面：綠色字元雨上面有Omarchy標誌同密碼欄](/images/articles/omarchy-matrix-boot.webp)

### 聲音，裝啱驅動程式就搞掂

第一個阻滯，我冇聲。啲喇叭一聲都唔出，但係系統顯示嘅音訊輸出完全正常。

呢個係2016同2017年MacBook Pro嘅已知問題，佢哋嘅Cirrus Logic音效晶片，Linux自帶嘅驅動程式處理得唔好（[Arch Wiki](https://wiki.archlinux.org/title/Laptop/Apple){target="_blank" rel="noopener"}）。解決方法係一個社群驅動程式[snd_hda_macbookpro](https://github.com/davidjo/snd_hda_macbookpro){target="_blank" rel="noopener"}，我裝咗之後，啲聲就返晒嚟。我喺上一篇文章[一步一步講咗呢個驅動程式點裝](/zh-hk/20261008-omarchy-dhh-homme-dotfiles)。喺Arch上面，佢亦有AUR套件：

```bash
yay -S snd-hda-macbookpro-dkms-git
```

Omarchy暫時仲未會自己裝佢。呢個問題由9月13號起就喺GitHub開住（[issue #11619](https://github.com/omacom/omarchy/issues/11619){target="_blank" rel="noopener"}）。

### 用Claude搵問題

同我啱啱用Linux嗰幾年比，呢個可能係最大嘅改變。嗰陣時，遇到一個硬件bug，就等於成晚浸喺討論區，睇啲2014年嘅答案，而佢哋永遠同我部機差咁啲啲。

而家，AI就喺終端機入面，而且Omarchy將佢哋內置埋：Claude Code、Codex、Gemini，仲有十幾個，開咗就用得，一個捷徑鍵就可以啟動你預設嘅代理（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/17-ai.md){target="_blank" rel="noopener"}）。我嗰個係Claude。我講個問題出嚟，貼埋個錯誤訊息，跟住我哋一齊搵出載入咗邊個驅動程式、應該載入邊個、要改邊一行。AI代替唔到文件，但佢知道去邊度搵，而且幾秒就搵到。對一部畀廠商掉低咗嘅MacBook嚟講，呢種幫助我從來都冇預過。

## 用唔到嘅嘢

### Magic Mouse同藍牙

Magic Mouse用得，但佢唔會自己重新連線，其他藍牙裝置都係咁。開機嗰陣，或者瞓醒之後，我要自己手動搵返佢。

我仲未搞掂，但有啲線索，就同你分享吓。首先，冇PIN碼嘅滑鼠一定要標記做「受信任」，唔係嘅話，佢可能唔會自己重新連線（[Arch Wiki](https://wiki.archlinux.org/title/Bluetooth){target="_blank" rel="noopener"}）。將個地址換成你隻滑鼠嘅地址：

```bash
bluetoothctl trust AA:BB:CC:DD:EE:FF
bluetoothctl info AA:BB:CC:DD:EE:FF
```

第二條指令應該顯示`Paired`、`Bonded`同`Trusted`都係`yes`。

跟住，檢查吓藍牙係咪開機就開，尤其係你嘅Omarchy早過第4版嘅話。之前嘅版本會喺`/etc/bluetooth/main.conf`寫入`AutoEnable=false`。4.0版改返好咗，因為代碼入面留低嘅註解自己都承認，呢個設定唯一嘅作用，就係令藍牙每次開機都閂住（[Omarchy遷移腳本](https://github.com/omacom/omarchy/blob/v4.0.4/migrations/1786380259.sh){target="_blank" rel="noopener"}）。如果你部機仲有呢一行，就將佢註解咗佢。你仲可以喺`[General]`部分加`FastConnectable = true`嚟加快連線，代價係食多少少電（[BlueZ](https://github.com/bluez/bluez/blob/master/src/main.conf){target="_blank" rel="noopener"}）。

呢啲我試緊，邊樣有用，我會話你知。

### 外置螢幕

駁外置螢幕冇問題，但要揀佢嘅解像度，同埋佢相對於MacBook螢幕嘅位置，就複雜啲。預設情況下，你要喺一個設定檔`~/.config/hypr/monitors.lua`入面寫代碼。對慣咗喺macOS設定入面拖啲長方形嘅人嚟講，咁樣有啲辛苦。

所以你需要一件額外嘅工具。Omarchy手冊淨係提到一個：[Hyprmon](https://github.com/erans/hyprmon){target="_blank" rel="noopener"}，佢會喺終端機入面將你啲螢幕顯示成一張可以重新排位嘅地圖。佢支援唔同嘅設定檔案（屋企、公司），設定出錯嘅話會自動還原（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}）。小心有個陷阱：喺AUR入面，啱嘅套件叫`hyprmon-bin`。淨係叫`hyprmon`嗰個係另一個項目。

```bash
yay -S hyprmon-bin
```

我準備試嘅就係呢個。當你[從來都唔會淨係用一個螢幕做嘢](/zh-hk/20260810-double-moniteur-portable-blackview-dcm6)嘅時候，呢樣嘢唔算奢侈。

### 我嘅良心

跟住仲有一個問題，冇任何驅動程式搞得掂。

我對DHH寫嘅嘢，睇法冇變。佢啲關於移民嘅文章仲喺網上，仲係一樣令我唔舒服，我開Omarchy嗰陣，亦知道係邊個整佢出嚟。我唔會扮呢種唔安樂嘅感覺已經冇咗。

變咗嘅係我點樣面對佢。Omarchy係自由軟件，用MIT授權，喺GitHub上面[有超過400人貢獻過](https://github.com/omacom/omarchy/graphs/contributors){target="_blank" rel="noopener"}。代碼係開放嘅，我想攞佢做乜都得，我嘅捷徑鍵、我嘅主題同我嘅開機畫面就係咁嚟。Omarchy自稱係一個有主見嘅（*opinionated*）發行版，跟埋作者嘅技術選擇一齊出，但冇人迫你要保留佢哋。

係，寫呢篇文，我亦幫緊Omarchy做少少宣傳，我知。

我唔知咁樣夠唔夠，我寧願同你講我冇答案，都唔想扮呢個問題唔存在。

## 2017年MacBook又變返我嘅主力電腦

我估唔到會有呢個結論，但由星期六開始，我日日都用我部2017年嘅MacBook Pro，用得甚至多過M1 MacBook。

M1嗰部呢，自從我裝咗macOS 27「Golden Gate」，就感覺慢咗，我喺[關於Mac同Linux嘅文章](/zh-hk/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)提過。與此同時，呢部喺macOS Ventura之後就畀蘋果放棄嘅機，開Chrome一啲都唔辛苦，一秒就換好主題，開機仲會落《廿二世紀殺人網絡》嘅字元雨。你可以令一部舊機繼續生存，唔使問任何人批唔批准。我之前已經係咁做，將[部舊iMac變咗做第二個螢幕](/zh-hk/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)。

淨返嘅係大考，[部熱感打印機](/zh-hk/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude)，我仲未有時間試。

紙上睇，Omarchy已經準備好：CUPS列印服務已經裝好兼啟用咗，喺選單搜尋「Print Settings」就可以加打印機（[Omarchy常見問題](https://github.com/omacom/omarchy/blob/v4.0.4/manual/46-faq.md){target="_blank" rel="noopener"}）。不過，由4.0.2版開始，網絡打印機嘅自動搜尋「暫時」停用咗（[版本說明](https://github.com/omacom/omarchy/releases/tag/v4.0.2){target="_blank" rel="noopener"}），我可能要手動畀個地址佢。

如果佢印到，我會話你知；如果佢唔肯合作，我都會話你知。反正我哋已經知道，我錯咗係識認嘅。

## 資料來源

- Omarchy，[版本說明](https://github.com/omacom/omarchy/releases){target="_blank" rel="noopener"}，包括[4.0.0](https://github.com/omacom/omarchy/releases/tag/v4.0.0){target="_blank" rel="noopener"}同[4.0.2](https://github.com/omacom/omarchy/releases/tag/v4.0.2){target="_blank" rel="noopener"}
- Omarchy 4.0.4手冊：[AI](https://github.com/omacom/omarchy/blob/v4.0.4/manual/17-ai.md){target="_blank" rel="noopener"}、[Mac支援](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}、[主題](https://github.com/omacom/omarchy/blob/v4.0.4/manual/06-themes.md){target="_blank" rel="noopener"}、[螢幕](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}同[常見問題](https://github.com/omacom/omarchy/blob/v4.0.4/manual/46-faq.md){target="_blank" rel="noopener"}
- GitHub，[Omarchy issue #11619：Intel MacBook Pro上面嘅音訊](https://github.com/omacom/omarchy/issues/11619){target="_blank" rel="noopener"}
- GitHub，[snd_hda_macbookpro](https://github.com/davidjo/snd_hda_macbookpro){target="_blank" rel="noopener"}，MacBook Pro嘅Cirrus Logic音效驅動程式
- Arch Wiki，[Laptop/Apple](https://wiki.archlinux.org/title/Laptop/Apple){target="_blank" rel="noopener"}同[Bluetooth](https://wiki.archlinux.org/title/Bluetooth){target="_blank" rel="noopener"}
- BlueZ，[main.conf設定檔](https://github.com/bluez/bluez/blob/master/src/main.conf){target="_blank" rel="noopener"}
- GitHub，[Hyprmon](https://github.com/erans/hyprmon){target="_blank" rel="noopener"}
- Lerd，[lerd.sh](https://lerd.sh){target="_blank" rel="noopener"}

_封面：我部2017年嘅MacBook Pro，行緊Omarchy，駁住兩個外置螢幕。開機畫面：[omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"}，用儲存庫入面嘅圖重新合成（MIT授權）。_

---
*[Jean-Luc Houédanou](https://houedanou.com)，兩面都着得嘅外套*
