---
title: "ArtCraft：有人用氛圍編程做出了整套Adobe"
createdAt: "2026-10-09T18:00:00Z"
image: "/images/articles/artcraft-photocraft.webp"
description: "ArtCraft是用Claude做出來的開源版Adobe套件，用Rust重寫了Photoshop、Lightroom和Premiere，支援Windows、Mac和Linux。哪些能用，哪些還不行。"
searchIntent: "ArtCraft（PhotoCraft、LightCraft、FilmCraft）這套用AI做出來的開源Adobe克隆軟體是什麼？能代替Photoshop或Lightroom嗎？"
tags: ["觀點", "科技", "人工智慧", "開源", "自由軟體", "氛圍編程", "linux"]
---

4月，我寫過，氛圍編程（vibe coding）就是程式碼界的Bronny James。六個月以後，有人用氛圍編程做出了整套Adobe，而且開源，它叫ArtCraft。

而且這不是畫圖軟體的克隆，也不是又一個待辦清單，而是Photoshop、Lightroom、Premiere、Illustrator、After Effects、InDesign和Acrobat，七個全有。

我是在FUTC的一個影片裡看到它的，他是攝影類YouTuber，同時也是開發者。標題一點也不含蓄：[「Somebody Vibe Coded EVERY SINGLE ADOBE App」](https://www.youtube.com/watch?v=eFB79TYI-Vw){target="_blank" rel="noopener"}（有人用氛圍編程做出了Adobe的每一個應用）。這個週末，我就來試試ArtCraft。

## ArtCraft是什麼？

ArtCraft是一系列免費、開源的Adobe軟體替代品，用Rust從零寫成，重現了Adobe的介面和工具。第一批倉庫於2026年9月30日在GitHub上線，採用MIT或Apache-2.0許可證。七個應用都宣佈支援macOS、Windows和Linux。

ArtCraft由亞特蘭大的開發者Brandon Thomas建立。它最初是一個用AI生成圖片和影片的開源工作室。做這些新應用時，Brandon Thomas用的是Anthropic的模型Claude Opus 5.5。這在GitHub的歷史記錄裡就看得出來：提交裡帶著一行「Co-Authored-By: Claude Opus 5.5」。

| 應用 | 替代 | 2026年10月9日的狀態 |
|---|---|---|
| PhotoCraft | Photoshop | 早期alpha |
| LightCraft | Lightroom | 開發中 |
| FilmCraft | Premiere Pro | 開發中 |
| VectorCraft | Illustrator | 開發中 |
| EffectCraft | After Effects | 開發中 |
| DesignCraft | InDesign | 開發中 |
| PdfCraft | Acrobat | 早期alpha |

最瘋狂的是時間線。PhotoCraft、LightCraft、FilmCraft、VectorCraft和PdfCraft的倉庫都是9月30日建立的。PhotoCraft的第一次提交標題就叫「one-shot」（一次成型）。截至2026年10月9日，這個應用已經到了0.5.0版本，在GitHub上有將近34 000顆星。

LightCraft的路線圖給出了數字：四到六個AI智慧體並行工作，用大約25個有效工時完成了應用的前十四個里程碑。同一份檔案也說得很清楚，按工作量算，LightCraft離一個完整的Lightroom只走了20%到35%。

而且不止Adobe。10月7日，[同一個團隊](https://github.com/storytold){target="_blank" rel="noopener"}又開了對應Word（WordCraft）、Excel（GridCraft）、PowerPoint（DeckCraft）、Pro Tools（SoundCraft）的倉庫，還有一個AutoCAD風格的製圖應用（CADCraft）。

## 這算氛圍編程嗎？

我得說實話，畢竟我用了整整一篇文章來[批評氛圍編程者](/zh-tw/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)。

Brandon Thomas不是Bronny James。據Gizmodo報道，他在Reddit的公告裡介紹自己是一個入行十五年的老手，不是隨便玩玩的氛圍編程者。他的GitHub資料寫明瞭他的專長，Rust。他知道自己在讓機器做什麼，也看得懂機器交回來的東西。

我4月說的就是這個，AI會把本來就有能力的人的能力放大。對懂行的人來說，Claude等於給了他一支永遠不會累的助手團隊。

影片標題說的是「vibe coded」，可我更願意說，這是一個有經驗的開發者加上好幾個AI智慧體，而對Adobe來說，這要令人擔心得多。

## FUTC的影片展示了什麼

FUTC解釋說，他們關注這些替代品，是因為Adobe的價格、使用條款和AI政策。影片測試了三個應用：

- **PhotoCraft**，相當於Photoshop：圖層、蒙版、曲線、開啟PSD檔案、硬體加速。能用。
- **LightCraft**，相當於Lightroom：匯入RAW檔案和Lightroom預設。為了保持流暢，預覽停留在低解析度，但標準預設能正常匯入。
- **FilmCraft**，相當於Premiere：5K 10-bit素材和H.265檔案。有時會卡頓，拍影片的時候還缺少波紋刪除之類的功能，但硬體加速編碼能用。

總之，這是個alpha版，還很粗糙，但對一個幾天內拼出來的專案來說，能力強得讓人吃驚。VectorCraft、DesignCraft和EffectCraft還有待測試。

## Windows、Mac和Linux上都有

讓我高興的是，ArtCraft在三個系統上都能跑。

PhotoCraft在macOS上提供同時支援Apple晶片和Intel的通用版本，由蘋果簽名並公證，在Windows上有x64、ARM，甚至還有32位版本，在Linux上有AppImage、.deb、.rpm或Flatpak。還有一個FreeBSD版本，而且根據ArtCraft網站，七個應用裡有六個能在瀏覽器裡執行。

Adobe從來沒有為Linux推出過Photoshop或Lightroom。而我很喜歡的Affinity，至今也沒有官方Linux版，只能靠[基於Wine的變通辦法](https://www.omgubuntu.co.uk/2026/01/run-affinity-linux-ubuntu-appimage){target="_blank" rel="noopener"}。

我[在Mac和Linux之間來回切換](/zh-tw/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)，毫無負擔，最近還借用我侄女的ChromeOS電腦。這是第一次有一套模仿Adobe的軟體，從Photoshop到Lightroom，能跟著我到處走。在ChromeOS上，我會用Linux環境和.deb包，因為網頁版是一個要自己託管的壓縮包。

在阿必尚，有平面設計師因為Windows卡得要命，救回一台舊PC，裝上了Ubuntu，他們本來就有GIMP、Krita或Darktable。很快他們也許就能用上在Photoshop裡學會的工具和快捷鍵，而且是原生的，沒有用外幣扣費的訂閱，也不用破解版。Brandon Thomas在Hacker News上也是這麼說的：他受夠了GIMP、Krita和Inkscape就是Linux和開源所能拿出的最好的東西。

## LightCraft和我的舊Ricoh Theta預設

我從Affinity的第一個版本就開始用它。第1版我付了錢，第2版也付了，[Affinity變成免費](/zh-tw/20251031-affinity-est-gratuit)的時候，我為它叫好。但我一直有一個遺憾，當時我也寫了：我始終沒找到一個相當於Lightroom的軟體來處理我的Ricoh Theta照片，Darktable不行，Affinity Photo也不行。

所以我有一批舊的Lightroom預設躺在資料夾裡用不上，是專門為Theta的360度照片調的。

好訊息是，LightCraft可以匯入它們，這寫在[專案的文件](https://github.com/storytold/lightcraft/blob/main/docs/xmp-interop.md){target="_blank" rel="noopener"}裡。它能讀取XMP預設、Lightroom更早的.lrtemplate格式、整個資料夾，甚至.zip壓縮包。它還能讀取Theta Z1的RAW格式DNG，用的是檔案裡內嵌的顏色矩陣。

有兩點要注意，專案自己也指出來了：

- 有些設定帶不過來，比如相機配置檔案或者「Looks」。應用會在匯入時把它們列出來，而不是悄悄丟掉；
- 對Lightroom 4之前的預設（2010處理版本），設定會用今天的滑塊來近似。

還有第三點，是Theta特有的，週末之前最好記住。Z1的DNG裡並排放著兩張魚眼影像，還沒有拼接。在Lightroom Classic裡，是[Ricoh的THETA Stitcher外掛](https://thetaz1.com/en/creativity/){target="_blank" rel="noopener"}來拼接它們，而LightCraft不支援外掛。所以我得在LightCraft裡沖洗，匯出成TIFF，然後想辦法在沒有外掛的情況下拼接。

我這個週末的計劃：

1. 把我的預設資料夾匯入LightCraft；
2. 應用到幾張Theta的DNG上；
3. 和這些預設在Lightroom裡的效果做比較；
4. 匯出成TIFF，不用外掛把照片拼接起來，然後檢查它是否還能被識別為360度照片。

Affinity這邊還有一個驚喜，PhotoCraft能以只讀方式開啟Affinity檔案（.afphoto、.afdesign、.afpub）。它還渲染不了的效果和調整，會列在一條警告裡。這個我也會測試，用副本來測。

## ArtCraft能代替Photoshop嗎？

ArtCraft還不能代替Photoshop，專案自己也承認，我不打算[向你兜售美夢](/zh-tw/20260908-philippe-simo-vendeur-de-reves)。

- PhotoCraft在文件裡就說了：對日常的專業工作來說，它還不能代替Photoshop。它缺少生成式AI、大約二十個工具、更深入的文字排版，以及外掛相容性。
- Brandon Thomas在Hacker News上承認：他的應用還遠遠沒有準備好。他預計接近Adobe的水準需要「幾個月，而不是幾年」。
- LightCraft給自己打的分是，日常代替Lightroom所需的東西，它有60%到70%。在Hacker News上，一位攝影師覺得它的RAW渲染效果離Adobe還很遠。
- Gizmodo測試了PhotoCraft：自由變換的表現很不穩定。
- ArtCraft把自己的工作稱為「淨室」（clean-room）重新實現：沒有一行Adobe的程式碼，全部根據公開規範和觀察到的軟體行為寫成。Adobe的法務部門會怎麼看，我們走著瞧。

所以我們用檔案的副本來測試，客戶拍攝的唯一一份原片，要好好收著。

## SaaSpocalypse是真的

2026年2月初，Anthropic剛為辦公工具Claude Cowork推出的職業專用外掛，讓市場陷入恐慌。投資者拋售軟體股。[Fortune](https://fortune.com/2026/02/06/anthropic-claude-opus-4-6-stock-selloff-new-upgrade/){target="_blank" rel="noopener"}形容這是一場兆美元的拋售，[Bloomberg](https://www.bloomberg.com/news/articles/2026-02-04/what-s-behind-the-saaspocalypse-plunge-in-software-stocks){target="_blank" rel="noopener"}則引用了交易大廳裡流傳的外號：「SaaSpocalypse」（SaaS末日）。

6月，私募股權公司Thoma Bravo告訴[CNBC](https://www.cnbc.com/2026/06/09/orlando-bravo-saaspocalypse-over-ai-software.html){target="_blank" rel="noopener"}，SaaSpocalypse已經結束了。我不同意。

2月，市場害怕的是AI會做員工的工作，所以Adobe和其他公司會賣出更少的席位。而10月的ArtCraft表明，AI可以把軟體本身重新做出來。過去保護Adobe的，是一個觀念，也就是沒有人付得起重寫Photoshop的代價，而這層保護正在迅速消失。

當然，Adobe還有它的籌碼：檔案格式、大家的習慣、外掛、Firefly，還有那些整條流程都建在它上面的工作室。但是當一個免費的alpha版能在Linux上開啟你的PSD，每月的訂閱就更難說得過去了，特別是Adobe在3月剛同意支付[1.5億美元和解](https://www.justice.gov/opa/pr/adobe-agrees-150-million-settlement-and-injunction-resolve-alleged-violations-restore-online){target="_blank" rel="noopener"}，了結美國司法部的起訴，司法部指控它隱瞞提前終止費用，還讓訂閱很難取消。[2024年我就寫過這起起訴](/zh-tw/20241212-cher-gens-dadobe)。

就像Wu-Tang說的，[C.R.E.A.M.](/zh-tw/20260907-bill-gates-ia-hypocrisie-meta-cash-rules-everything)，*Cash Rules Everything Around Me*（錢主宰我身邊的一切）。在Adobe，長期以來是*Cloud Rules Everything Around Me*（雲主宰我身邊的一切），我不知道還能持續多久。

## 週末以後見

這個週末，我會裝上PhotoCraft和LightCraft，先在Mac上，再在Linux上。我會回來彙報。如果我的舊Theta預設能用，那就值得單獨寫一篇。

2月初，給Claude用的外掛讓軟體股暴跌，10月初，Claude寫出了ArtCraft。Anthropic不需要和Adobe競爭，它只要把工具賣給那些跟Adobe競爭的人就行。

## 資料來源

- FUTC, ["Somebody Vibe Coded EVERY SINGLE ADOBE App"](https://www.youtube.com/watch?v=eFB79TYI-Vw){target="_blank" rel="noopener"}, YouTube
- ArtCraft, [Crafting Apps](https://getartcraft.com/apps){target="_blank" rel="noopener"}, 應用列表和狀態
- GitHub, [storytold組織](https://github.com/storytold){target="_blank" rel="noopener"}以及[PhotoCraft](https://github.com/storytold/photocraft){target="_blank" rel="noopener"}、[LightCraft](https://github.com/storytold/lightcraft){target="_blank" rel="noopener"}和[FilmCraft](https://github.com/storytold/filmcraft){target="_blank" rel="noopener"}的倉庫，2026年10月9日訪問
- LightCraft, [路線圖](https://github.com/storytold/lightcraft/blob/main/ROADMAP.md){target="_blank" rel="noopener"}和[Lightroom預設匯入](https://github.com/storytold/lightcraft/blob/main/docs/xmp-interop.md){target="_blank" rel="noopener"}
- Gizmodo, ["Someone Vibe Coded a Free Knockoff of Adobe Creative Suite"](https://gizmodo.com/someone-vibe-coded-a-free-knockoff-of-adobe-creative-suite-2000823322){target="_blank" rel="noopener"}, 2026年10月7日
- PetaPixel, ["Someone Rebuilt Free, Open-Source Versions of Photoshop, Premiere, and Lightroom Using AI"](https://petapixel.com/2026/10/07/someone-rebuilt-free-open-source-versions-of-photoshop-premiere-and-lightroom-using-ai/){target="_blank" rel="noopener"}, 2026年10月7日
- Hacker News, ["ArtCraft Apps – open-source Adobe compatible suite written in Rust"](https://news.ycombinator.com/item?id=49958850){target="_blank" rel="noopener"}, 2026年10月4日，內有Brandon Thomas的回覆，以及["Adobe Creative Suite Cleanroom Port to Rust"](https://news.ycombinator.com/item?id=49981449){target="_blank" rel="noopener"}, 2026年10月6日
- Ricoh, [THETA Z1: RICOH THETA Stitcher for Lightroom Classic](https://thetaz1.com/en/creativity/){target="_blank" rel="noopener"}
- OMG! Ubuntu, [透過非官方AppImage在Linux上使用Affinity](https://www.omgubuntu.co.uk/2026/01/run-affinity-linux-ubuntu-appimage){target="_blank" rel="noopener"}, 2026年1月
- Fortune, ["Anthropic's Claude triggered a trillion-dollar selloff"](https://fortune.com/2026/02/06/anthropic-claude-opus-4-6-stock-selloff-new-upgrade/){target="_blank" rel="noopener"}, 2026年2月6日
- Bloomberg, ["What's Behind the 'SaaSpocalypse' Plunge in Software Stocks"](https://www.bloomberg.com/news/articles/2026-02-04/what-s-behind-the-saaspocalypse-plunge-in-software-stocks){target="_blank" rel="noopener"}, 2026年2月4日
- CNBC, ["The 'SaaSpocalypse' is over, says private equity giant Thoma Bravo"](https://www.cnbc.com/2026/06/09/orlando-bravo-saaspocalypse-over-ai-software.html){target="_blank" rel="noopener"}, 2026年6月9日
- 美國司法部，[與Adobe達成的1.5億美元和解](https://www.justice.gov/opa/pr/adobe-agrees-150-million-settlement-and-injunction-resolve-alleged-violations-restore-online){target="_blank" rel="noopener"}，2026年3月

_封面截圖：PhotoCraft（MIT或Apache-2.0許可證），畫面中是葛飾北齋的[《神奈川衝浪裡》](https://commons.wikimedia.org/wiki/File:Tsunami_by_hokusai_19th_century.jpg){target="_blank" rel="noopener"}，屬於公有領域。_

---
*[Jean-Luc Houédanou](https://houedanou.com)，從第1版起就在用Affinity*
