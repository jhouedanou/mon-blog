---
title: "用網線把舊iMac變成第二台顯示器"
createdAt: "2026-09-29T20:30:00Z"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/sharp-imac-ecran-secondaire.webp"
description: "不用目標顯示器模式，把舊iMac當成新款Mac（包括Apple晶片機型）的第二台顯示器：Sharp，免費，透過乙太網路工作。安裝方法和局限。"
searchIntent: "不用目標顯示器模式，也不買昂貴的線材或轉接器，怎麼把舊iMac當成MacBook或Apple晶片Mac的第二台顯示器？"
tags: ["教學", "蘋果", "macos", "mac", "開源", "硬體", "生產力"]
---

我們很多人都有一台舊iMac放在角落裡。螢幕還是很漂亮，但背後的電腦已經變慢，macOS也不再給它更新了。

思路就是把舊iMac當成新款Mac的第二台顯示器，包括Apple晶片的Mac。實際操作一直很麻煩，直到有了**Sharp**，這是我在[Reddit（r/iMac）](https://www.reddit.com/r/iMac/comments/1wsm7f8/use_your_imac_as_a_highresolution_display_over/)上看到的一款免費開源應用，一根網線就能搞定。

![MacBook和iMac透過Sharp的映象模式顯示同一畫面](/images/articles/sharp-imac-ecran-secondaire.webp)

## 為什麼目標顯示器模式不夠用

蘋果以前提供過**目標顯示器模式**（Target Display Mode），可以把iMac當螢幕用，但它有三個大缺點：

- 只支援**2009到2014年的部分iMac**；
- **不支援Apple晶片的Mac**（M1、M2、M3……）；
- 5K Retina的iMac**從來都不**相容。

另一個選擇是**隔空播放到Mac**，但iMac必須是2019年或更新的，更老的型號不能當接收端。

剩下的就是用專門硬體的方案（比如Luna Display加密狗）、付費軟體，或者要折騰很久的變通辦法。

## Sharp能做什麼

Sharp由開發者Amine Rostane製作。第一個版本Sharp 1.0 Beta 1在2026年9月24日發布，目前還是測試版。它有這些功能：

- **兩台Mac用一根網線相連**，可以直連（不需要光貓或路由器），也可以都用網線接到同一台交換機；
- 從beta 2開始，**雷靂線**也可以用（透過macOS的雷靂網橋），而且Sharp會優先選它，其次才是乙太網路；
- 兩種模式：**Mirror**（兩塊螢幕顯示同一個桌面）和**Extend**（iMac變成一塊額外的螢幕）；
- **聲音**可以從iMac的揚聲器播放；
- **免費開源**（GPLv3許可證），[程式碼在GitHub上](https://github.com/amineross/sharp)；
- **英特爾和Apple晶片**的Mac用同一個安裝程式。

## 為什麼文字能保持清晰

就像名字說的，文字保持清晰（sharp），這也是這個應用最大的長處。

起初的難題是，標準（千兆）乙太網路太慢，傳不了原始畫面。4K每秒60幀需要大約十二倍的頻寬，所以畫面必須壓縮。

影片壓縮（H.264）看電影沒問題，但用在文字或程式碼上，字母會變糊，邊緣會髒。

所以Sharp結合了兩種方法：

1. **畫面在動的時候**（滾動、影片），它傳送壓縮影片，顯示保持流暢。
2. **畫面停下來的時候**，它傳送64 × 64畫素的**無損**小方塊，一塊一塊替換掉影片。

所以你滾動頁面時很流暢，停下來閱讀時，文字又變清晰了，一個畫素都不差。

每個方塊都帶一個版本號，Sharp在放置之前會跟當前顯示的畫面核對，這樣舊方塊就不會蓋住更新的畫面。

## 需要準備什麼

| 專案 | 要求 |
| --- | --- |
| 傳送畫面的Mac | macOS 12.3（Monterey）或更高版本 |
| 在iMac上播放聲音 | 傳送端Mac需要macOS 14.2（Sonoma）或更高版本 |
| 當顯示器用的iMac | macOS 10.15（Catalina）或更高版本，也就是2012年末或更新的iMac |
| 更老的英特爾iMac | macOS 10.13.6（High Sierra），使用專用接收端（從beta 2開始） |
| 線材 | 普通網線（RJ45），如果兩台Mac都有介面也可以用雷靂線 |
| 轉接器 | 如果你的Mac沒有網口，需要USB-C轉**千兆**乙太網路轉接器 |

兩點提醒：

- **買千兆轉接器**（1 Gbit/s）。100 Mbit/s的型號往往最便宜，但太慢。
- **網線幾乎不花錢。** 你家裡可能已經有一根，是跟著光貓一起來的。總共就是一根線的錢，需要的話再加一個轉接器。比目標顯示器模式要求的雷靂線和蘋果轉接器便宜多了。

## 五步把iMac設定成第二台顯示器

應用是英文的，按鈕名稱按原樣給出。

### 1. 在兩台Mac上下載Sharp

在**每台Mac**上開啟[aminerostane.com/sharp](https://aminerostane.com/sharp)，下載安裝程式。也可以在[GitHub的發布頁](https://github.com/amineross/sharp/releases)找到。

如果你的iMac卡在macOS 10.13.6（High Sierra），就改裝**Sharp-Receiver-High-Sierra**，這是一個只能當顯示器用的接收端，在GitHub發布頁裡有。

### 2. 放進「應用程式」

開啟磁碟映像，把**Sharp**拖進**應用程式**資料夾，然後從那裡開啟。兩台Mac都這樣做。

Sharp必須在「應用程式」裡，重啟之後才能繼續用。

### 3. 允許它開啟

如果macOS攔住了首次啟動，就去**系統設定 → 隱私與安全性**，然後在Sharp那裡點選**仍要開啟**。

在舊版macOS上，去**系統偏好設定 → 安全性與隱私**裡找。

### 4. 選擇每台Mac的角色

**在新款Mac上**，選擇**Send this Mac**，並允許：

- **螢幕錄製**（必須）；
- **系統音訊**（只有想讓聲音從iMac出來時才需要）。

如果macOS提示，就重新開啟Sharp。然後點選**Done**。

**在iMac上**，選擇**Use as a display**。

兩台Mac上，Sharp請求時都要允許訪問**本地網路**。如果macOS防火牆開著，也要允許Sharp的傳入連線。

### 5. 插上線

用網線（或雷靂線）把兩台Mac連起來。Sharp會自己找到另一台Mac，並選好合適的連線。

在選單欄開啟Sharp。如果在另一台Mac的名字上方看到**Connected**，就好了，畫面正在傳輸。

## 映象還是擴充套件顯示

Sharp預設以**Mirror**模式啟動，兩塊螢幕顯示同一個桌面。

想要更多空間，就選**Extend**。然後在**系統設定 → 顯示器**裡，按照你桌上的擺放排列螢幕。剩下的就是把視窗拖到iMac上。

## 有用的設定

在選單欄裡：

- **Cursor**：兩個滑塊，調整iMac上指標的大小和顏色。
- **Sound**：揚聲器圖示，選擇聲音從哪裡播放（Mac或iMac）。
- **Pause Sharp**：暫停傳輸，之後可以從原處繼續。

在設定窗口裡（齒輪圖示）：

- **Resolution**：可選項取決於iMac的螢幕。預設情況下，Sharp保持在相當於**2560 × 1440**的解析度。高於這個的選項標著**Experimental**（實驗性）。所以5K的iMac預設不會以5K啟動。
- **Start Sharp when I log in**：登入時自動啟動Sharp。
- **Advanced**：為每台配對的Mac儲存單獨的設定，如果你有好幾個網口，還可以選用哪一個。
- **Reports → Create report**：生成一份報告，出問題時可以附到GitHub的issue裡。

## 局限

Sharp很有前途，但要記住這幾點：

- **沒有Wi-Fi。** 必須用網線或雷靂線。
- **只能Mac對Mac。** 不支援Windows電腦，也不支援iPad。如果是Linux電腦或Wi-Fi連線，看看[OpenDisplay，它能把舊iMac變成Linux電腦或Mac的顯示器](/zh-cn/20261030-opendisplay-vieil-imac-ecran-mac-linux)，代價是文字沒那麼清晰。
- **2012年末以前的iMac受限制。** 它們裝不了macOS Catalina。只有執行macOS 10.13.6（High Sierra）的才能當顯示器，並且要用專用接收端。
- **Extend模式比較脆弱。** 它依賴蘋果一項沒有公開文件的功能，macOS更新可能會把它弄壞。如果這個模式失敗，Sharp會自己退回Mirror。
- **不保證5K。** 作者還沒有驗證過這個解析度下的效能。
- **iMac仍然是一台開著的電腦。** 它比單純的顯示器耗電。任何一台Mac進入睡眠，傳輸就會停，喚醒後恢復。
- **它還是測試版**（截至2026年10月8日為1.0 Beta 2.2），而且只有一位開發者。會有一些bug。

## Sharp適合誰

如果你家裡有一台不再用的2012到2020年的iMac，還有一台更新的Mac，Sharp就能用一根網線的錢給你第二塊螢幕。

如果你想救活的是電腦本身，那就[把macOS裝到外接SSD上](/zh-cn/20261014-installer-macos-ssd-externe-imac-2017)，不用拆機，2017年的iMac就又能用了。

出門在外，你總不會揹著一台iMac。那就看看我對[便攜雙螢幕顯示器](/zh-cn/20260810-double-moniteur-portable-blackview-dcm6)的評測。

**資料來源：**

- [Sharp announcement article](https://aminerostane.com/articles/sharp/), Amine Rostane
- [Sharp source code on GitHub](https://github.com/amineross/sharp)
- [Discussion on Reddit (r/iMac)](https://www.reddit.com/r/iMac/comments/1wsm7f8/use_your_imac_as_a_highresolution_display_over/)
- [Sharp release notes on GitHub](https://github.com/amineross/sharp/releases)

*2026年10月8日更新：Sharp仍是測試版（1.0 Beta 2.2）。從beta 2開始，它也支援雷靂線，併為執行macOS 10.13.6的英特爾Mac提供接收端；現在它還會請求訪問本地網路。來源：[發布說明](https://github.com/amineross/sharp/releases)和[README](https://github.com/amineross/sharp)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
