---
title: "用條網線將舊iMac變做第二個螢幕"
createdAt: "2026-09-29T20:30:00Z"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/sharp-imac-ecran-secondaire.webp"
description: "唔使用目標顯示器模式，都可以將舊iMac當做新Mac（包括Apple晶片機款）嘅第二個螢幕：Sharp，免費，行Ethernet。安裝方法同限制。"
searchIntent: "唔用目標顯示器模式，又唔買貴線或者貴轉接器，點樣將舊iMac當做MacBook或者Apple晶片Mac嘅第二個螢幕？"
tags: ["教學", "蘋果", "macos", "mac", "開源", "硬件", "生產力"]
---

我哋好多人都有部舊iMac擺喺角落頭。個螢幕仲好靚，但係後面部電腦已經慢咗，macOS亦都唔再畀佢更新。

個諗法就係將舊iMac當做新Mac嘅第二個螢幕，Apple晶片嘅Mac都包埋。實際做起上嚟一直好麻煩，直到有**Sharp**，呢個係我喺[Reddit（r/iMac）](https://www.reddit.com/r/iMac/comments/1wsm7f8/use_your_imac_as_a_highresolution_display_over/)見到嘅免費開源App，一條網線就搞掂。

![MacBook同iMac用Sharp嘅鏡像模式顯示同一個畫面](/images/articles/sharp-imac-ecran-secondaire.webp)

## 點解目標顯示器模式唔夠用

蘋果以前有個**目標顯示器模式**（Target Display Mode），可以將iMac當螢幕用，但係佢有三個大缺點：

- 只係支援**2009至2014年嘅部分iMac**；
- **唔支援Apple晶片嘅Mac**（M1、M2、M3……）；
- 5K Retina嘅iMac**從來都唔**兼容。

另一個選擇係**AirPlay去Mac**，但係部iMac要係2019年或者之後嘅，再舊啲嘅型號做唔到接收端。

剩低就係用專門硬件嘅方案（例如Luna Display嗰粒dongle）、收費軟件，或者要搞好耐嘅變通方法。

## Sharp做到啲咩

Sharp由開發者Amine Rostane整。第一個版本Sharp 1.0 Beta 1喺2026年9月24號推出，而家仲係測試版。佢有以下功能：

- **兩部Mac用一條網線連住**，可以直駁（唔使數據機或者路由器），亦都可以兩部都駁線去同一個交換器；
- 由beta 2開始，**Thunderbolt線**都用得（經macOS嘅Thunderbolt橋接器），而且Sharp會優先揀佢，之後先到Ethernet；
- 兩種模式：**Mirror**（兩個螢幕顯示同一個桌面）同**Extend**（iMac變做一個額外嘅螢幕）；
- **聲音**可以喺iMac嘅喇叭播；
- **免費開源**（GPLv3授權），[啲code喺GitHub](https://github.com/amineross/sharp)；
- **Intel同Apple晶片**嘅Mac用同一個安裝程式。

## 點解啲字可以保持清晰

好似個名咁講，啲字保持清晰（sharp），呢樣亦都係個App最大嘅強項。

一開始嘅難題係，標準（gigabit）Ethernet太慢，傳唔到原始畫面。4K每秒60格需要大約十二倍嘅頻寬，所以個畫面一定要壓縮。

影片壓縮（H.264）睇戲冇問題，但係用喺文字或者code上面，啲字母會矇，邊位會污糟。

所以Sharp結合咗兩種方法：

1. **畫面郁緊嗰陣**（捲動、影片），佢傳壓縮影片，顯示保持順暢。
2. **畫面停低嗰陣**，佢傳64 × 64像素嘅**無損**細方格，一格一格咁取代影片。

所以你捲動頁面嗰陣好順，停低嚟睇嗰陣，啲字又清晰返，一粒像素都冇差。

每格都有個版本號碼，Sharp擺佢之前會同顯示緊嘅畫面對一對，咁舊方格就冇辦法遮住新啲嘅畫面。

## 你需要啲咩

| 項目 | 要求 |
| --- | --- |
| 傳送畫面嘅Mac | macOS 12.3（Monterey）或之後 |
| 喺iMac播聲 | 傳送嗰部Mac要macOS 14.2（Sonoma）或之後 |
| 當螢幕用嘅iMac | macOS 10.15（Catalina）或之後，即係2012年尾或者更新嘅iMac |
| 更舊嘅Intel iMac | macOS 10.13.6（High Sierra），用專用接收端（由beta 2開始） |
| 線 | 普通網線（RJ45），如果兩部Mac都有個插口，亦可以用Thunderbolt線 |
| 轉接器 | 如果你部Mac冇網線插口，要一個USB-C轉**gigabit** Ethernet轉接器 |

兩點提提你：

- **買gigabit轉接器**（1 Gbit/s）。100 Mbit/s嗰啲好多時最平，但係太慢。
- **網線差唔多唔使錢。** 你屋企可能已經有一條，係跟住個上網盒子嚟嘅。成件事就係一條線嘅錢，有需要就加個轉接器。比起目標顯示器模式要嘅Thunderbolt線同蘋果轉接器，平好多。

## 五步將iMac設定做第二個螢幕

個App係英文嘅，啲掣名照原文寫。

### 1. 喺兩部Mac下載Sharp

喺**每部Mac**打開[aminerostane.com/sharp](https://aminerostane.com/sharp)，下載安裝程式。[GitHub嘅發佈頁](https://github.com/amineross/sharp/releases)都有得攞。

如果你部iMac停咗喺macOS 10.13.6（High Sierra），就改裝**Sharp-Receiver-High-Sierra**，呢個係淨係做到螢幕嘅接收端，喺GitHub發佈頁入面有。

### 2. 擺入「應用程式」

打開磁碟映像檔，將**Sharp**拖入**應用程式**資料夾，跟住喺嗰度打開佢。兩部Mac都要咁做。

Sharp一定要喺「應用程式」入面，重新開機之後先繼續用得。

### 3. 容許佢打開

如果macOS攔住第一次啟動，就去**系統設定 → 私隱與保安**，跟住喺Sharp嗰度㩒**強制打開**。

喺舊版macOS，就去**系統偏好設定 → 保安與私隱**搵。

### 4. 揀每部Mac嘅角色

**喺新嗰部Mac**，揀**Send this Mac**，並且容許：

- **螢幕錄製**（必須）；
- **系統音訊**（想喺iMac出聲先需要）。

如果macOS叫你，就重新打開Sharp。跟住㩒**Done**。

**喺iMac**，揀**Use as a display**。

兩部Mac都一樣，Sharp問嘅時候要容許佢用**區域網絡**。如果開咗macOS防火牆，亦都要容許Sharp嘅傳入連線。

### 5. 插線

用網線（或者Thunderbolt線）將兩部Mac駁埋。Sharp會自己搵到另一部Mac，並且揀啱條連線。

喺選單列打開Sharp。如果見到另一部Mac個名上面寫住**Connected**，就搞掂，畫面傳緊喇。

## 鏡像定延伸顯示

Sharp預設用**Mirror**模式啟動，兩個螢幕顯示同一個桌面。

想要多啲位，就揀**Extend**。跟住喺**系統設定 → 顯示器**，照你張枱嘅擺位排好啲螢幕。剩低就係將個視窗拖過去iMac。

## 有用嘅設定

喺選單列：

- **Cursor**：兩個滑桿，校iMac上面指標嘅大細同顏色。
- **Sound**：喇叭圖示，揀喺邊度出聲（Mac定iMac）。
- **Pause Sharp**：暫停傳送，之後可以喺原位繼續。

喺設定視窗（齒輪圖示）：

- **Resolution**：有咩揀要睇iMac個螢幕。預設之下，Sharp保持喺相當於**2560 × 1440**嘅解像度。高過呢個嘅選項標住**Experimental**（實驗性）。所以5K嘅iMac預設唔會用5K啟動。
- **Start Sharp when I log in**：登入嗰陣自動開Sharp。
- **Advanced**：為每部配對咗嘅Mac分開儲存設定，如果你有幾個網線插口，仲可以揀用邊個。
- **Reports → Create report**：整一份報告，出咗問題可以附喺GitHub嘅issue度。

## 限制

Sharp好有前途，但係記住以下幾點：

- **冇Wi-Fi。** 一定要用網線或者Thunderbolt線。
- **只係Mac駁Mac。** 唔支援Windows PC，亦都唔支援iPad。如果係Linux PC或者想用Wi-Fi，睇吓[OpenDisplay，佢可以將舊iMac變做Linux PC或者Mac嘅螢幕](/zh-hk/20261030-opendisplay-vieil-imac-ecran-mac-linux)，代價係啲字冇咁清晰。
- **2012年尾之前嘅iMac有限制。** 佢哋裝唔到macOS Catalina。只有行macOS 10.13.6（High Sierra）嘅先可以當螢幕，仲要用專用接收端。
- **Extend模式比較脆弱。** 佢靠蘋果一個冇公開文件嘅功能，macOS一更新就可能整壞佢。如果呢個模式失敗，Sharp會自己退返去Mirror。
- **唔保證5K。** 作者仲未驗證過呢個解像度嘅效能。
- **iMac始終係一部開住嘅電腦。** 佢食電多過一個普通螢幕。任何一部Mac瞓咗，傳送就會停，叫醒返就繼續。
- **佢仲係測試版**（截至2026年10月8號係1.0 Beta 2.2），而且得一個開發者。預咗會有啲bug。

## Sharp啱邊個用

如果你屋企有部冇再用嘅2012至2020年iMac，同埋一部新啲嘅Mac，Sharp可以用一條網線嘅錢畀你第二個螢幕。

如果你想救返嘅係部電腦本身，就[將macOS裝落外置SSD](/zh-hk/20261014-installer-macos-ssd-externe-imac-2017)，唔使拆機，2017年嘅iMac就用得返。

出街嗰陣，你唔會孭住部iMac。咁就睇吓我對[便攜雙螢幕](/zh-hk/20260810-double-moniteur-portable-blackview-dcm6)嘅評測。

**資料來源：**

- [Sharp announcement article](https://aminerostane.com/articles/sharp/), Amine Rostane
- [Sharp source code on GitHub](https://github.com/amineross/sharp)
- [Discussion on Reddit (r/iMac)](https://www.reddit.com/r/iMac/comments/1wsm7f8/use_your_imac_as_a_highresolution_display_over/)
- [Sharp release notes on GitHub](https://github.com/amineross/sharp/releases)

*2026年10月8號更新：Sharp仲係測試版（1.0 Beta 2.2）。由beta 2開始，佢亦都支援Thunderbolt線，仲為行macOS 10.13.6嘅Intel Mac提供接收端；而家佢仲會要求用區域網絡。來源：[發佈說明](https://github.com/amineross/sharp/releases)同[README](https://github.com/amineross/sharp)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
