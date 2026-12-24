---
title: "在Linux上用NETUM A401S：Claude讓它開了口"
createdAt: "2026-10-21T16:00:00Z"
image: "/images/articles/pexels-towfiqu-barbhuiya-9755391.webp"
description: "在Linux上用NETUM A401S：我的藍牙熱敏印表機原本只能從一個Android應用列印。Claude破解了它的語言CPCL。現在它能列印了，還帶一個小元件。"
searchIntent: "怎樣從Linux向一台沒有驅動的A4藍牙熱敏印表機（NETUM / Zjiang A401S，ScanPrint應用）列印，AI又怎樣幫忙找出它的協議？"
tags: ["linux", "omarchy", "人工智慧", "氛圍編程", "硬體", "開源", "開發"]
---

幾天前，我的NETUM A401S熱敏印表機在Linux上還是用不了，這時候Ryan Doyle在X上分享了一個有意思的實驗。他把自己那台智慧電視的商品頁發給Claude，只問了一句「你能黑進這玩意兒嗎？」，AI就一步一步帶著他做。他的電視不再有廣告，也不再有強塞的應用，介面更快了，屏保也換成了他自己喜歡的（[TechCrunch](https://techcrunch.com/2026/10/19/people-are-using-ai-to-make-their-smart-tvs-dumb-again/){target="_blank" rel="noopener"}）。

網上說他給自己的電視來了一次「vibe coding」，TechCrunch則說這是讓智慧電視「重新變笨」。我倒覺得他是讓它變聰明了，因為一台只聽主人話的電視，才終於配得上 *smart* 這個詞。

這個點子已經在GitHub上被人接了過去，有[tv-vibehack](https://github.com/Gathin23/tv-vibehack){target="_blank" rel="noopener"}和[dumbtv](https://github.com/humblemuzzu/dumbtv){target="_blank" rel="noopener"}這樣的專案。原理都一樣：Android電視跟我們的手機有同一個除錯工具ADB，Claude就用它把那些亂七八糟的東西關掉（[It's FOSS](https://itsfoss.com/news/debloat-smart-tv/){target="_blank" rel="noopener"}）。

這讓我有了個主意。在[我對2017款MacBook Pro上的Omarchy的評測](/zh-tw/20261013-retournement-de-veste-omarchy-macbook-pro-2017)裡，我最後留下了一台還沒來得及試的印表機。既然Claude能讓電視變聰明，那它說不定也能讓我的印表機在Linux上工作。

我答應過告訴你它到底能不能列印。它能列印。Claude找出了問題所在，並且修好了，額外還送了我一個小元件。

## 一台只肯跟Android合作的NETUM A401S

這台印表機是NETUM賣的**A401S**，一台小巧的行動式A4熱敏印表機，不用墨水，有電池，有藍牙，還有一個叫**ScanPrint**的Android應用。從手機上，一切正常。

從我那台跑Omarchy的2017款MacBook Pro上，什麼反應都沒有。上一篇文章裡，我安慰自己說CUPS列印服務是預裝好的，可你還是得有驅動。而驅動根本不存在，CUPS裡什麼都沒有，文件歸結起來就一句「請下載應用」。

Android電視可以用Google自帶的除錯工具來控制，但我的印表機沒有這種東西，我們得自己找出它用的協議。

## Claude展開調查

我在終端裡打開了Claude Code，自從換到Omarchy以來，我一直把問題丟給它，這次我把這個也交給了它。

### 它會嗶嗶叫，但什麼都不列印

藍牙掃描馬上就找到了它：`A401S-XXXXXX`，帶著「印表機」圖示。問它有哪些服務，它兩種都報了出來：

- 經典的**序列埠配置檔案**（SPP，`0x1101`）；
- 好幾個**低功耗藍牙（Bluetooth Low Energy）** 服務（`18f0`、`fee7`、`ff00`……）。

大多數小型熱敏印表機都懂**ESC/POS**，也就是小票印表機的語言，所以我們從這裡開始。Claude用Python開啟一條藍牙序列埠通道（RFCOMM），什麼都不用安裝，只靠`socket`模組：

```python
s = socket.socket(socket.AF_BLUETOOTH, socket.SOCK_STREAM, socket.BTPROTO_RFCOMM)
s.connect(("28:D4:1E:XX:XX:XX", 1))
```

不用配對，連線就通了。Claude發了一張ESC/POS影像（`GS v 0`），結果……響了兩聲，一行都沒列印出來。換成A4全寬，一樣；加上頁面結束命令，還是一樣。

### 繞道低功耗藍牙

既然序列埠沒有結果，下一條線索就是BLE，因為手機用的說不定就是它。Linux的藍牙協議棧BlueZ總是走經典藍牙去連線，因為這台印表機兩種都支援。不過從3.14版開始，Python可以直接透過低功耗開啟一條ATT通道（[Python文件](https://docs.python.org/3/library/socket.html){target="_blank" rel="noopener"}）：

```python
s = socket.socket(socket.AF_BLUETOOTH, socket.SOCK_SEQPACKET, socket.BTPROTO_L2CAP)
s.bind(("00:00:00:00:00:00", 0, 4, socket.BDADDR_LE_PUBLIC))
s.connect((addr, 0, 4, socket.BDADDR_LE_PUBLIC))
```

這樣我們就能列出它的服務：一條資料通道`ff02`，帶有**基於信用的流量控制**（印表機先報出`01 07`，再報出`02 f4 00`，意思是「可以提前發7個包，每個最多244位元組」），還有一條`ff80`通道，對什麼都回答`ERROR`。後面這條是藍牙模組的AT命令介面，最好別去碰。

這一趟長了見識，但紙上還是什麼都沒有，ESC/POS不行，另一個常見的家族「Luck Jingle」格式也不行。它收了資料，卻從來不回應。

### 正確的線索在應用裡

打破僵局的是應用的名字。我們拿到了ScanPrint的APK（`com.netum.scanprint`），用[jadx](https://github.com/skylot/jadx){target="_blank" rel="noopener"}把它反編譯了。介面是用Flutter寫的，但藍牙部分還是Java。

**1. 這個型號有特殊待遇。**

```java
if (name.startsWith("A401S") || name.startsWith("A403S") || name.startsWith("LT-D80S")) {
    dpi = 300; dotsPerMm = 12;
} else {
    dpi = 203; dotsPerMm = 8;
}
```

這是一台300 dpi的印表機，不是203 dpi。之前發過去的所有寬度都是錯的。

**2. 傳輸走的確實是經典序列埠**（`00001101-…`，SPP）。最早那次嘗試的通道是對的，但內容錯了。

**3. 語言是CPCL**，不是ESC/POS。應用是這樣拼出文本的：

```
! 0 300 300 3480 1
PW 2496
DENSITY 2
MYPHOTOS 0
CG 312 13 0 0 <binary data>
...
FORM
PRINT
```

影像被切成一條一條的：`CG`是原始資料的條帶，`GG`是用**LZO**壓縮過的條帶。頁面以`FORM`和`PRINT`結尾。在這一切之前，還有一條二進位制命令用來設定紙張型別。

而且，這台印表機**用JSON回答**。應用查詢狀態的請求是：

```
1F 57 10 00 30 02 0A 00 00 00 52 45 41 44 5F 49 4E 46 4F 00   ("READ_INFO")
```

回答是：

```json
{"brand":"zjiang","model":"A401S","hardVer":"v1.2","softVer":"1.01",
 "battery":14,"charger":0,"paperType":0,"printerStatus":6}
```

這證實了原廠是Zjiang，也終於解釋了那幾聲嗶嗶，因為根據應用的程式碼，`printerStatus: 6`的意思是**電量低**，而它當時只剩14%。所以，卡住列印的是語言。

## 從Linux列印出的第一頁

格式對了，測試條帶終於打了出來，印表機也確認了：

```json
{"printResult":"success","printMsg":"77"}
```

接著是一整頁A4，用ImageMagick生成的PBM格式。這種黑白格式每個點一個位元（最高位在左邊，1表示黑色），正好就是`CG`要的，不需要任何轉換。

有一個問題，傳送一頁沒有壓縮的內容要**4分鐘**，那是1 MB。應用會用MiniLZO壓縮條帶，而且那個Java類就叫`NativeMiniLZO`。MiniLZO就是LZO1X-1演算法，各大Linux發行版裡的`liblzo2`庫都提供它（[LZO](https://www.oberhumer.com/opensource/lzo/){target="_blank" rel="noopener"}）。幾行`ctypes`就夠了：

```python
lib = ctypes.CDLL(ctypes.util.find_library("lzo2"))
lib.lzo1x_1_compress(src, len(src), dst, ctypes.byref(dst_len), workmem)
```

於是一條測試條帶從幾十KB縮小到了**8 KB，3秒就發完**。

## 額外收穫：一條命令和一個小元件

### `a401s-print`命令

`a401s-print`是一個Python指令碼，不需要安裝任何Python包，靠的都是Linux的標準工具：BlueZ、ImageMagick、Poppler和liblzo2。

```bash
a401s-print --status
#  Imprimante : zjiang A401S (A401S-XXXXXX, 28:D4:1E:XX:XX:XX)
#  État       : prête
#  Batterie   : 31 %

a401s-print rapport.pdf            # all pages
a401s-print -p 2-3 rapport.pdf     # a few pages
a401s-print --photo photo.jpg      # dithering for photos
```

它會自己找到印表機，用`pdftoppm`把PDF轉成300 dpi，縮放到A4寬度，壓縮，傳送，然後等待每一頁的JSON確認。

### Omarchy狀態列裡的小元件

因為Omarchy想怎麼配置都行，所以印表機現在在頂欄裡有了自己的圖示。點一下會開啟一個面板，上面有即時狀態和電量，一個開啟檔案選擇器的按鈕，濃度（淺、普通、深），照片模式，還有進度條。面板只是呼叫`a401s-print --json`，它會在列印的每一步輸出一行事件。

小元件只在**面板開啟的時候**才查詢印表機，因為每次查詢都要建立一次藍牙連線，而每次連線印表機都會嗶一聲。要是每30秒重新整理一次，很快就會讓人受不了。

程式碼（命令、小元件和協議說明）採用MIT許可證。如果你有A403S或者LT-D80S，應用對待它們跟A401S是一樣的，所以應該直接就能用。我很想知道你用下來怎麼樣。

## 我從中記住了什麼

- **那幾聲嗶嗶先是表示連線，然後是表示電量低。** 要是先讀一下印表機的狀態，就能省下時間，但前提是得知道那條命令。
- **BLE是一條錯誤的線索。** 從第一次嘗試起，序列埠就是對的，缺的是正確的語言。
- **應用的名字比多少次瞎猜都管用。** APK一反編譯，整個協議就在大約一百行Java程式碼裡。
- **不懂的東西別碰。** 那條`ff80`通道，也就是藍牙模組AT命令用的那條，本來可以用來給模組改名，也可能把它弄壞。我們在那裡只發過讀取請求，一弄明白它是什麼就不再碰它了。電視那邊，可不是人人都這麼小心，TechCrunch就引用了一個人的話，說他用Claude把自己的Android電視弄成了磚。

## 我的發行版漂流到此為止

發行版漂流者（distro hopper）就是頻繁更換Linux發行版的人，總在尋找那個一上來什麼都能用的版本。我就當過，先是在我的HP Pro x2平板上用Zorin OS，那時我在上面發現了[Ghostwriter](/zh-tw/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux)，然後[又是Zorin，裝在一台MacBook上](/zh-tw/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)，Wi-Fi從來沒有好過，再然後是[抵制之後又不情不願裝上的Omarchy](/zh-tw/20261008-omarchy-dhh-homme-dotfiles)。

我想，我的漂流今天結束了。

Omarchy並不完美，你也讀過我跟妙控滑鼠和外接顯示器較勁的事。但是，發行版漂流者的希望常常是下一個發行版會有合適的驅動，而我的印表機在任何發行版上都沒有驅動，它卻照樣能列印，就從我桌面的狀態列上。當驅動根本不存在的時候，換髮行版去找它沒有意義，你得把它寫出來。

## Linux的力量

對我來說，Linux的力量在於，它是一個從來不會對你說「這個不支援」的系統，這一點遠遠超過平鋪式桌面、主題或者開機時的*Matrix*數字雨，雖然這些我也很在乎。在那裡，藍牙是一個socket，Python用標準模組就能開啟，影像是一個PBM檔案，壓縮是每個發行版都自帶的免費庫。在Linux這邊，一切早就在那裡了，有文件，又開放，我們要做的只是把它們拼起來。

Claude做了調查，Linux提供了工具，什麼都沒有鎖上。Ryan Doyle讓他的電視變聰明了。我的印表機還是隻懂CPCL，但現在Linux可以把CPCL發給它了，用的是一台被廠商拋棄的MacBook，和一台廠商從來沒想過Linux的印表機。

## 資料來源

- Sarah Perez, TechCrunch, ["People are using AI to make their smart TVs dumb again"](https://techcrunch.com/2026/10/19/people-are-using-ai-to-make-their-smart-tvs-dumb-again/){target="_blank" rel="noopener"}, October 19, 2026
- Abhishek Prakash, It's FOSS, ["People Are Using AI to Get Rid of Smart TV Ads and Make Their TVs Faster"](https://itsfoss.com/news/debloat-smart-tv/){target="_blank" rel="noopener"}, October 19, 2026
- Ryan Doyle在X上的[原帖](https://x.com/doooyle/status/2111196679680540724){target="_blank" rel="noopener"}
- GitHub，[tv-vibehack](https://github.com/Gathin23/tv-vibehack){target="_blank" rel="noopener"}和[dumbtv](https://github.com/humblemuzzu/dumbtv){target="_blank" rel="noopener"}
- Python，[socket模組文件](https://docs.python.org/3/library/socket.html){target="_blank" rel="noopener"}
- GitHub，[jadx](https://github.com/skylot/jadx){target="_blank" rel="noopener"}，Android應用反編譯器
- Markus Oberhumer，[LZO和miniLZO](https://www.oberhumer.com/opensource/lzo/){target="_blank" rel="noopener"}

---

*照片：[Towfiqu barbhuiya](https://www.pexels.com/photo/9755391/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，退休的發行版漂流者*
