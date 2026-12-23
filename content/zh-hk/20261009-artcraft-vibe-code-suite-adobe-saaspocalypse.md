---
title: "ArtCraft：有人用vibe coding整咗成套Adobe出嚟"
createdAt: "2026-10-09T18:00:00Z"
image: "/images/articles/artcraft-photocraft.webp"
description: "ArtCraft係用Claude整嘅開源版Adobe套件，用Rust重寫咗Photoshop、Lightroom同Premiere，支援Windows、Mac同Linux。邊啲用得，邊啲未得。"
searchIntent: "ArtCraft（PhotoCraft、LightCraft、FilmCraft）呢套用AI整嘅開源Adobe複製品係咩嚟？可唔可以代替Photoshop或者Lightroom？"
tags: ["觀點", "科技", "人工智能", "開源", "自由軟件", "vibe coding", "linux"]
---

4月，我寫過，vibe coding就係code界嘅Bronny James。六個月之後，有人用vibe coding整咗成套Adobe出嚟，仲要開源，佢叫ArtCraft。

而且唔係小畫家嘅複製品，亦都唔係又一個待辦清單，係Photoshop、Lightroom、Premiere、Illustrator、After Effects、InDesign同Acrobat，七個齊晒。

我係喺FUTC嘅一條片度見到佢嘅，佢係個影相YouTuber，同時亦都係開發者。個標題一啲都唔客氣：[「Somebody Vibe Coded EVERY SINGLE ADOBE App」](https://www.youtube.com/watch?v=eFB79TYI-Vw){target="_blank" rel="noopener"}（有人用vibe coding整晒Adobe每一個應用程式）。今個週末，我就試吓ArtCraft。

## ArtCraft係咩嚟？

ArtCraft係一系列免費、開源嘅Adobe軟件替代品，用Rust由零開始寫，重現咗Adobe嘅介面同工具。第一批儲存庫喺2026年9月30號擺上GitHub，用MIT或者Apache-2.0授權。七個應用程式都宣佈支援macOS、Windows同Linux。

ArtCraft嘅創辦人係亞特蘭大嘅開發者Brandon Thomas。佢最初係一個用AI生成圖片同影片嘅開源工作室。整呢批新應用程式嘅時候，Brandon Thomas用嘅係Anthropic嘅模型Claude Opus 5.5。喺GitHub嘅歷史紀錄就睇得出：啲commit都有一行「Co-Authored-By: Claude Opus 5.5」。

| 應用程式 | 代替 | 2026年10月9號嘅狀態 |
|---|---|---|
| PhotoCraft | Photoshop | 早期alpha |
| LightCraft | Lightroom | 開發緊 |
| FilmCraft | Premiere Pro | 開發緊 |
| VectorCraft | Illustrator | 開發緊 |
| EffectCraft | After Effects | 開發緊 |
| DesignCraft | InDesign | 開發緊 |
| PdfCraft | Acrobat | 早期alpha |

最癲嘅係個時間表。PhotoCraft、LightCraft、FilmCraft、VectorCraft同PdfCraft嘅儲存庫都係9月30號開嘅。PhotoCraft第一個commit嘅標題就叫「one-shot」（一次過搞掂）。去到2026年10月9號，呢個應用程式已經係0.5.0版，喺GitHub有差唔多34 000粒星。

LightCraft嘅路線圖有數字：四至六個AI代理同時開工，用大約25個實際工時就完成咗頭十四個里程碑。同一份文件亦都講得好清楚，以工作量計，LightCraft離一個完整嘅Lightroom只係行咗20%至35%。

而且唔止Adobe。10月7號，[同一個團隊](https://github.com/storytold){target="_blank" rel="noopener"}又開咗對應Word（WordCraft）、Excel（GridCraft）、PowerPoint（DeckCraft）、Pro Tools（SoundCraft）嘅儲存庫，仲有一個AutoCAD風格嘅製圖應用程式（CADCraft）。

## 咁算唔算vibe coding？

我要講老實話，始終我用咗成篇文章[鬧vibe coder](/zh-hk/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)。

Brandon Thomas唔係Bronny James。據Gizmodo報道，佢喺Reddit嘅公告入面介紹自己係一個入行十五年嘅老手，唔係求其玩吓嘅vibe coder。佢嘅GitHub檔案寫明佢嘅專長，Rust。佢知道自己叫緊部機做咩，亦都睇得明部機交返嚟嘅嘢。

我4月講嘅就係呢樣，AI會將本身已經有料嘅人啲功力放大。對識做嘅人嚟講，Claude等於畀咗一隊永遠唔會攰嘅助手佢。

條片個標題話「vibe coded」，不過我寧願話，呢個係一個有經驗嘅開發者加幾個AI代理，而對Adobe嚟講，咁樣要擔心得多。

## FUTC條片畀我哋睇到咩

FUTC解釋，佢哋會留意呢啲替代品，係因為Adobe嘅價錢、使用條款同AI政策。條片試咗三個應用程式：

- **PhotoCraft**，等於Photoshop：圖層、遮罩、曲線、打開PSD檔案、硬件加速。用得。
- **LightCraft**，等於Lightroom：匯入RAW檔案同Lightroom預設。為咗保持順暢，預覽停留喺低解像度，但係標準預設匯入到。
- **FilmCraft**，等於Premiere：5K 10-bit片段同H.265檔案。有時會窒吓窒吓，拍片嗰陣仲未有ripple delete之類嘅功能，但係硬件加速編碼用得。

總之，呢個係alpha版，仲好粗糙，但係對一個幾日內砌出嚟嘅項目嚟講，佢做到嘅嘢多到令人意外。VectorCraft、DesignCraft同EffectCraft仲未試。

## Windows、Mac同Linux都有

令我開心嘅係，ArtCraft喺三個系統都行到。

PhotoCraft喺macOS有同時支援Apple晶片同Intel嘅通用版本，由蘋果簽署同公證，喺Windows有x64、ARM，連32位元版本都有，喺Linux就有AppImage、.deb、.rpm或者Flatpak。仲有一個FreeBSD版本，而根據ArtCraft網站，七個應用程式有六個可以喺瀏覽器度行。

Adobe從來冇為Linux推出過Photoshop或者Lightroom。而我好鍾意嘅Affinity，到而家都冇官方Linux版，要靠[以Wine為基礎嘅旁門左道](https://www.omgubuntu.co.uk/2026/01/run-affinity-linux-ubuntu-appimage){target="_blank" rel="noopener"}。

我[喺Mac同Linux之間行嚟行去](/zh-hk/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)，諗都唔使諗，最近仲借咗我姪女部ChromeOS電腦嚟用。今次係第一次有一套模仿Adobe嘅軟件，由Photoshop到Lightroom，可以跟住我周圍去。喺ChromeOS，我會用Linux環境同.deb套件，因為網頁版係一個要自己託管嘅壓縮檔。

喺阿比讓，有啲平面設計師因為Windows慢到爬，救返部舊PC裝Ubuntu，佢哋本身已經有GIMP、Krita或者Darktable。好快佢哋可能就用得返喺Photoshop學識嘅工具同快捷鍵，仲要係原生嘅，冇用外幣收費嘅訂閱，亦都唔使用老翻版。Brandon Thomas喺Hacker News都係咁講：佢頂唔順GIMP、Krita同Inkscape就係Linux同開源攞得出嘅最好嘢。

## LightCraft同我啲舊Ricoh Theta預設

我由Affinity第一個版本就開始用。第1版我畀咗錢，第2版都畀咗，[Affinity變做免費](/zh-hk/20251031-affinity-est-gratuit)嗰陣，我幫佢拍手。不過我一直有個遺憾，當時都有寫：我從來搵唔到一個等於Lightroom嘅軟件嚟執我啲Ricoh Theta相，Darktable唔得，Affinity Photo都唔得。

所以我有一批舊嘅Lightroom預設瞓喺個資料夾度冇得用，係專登為Theta嘅360度相片校嘅。

好消息係，LightCraft匯入到佢哋，[項目嘅文件](https://github.com/storytold/lightcraft/blob/main/docs/xmp-interop.md){target="_blank" rel="noopener"}有寫。佢讀到XMP預設、Lightroom更舊嘅.lrtemplate格式、成個資料夾，甚至.zip壓縮檔。佢仲讀到Theta Z1嘅RAW格式DNG，用嘅係檔案入面內嵌嘅顏色矩陣。

有兩點要留意，項目自己都有講：

- 有啲設定帶唔到過嚟，例如相機描述檔或者「Looks」。應用程式會喺匯入嗰陣列晒出嚟，唔會靜靜雞掉咗佢哋；
- 對於Lightroom 4之前嘅預設（2010處理版本），設定會用今日嘅滑桿去模擬個大概。

仲有第三點，係Theta獨有嘅，週末之前最好記住。Z1嘅DNG入面有兩張魚眼圖並排擺住，仲未拼接。喺Lightroom Classic度，係[Ricoh嘅THETA Stitcher外掛程式](https://thetaz1.com/en/creativity/){target="_blank" rel="noopener"}幫手拼接，而LightCraft唔支援外掛程式。所以我要喺LightCraft度沖相，匯出做TIFF，再諗辦法點樣唔用外掛程式去拼接。

我今個週末嘅計劃：

1. 將我個預設資料夾匯入LightCraft；
2. 套用喺幾張Theta嘅DNG度；
3. 同呢啲預設喺Lightroom嘅效果比較；
4. 匯出做TIFF，唔用外掛程式拼接張相，再檢查佢係咪仲認得出係360度相。

Affinity嗰邊仲有一個驚喜，PhotoCraft可以用唯讀方式打開Affinity檔案（.afphoto、.afdesign、.afpub）。佢仲未算到圖嘅效果同調整，會列喺一個警告入面。呢樣我都會試，用副本嚟試。

## ArtCraft可唔可以代替Photoshop？

ArtCraft仲未代替到Photoshop，項目自己都認，我唔打算[賣夢畀你](/zh-hk/20260908-philippe-simo-vendeur-de-reves)。

- PhotoCraft喺文件度講明：對日常嘅專業工作嚟講，佢仲未代替到Photoshop。佢爭生成式AI、大約二十個工具、深入啲嘅文字排版，同埋外掛程式相容性。
- Brandon Thomas喺Hacker News承認：佢啲應用程式離準備好仲有好遠。佢預計要接近Adobe嘅水平，需要「幾個月，唔係幾年」。
- LightCraft自己計，日常代替Lightroom需要嘅嘢，佢有60%至70%。喺Hacker News，有個攝影師覺得佢嘅RAW顯影效果離Adobe仲有好遠。
- Gizmodo試過PhotoCraft：自由變形嘅表現好飄忽。
- ArtCraft將自己嘅工作稱為「無塵室」（clean-room）重新實現：冇一行Adobe嘅code，全部根據公開規格同觀察到嘅軟件行為寫出嚟。Adobe嘅法律部會點諗，我哋睇吓點。

所以我哋用檔案嘅副本嚟試，幫客影嘅相如果得一份，就要好好收埋。

## SaaSpocalypse係真㗎

2026年2月初，Anthropic啱啱為辦公工具Claude Cowork推出嘅職業專用外掛程式，令市場陷入恐慌。投資者拋售軟件股。[Fortune](https://fortune.com/2026/02/06/anthropic-claude-opus-4-6-stock-selloff-new-upgrade/){target="_blank" rel="noopener"}形容係一場萬億美元嘅拋售，[Bloomberg](https://www.bloomberg.com/news/articles/2026-02-04/what-s-behind-the-saaspocalypse-plunge-in-software-stocks){target="_blank" rel="noopener"}就引用咗交易枱之間流傳嘅花名：「SaaSpocalypse」（SaaS末日）。

6月，私募基金公司Thoma Bravo同[CNBC](https://www.cnbc.com/2026/06/09/orlando-bravo-saaspocalypse-over-ai-software.html){target="_blank" rel="noopener"}講，SaaSpocalypse已經完咗。我唔同意。

2月，市場驚嘅係AI會做埋員工嘅工作，所以Adobe同其他公司會賣少咗用戶授權。而10月嘅ArtCraft話畀我哋知，AI可以將個軟件本身重新整出嚟。以前保護住Adobe嘅，係一個諗法，就係永遠冇人有本錢重寫Photoshop，而呢層保護而家消失得好快。

當然，Adobe仲有籌碼：檔案格式、大家嘅習慣、外掛程式、Firefly，仲有成條流程都建喺佢上面嘅工作室。但係當一個免費嘅alpha版喺Linux開到你啲PSD，每個月嘅訂閱費就更加難講得通，尤其係Adobe喺3月先同意畀[1.5億美元和解](https://www.justice.gov/opa/pr/adobe-agrees-150-million-settlement-and-injunction-resolve-alleged-violations-restore-online){target="_blank" rel="noopener"}，了結美國司法部嘅訴訟，司法部指佢隱瞞提早終止費用，仲令訂閱好難取消。[2024年我已經寫過呢單訴訟](/zh-hk/20241212-cher-gens-dadobe)。

好似Wu-Tang話齋，[C.R.E.A.M.](/zh-hk/20260907-bill-gates-ia-hypocrisie-meta-cash-rules-everything)，*Cash Rules Everything Around Me*（錢主宰我身邊嘅一切）。喺Adobe，一直以嚟都係*Cloud Rules Everything Around Me*（雲主宰我身邊嘅一切），我唔知仲可以維持幾耐。

## 週末之後見

今個週末，我會裝PhotoCraft同LightCraft，先喺Mac，再喺Linux。我會返嚟報告。如果我啲舊Theta預設用得，就值得獨立寫一篇。

2月初，畀Claude用嘅外掛程式令軟件股大跌，10月初，Claude寫咗ArtCraft出嚟。Anthropic唔使同Adobe競爭，佢只需要將工具賣畀同Adobe競爭嘅人。

## 資料來源

- FUTC, ["Somebody Vibe Coded EVERY SINGLE ADOBE App"](https://www.youtube.com/watch?v=eFB79TYI-Vw){target="_blank" rel="noopener"}, YouTube
- ArtCraft, [Crafting Apps](https://getartcraft.com/apps){target="_blank" rel="noopener"}, 應用程式名單同狀態
- GitHub, [storytold組織](https://github.com/storytold){target="_blank" rel="noopener"}同埋[PhotoCraft](https://github.com/storytold/photocraft){target="_blank" rel="noopener"}、[LightCraft](https://github.com/storytold/lightcraft){target="_blank" rel="noopener"}同[FilmCraft](https://github.com/storytold/filmcraft){target="_blank" rel="noopener"}嘅儲存庫，2026年10月9號瀏覽
- LightCraft, [路線圖](https://github.com/storytold/lightcraft/blob/main/ROADMAP.md){target="_blank" rel="noopener"}同[Lightroom預設匯入](https://github.com/storytold/lightcraft/blob/main/docs/xmp-interop.md){target="_blank" rel="noopener"}
- Gizmodo, ["Someone Vibe Coded a Free Knockoff of Adobe Creative Suite"](https://gizmodo.com/someone-vibe-coded-a-free-knockoff-of-adobe-creative-suite-2000823322){target="_blank" rel="noopener"}, 2026年10月7號
- PetaPixel, ["Someone Rebuilt Free, Open-Source Versions of Photoshop, Premiere, and Lightroom Using AI"](https://petapixel.com/2026/10/07/someone-rebuilt-free-open-source-versions-of-photoshop-premiere-and-lightroom-using-ai/){target="_blank" rel="noopener"}, 2026年10月7號
- Hacker News, ["ArtCraft Apps – open-source Adobe compatible suite written in Rust"](https://news.ycombinator.com/item?id=49958850){target="_blank" rel="noopener"}, 2026年10月4號，入面有Brandon Thomas嘅回覆，同埋["Adobe Creative Suite Cleanroom Port to Rust"](https://news.ycombinator.com/item?id=49981449){target="_blank" rel="noopener"}, 2026年10月6號
- Ricoh, [THETA Z1: RICOH THETA Stitcher for Lightroom Classic](https://thetaz1.com/en/creativity/){target="_blank" rel="noopener"}
- OMG! Ubuntu, [經非官方AppImage喺Linux用Affinity](https://www.omgubuntu.co.uk/2026/01/run-affinity-linux-ubuntu-appimage){target="_blank" rel="noopener"}, 2026年1月
- Fortune, ["Anthropic's Claude triggered a trillion-dollar selloff"](https://fortune.com/2026/02/06/anthropic-claude-opus-4-6-stock-selloff-new-upgrade/){target="_blank" rel="noopener"}, 2026年2月6號
- Bloomberg, ["What's Behind the 'SaaSpocalypse' Plunge in Software Stocks"](https://www.bloomberg.com/news/articles/2026-02-04/what-s-behind-the-saaspocalypse-plunge-in-software-stocks){target="_blank" rel="noopener"}, 2026年2月4號
- CNBC, ["The 'SaaSpocalypse' is over, says private equity giant Thoma Bravo"](https://www.cnbc.com/2026/06/09/orlando-bravo-saaspocalypse-over-ai-software.html){target="_blank" rel="noopener"}, 2026年6月9號
- 美國司法部，[同Adobe達成嘅1.5億美元和解](https://www.justice.gov/opa/pr/adobe-agrees-150-million-settlement-and-injunction-resolve-alleged-violations-restore-online){target="_blank" rel="noopener"}，2026年3月

_封面截圖：PhotoCraft（MIT或者Apache-2.0授權），畫面入面係葛飾北齋嘅[《神奈川沖浪裏》](https://commons.wikimedia.org/wiki/File:Tsunami_by_hokusai_19th_century.jpg){target="_blank" rel="noopener"}，屬於公有領域。_

---
*[Jean-Luc Houédanou](https://houedanou.com)，由第1版開始用Affinity*
