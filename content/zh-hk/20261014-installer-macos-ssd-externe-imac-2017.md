---
title: "喺外置SSD安裝macOS（2017年iMac）"
createdAt: "2026-10-14T18:00:00Z"
image: "/images/articles/imac-2017-macos-ssd-externe.webp"
description: "你部2017年iMac好慢？用USB-C將macOS裝落外置SSD，由佢開機，唔使拆機。Ventura、OpenCore，仲有佢嘅局限。"
searchIntent: "點樣喺外置SSD安裝macOS再由佢開機，令一部又慢又舊嘅2017年iMac翻生，而唔使拆開iMac換內置硬碟？"
tags: ["教學", "蘋果", "macos", "mac", "硬件", "ssd"]
---

我有部2017年嘅iMac，畀人掉咗喺角落頭冇人理，就係嗰種你後來都懶得再開嘅電腦，因為開機要等好耐，開Safari都變成折磨。

原因差唔多次次都係內置硬碟，而要換走佢其實唔使拆開iMac，將macOS裝落外置SSD，再由佢開機就得。我揀咗隻1 TB嘅Lexar SL500，喺上面裝咗macOS Ventura。自此之後，部iMac開機快咗。下面一步一步講點做。

![一部2017年iMac由經USB-C連接嘅1 TB外置SSD開機](/images/articles/imac-2017-macos-ssd-externe.webp)

## 點解2017年iMac咁慢

除非買嗰陣加錢揀咗SSD，如果唔係2017年iMac出廠嗰陣裝嘅係下面其中一種硬碟（蘋果嘅技術規格：[21.5吋](https://support.apple.com/en-us/111921){target="_blank" rel="noopener"}、[21.5吋4K](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}同[27吋5K](https://support.apple.com/en-us/111969){target="_blank" rel="noopener"}）：

- 入門款21.5吋同3.0 GHz嘅21.5吋4K，用嘅係**1 TB、5,400轉嘅傳統硬碟**；
- 3.4 GHz嘅21.5吋4K同所有27吋5K，用嘅係**Fusion Drive**（一細隻SSD夾一隻傳統硬碟）。

5,400轉嘅傳統硬碟好慢。Seagate為自己隻硬碟標嘅係「最高140 MB/s」，而且呢個係最大值（[Seagate規格表](https://www.seagate.com/www-content/datasheets/pdfs/barracuda-2-5-DS1907-2-1907US-en_US.pdf){target="_blank" rel="noopener"}）。實際用落，比較接近100 MB/s。不過個問題主要係macOS會不停咁讀寫幾千個零散嘅細檔案。傳統硬碟做呢啲嘢特別慢，因為佢個讀寫頭次次都要郁。SSD冇活動部件，撞正咁多細檔案，分別就喺呢度。

## 點解用外置SSD，而唔用內置嘅

換2017年iMac嘅內置硬碟係做得到嘅，但係個螢幕係用膠水黐實喺機身，你要撬佢出嚟，再黐返埋去，仲有機會整爆佢。

外置SSD有三個好處：

- **乜都唔使拆**：一條線就夠；
- **可以反悔**：拔走SSD，部iMac又會由原本嘅硬碟開機（而且佢仲可以[用Sharp做第二個螢幕](/zh-hk/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)）；
- **SSD唔會嘥**：如果部iMac有日真係壞咗，你可以留返隻SSD做儲存碟。

仲有個好消息，2017年iMac**冇T2晶片**。所以唔使改任何保安設定，佢就可以由外置硬碟開機（[蘋果列出有T2晶片嘅Mac](https://support.apple.com/en-us/HT208862){target="_blank" rel="noopener"}）。唔好將佢同2017年嘅iMac Pro撈亂，嗰部係有嘅。

## 你需要啲咩

| 物品 | 詳情 |
| --- | --- |
| 一部2017年iMac | 21.5吋、21.5吋4K或者27吋5K |
| 一隻外置SSD | 建議至少500 GB，想穩陣就揀1 TB |
| 啱嘅線 | USB-C對USB-C，插落iMac其中一個Thunderbolt 3埠 |
| 上網連線 | 用嚟下載macOS，佢有幾個GB |
| 一個鐘空閒時間 | 下載同安裝要等一陣 |

### 揀邊隻Lexar SSD

2017年iMac有兩個**Thunderbolt 3（USB-C）** 埠。行USB嘅話，佢哋最高去到**10 Gbps**（[蘋果技術規格](https://support.apple.com/en-us/111969){target="_blank" rel="noopener"}），實際大約係**1,000 MB/s**。對裝傳統硬碟嘅型號嚟講，呢個比原本嘅硬碟快幾倍。

佢仲有四個USB-A埠。呢啲係5 Gbps嘅USB 3埠，實際大約400 MB/s（[Tom's Hardware](https://www.tomshardware.com/reviews/usb-3-uas-turbo,3215-2.html){target="_blank" rel="noopener"}）。佢哋都用得，不過隻SSD最好都係插落USB-C埠。

所以喺呢部iMac上面，20 Gbps嘅SSD唔會快過10 Gbps嘅。下面係幾款1 TB嘅Lexar：

| 型號 | 介面 | 標稱速度（讀取） | 喺2017年iMac上 |
| --- | --- | --- | --- |
| [Lexar ES3](https://americas.lexar.com/product/lexar-es3-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2（10 Gbps） | 1,050 MB/s | 大約1,000 MB/s |
| [Lexar SL300](https://americas.lexar.com/product/lexar-sl300-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2（10 Gbps） | 1,050 MB/s | 大約1,000 MB/s |
| [Lexar SL500](https://americas.lexar.com/product/lexar-sl500-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2x2（20 Gbps） | 2,000 MB/s | 大約1,000 MB/s |
| [Lexar Armor 700](https://americas.lexar.com/product/lexar-armor-700-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2x2（20 Gbps） | 2,000 MB/s | 大約1,000 MB/s |

2,000 MB/s嗰啲型號用嘅係一種Mac唔支援嘅標準（USB 3.2 Gen 2x2）。連Lexar自己都提醒，喺Mac上面效能可能會低啲（[SL500產品頁](https://americas.lexar.com/product/lexar-sl500-portable-ssd/){target="_blank" rel="noopener"}）。喺2017年iMac上面，佢哋會跌返落10 Gbps：TechRadar嘅評測喺macOS度量到SL500大約係1,000 MB/s（[TechRadar](https://www.techradar.com/pro/lexar-sl500-portable-ssd-review){target="_blank" rel="noopener"}）。我隻SL500就係咁，喺呢部iMac上面，佢冇可能快過ES3。如果你買SSD淨係為咗呢部iMac，10 Gbps嘅型號就夠。

## 裝邊個版本嘅macOS

| 版本 | 點裝 | 啱邊個 |
| --- | --- | --- |
| **macOS Ventura 13** | 官方方法，直接喺蘋果攞 | 簡單又穩陣嘅選擇 |
| **macOS Sequoia 15** | 用OpenCore Legacy Patcher（非官方） | 想要新啲嘅系統嘅人 |
| **macOS Tahoe 26** | OpenCore Legacy Patcher嘅預覽版 | 實驗性質，日日用嗰部機唔好裝 |
| **macOS 27 Golden Gate** | 冇可能 | 只限Apple晶片嘅Mac |

對2017年iMac，蘋果嘅支援去到**Ventura**就停（[Ventura兼容性](https://support.apple.com/en-us/102861){target="_blank" rel="noopener"}）。Sonoma已經唔支援佢。最新嘅版本係**Ventura 13.7.8**，2025年8月20號推出（[蘋果](https://support.apple.com/en-us/124929){target="_blank" rel="noopener"}）。自此之後就冇更新過。蘋果冇正式講過，但係Ventura好可能已經冇人維護。

我裝嘅就係Ventura，用嘅係蘋果嘅官方方法，我會先詳細講呢個，Sequoia就擺喺後面講。

## 五步將macOS Ventura裝落外置SSD

呢啲步驟跟嘅係蘋果[由外置儲存裝置開機](https://support.apple.com/en-us/111336){target="_blank" rel="noopener"}嘅方法。你直接喺呢部iMac上面做，佢先由原本嘅硬碟開機。

### 1. 插好SSD

用一條USB-C對USB-C嘅線，將SSD插落iMac背面兩個**USB-C**（Thunderbolt 3）埠其中一個。SL500有跟線，其他SSD好多時都有。

### 2. 清除同格式化SSD

**警告：呢一步會清空SSD上面所有嘢。** 先備份好入面嘅內容。

1. 打開**磁碟工具程式**（喺「應用程式」→「工具程式」入面）。
2. 揀**View → Show All Devices**（顯示所有裝置）。
3. 喺側邊欄，揀Lexar SSD層級入面**最頂**嗰項（硬碟本身，唔係佢下面嗰個卷宗）。確認佢列喺**External**（外置）下面，大細大約係1 TB。唔肯定嘅話，就拔走佢：喺列表度消失咗嗰隻就係。
4. 撳**Erase**（清除），然後揀：
   - **Name**（名稱）：隨你鍾意，例如「Lexar」；
   - **Format**（格式）：**APFS**；
   - **Scheme**（分割區架構）：**GUID Partition Map**。
5. 撳**Erase**，然後撳**Done**（完成）。

蘋果建議用APFS，特別係SSD（[磁碟工具程式](https://support.apple.com/en-us/guide/disk-utility/dskutl14079/mac){target="_blank" rel="noopener"}）。要令Mac可以由佢開機，一定要用GUID。

### 3. 下載macOS Ventura

最簡單嘅方法係打開[App Store入面嘅Ventura](https://apps.apple.com/app/macos-ventura/id1638787999?mt=12){target="_blank" rel="noopener"}，撳**取得**。如果彈出嚟嘅係**軟件更新**，就撳**下載**。如果下載完之後安裝程式自己開咗，直接跳去第4步。呢條連結嚟自蘋果嘅[下載同安裝macOS](https://support.apple.com/en-us/102662){target="_blank" rel="noopener"}頁面。

如果App Store唔得，就用終端機（內置硬碟上面嘅系統要係macOS Catalina或者之後嘅版本）。呢條指令會列出有得用嘅版本：

```bash
softwareupdate --list-full-installers
```

而呢條會將Ventura 13.7.8下載去「應用程式」資料夾：

```bash
softwareupdate --fetch-full-installer --full-installer-version 13.7.8
```

無論用邊種方法，最後「應用程式」入面都會有**安裝macOS Ventura**。

### 4. 將Ventura裝落SSD

1. 打開**安裝macOS Ventura**。
2. 接受許可協議。
3. 安裝程式問你要將macOS裝去邊嗰陣，佢會建議內置硬碟。撳**Show All Disks**（顯示所有磁碟），然後揀**Lexar SSD**。
4. 撳**繼續**，由得佢行。

部iMac會重新開機幾次。**安裝期間，千祈唔好拔走SSD。** 最後，macOS嘅設定輔助程式會打開：語言、帳號、Wi-Fi等等。嗰陣你已經用緊SSD上面嘅系統。

### 5. 將SSD設定做啟動磁碟

要令iMac每次都由SSD開機：

1. 打開**系統設定 → 一般 → 啟動磁碟**。
2. 揀Lexar SSD，然後撳**重新開機**。

如果想每次自己揀硬碟，可以用**Startup Manager**：開機嗰陣撳住**Option (⌥)** 鍵，然後揀硬碟（[蘋果](https://support.apple.com/en-us/102603){target="_blank" rel="noopener"}）。如果重新開機之後唔得，就將iMac完全熄機再試多次。

## 由macOS復原安裝

如果iMac已經完全冇辦法由內置硬碟開機，就用**macOS復原**，佢會喺網上下載系統（[蘋果](https://support.apple.com/en-us/102655){target="_blank" rel="noopener"}）：

- 開機嗰陣撳 **Command (⌘) + R**：重新安裝呢部Mac裝過嘅最新版macOS；
- **Option + Command + R**：安裝兼容嘅最新版本，喺呢度即係Ventura；
- **Shift + Option + Command + R**：安裝呢部Mac出廠嗰陣嘅版本，或者仲有得攞嘅最接近版本。

揀**Option + Command + R**。入到復原模式，先打開**磁碟工具程式**格式化隻SSD（第2步），再揀**重新安裝macOS Ventura**，將目的地設定做SSD。

你需要普通嘅上網連線。有登入頁面嘅Wi-Fi（酒店、火車站）唔得。最理想係用條網絡線駁去你個路由器。

## 用OpenCore Legacy Patcher升上Sequoia

想超越Ventura，可以用**OpenCore Legacy Patcher**（OCLP）。呢個免費開源嘅工具會令macOS以為自己行緊喺一部有支援嘅Mac上面，再補返缺少嘅驅動程式。佢支援晒三款2017年嘅iMac（[支援嘅型號](https://dortania.github.io/OpenCore-Legacy-Patcher/MODELS.html){target="_blank" rel="noopener"}），由2023年10月嘅[1.0.0版](https://github.com/dortania/OpenCore-Legacy-Patcher/releases/1.0.0){target="_blank" rel="noopener"}就開始。

截至2026年10月14號，呢個工具嘅情況係咁：

- 穩定版**OCLP 2.5.1**（2026年9月19號）支援**Sequoia**（[GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases){target="_blank" rel="noopener"}）。
- **Tahoe**只有預覽版**3.0.0-rc.3**（2026年10月8號）支援。GitHub上面提醒你，可能會唔穩定，亦都可能冇咗資料（[版本說明](https://github.com/dortania/OpenCore-Legacy-Patcher/releases/tag/3.0.0-rc.3){target="_blank" rel="noopener"}）。
- **macOS 27 Golden Gate**淨係可以喺Apple晶片嘅Mac上面行。冇任何工具可以將佢裝落Intel嘅iMac（[MacRumors](https://www.macrumors.com/2026/06/08/macs-compatible-macos-golden-gate/){target="_blank" rel="noopener"}）。

我自己冇試過，我一直用Ventura。配合外置SSD嘅做法係咁：

1. 開機入Ventura（喺SSD上面），安裝OCLP。
2. 喺OCLP撳**Build and Install OpenCore**。個工具會列出可以裝OpenCore嘅硬碟：揀**Lexar SSD**。內置硬碟唔會畀人掂到。
3. 重新開機嗰陣撳住**Option**，然後揀**EFI Boot**，即係有OpenCore圖示嗰項。撳佢嘅時候撳住**Control**，就可以將佢設定做預設項目（[開機指南](https://dortania.github.io/OpenCore-Legacy-Patcher/BOOT.html){target="_blank" rel="noopener"}）。
4. 經**EFI Boot**開咗機之後，打開**系統設定 → 一般 → 軟件更新**：Sequoia會喺嗰度出現，好似普通更新咁裝落SSD。唔係嘅話，OCLP亦都可以整安裝程式（**Create macOS Installer**，見[Dortania嘅指南](https://dortania.github.io/OpenCore-Legacy-Patcher/INSTALLER.html){target="_blank" rel="noopener"}）；咁樣嘅話，要好似上面第4步咁，用**Show All Disks**揀SSD。Sequoia嘅特殊情況，喺[Dortania嘅Sequoia頁面](https://dortania.github.io/OpenCore-Legacy-Patcher/SEQUOIA-DROP.html){target="_blank" rel="noopener"}有講。
5. 入到Sequoia之後，OCLP會提供**系統修補**（*Post-Install Root Patch*），主要係畀Wi-Fi用。先用網絡線將iMac駁上網：冇網絡嘅話，OCLP第一次可能淨係會裝Wi-Fi驅動程式（[安裝後嘅步驟](https://dortania.github.io/OpenCore-Legacy-Patcher/POST-INSTALL.html){target="_blank" rel="noopener"}）。

有三樣嘢要知：

- **每次macOS更新都會洗走啲修補。** 每次更新之後，你都要用OCLP再打過。
- **冇Apple Intelligence，亦都冇iPhone鏡像輸出。** 呢啲功能需要Apple晶片嘅Mac（鏡像輸出嘅話，有T2晶片都得），有冇修補都一樣。
- **呢個係非官方嘅。** 出咗問題，蘋果唔會幫你。留返個備份。

我建議你由Ventura開始。如果部iMac真係有用，你又想要新啲嘅系統，先至用OCLP 2.5.1升上Sequoia。Tahoe呢，淨係啱攞嚟玩。

## 安裝之後

### 檢查TRIM

**TRIM**可以幫SSD長期保持效能。喺USB外置SSD上面，佢未必用得：要睇連接SSD同USB嗰粒橋接晶片（[The Eclectic Light Company](https://eclecticlight.co/2024/04/09/which-external-drives-have-trim-and-smart-support/){target="_blank" rel="noopener"}）。

想知你隻支唔支援，可以喺**系統資訊**（「應用程式」→「工具程式」）睇SSD嗰項：視乎點樣連接，可能會有一行**TRIM Support**。如果冇，上面提到嘅Eclectic Light嗰篇文章仲有講其他檢查方法。就算TRIM唔得，都唔使驚：隻SSD照用得。淨係過幾年可能會慢少少。

### 內置硬碟點算

唔使急。只要你唔清除佢，佢就係你嘅後備方案：拔走SSD，部iMac就會同以前一樣開機。

等一切都行得順喇，你可以喺磁碟工具程式清除佢，用嚟擺大檔案，或者做**Time Machine**嘅硬碟嚟備份SSD。[iCloud鎖死我啲GitHub儲存庫嗰次](/zh-hk/20260925-retrouver-dossier-github-icloud-time-machine)，就係Time Machine救返我。擺喺同一部電腦嘅備份代替唔到外置備份，但係好過乜都冇。

## 喺外置SSD用macOS嘅局限

- **SSD要一直插住。** 如果你喺macOS行緊嗰陣拔走佢，系統會死機，你仲可能會冇咗資料。
- **呢個安裝係綁死呢部Mac嘅。** 蘋果係咁講：喺呢部iMac設定好嘅SSD，唔係用嚟開其他Mac型號嘅。
- **Ventura一次更新都冇**，由2025年8月20號到而家。如果日日都要上網用，呢個係保安弱點。
- **USB-A埠慢啲。** 大約400 MB/s，而USB-C埠係1,000 MB/s。
- **OpenCore要打理。** 每次更新之後都要再打過修補，而且乜都冇得保證。

## 舊Mac嘅其他出路

如果你對部電腦已經冇興趣，但係個螢幕仲係好靚，咁仲有兩個選擇：[用Sharp將舊iMac變成第二個螢幕](/zh-hk/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)，或者[用OpenDisplay令佢做Linux電腦嘅顯示器](/zh-hk/20261030-opendisplay-vieil-imac-ecran-mac-linux)。至於舊嘅Mac手提電腦，我都試過[喺我部2017年MacBook Pro裝Omarchy](/zh-hk/20261013-retournement-de-veste-omarchy-macbook-pro-2017)。

**資料來源：**

- [Use an external storage device as a Mac startup disk](https://support.apple.com/en-us/111336), Apple
- Tech specs for the [2017 21.5-inch iMac](https://support.apple.com/en-us/111921), the [2017 4K iMac](https://support.apple.com/en-us/112026) and the [2017 5K iMac](https://support.apple.com/en-us/111969), Apple
- [Mac computers with the Apple T2 Security Chip](https://support.apple.com/en-us/HT208862), Apple
- [macOS Ventura compatibility](https://support.apple.com/en-us/102861) and [security content of Ventura 13.7.8](https://support.apple.com/en-us/124929), Apple
- [Download and install macOS](https://support.apple.com/en-us/102662), [macOS Recovery on an Intel-based Mac](https://support.apple.com/en-us/102655) and [choosing a startup disk](https://support.apple.com/en-us/102603), Apple
- [Erase a disk in Disk Utility](https://support.apple.com/en-us/guide/disk-utility/dskutl14079/mac), Apple
- [OpenCore Legacy Patcher documentation](https://dortania.github.io/OpenCore-Legacy-Patcher/) and [releases on GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases), Dortania
- [Macs compatible with macOS Golden Gate](https://www.macrumors.com/2026/06/08/macs-compatible-macos-golden-gate/), MacRumors
- [Portable SSD product pages](https://americas.lexar.com/product/lexar-sl500-portable-ssd/), Lexar
- [Lexar SL500 review](https://www.techradar.com/pro/lexar-sl500-portable-ssd-review), TechRadar
- [Real-world USB 3 speeds](https://www.tomshardware.com/reviews/usb-3-uas-turbo,3215-2.html), Tom's Hardware
- [BarraCuda 2.5-inch drive datasheet](https://www.seagate.com/www-content/datasheets/pdfs/barracuda-2-5-DS1907-2-1907US-en_US.pdf), Seagate
- [Which external drives support TRIM](https://eclecticlight.co/2024/04/09/which-external-drives-have-trim-and-smart-support/), The Eclectic Light Company

---
*[Jean-Luc Houédanou](https://houedanou.com)*
