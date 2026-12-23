---
title: "Mac定Linux？唔使做個大鬍鬚程式員"
createdAt: "2026-10-08T21:00:00Z"
image: "/images/articles/pexels-mikhail-nilov-7681016.webp"
description: "唔係開發者都用得Mac或者Linux：邊啲位好用（開機、更新、安全、Zorin OS），邊啲位令人頭痛（價錢、Wi-Fi、支援）。"
searchIntent: "日日用Mac或者Linux，係咪一定要做開發者？macOS同Zorin OS真正嘅優點同限制係咩？"
tags: ["觀點", "蘋果", "macos", "linux", "開源"]
---

有個成見點都唔肯死，就係覺得Mac同Linux係專家先用嘅。聽講Mac係畀設計師同開發者用，Linux就係畀啲着住hoodie嘅大鬍鬚，對住個黑芒打一行行綠色字。

我係開發者，冇錯，我亦都有鬍鬚。但係我鍾意呢兩個系統，原因簡單好多，佢哋畀到我好好做嘢。

以下講吓邊啲位好用，邊啲位令人頭痛。

## 用Mac，一開就做得嘢

### 打開就用得

喺用Apple晶片嘅Mac上面，你打開個蓋就做得嘢。蘋果早喺2020年M1晶片推出嗰陣就應承過：Mac可以即刻由睡眠醒返，「好似iPhone咁」（[蘋果](https://www.apple.com/newsroom/2020/11/introducing-the-next-generation-of-mac/){target="_blank" rel="noopener"}）。我冇個計時器可以攞畀你睇，但係我日日用落就係咁。

### 冇突襲式更新

喺Mac上面，你話事。喺**系統設定 > 一般 > 軟件更新**入面，你可以分開揀下唔下載更新、裝唔裝新版macOS，或者淨係裝安全回應（[蘋果](https://support.apple.com/guide/mac-help/keep-your-mac-up-to-date-mchlpx1065/mac){target="_blank" rel="noopener"}）。

緊急嘅安全修復會喺背景安裝，蘋果寫明唔會令你部Mac重新開機（[蘋果](https://support.apple.com/en-us/101591){target="_blank" rel="noopener"}）。所以你做緊簡報嗰陣，唔會無啦啦彈句「你嘅電腦將會喺15分鐘後重新啟動」出嚟。

Windows 11都有努力過：由2026年7月起，微軟將啲更新夾埋一齊，每個月淨係強制重新啟動一次，仲會避開使用時段。但係更新最多只可以暫停35日，限期一到，Windows就會安裝同重新啟動（[微軟](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/07/kb5121772-one-restart-a-month-for-windows-updates){target="_blank" rel="noopener"}）。好過以前，但係理念始終唔同。

### 唔使設定防毒軟件

macOS出廠已經自帶保護，乜都唔使你理：

- **XProtect**，內置嘅防毒工具，每日檢查有冇新嘅特徵碼，自己安裝，唔使等系統更新（[蘋果](https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web){target="_blank" rel="noopener"}）；
- **Gatekeeper**會檢查下載返嚟嘅應用程式係咪嚟自已識別嘅開發者，同埋蘋果掃描過未，之後先畀你開（[蘋果](https://support.apple.com/en-us/102445){target="_blank" rel="noopener"}）；
- **系統完整保護**（System Integrity Protection）連管理員都攔住，唔畀佢郁macOS嘅關鍵檔案（[蘋果](https://support.apple.com/en-us/102149){target="_blank" rel="noopener"}）。

冇授權要續期，亦都冇個閃吓閃吓嘅橙色視窗，成日想賣Premium版畀你。

不過要提一提你：「唔使設定防毒軟件」唔等於「冇病毒」。2026年8月，微軟拆解咗一場針對Mac嘅攻擊，用嘅係假嘅下載頁面，叫你喺終端機度貼一條指令，而條指令會裝一個偷密碼嘅程式（[微軟](https://www.microsoft.com/en-us/security/blog/2026/08/05/macos-clickfix-campaign-learned-hide/){target="_blank" rel="noopener"}）。如果係用家自己行條指令，咩保護都頂唔住。所以，千祈唔好因為有個網頁叫你貼指令，你就去貼。對住[假嘅Bing Webmaster Tools頁面](/zh-hk/20260618-alerte-phishing-bing-webmaster-tools)或者[假扮Zoho續期嘅電郵](/zh-hk/20260831-faux-mail-renouvellement-zoho-358-dollars)，都要有同樣嘅警覺。

### 裝應用程式，細路都識

由App Store裝，撳一下就得。App Store以外嘅，你打開下載咗嘅檔案，將個應用程式拖入**應用程式**檔案夾。想解除安裝，蘋果真係就咁叫你拖佢去垃圾桶（[蘋果](https://support.apple.com/en-us/102610){target="_blank" rel="noopener"}）。冇十二版嘅安裝精靈，亦都冇預先剔咗、靜靜雞幫你裝工具列嘅選項。

不過，垃圾桶清唔晒所有嘢，因為有啲應用程式會留低檔案。呢個時候，可以用啲免費工具，例如[PureMac](/zh-hk/20260718-puremac-nettoyeur-mac-gratuit-open-source)，或者[MacSai同Mole](/zh-hk/20260901-macsai-mole-alternatives-gratuites-cleanmymac)。

## Linux，唔係專家都用得

### Zorin OS，個樣似你熟悉嗰個系統嘅Linux

如果要我推薦一個發行版畀從來未掂過Linux嘅人，就係[Zorin OS](https://zorin.com/os/){target="_blank" rel="noopener"}。18版喺2025年10月14號推出，正正就係Windows 10終止支援嗰日，六個月內下載咗超過330萬次（[Zorin](https://blog.zorin.com/2026/04/15/zorin-os-18.1-is-released/){target="_blank" rel="noopener"}）。

具體嚟講：

- Core版**免費**，安全更新保證至少去到2029年6月；
- 一裝好，個介面就好似Windows，仲有幾款佈局畀你揀（模仿macOS嗰款就要畀錢買Pro版先有）；
- **Zorin Connect**，將你部Android手機同電腦連埋，處理通知、短訊同檔案；
- 大部分Windows軟件double click個.exe檔案就裝到，Zorin仲認得超過240個Windows應用程式嘅安裝程式，有需要就介紹替代品畀你（[Zorin](https://help.zorin.com/docs/apps-games/windows-app-support/){target="_blank" rel="noopener"}、[Zorin OS 18.1](https://blog.zorin.com/2026/04/15/zorin-os-18.1-is-released/){target="_blank" rel="noopener"}）。唔係個個應用程式都得，Zorin自己都認；
- **2 GB記憶體**就裝到（[Zorin](https://help.zorin.com/docs/getting-started/system-requirements/){target="_blank" rel="noopener"}）。嗰部因為「行Windows好窒」而收埋喺櫃入面嘅舊電腦，可能仲用得多幾年。

而且我哋唔孤單，2026年9月，Linux佔非洲電腦嘅5.07%，全球就係4.54%（[StatCounter](https://gs.statcounter.com/os-market-share/desktop/africa){target="_blank" rel="noopener"}）。

### 靈活，你想要嘅話就有

呢一點，Linux冇得輸。乜都改得：外觀、桌面、視窗點郁、預設應用程式。冇人逼你改，但係邊日你想改，亦都冇人阻你。2024年，我部主力電腦係一部行Zorin OS嘅HP Pro x2平板，我就係喺嗰度發現咗[Ghostwriter](/zh-hk/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux)，呢個Markdown編輯器代替咗我用開嘅iA Writer。

### 如果有一日你想寫code……

……咁Linux就係為呢樣嘢而設嘅。喺已知作業系統嘅網站入面，有62.7%行緊Linux（[W3Techs](https://w3techs.com/technologies/details/os-linux){target="_blank" rel="noopener"}），而且由2017年起，全球最勁嗰500部超級電腦全部都係用Linux（[TOP500](https://www.top500.org/statistics/details/osfam/1/){target="_blank" rel="noopener"}）。連微軟最後都透過WSL將一個真正嘅Linux擺咗入Windows，仲喺2025年將佢開源（[微軟](https://blogs.windows.com/windowsdeveloper/2025/05/19/the-windows-subsystem-for-linux-is-now-open-source/){target="_blank" rel="noopener"}），尋日嘅敵人都加入埋，即係呢件工具真係好嘢。

喺日常用嘅電腦度學Linux，即係學緊互聯網好大部分行緊嘅環境。如果你想將個人化玩得再深啲，仲有[Omarchy，我本來杯葛佢](/zh-hk/20261008-omarchy-dhh-homme-dotfiles)，最後反而將佢裝咗落我部舊MacBook度。

## 令人頭痛嘅地方

我唔呃你，兩個系統都有缺點。

### Mac好貴

呢個係頭號投訴，亦都係佢抵畀人鬧。最平嘅Mac係MacBook Neo，2026年3月推出，賣599美元（[蘋果](https://www.apple.com/newsroom/2026/03/say-hello-to-macbook-neo/){target="_blank" rel="noopener"}）。三個月之後，蘋果加價100美元，話係因為記憶體貴咗（[MacRumors](https://www.macrumors.com/2026/06/25/apple-just-raised-macbook-neo-prices/){target="_blank" rel="noopener"}）。喺法國，而家799歐元起（[Consomac](https://consomac.fr/bonplan-24426-le-macbook-neo-a-partir-de-699-100.html){target="_blank" rel="noopener"}），大約524,000非洲法郎，未計關稅同經銷商賺嗰份。喺阿比讓，蘋果連個價都唔標，你要經經銷商買。

### 支援有限，有時仲係人為嘅

Mac好襟用，襟過蘋果肯支援佢嘅時間。

我部2017年、16 GB記憶體嘅MacBook Pro就係個好例子，蘋果喺macOS Ventura之後就唔理佢喇。硬件仲頂得住，但係冇更新收。而且唔係次次都關效能事，因為喺2023年，macOS Sonoma放棄咗2017年嘅MacBook Pro同iMac，但係留低咗iMac Pro……都係2017年嘅（[蘋果](https://support.apple.com/en-us/105113){target="_blank" rel="noopener"}）。

OpenCore Legacy Patcher背後嗰班義工證明咗，呢啲Mac行得到新啲嘅版本：佢哋件工具令大家可以喺83款畀蘋果掉低嘅機款度裝Sonoma（[GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases/tag/1.0.0){target="_blank" rel="noopener"}）。第3版仲喺測試階段，目標係macOS Tahoe，開發者自己都預先講明會有閃退（[GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases){target="_blank" rel="noopener"}）。我而家喺我部2017年機度試緊，風險我知。

講句公道說話，技術限制都係真係有嘅。macOS 27喺2026年9月14號推出，淨係行得到喺用Apple晶片嘅Mac（[蘋果](https://support.apple.com/en-us/127255){target="_blank" rel="noopener"}），咩破解方法都繞唔過。Tahoe就係Intel Mac最後一個大版本。

### 更新都可以搞出問題

仲有支援，都唔保證乜都順利。我屋企有部M1 MacBook，自從裝咗macOS 27「Golden Gate」，我總係覺得佢慢咗。仲未計啲細眉細眼嘅麻煩：個軌跡球我要重新設定過，部顯示器嘅音量控制而家亦都變咗灰色，㩒唔到。

唔係咩大件事，但係提醒咗我哋，喺Mac上面，大更新都要做啲準備。既然幾時裝係由你決定，就冇人逼你喺推出嗰日即刻裝。

### Linux嘅硬件支援，麻麻哋

Linux差唔多乜機都行到，但係有例外。

我試過喺一部MacBook度裝Zorin OS。一切順利……直到要連Wi-Fi嗰陣，連唔到，因為好多MacBook用Broadcom嘅Wi-Fi晶片，而佢個驅動程式唔係自由軟件（[Debian](https://wiki.debian.org/wl){target="_blank" rel="noopener"}）。所以預設冇啟用，而想裝佢……你要有網絡。

辦法係有嘅，你插條網線，或者用USB分享手機嘅網絡，然後開**額外驅動程式**工具（Additional Drivers）。Zorin討論區周圍都係遇到呢個情況嘅MacBook（[Zorin討論區](https://forum.zorin.com/t/wi-fi-not-working-on-macbook-no-wi-fi-adapter-found/60470){target="_blank" rel="noopener"}）。但係對新手嚟講，正正就係呢種卡位會令人放棄。

唔淨止Wi-Fi係伏。英偉達顯示卡好多時要另外裝驅動程式（[Ubuntu](https://ubuntu.com/server/docs/how-to/graphics/install-nvidia-drivers/){target="_blank" rel="noopener"}），好多指紋辨識器都認唔到（[fprint](https://fprint.freedesktop.org/supported-devices.html){target="_blank" rel="noopener"}）。喺一部機度裝Linux之前，搜尋吓「電腦型號 + Linux」，可以幫你避開啲意外。

## 咁，Mac定Linux？

如果你想要一部開機就用得、更新唔煩你、乜都唔使你理嘅電腦，而你又買得起，就買Mac。

如果你想要一個免費嘅系統，可以用返部舊機，又乜都改得，而你又唔介意開頭要搞吓整吓，就試吓Linux。由Zorin OS開始，用USB手指開機，乜都唔使刪。

如果你仲猶豫緊，我呢排都花咗唔少時間用ChromeOS，喺我外甥女部電腦度用，證明轉系統唔會令你變咗第二個人。大鬍鬚從來都唔係必須嘅。

## 資料來源

- Apple，["Keep your Mac up to date"](https://support.apple.com/guide/mac-help/keep-your-mac-up-to-date-mchlpx1065/mac){target="_blank" rel="noopener"}同[Background Security Improvements](https://support.apple.com/en-us/101591){target="_blank" rel="noopener"}
- Apple Platform Security，["Protecting against malware in macOS"](https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web){target="_blank" rel="noopener"}
- Microsoft，[KB5121772: one restart a month for Windows updates](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/07/kb5121772-one-restart-a-month-for-windows-updates){target="_blank" rel="noopener"}
- Microsoft Threat Intelligence，[macOS ClickFix campaign](https://www.microsoft.com/en-us/security/blog/2026/08/05/macos-clickfix-campaign-learned-hide/){target="_blank" rel="noopener"}，2026年8月5號
- Zorin，[Zorin OS 18.1](https://blog.zorin.com/2026/04/15/zorin-os-18.1-is-released/){target="_blank" rel="noopener"}，2026年4月15號
- StatCounter，[desktop OS market share in Africa](https://gs.statcounter.com/os-market-share/desktop/africa){target="_blank" rel="noopener"}，2026年9月
- W3Techs，[Linux on the web](https://w3techs.com/technologies/details/os-linux){target="_blank" rel="noopener"}
- Apple，[MacBook Neo](https://www.apple.com/newsroom/2026/03/say-hello-to-macbook-neo/){target="_blank" rel="noopener"}；MacRumors，[price increase](https://www.macrumors.com/2026/06/25/apple-just-raised-macbook-neo-prices/){target="_blank" rel="noopener"}
- Apple，[Macs compatible with macOS 27](https://support.apple.com/en-us/127255){target="_blank" rel="noopener"}
- Dortania，[OpenCore Legacy Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher/releases){target="_blank" rel="noopener"}
- Debian Wiki，[Broadcom wl driver](https://wiki.debian.org/wl){target="_blank" rel="noopener"}

*封面相片：[Mikhail Nilov](https://www.pexels.com/@mikhail-nilov/){target="_blank" rel="noopener"}，嚟自Pexels。*

*2026年10月：之後，我部2017年嘅舊MacBook Pro行咗Linux，又變返我嘅主力電腦。用咗三日，結論喺呢度：[喺我部2017年MacBook Pro度用Omarchy](/zh-hk/20261013-retournement-de-veste-omarchy-macbook-pro-2017)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，鬍鬚可有可無*
