---
title: "OpenDisplay：把舊iMac變成Linux顯示器"
createdAt: "2026-10-30T15:00:00Z"
image: "/images/articles/opendisplay-macbook-omarchy-imac.webp"
description: "OpenDisplay免費開源，能把舊iMac變成Linux電腦或Mac的顯示器，走Wi-Fi也行。一步步教你安裝，也講清楚畫質上會損失什麼。"
searchIntent: "怎樣用OpenDisplay免費把舊iMac變成Mac或Linux電腦的第二塊螢幕？畫質能有多好？"
tags: ["教學", "蘋果", "macos", "mac", "linux", "omarchy", "開源", "硬體"]
---

OpenDisplay是一款免費的開源應用，能把舊iMac變成Linux電腦的顯示器，或者一台較新的Mac的第二塊螢幕，走Wi-Fi也可以。你只需要在iMac上裝一個接收端，在另一台機器上裝一個傳送端。不過畫面是以壓縮影片的形式傳輸的，所以比起用線直接連的螢幕，沒那麼清晰，也沒那麼流暢，具體數字我寫在下面。

我用自己那台跑著Omarchy的2017款MacBook Pro試過，iMac確實顯示出了它的擴充套件桌面。

![左邊是跑著Omarchy的2017款MacBook Pro，終端裡是od-sender的安裝過程和日誌。右邊是iMac，顯示著MacBook的擴充套件桌面](/images/articles/opendisplay-macbook-omarchy-imac.webp)

## OpenDisplay簡單說

- **免費**：沒有訂閱，不用帳號，不用買介面卡。程式碼是開放的（GPL-3.0許可證），就在[GitHub上](https://github.com/peetzweg/opendisplay){target="_blank" rel="noopener"}。
- **兩個應用**：傳送端裝在生成畫面的機器上，接收端裝在顯示畫面的iMac上。
- **一塊真正的額外螢幕**：電腦把iMac當作一台顯示器。你可以把視窗拖過去。
- **Wi-Fi或線纜**，用在兩台Mac之間（雷靂、乙太網路或USB-C）。從Linux傳送，只能走網路。
- **沒有伺服器**：兩台機器之間直接連線。

OpenDisplay也支援iPhone、iPad或安卓平板。這裡我只講iMac。

## 你需要什麼

| 專案 | 要求 |
| --- | --- |
| 顯示畫面的iMac | macOS 12 Monterey或更高版本，也就是2015年末或更新的iMac |
| 傳送畫面的Mac | macOS 14 Sonoma或更高版本，Intel或Apple晶片 |
| 傳送畫面的Linux電腦 | Wayland桌面：Hyprland 0.55或更高版本（Omarchy），或者較新的Sway、KDE Plasma、GNOME。不支援X11 |
| 連線 | 同一個網路（Wi-Fi或路由器），或者兩台Mac之間用一根線 |

有兩個坑：

- **2012到2014年的iMac不能當螢幕用**：它裝不了macOS Monterey。這種機器請看[Sharp，它用一根乙太網路線把iMac變成Mac的第二台顯示器](/zh-tw/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)。
- **太舊、裝不了Sonoma的Mac不能傳送**。比如我的2017款MacBook Pro，最高只能到macOS Ventura。不過裝上[Omarchy](/zh-tw/20261013-retournement-de-veste-omarchy-macbook-pro-2017)以後，它就可以當傳送端了：照片裡就是這套組合。所以才有下面的Linux那種情況。

## 在iMac上安裝接收端

兩種情況下，這一步都一樣。

在iMac上，從[GitHub的最新版本](https://github.com/peetzweg/opendisplay/releases/latest){target="_blank" rel="noopener"}下載`OpenDisplayReceiver.dmg`。把應用拖到**應用程式**裡。或者用Homebrew：

```bash
brew install --cask opendisplay-receiver
```

開啟**OpenDisplay Receiver**。macOS詢問時，允許訪問**本地網路**。這時iMac就在等待連線了。

這個應用有蘋果的簽名和公證，所以第一次開啟不會有警告，而且它會自動更新。

## 情況一：iMac當作Mac的第二塊螢幕

1. 在較新的Mac上安裝傳送端：`OpenDisplay.dmg`，在同一個GitHub頁面上，或者：

   ```bash
   brew install --cask opendisplay
   ```

2. 開啟**OpenDisplay**。在**系統設定 → 隱私與安全性**裡，允許**螢幕錄製**和**本地網路**。沒有這兩項許可權，iMac會一直黑屏，或者根本不出現，也沒有任何錯誤提示。
3. iMac會出現在應用的裝置列表裡。選中它。
4. 把一個視窗拖到iMac上。在**系統設定 → 顯示器**裡排列螢幕。

如果想用線，就用雷靂線或乙太網路線把兩台Mac連起來。如果兩台Mac都是較新的macOS，USB-C**資料**線也可以（只能充電的線不行）。OpenDisplay會自己切換到線纜，哪怕正在使用中。

## 情況二：iMac當作Linux電腦的顯示器

Linux的傳送端叫`od-sender`。它還處於**測試階段**。

**在Omarchy或Arch上**，編譯倉庫裡自帶的包：

```bash
sudo pacman -S --needed base-devel git
git clone https://github.com/peetzweg/opendisplay
cd opendisplay/linux/packaging/arch/opendisplay-sender
./from-checkout.sh -si
```

官方文件寫的卻是`makepkg -si`。2026年10月30日，在我的機器上，這條命令失敗了，報錯是`cd: opendisplay-1.25.0/linux: No such file or directory`。同一個資料夾裡的`from-checkout.sh`指令碼會編譯倉庫的當前版本（我這裡是1.30.1），它能用。

它還會安裝編譯工具（Rust、clang，在Intel或AMD電腦上還有nasm）。所以它會要你的密碼。編譯要幾分鐘，小機器上更久。

**在其他發行版上**（Ubuntu 24.04、Debian 13、Fedora 39或更新的版本），從[發布頁面](https://github.com/peetzweg/opendisplay/releases/latest){target="_blank" rel="noopener"}下載現成的壓縮包，然後：

```bash
tar xf od-sender-$(uname -m)-unknown-linux-gnu.tar.gz && cd od-sender-$(uname -m)-unknown-linux-gnu
./install.sh
```

接著，在iMac上開啟接收端，然後執行：

```bash
od-sender doctor          # checks that your desktop is supported
od-sender list            # lists the screens found on the network
od-sender run --to iMac   # extends the desktop onto the iMac
```

`--to`後面填`list`顯示的名稱的一部分。在Omarchy上，按**Super + Shift + →**，就能把視窗送到iMac上。按**Ctrl + C**會停止一切，並移除虛擬螢幕。

## 畫質上會損失什麼

傳送端錄製一塊虛擬螢幕，把它壓縮成影片發出去，然後iMac解碼這個影片並顯示出來，每一步都會讓畫質差一點，或者增加一點延遲。

**1. 畫面壓縮得很厲害**。兩台Mac之間，影片流最多用18 Mb/s。一個每秒30幀的5K原始畫面大約需要10 Gb/s。所以畫面被壓縮了幾百倍。靜止的文字表現不錯。畫面動起來的時候，細節會丟失一小會兒。

**2. 顏色會丟失細節**。顏色是以四分之一的解析度傳輸的（4:2:0格式）。白底黑字仍然清晰。彩色文字，比如程式碼編輯器裡的語法高亮，邊緣會有點模糊。

**3. 在5K iMac上，清晰和流暢要二選一**。下面是開發者測出來的資料，從M5 Pro的MacBook Pro到2017款5K iMac，用線連線：

| iMac設定 | 傳送端畫質 | 桌面 | 每秒幀數 | 延遲 |
| --- | --- | --- | --- | --- |
| 預設 | Best | 2560 × 1440 | 約30 | 約30毫秒 |
| 預設 | Fast | 2560 × 1440 | 約58 | 約12毫秒 |
| 1600 × 900 | Best | 1600 × 900 | 約55 | 約15毫秒 |

所以在最高畫質晰度下，5K iMac每秒顯示30幀。看東西、寫東西沒問題，看影片就差一些。想接近每秒60幀，你就得接受更柔的畫面（**Fast**）或者更小的桌面。晶片舊一點，結果也會更低：M1 Pro在5K下會掉到每秒23幀左右。

**4. Intel的Mac會限制解析度**。更清晰的HEVC格式，只有在傳送的Mac是蘋果晶片、而且iMac能解碼HEVC（2017年以後的大多數Mac）時才會用。否則就是H.264，上限為4096 × 2304像素。在5K iMac上，桌面就會從2560 × 1440降到2048 × 1152點。反過來，非Retina的1920 × 1080 iMac能得到逐像素對應的畫面，每秒60幀。

**5. 從Linux傳送，更慢也更吃資源**。Linux傳送端不用顯示卡：所有活都由處理器來幹。它也沒有HEVC。連到5K iMac，延遲大概是55到70毫秒，而連到iPhone大約是20毫秒，處理器也會很忙。在Hyprland上，游標是畫進影片裡的，所以它跟著滑鼠走會慢半拍。而且Linux版官方只在Apple晶片Mac上的Omarchy（Asahi Linux）測試過。在Intel或AMD電腦上，按開發者的說法，它「應該能用」。在我的2017款MacBook Pro上，也就是一台Intel的Mac，它能用。

在這台MacBook上，`od-sender`的日誌（照片裡看得到）顯示，編碼一幀大約24毫秒，從採集到傳送大約60到100毫秒。在這之上，還要加上網路和iMac顯示的時間。螢幕上沒有東西動的時候，傳送端幾乎什麼都不發，每秒不到一幀。

機器配置一般的話，降低幀率：

```bash
od-sender run --to iMac --max-fps 30
```

把iMac的解析度調低，也能減輕負擔。

**6. Wi-Fi會帶來卡頓**。兩台Mac之間，最好用線。走Wi-Fi的話，在傳送的Mac上把AirDrop（隔空投送）設為**僅限聯絡人**或**No One**（不接收）。如果設為**所有人**，Mac的Wi-Fi每秒會暫停兩次去尋找裝置，每次大約75毫秒，畫面每次都會跳一下。

**現在還缺什麼**：

- iMac的揚聲器不出聲音；
- iMac的鍵盤和滑鼠不能控制另一台機器（已經在計劃中）；
- 從Linux傳送時，影片流沒有加密：只在你信任的網路上使用。也沒有映象模式；
- 在Mac這邊，OpenDisplay依賴蘋果一個沒有公開文件的功能：macOS一更新，它就有可能壞掉；
- 傳送的Mac的選單欄裡會出現一個紫色圓點。這是正常的：macOS在告訴你螢幕正在被錄製；
- iMac仍然是一台開著的電腦：它比普通顯示器更耗電。

## 選哪種設定

- **看東西、寫東西、寫程式碼**：保留預設設定（傳送端用**Best**，iMac用預設解析度）。
- **又清晰又流暢**：在iMac的**系統設定 → 顯示器**裡，往「更大文字」那邊調一到兩檔。
- **影片和動畫**：在傳送端選**Fast**。

## OpenDisplay還是Sharp？

我已經寫過[Sharp，它用一根線把舊iMac變成第二台顯示器](/zh-tw/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)：它做的是同樣的事，但是只能在兩台Mac之間用。

- **Sharp**對靜止文字是無損傳輸，所以非常清晰。它能傳聲音。它支援2012年末以後的iMac，傳送的Mac用macOS 12.3就行。但是它需要一根線，而且只能在兩台Mac之間用。
- **OpenDisplay**可以走Wi-Fi，可以用Linux電腦當傳送端，也支援iPhone和iPad。但是所有畫面都經過影片壓縮，也沒有聲音。

兩台Mac用線連線，看東西、寫程式碼，Sharp的文字更清晰。如果是Linux電腦，或者要走Wi-Fi，兩個裡面只有OpenDisplay能用。

如果你想救活的是這台電腦本身，還有另一個辦法：[把macOS裝到外接SSD上](/zh-tw/20261014-installer-macos-ssd-externe-imac-2017)，不用拆開iMac。

**資料來源：**

- [OpenDisplay官網](https://opendisplay.app/){target="_blank" rel="noopener"}
- [OpenDisplay在GitHub上的README](https://github.com/peetzweg/opendisplay){target="_blank" rel="noopener"}：常見問題、測量資料和對比
- [安裝Linux傳送端](https://opendisplay.app/docs/linux/install/){target="_blank" rel="noopener"}，官方文件
- [Linux傳送端的README](https://github.com/peetzweg/opendisplay/blob/main/linux/README.md){target="_blank" rel="noopener"}：支援的桌面和已知問題
- [from-checkout.sh指令碼](https://github.com/peetzweg/opendisplay/blob/main/linux/packaging/arch/opendisplay-sender/from-checkout.sh){target="_blank" rel="noopener"}，在OpenDisplay的倉庫裡

---
*[Jean-Luc Houédanou](https://houedanou.com)*
