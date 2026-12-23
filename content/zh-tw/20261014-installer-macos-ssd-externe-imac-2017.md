---
title: "在外接SSD上安裝macOS（2017款iMac）"
createdAt: "2026-10-14T18:00:00Z"
image: "/images/articles/imac-2017-macos-ssd-externe.webp"
description: "你的2017款iMac很慢？透過USB-C把macOS裝到外接SSD上，從它啟動，不用拆機。Ventura、OpenCore，還有它的局限。"
searchIntent: "怎樣在外接SSD上安裝macOS並從它啟動，讓一台又慢又老的2017款iMac重獲新生，而不用拆開iMac更換內建硬碟？"
tags: ["教學", "蘋果", "macos", "mac", "硬體", "ssd"]
---

我有一台2017款iMac，被丟在角落裡沒人管，就是那種你後來都懶得再開的電腦，因為啟動要等很久，開啟Safari也成了折磨。

原因幾乎每次都是內建硬碟，而換掉它並不需要拆開iMac，只要把macOS裝到外接SSD上，再從它啟動就行。我選了一塊1 TB的Lexar SL500，在上面裝了macOS Ventura。從那以後，iMac啟動快多了。下面一步一步講怎麼做。

![一台2017款iMac從透過USB-C連線的1 TB外接SSD啟動](/images/articles/imac-2017-macos-ssd-externe.webp)

## 2017款iMac為什麼這麼慢

除非購買時選配了SSD，否則2017款iMac出廠時裝的是下面這些硬碟之一（蘋果的技術規格：[21.5英寸](https://support.apple.com/en-us/111921){target="_blank" rel="noopener"}、[21.5英寸4K](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}和[27英寸5K](https://support.apple.com/en-us/111969){target="_blank" rel="noopener"}）：

- 入門款21.5英寸和3.0 GHz的21.5英寸4K，用的是**1 TB、5,400轉的機械硬碟**；
- 3.4 GHz的21.5英寸4K和所有27英寸5K，用的是**Fusion Drive**（一小塊SSD搭配一塊機械硬碟）。

5,400轉的機械硬碟很慢。希捷給自家的硬碟標的是「最高140 MB/s」，而且這是最大值（[希捷規格書](https://www.seagate.com/www-content/datasheets/pdfs/barracuda-2-5-DS1907-2-1907US-en_US.pdf){target="_blank" rel="noopener"}）。實際用起來，更接近100 MB/s。但問題主要出在macOS會不停地讀寫成千上萬個零散的小檔案。機械硬碟幹這種活特別慢，因為它的磁頭每次都得移動。SSD沒有活動部件，碰到這麼多小檔案，差別就在這裡。

## 為什麼用外接SSD，而不是內建的

更換2017款iMac的內建硬碟是可以做到的，但螢幕是粘在機身上的，你得把它撬下來，再粘回去，還有弄碎它的風險。

外接SSD有三個好處：

- **什麼都不用拆**：一根線就夠了；
- **可以反悔**：拔掉SSD，iMac又會從原來的硬碟啟動（而且它還能[用Sharp當第二塊螢幕](/zh-cn/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)）；
- **SSD不會浪費**：哪天iMac徹底罷工了，你還可以把它留著當儲存盤。

還有一個好訊息，2017款iMac**沒有T2晶片**。所以不用改任何安全設定，它就能從外接硬碟啟動（[蘋果列出的配備T2晶片的Mac](https://support.apple.com/en-us/HT208862){target="_blank" rel="noopener"}）。別把它跟2017款iMac Pro搞混，那台是有的。

## 你需要什麼

| 物品 | 說明 |
| --- | --- |
| 一台2017款iMac | 21.5英寸、21.5英寸4K或27英寸5K |
| 一塊外接SSD | 建議至少500 GB，想穩妥就選1 TB |
| 合適的線 | USB-C轉USB-C，插到iMac的一個Thunderbolt 3埠上 |
| 網路連線 | 用來下載macOS，它有好幾個GB |
| 一小時空閒時間 | 下載和安裝要花一陣子 |

### 選哪款Lexar SSD

2017款iMac有兩個**Thunderbolt 3（USB-C）** 埠。走USB的話，它們最高到**10 Gbps**（[蘋果技術規格](https://support.apple.com/en-us/111969){target="_blank" rel="noopener"}），實際大約是**1,000 MB/s**。對裝機械硬碟的機型來說，這比原來的硬碟快好幾倍。

它還有四個USB-A埠。這些是5 Gbps的USB 3埠，實際大約400 MB/s（[Tom's Hardware](https://www.tomshardware.com/reviews/usb-3-uas-turbo,3215-2.html){target="_blank" rel="noopener"}）。它們也能用，但SSD還是插到USB-C埠上更好。

所以在這台iMac上，20 Gbps的SSD不會比10 Gbps的更快。下面是幾款1 TB的Lexar：

| 型號 | 介面 | 標稱速度（讀取） | 在2017款iMac上 |
| --- | --- | --- | --- |
| [Lexar ES3](https://americas.lexar.com/product/lexar-es3-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2（10 Gbps） | 1,050 MB/s | 約1,000 MB/s |
| [Lexar SL300](https://americas.lexar.com/product/lexar-sl300-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2（10 Gbps） | 1,050 MB/s | 約1,000 MB/s |
| [Lexar SL500](https://americas.lexar.com/product/lexar-sl500-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2x2（20 Gbps） | 2,000 MB/s | 約1,000 MB/s |
| [Lexar Armor 700](https://americas.lexar.com/product/lexar-armor-700-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2x2（20 Gbps） | 2,000 MB/s | 約1,000 MB/s |

2,000 MB/s的型號用的是一種Mac不支援的標準（USB 3.2 Gen 2x2）。連Lexar自己都提醒，在Mac上效能可能會低一些（[SL500產品頁](https://americas.lexar.com/product/lexar-sl500-portable-ssd/){target="_blank" rel="noopener"}）。在2017款iMac上，它們會退回到10 Gbps：TechRadar的評測在macOS上測得SL500大約是1,000 MB/s（[TechRadar](https://www.techradar.com/pro/lexar-sl500-portable-ssd-review){target="_blank" rel="noopener"}）。我的SL500就是這種情況，在這台iMac上，它不可能比ES3更快。如果你買SSD只是為了這台iMac，10 Gbps的型號就夠了。

## 裝哪個版本的macOS

| 版本 | 怎麼裝 | 適合誰 |
| --- | --- | --- |
| **macOS Ventura 13** | 官方方式，直接從蘋果獲取 | 簡單又穩妥的選擇 |
| **macOS Sequoia 15** | 用OpenCore Legacy Patcher（非官方） | 想要更新系統的人 |
| **macOS Tahoe 26** | OpenCore Legacy Patcher的預釋出版 | 實驗性質，日常用的機器別裝 |
| **macOS 27 Golden Gate** | 不可能 | 只支援Apple晶片的Mac |

對2017款iMac，蘋果的支援到**Ventura**為止（[Ventura相容性](https://support.apple.com/en-us/102861){target="_blank" rel="noopener"}）。Sonoma已經不支援它了。最新的版本是**Ventura 13.7.8**，2025年8月20日釋出（[蘋果](https://support.apple.com/en-us/124929){target="_blank" rel="noopener"}）。從那以後就沒有更新了。蘋果沒有正式說過，但Ventura很可能已經不再維護。

我裝的就是Ventura，用的是蘋果的官方方法，我先詳細講它，Sequoia放在後面講。

## 五步把macOS Ventura裝到外接SSD上

這些步驟依照的是蘋果的[從外接硬碟啟動Mac](https://support.apple.com/en-us/111336){target="_blank" rel="noopener"}的方法。你直接在這台iMac上操作，讓它先從原來的硬碟啟動。

### 1. 接上SSD

用一根USB-C轉USB-C的線，把SSD插到iMac背面兩個**USB-C**（Thunderbolt 3）埠中的一個。SL500自帶一根，其他SSD通常也有。

### 2. 抹掉並格式化SSD

**警告：這一步會清空SSD上的所有內容。** 先把裡面的東西備份好。

1. 開啟**磁碟工具**（在「應用程式」→「實用工具」裡）。
2. 選擇**顯示 → 顯示所有裝置**。
3. 在邊欄裡，選中Lexar SSD層級中**最上面**的那一項（硬碟本身，不是它下面的宗卷）。確認它列在**外接**下面，大小約為1 TB。拿不準的話，就把它拔掉：從列表裡消失的那個就是它。
4. 點按**抹掉**，然後選擇：
   - **名稱**：隨你喜歡，比如「Lexar」；
   - **格式**：**APFS**；
   - **方案**：**GUID分割槽圖**。
5. 點按**抹掉**，然後點按**完成**。

蘋果推薦用APFS，尤其是對SSD（[磁碟工具](https://support.apple.com/en-us/guide/disk-utility/dskutl14079/mac){target="_blank" rel="noopener"}）。要讓Mac能從它啟動，必須用GUID方案。

### 3. 下載macOS Ventura

最簡單的辦法是開啟[App Store裡的Ventura](https://apps.apple.com/app/macos-ventura/id1638787999?mt=12){target="_blank" rel="noopener"}，點按**獲取**。如果開啟的是**軟體更新**，就點按**下載**。如果下載完之後安裝器自己啟動了，直接跳到第4步。這個連結來自蘋果的[下載並安裝macOS](https://support.apple.com/en-us/102662){target="_blank" rel="noopener"}頁面。

如果App Store不行，就用終端（內建硬碟上的系統必須是macOS Catalina或更新版本）。這條命令會列出可用的版本：

```bash
softwareupdate --list-full-installers
```

而這條會把Ventura 13.7.8下載到「應用程式」資料夾：

```bash
softwareupdate --fetch-full-installer --full-installer-version 13.7.8
```

不管用哪種辦法，最後「應用程式」裡都會有**安裝macOS Ventura**。

### 4. 把Ventura裝到SSD上

1. 開啟**安裝macOS Ventura**。
2. 接受許可協議。
3. 安裝器問要把macOS裝到哪裡時，它會建議內建硬碟。點按**顯示所有磁碟**，然後選擇**Lexar SSD**。
4. 點按**繼續**，讓它自己跑。

iMac會重啟好幾次。**安裝過程中，千萬不要拔掉SSD。** 最後，macOS的設定助理會開啟：語言、帳戶、Wi-Fi等等。這時你已經在用SSD上的系統了。

### 5. 把SSD設為啟動磁碟

要讓iMac每次都從SSD啟動：

1. 開啟**系統設定 → 通用 → 啟動磁碟**。
2. 選擇Lexar SSD，然後點按**重新啟動**。

如果想每次自己選硬碟，可以用**啟動管理器**：開機時按住**Option (⌥)** 鍵，然後選擇硬碟（[蘋果](https://support.apple.com/en-us/102603){target="_blank" rel="noopener"}）。如果重啟後不管用，就把iMac完全關機再試一次。

## 從macOS恢復安裝

如果iMac已經完全沒法從內建硬碟啟動，就用**macOS恢復**，它會從網上下載系統（[蘋果](https://support.apple.com/en-us/102655){target="_blank" rel="noopener"}）：

- 啟動時按 **Command (⌘) + R**：重新安裝這台Mac上裝過的最新版macOS；
- **Option + Command + R**：安裝相容的最新版本，在這裡就是Ventura；
- **Shift + Option + Command + R**：安裝這台Mac出廠時自帶的版本，或者仍然可用的最接近的版本。

選**Option + Command + R**。進入恢復模式後，先開啟**磁碟工具**格式化SSD（第2步），再選擇**重新安裝macOS Ventura**，把目標設為SSD。

你需要普通的網路連線。帶登入頁面的Wi-Fi（酒店、火車站）不行。最理想的是用一根網線連到你的路由器。

## 用OpenCore Legacy Patcher升級到Sequoia

想要超過Ventura，可以用**OpenCore Legacy Patcher**（OCLP）。這個免費開源的工具會讓macOS以為自己跑在受支援的Mac上，再補上缺少的驅動。它支援全部三款2017年的iMac（[支援的機型](https://dortania.github.io/OpenCore-Legacy-Patcher/MODELS.html){target="_blank" rel="noopener"}），從2023年10月的[1.0.0版](https://github.com/dortania/OpenCore-Legacy-Patcher/releases/1.0.0){target="_blank" rel="noopener"}就開始了。

截至2026年10月14日，這個工具的情況是這樣的：

- 穩定版**OCLP 2.5.1**（2026年9月19日）支援**Sequoia**（[GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases){target="_blank" rel="noopener"}）。
- **Tahoe**只有預釋出版**3.0.0-rc.3**（2026年10月8日）支援。GitHub上提醒你，可能會不穩定，也可能丟失資料（[釋出說明](https://github.com/dortania/OpenCore-Legacy-Patcher/releases/tag/3.0.0-rc.3){target="_blank" rel="noopener"}）。
- **macOS 27 Golden Gate**只能在Apple晶片的Mac上執行。沒有任何工具能把它裝到Intel的iMac上（[MacRumors](https://www.macrumors.com/2026/06/08/macs-compatible-macos-golden-gate/){target="_blank" rel="noopener"}）。

我自己沒有試過，我一直用Ventura。配合外接SSD的做法是這樣的：

1. 啟動進入Ventura（在SSD上），安裝OCLP。
2. 在OCLP裡點按**Build and Install OpenCore**。工具會列出可以安裝OpenCore的硬碟：選擇**Lexar SSD**。內建硬碟不會被動到。
3. 重啟時按住**Option**，然後選擇**EFI Boot**，就是帶OpenCore圖示的那一項。點按它的時候按住**Control**，就能把它設為預設項（[啟動指南](https://dortania.github.io/OpenCore-Legacy-Patcher/BOOT.html){target="_blank" rel="noopener"}）。
4. 通過**EFI Boot**啟動之後，開啟**系統設定 → 通用 → 軟體更新**：Sequoia會出現在那裡，像普通更新一樣裝到SSD上。不然，OCLP也可以製作安裝器（**Create macOS Installer**，見[Dortania的指南](https://dortania.github.io/OpenCore-Legacy-Patcher/INSTALLER.html){target="_blank" rel="noopener"}）；這種情況下，要像上面第4步那樣，用**顯示所有磁碟**來選擇SSD。Sequoia的一些特殊情況，在[Dortania的Sequoia頁面](https://dortania.github.io/OpenCore-Legacy-Patcher/SEQUOIA-DROP.html){target="_blank" rel="noopener"}上有說明。
5. 進入Sequoia之後，OCLP會提供**系統補丁**（*Post-Install Root Patch*），主要是給Wi-Fi用的。先用網線把iMac連上網：沒有網路的話，OCLP第一次可能只會安裝Wi-Fi驅動（[安裝後的步驟](https://dortania.github.io/OpenCore-Legacy-Patcher/POST-INSTALL.html){target="_blank" rel="noopener"}）。

有三件事要知道：

- **每次macOS更新都會抹掉補丁。** 每次更新之後，你都得用OCLP重新打一遍。
- **沒有Apple智慧，也沒有iPhone映象。** 這些功能需要Apple晶片的Mac（映象的話，有T2晶片也行），打不打補丁都一樣。
- **這是非官方的。** 出了問題，蘋果不會幫你。留好備份。

我建議你先從Ventura開始。如果這台iMac確實有用，你又想要更新的系統，再用OCLP 2.5.1升到Sequoia。Tahoe嘛，只適合拿來折騰。

## 安裝之後

### 檢查TRIM

**TRIM**能幫SSD長期保持效能。在USB外接SSD上，它不一定管用：這取決於連線SSD和USB的那顆橋接晶片（[The Eclectic Light Company](https://eclecticlight.co/2024/04/09/which-external-drives-have-trim-and-smart-support/){target="_blank" rel="noopener"}）。

想知道你的支不支援，可以在**系統資訊**（「應用程式」→「實用工具」）裡看SSD那一項：根據連線方式的不同，可能會出現一行**TRIM支援**。如果沒有，上面提到的Eclectic Light那篇文章還講了別的檢查辦法。就算TRIM不管用，也不用慌：SSD照樣能用。只是過幾年可能會稍微變慢一點。

### 內建硬碟怎麼辦

不用急。只要你不抹掉它，它就是你的備用方案：拔掉SSD，iMac就會跟以前一樣啟動。

等一切都執行順暢了，你可以在磁碟工具裡把它抹掉，用來存大檔案，或者當**時間機器**的硬碟來備份SSD。[iCloud鎖住我的GitHub倉庫那次](/zh-cn/20260925-retrouver-dossier-github-icloud-time-machine)，就是時間機器救了我。放在同一台電腦上的備份代替不了外部備份，但總比沒有強。

## 在外接SSD上用macOS的局限

- **SSD必須一直插著。** 如果你在macOS執行時把它拔掉，系統會崩潰，你還可能丟資料。
- **這個安裝是跟這台Mac繫結的。** 蘋果是這麼說的：在這台iMac上設定好的SSD，不是用來啟動別的Mac機型的。
- **Ventura一次更新都沒有過**，從2025年8月20日到現在。如果每天都要上網用，這是一個安全弱點。
- **USB-A埠更慢。** 大約400 MB/s，而USB-C埠是1,000 MB/s。
- **OpenCore需要維護。** 每次更新後都得重新打補丁，而且什麼都不能保證。

## 舊Mac的其他出路

如果你對這台電腦已經沒興趣，但螢幕還是很漂亮，那還有兩個選擇：[用Sharp把舊iMac變成第二塊螢幕](/zh-cn/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)，或者[用OpenDisplay讓它當Linux電腦的顯示器](/zh-cn/20261030-opendisplay-vieil-imac-ecran-mac-linux)。至於舊的Mac筆記本，我也試過[在我的2017款MacBook Pro上裝Omarchy](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)。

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
