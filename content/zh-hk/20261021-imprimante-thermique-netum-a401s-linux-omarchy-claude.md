---
title: "喺Linux用NETUM A401S：Claude令佢肯開口"
createdAt: "2026-10-21T16:00:00Z"
image: "/images/articles/pexels-towfiqu-barbhuiya-9755391.webp"
description: "喺Linux用NETUM A401S：我部藍牙感熱打印機本來淨係可以用一個Android應用程式打印。Claude拆解咗佢嘅語言CPCL。而家佢印到嘢，仲有埋小工具。"
searchIntent: "點樣由Linux打印去一部冇驅動程式嘅A4藍牙感熱打印機（NETUM / Zjiang A401S，ScanPrint應用程式），AI又點樣幫手搵返佢嘅協定？"
tags: ["linux", "omarchy", "人工智能", "vibe coding", "硬件", "開源", "開發"]
---

幾日前，我部NETUM A401S感熱打印機喺Linux仲係用唔到，嗰陣Ryan Doyle喺X分享咗個好得意嘅實驗。佢將自己部智能電視嘅產品頁send咗畀Claude，淨係問咗一句「你hack唔hack到佢？」，AI就一步一步帶住佢做。佢部電視冇晒廣告，冇晒夾硬塞入嚟嘅應用程式，介面快咗，螢幕保護程式都換咗做佢自己鍾意嘅（[TechCrunch](https://techcrunch.com/2026/10/19/people-are-using-ai-to-make-their-smart-tvs-dumb-again/){target="_blank" rel="noopener"}）。

網上話佢「vibe code」咗自己部電視，TechCrunch就話呢個係令智能電視「變返蠢」。我反而覺得佢令部電視聰明咗，因為一部淨係聽主人話嘅電視，先至終於襯得起 *smart* 呢個字。

呢個諗法已經有人喺GitHub接咗手，有[tv-vibehack](https://github.com/Gathin23/tv-vibehack){target="_blank" rel="noopener"}同[dumbtv](https://github.com/humblemuzzu/dumbtv){target="_blank" rel="noopener"}呢類項目。原理都係一樣：Android電視同我哋啲手機有同一個除錯工具ADB，Claude就用佢熄晒嗰啲雜嘢（[It's FOSS](https://itsfoss.com/news/debloat-smart-tv/){target="_blank" rel="noopener"}）。

呢件事畀咗我一個諗頭。喺[我對2017年MacBook Pro上面嘅Omarchy嘅評測](/zh-hk/20261013-retournement-de-veste-omarchy-macbook-pro-2017)入面，我最後留低咗一部未有時間試嘅打印機。既然Claude可以令電視變聰明，咁佢可能都可以令我部打印機喺Linux做到嘢。

我應承過話畀你聽佢印唔印到嘢。佢印到。Claude搵到問題喺邊，仲整返好佢，額外仲送咗個小工具畀我。

## 一部淨係肯同Android合作嘅NETUM A401S

呢部打印機係NETUM賣嘅**A401S**，一部細細部嘅便攜式A4感熱打印機，唔使墨水，有電池，有藍牙，仲有一個叫**ScanPrint**嘅Android應用程式。用手機嘅話，一切正常。

用我部行緊Omarchy嘅2017年MacBook Pro，乜反應都冇。上一篇文章入面，我安慰自己話CUPS打印服務係預先裝好嘅，但係你始終要有驅動程式。而驅動程式根本唔存在，CUPS入面乜都冇，啲文件講嚟講去得一句「請下載應用程式」。

Android電視可以用Google自己整落去嘅除錯工具嚟控制，但係我部打印機冇呢樣嘢，我哋要自己搵出佢用嘅協定。

## Claude開始調查

我喺終端機開咗Claude Code，自從轉用Omarchy之後，我一直都將問題掟畀佢，今次我將呢個都交埋畀佢。

### 佢識嗶嗶聲，但係乜都唔印

藍牙掃描即刻搵到佢：`A401S-XXXXXX`，有個「打印機」圖示。問佢有啲咩服務，佢兩種都報咗出嚟：

- 傳統嘅**序列埠設定檔**（SPP，`0x1101`）；
- 幾個**低功耗藍牙（Bluetooth Low Energy）** 服務（`18f0`、`fee7`、`ff00`……）。

大部分細部嘅感熱打印機都識**ESC/POS**，即係收據打印機嘅語言，所以我哋由呢度開始。Claude用Python打開一條藍牙序列通道（RFCOMM），乜都唔使裝，淨係靠`socket`模組：

```python
s = socket.socket(socket.AF_BLUETOOTH, socket.SOCK_STREAM, socket.BTPROTO_RFCOMM)
s.connect(("28:D4:1E:XX:XX:XX", 1))
```

唔使配對，就連到線。Claude send咗張ESC/POS圖像（`GS v 0`），結果……嗶咗兩聲，一行都冇印到出嚟。轉做A4全闊，一樣；加埋頁尾指令，都係一樣。

### 兜咗個圈去低功耗藍牙

既然序列埠冇結果，下一條線索就係BLE，因為部手機用嘅可能就係佢。Linux嘅藍牙堆疊BlueZ成日都係行傳統藍牙去連線，因為呢部打印機兩種都支援。不過由3.14版開始，Python可以直接經低功耗打開一條ATT通道（[Python文件](https://docs.python.org/3/library/socket.html){target="_blank" rel="noopener"}）：

```python
s = socket.socket(socket.AF_BLUETOOTH, socket.SOCK_SEQPACKET, socket.BTPROTO_L2CAP)
s.bind(("00:00:00:00:00:00", 0, 4, socket.BDADDR_LE_PUBLIC))
s.connect((addr, 0, 4, socket.BDADDR_LE_PUBLIC))
```

咁樣我哋就列到佢啲服務出嚟：一條資料通道`ff02`，有**以額度為本嘅流量控制**（打印機先報`01 07`，再報`02 f4 00`，意思係「可以預先發7個封包，每個最多244位元組」），仲有一條`ff80`通道，問佢乜都答`ERROR`。後面呢條係藍牙模組嘅AT指令介面，最好唔好掂佢。

呢一轉學到嘢，但係張紙上面仲係乜都冇，ESC/POS唔得，另一個常見嘅家族「Luck Jingle」格式都唔得。佢收咗啲資料，但係從來都唔應。

### 啱嘅線索喺應用程式入面

打破僵局嘅係個應用程式嘅名。我哋攞到ScanPrint嘅APK（`com.netum.scanprint`），用[jadx](https://github.com/skylot/jadx){target="_blank" rel="noopener"}反編譯咗佢。介面係用Flutter寫嘅，但係藍牙嗰part仲係Java。

**1. 呢個型號有特別待遇。**

```java
if (name.startsWith("A401S") || name.startsWith("A403S") || name.startsWith("LT-D80S")) {
    dpi = 300; dotsPerMm = 12;
} else {
    dpi = 203; dotsPerMm = 8;
}
```

呢部係300 dpi嘅打印機，唔係203 dpi。之前send過去嘅所有闊度都係錯嘅。

**2. 傳輸真係行傳統序列埠**（`00001101-…`，SPP）。最早嗰次嘗試條通道係啱嘅，但係內容錯咗。

**3. 語言係CPCL**，唔係ESC/POS。個應用程式係咁樣砌啲文字嘅：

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

張圖像切成一條條：`CG`係原始資料嘅橫帶，`GG`係用**LZO**壓縮過嘅橫帶。每頁以`FORM`同`PRINT`收尾。喺呢一切之前，仲有一條二進制指令用嚟設定紙張類型。

仲有，部打印機**用JSON回答**。應用程式查詢狀態嘅要求係：

```
1F 57 10 00 30 02 0A 00 00 00 52 45 41 44 5F 49 4E 46 4F 00   ("READ_INFO")
```

而個答案係：

```json
{"brand":"zjiang","model":"A401S","hardVer":"v1.2","softVer":"1.01",
 "battery":14,"charger":0,"paperType":0,"printerStatus":6}
```

呢個證實咗原廠係Zjiang，亦都終於解釋到嗰幾下嗶聲，因為根據應用程式嘅代碼，`printerStatus: 6`嘅意思係**電量低**，而嗰陣佢得返14%。所以，卡住打印嘅係語言。

## 由Linux印出嚟嘅第一頁

格式啱咗，條測試橫帶終於印咗出嚟，打印機都確認咗：

```json
{"printResult":"success","printMsg":"77"}
```

跟住係成頁A4，用ImageMagick生成嘅PBM格式。呢種黑白格式每點一個bit（最高位喺左邊，1代表黑色），啱啱就係`CG`想要嘅，唔使任何轉換。

有個問題，send一頁冇壓縮嘅內容要**4分鐘**，嗰度有1 MB。應用程式會用MiniLZO壓縮啲橫帶，而且個Java類別真係叫做`NativeMiniLZO`。MiniLZO就係LZO1X-1演算法，各大Linux發行版嘅`liblzo2`程式庫都有提供（[LZO](https://www.oberhumer.com/opensource/lzo/){target="_blank" rel="noopener"}）。幾行`ctypes`就夠：

```python
lib = ctypes.CDLL(ctypes.util.find_library("lzo2"))
lib.lzo1x_1_compress(src, len(src), dst, ctypes.byref(dst_len), workmem)
```

咁一條測試橫帶就由幾十KB縮到**8 KB，3秒就send完**。

## 額外收穫：一條指令同一個小工具

### `a401s-print`指令

`a401s-print`係一個Python腳本，唔使裝任何Python套件，靠嘅都係Linux嘅標準工具：BlueZ、ImageMagick、Poppler同liblzo2。

```bash
a401s-print --status
#  Imprimante : zjiang A401S (A401S-XXXXXX, 28:D4:1E:XX:XX:XX)
#  État       : prête
#  Batterie   : 31 %

a401s-print rapport.pdf            # all pages
a401s-print -p 2-3 rapport.pdf     # a few pages
a401s-print --photo photo.jpg      # dithering for photos
```

佢會自己搵到打印機，用`pdftoppm`將PDF轉做300 dpi，縮放到A4闊度，壓縮，send出去，跟住等每一頁嘅JSON確認。

### Omarchy狀態列入面嘅小工具

因為Omarchy想點設定都得，所以部打印機而家喺頂欄有自己嘅圖示。撳一下會打開一個面板，有即時狀態同電量，一個開檔案選擇器嘅掣，濃淡（淺、普通、深），相片模式，仲有進度列。個面板淨係呼叫`a401s-print --json`，佢會喺打印嘅每一步輸出一行事件。

個小工具淨係喺**面板打開嗰陣**先至查詢打印機，因為每次查詢都要開一次藍牙連線，而每次連線打印機都會嗶一聲。如果每30秒更新一次，好快就會令人頂唔順。

啲代碼（指令、小工具同協定說明）用MIT授權條款。如果你有A403S或者LT-D80S，應用程式對佢哋同A401S一樣，所以應該直接就用得。我好想知你用成點。

## 我記住咗啲咩

- **嗰幾下嗶聲先係代表連線，之後係代表電量低。** 如果一早讀咗打印機嘅狀態，就慳到時間，不過首先要知道嗰條指令。
- **BLE係一條錯嘅線索。** 由第一次嘗試開始，序列埠就係啱嘅，爭嘅係啱嘅語言。
- **應用程式個名好用過幾多次盲估。** APK一反編譯，成個協定就喺大約一百行Java入面。
- **唔明嘅嘢唔好掂。** 嗰條`ff80`通道，即係藍牙模組AT指令用嗰條，本來可以用嚟幫個模組改名，或者整壞佢。我哋喺嗰度淨係send過讀取要求，一明白佢係咩就冇再掂佢。電視嗰邊，唔係個個都咁小心，TechCrunch就引述咗一個人話，佢用Claude將自己部Android電視變咗磚。

## 我嘅發行版流浪到此為止

發行版流浪者（distro hopper）即係成日轉Linux發行版嘅人，永遠搵緊嗰個一裝就乜都用得嘅版本。我就做過，最初係喺我部HP Pro x2平板用Zorin OS，嗰陣我喺上面發現咗[Ghostwriter](/zh-hk/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux)，跟住[又係Zorin，裝喺一部MacBook](/zh-hk/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)，Wi-Fi從來都未得過，之後就係[杯葛完又唔情唔願咁裝嘅Omarchy](/zh-hk/20261008-omarchy-dhh-homme-dotfiles)。

我諗，我嘅流浪今日完結喇。

Omarchy唔係完美，你都睇過我同Magic Mouse同外置螢幕搏鬥嘅經過。但係，發行版流浪者嘅希望好多時都係下一個發行版會有啱嘅驅動程式，而我部打印機喺任何發行版都冇驅動程式，佢照樣印到嘢，就喺我桌面嘅狀態列度。當驅動程式根本唔存在，轉發行版去搵佢係冇意思嘅，你要自己寫佢出嚟。

## Linux嘅力量

對我嚟講，Linux嘅力量在於，佢係一個從來唔會同你講「呢樣嘢唔支援」嘅系統，呢點遠遠重要過平鋪式桌面、主題或者開機嗰陣嘅*Matrix*數碼雨，雖然呢啲我都好在乎。喺嗰度，藍牙係一個socket，Python用標準模組就打開到，圖像係一個PBM檔案，壓縮係每個發行版都有跟嘅免費程式庫。喺Linux呢邊，乜都一早喺晒度，有文件，又開放，我哋要做嘅淨係將佢哋砌埋一齊。

Claude做咗調查，Linux提供咗工具，乜都冇鎖住。Ryan Doyle令佢部電視聰明咗。我部打印機仲係淨係識CPCL，但係而家Linux可以send CPCL畀佢，用嘅係一部畀廠商拋棄咗嘅MacBook，同一部廠商從來冇諗過Linux嘅打印機。

## 資料來源

- Sarah Perez, TechCrunch, ["People are using AI to make their smart TVs dumb again"](https://techcrunch.com/2026/10/19/people-are-using-ai-to-make-their-smart-tvs-dumb-again/){target="_blank" rel="noopener"}, October 19, 2026
- Abhishek Prakash, It's FOSS, ["People Are Using AI to Get Rid of Smart TV Ads and Make Their TVs Faster"](https://itsfoss.com/news/debloat-smart-tv/){target="_blank" rel="noopener"}, October 19, 2026
- Ryan Doyle喺X嘅[原帖](https://x.com/doooyle/status/2111196679680540724){target="_blank" rel="noopener"}
- GitHub，[tv-vibehack](https://github.com/Gathin23/tv-vibehack){target="_blank" rel="noopener"}同[dumbtv](https://github.com/humblemuzzu/dumbtv){target="_blank" rel="noopener"}
- Python，[socket模組文件](https://docs.python.org/3/library/socket.html){target="_blank" rel="noopener"}
- GitHub，[jadx](https://github.com/skylot/jadx){target="_blank" rel="noopener"}，Android應用程式反編譯器
- Markus Oberhumer，[LZO同miniLZO](https://www.oberhumer.com/opensource/lzo/){target="_blank" rel="noopener"}

---

*相片：[Towfiqu barbhuiya](https://www.pexels.com/photo/9755391/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，退咗休嘅發行版流浪者*
