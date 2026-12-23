---
title: "OpenDisplay：將舊iMac變做Linux螢幕"
createdAt: "2026-10-30T15:00:00Z"
image: "/images/articles/opendisplay-macbook-omarchy-imac.webp"
description: "OpenDisplay免費又開源，可以將部舊iMac變做Linux電腦或者Mac嘅螢幕，行Wi-Fi都得。一步步教你裝，仲講埋畫質會蝕啲咩。"
searchIntent: "點樣用OpenDisplay免費將舊iMac變做Mac或者Linux電腦嘅第二個螢幕？畫質去到幾好？"
tags: ["教學", "蘋果", "macos", "mac", "linux", "omarchy", "開源", "硬件"]
---

OpenDisplay係一個免費嘅開源app，可以將部舊iMac變做Linux電腦嘅螢幕，或者一部新啲嘅Mac嘅第二個螢幕，行Wi-Fi都得。你只需要喺iMac裝個接收端，喺另一部機裝個發送端。不過個畫面係用壓縮影片嘅形式傳過去，所以比起直接插線嘅螢幕，冇咁清，亦都冇咁順，啲數字我寫喺下面。

我用自己部行緊Omarchy嘅2017年MacBook Pro試過，部iMac真係顯示到佢嘅延伸桌面。

![左邊係行緊Omarchy嘅2017年MacBook Pro，終端機入面係od-sender嘅安裝過程同記錄。右邊係iMac，顯示緊MacBook嘅延伸桌面](/images/articles/opendisplay-macbook-omarchy-imac.webp)

## 簡單講吓OpenDisplay

- **免費**：冇月費，唔使開帳戶，唔使買手指。啲code係開放嘅（GPL-3.0授權），就喺[GitHub上面](https://github.com/peetzweg/opendisplay){target="_blank" rel="noopener"}。
- **兩個app**：發送端裝喺出畫面嗰部機，接收端裝喺顯示畫面嘅iMac。
- **一個真正嘅額外螢幕**：部電腦當部iMac係一個螢幕。你可以拖啲視窗過去。
- **Wi-Fi或者線**，兩部Mac之間用（Thunderbolt、Ethernet或者USB-C）。由Linux發送嘅話，淨係可以行網絡。
- **冇伺服器**：兩部機之間直接連線。

OpenDisplay仲支援iPhone、iPad或者Android平板。喺呢度我淨係講iMac。

## 你需要啲咩

| 項目 | 要求 |
| --- | --- |
| 顯示畫面嘅iMac | macOS 12 Monterey或者之後嘅版本，即係2015年年尾或者更新嘅iMac |
| 發送畫面嘅Mac | macOS 14 Sonoma或者之後嘅版本，Intel或者Apple晶片 |
| 發送畫面嘅Linux電腦 | Wayland桌面：Hyprland 0.55或者之後嘅版本（Omarchy），或者近期嘅Sway、KDE Plasma、GNOME。唔支援X11 |
| 連線 | 同一個網絡（Wi-Fi或者路由器），或者兩部Mac之間用一條線 |

有兩個陷阱：

- **2012至2014年嘅iMac唔可以做螢幕**：佢裝唔到macOS Monterey。呢啲機請睇[Sharp，佢用一條Ethernet線將iMac變做Mac嘅第二個螢幕](/zh-hk/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)。
- **舊到裝唔到Sonoma嘅Mac唔可以發送**。例如我部2017年嘅MacBook Pro，最多去到macOS Ventura。不過裝咗[Omarchy](/zh-hk/20261013-retournement-de-veste-omarchy-macbook-pro-2017)之後，佢就可以做發送端：相入面就係呢個組合。所以先有下面Linux嗰種情況。

## 喺iMac裝接收端

兩種情況，呢一步都係一樣。

喺iMac上面，去[GitHub嘅最新版本](https://github.com/peetzweg/opendisplay/releases/latest){target="_blank" rel="noopener"}下載`OpenDisplayReceiver.dmg`。將個app拖去**應用程式**。或者用Homebrew：

```bash
brew install --cask opendisplay-receiver
```

打開**OpenDisplay Receiver**。macOS問你嗰陣，允許佢用**區域網絡**。而家部iMac就等緊連線。

個app有蘋果嘅簽署同公證，所以第一次開唔會有警告，而且佢會自己更新。

## 情況一：iMac做Mac嘅第二個螢幕

1. 喺新啲嗰部Mac裝發送端：`OpenDisplay.dmg`，喺同一個GitHub版面，或者：

   ```bash
   brew install --cask opendisplay
   ```

2. 打開**OpenDisplay**。喺**系統設定 → 私隱與保安**入面，允許**螢幕錄影**同**區域網絡**。冇咗呢兩樣，部iMac會一直黑晒，或者根本唔會出現，亦都冇任何錯誤訊息。
3. 部iMac會喺個app嘅裝置清單度出現。揀佢。
4. 將一個視窗拖去iMac。喺**系統設定 → 顯示器**入面排好啲螢幕。

想用線嘅話，用Thunderbolt線或者Ethernet線駁住兩部Mac。如果兩部Mac都係近期嘅macOS，USB-C**數據**線都得（淨係充電嘅線就唔得）。OpenDisplay會自己轉用條線，就算用緊都得。

## 情況二：iMac做Linux電腦嘅螢幕

Linux嘅發送端叫`od-sender`。佢仲係**測試版**。

**喺Omarchy或者Arch上面**，編譯儲存庫入面自帶嘅套件：

```bash
sudo pacman -S --needed base-devel git
git clone https://github.com/peetzweg/opendisplay
cd opendisplay/linux/packaging/arch/opendisplay-sender
./from-checkout.sh -si
```

官方文件寫嘅係`makepkg -si`。2026年10月30號，喺我部機上面，呢個指令失敗咗，錯誤係`cd: opendisplay-1.25.0/linux: No such file or directory`。同一個資料夾入面嘅`from-checkout.sh`指令碼會編譯儲存庫嘅現行版本（我嗰陣係1.30.1），佢行得通。

佢仲會裝埋啲編譯工具（Rust、clang，喺Intel或者AMD電腦仲有nasm）。所以佢會問你攞密碼。編譯要幾分鐘，細機會耐啲。

**喺其他發行版上面**（Ubuntu 24.04、Debian 13、Fedora 39或者更新），去[發佈版面](https://github.com/peetzweg/opendisplay/releases/latest){target="_blank" rel="noopener"}攞現成嘅壓縮檔，然後：

```bash
tar xf od-sender-$(uname -m)-unknown-linux-gnu.tar.gz && cd od-sender-$(uname -m)-unknown-linux-gnu
./install.sh
```

跟住，喺iMac開住接收端，再行：

```bash
od-sender doctor          # checks that your desktop is supported
od-sender list            # lists the screens found on the network
od-sender run --to iMac   # extends the desktop onto the iMac
```

`--to`後面打`list`顯示嗰個名嘅其中一部分。喺Omarchy上面，撳**Super + Shift + →**，就可以將視窗送去iMac。撳**Ctrl + C**會停晒所有嘢，並且移除個虛擬螢幕。

## 畫質會蝕啲咩

發送端會錄低一個虛擬螢幕，壓縮成影片再傳出去，然後iMac解碼段影片再顯示出嚟，每一步都會令畫質差少少，或者加多少少延遲。

**1. 個畫面壓縮得好犀利**。兩部Mac之間，串流最多用18 Mb/s。一個每秒30格嘅5K原始畫面大約需要10 Gb/s。所以個畫面壓縮咗幾百倍。唔郁嘅文字，效果幾好。畫面郁嗰陣，啲細節會唔見咗一陣。

**2. 顏色會少咗細節**。顏色用四分之一嘅解像度傳送（4:2:0格式）。白底黑字仲係好清。有顏色嘅文字，例如code editor入面嘅語法上色，邊位會有少少矇。

**3. 喺5K iMac上面，清同順要二揀一**。以下係開發者自己量度嘅數字，由M5 Pro嘅MacBook Pro去2017年嘅5K iMac，用線駁：

| iMac設定 | 發送端畫質 | 桌面 | 每秒格數 | 延遲 |
| --- | --- | --- | --- | --- |
| 預設 | Best | 2560 × 1440 | 大約30 | 大約30毫秒 |
| 預設 | Fast | 2560 × 1440 | 大約58 | 大約12毫秒 |
| 1600 × 900 | Best | 1600 × 900 | 大約55 | 大約15毫秒 |

所以喺最清嘅設定下，5K iMac每秒顯示30格。睇嘢同寫嘢冇問題，睇片就差啲。想接近每秒60格，你就要接受個畫面冇咁清（**Fast**），或者桌面細啲。晶片舊啲，成績就低啲：M1 Pro喺5K會跌到每秒大約23格。

**4. Intel嘅Mac會限制解像度**。HEVC係清啲嘅格式，要發送嗰部Mac有蘋果晶片，而部iMac又解碼到HEVC（2017年之後嘅大部分Mac），先會用佢。唔係嘅話就用H.264，上限係4096 × 2304像素。喺5K iMac上面，桌面就會由2560 × 1440跌到2048 × 1152點。反而非Retina嘅1920 × 1080 iMac，畫面係一粒像素對一粒像素，每秒60格。

**5. 由Linux發送，慢啲又食力啲**。Linux發送端唔會用顯示卡：所有嘢都係處理器做。佢亦都冇HEVC。去5K iMac，預咗有55至70毫秒延遲，而去iPhone大約係20毫秒，個處理器仲會好忙。喺Hyprland上面，個游標係畫咗落段影片度，所以佢跟住滑鼠郁會遲少少。而且Linux版官方淨係喺Apple晶片Mac嘅Omarchy（Asahi Linux）測試過。喺Intel或者AMD電腦上面，照開發者講，佢「應該行得」。喺我部2017年嘅MacBook Pro，即係一部Intel Mac，佢行得。

喺嗰部MacBook上面，`od-sender`嘅記錄（張相睇到）顯示，編碼一格大約要24毫秒，由擷取到傳出去大約60至100毫秒。除此之外，仲要加埋網絡同iMac顯示嘅時間。螢幕上面冇嘢郁嗰陣，發送端差唔多乜都唔傳，每秒唔夠一格。

部機唔係好強嘅話，降低每秒格數：

```bash
od-sender run --to iMac --max-fps 30
```

將iMac嘅解像度較低啲，都可以減輕負擔。

**6. Wi-Fi會窒吓窒吓**。兩部Mac之間，最好用線。行Wi-Fi嘅話，喺發送嗰部Mac將AirDrop較做**只限聯絡人**或者**No One**（唔接收）。如果較做**所有人**，部Mac嘅Wi-Fi每秒會停兩次去搵裝置，每次大約75毫秒，而個畫面每次都會跳一跳。

**仲爭啲咩**：

- iMac嘅喇叭冇聲；
- iMac嘅鍵盤同滑鼠控制唔到另一部機（已經喺計劃入面）；
- 由Linux發送，串流係冇加密嘅：淨係好喺你信得過嘅網絡用。亦都冇鏡像模式；
- 喺Mac嗰邊，OpenDisplay靠蘋果一個冇公開文件嘅功能：macOS一更新，隨時會令佢壞咗；
- 發送嗰部Mac嘅選單列會出現一粒紫色嘅點。呢個係正常嘅：macOS話緊你知個螢幕錄緊影；
- 部iMac始終係一部開住嘅電腦：佢食電多過一個普通螢幕。

## 揀邊個設定

- **睇嘢、寫嘢、寫code**：用返預設（發送端用**Best**，iMac用預設解像度）。
- **又清又順**：喺iMac嘅**系統設定 → 顯示器**入面，向「較大文字」嗰邊較一至兩格。
- **影片同動畫**：喺發送端揀**Fast**。

## OpenDisplay定Sharp？

我已經寫過[Sharp，佢用一條線將舊iMac變做第二個螢幕](/zh-hk/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)：佢做嘅係同一樣嘢，但係淨係可以喺兩部Mac之間用。

- **Sharp**傳唔郁嘅文字係無損嘅，所以極之清。佢傳到聲。佢支援2012年年尾之後嘅iMac，發送嗰部Mac用macOS 12.3都得。但係佢要有條線，而且淨係可以喺兩部Mac之間用。
- **OpenDisplay**行到Wi-Fi，可以用Linux電腦做發送端，仲支援iPhone同iPad。但係所有嘢都要經影片壓縮，亦都冇聲。

兩部Mac用線駁，睇嘢同寫code，Sharp啲字清啲。如果係Linux電腦，或者要行Wi-Fi，兩個入面淨係得OpenDisplay用到。

如果你想救返嘅係部電腦本身，仲有另一個方法：[將macOS裝喺外置SSD度](/zh-hk/20261014-installer-macos-ssd-externe-imac-2017)，唔使拆開部iMac。

**資料來源：**

- [OpenDisplay官方網站](https://opendisplay.app/){target="_blank" rel="noopener"}
- [OpenDisplay喺GitHub嘅README](https://github.com/peetzweg/opendisplay){target="_blank" rel="noopener"}：常見問題、量度數據同比較
- [安裝Linux發送端](https://opendisplay.app/docs/linux/install/){target="_blank" rel="noopener"}，官方文件
- [Linux發送端嘅README](https://github.com/peetzweg/opendisplay/blob/main/linux/README.md){target="_blank" rel="noopener"}：支援嘅桌面同已知問題
- [from-checkout.sh指令碼](https://github.com/peetzweg/opendisplay/blob/main/linux/packaging/arch/opendisplay-sender/from-checkout.sh){target="_blank" rel="noopener"}，喺OpenDisplay嘅儲存庫入面

---
*[Jean-Luc Houédanou](https://houedanou.com)*
