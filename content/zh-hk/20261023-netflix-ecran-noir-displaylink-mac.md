---
title: "Mac駁DisplayLink，Netflix黑畫面點算"
createdAt: "2026-10-23T21:00:00Z"
updatedAt: "2026-11-08"
image: "/images/articles/pexels-luca-sammarco-6142159.webp"
description: "Mac上面Netflix黑畫面但係有聲？係DisplayLink螢幕搞嘅鬼。三個解決方法，同埋Ugreen CM555擴充底座邊個插口係原生。"
searchIntent: "Mac駁咗DisplayLink擴充底座，條片黑晒但係有聲，點樣睇Netflix？Ugreen CM555擴充底座邊個插口係原生？"
tags: ["教學", "蘋果", "macos", "硬件", "科技"]
---

喺Mac上面，只要有個螢幕經DisplayLink駁住，Netflix就會黑畫面，但係有聲。三個解決方法：喺Chrome或者Edge熄咗硬件加速；睇戲期間換個瀏覽器或者拔走DisplayLink螢幕；又或者將個螢幕插落原生視像輸出。喺Ugreen CM555擴充底座上面，原生輸出係**HDMI 2**插口。

## 我嘅器材

我啲機用好耐，榨得幾多得幾多：我部[2017年iMac由外置SSD啟動](/zh-hk/20261014-installer-macos-ssd-externe-imac-2017)，我部[2017年MacBook Pro轉咗用Omarchy](/zh-hk/20261013-retournement-de-veste-omarchy-macbook-pro-2017)。喺屋企，我用一部M1 MacBook做嘢，基本版，差唔多當桌面電腦咁用。

麻煩嘅係，基本版M1 Mac淨係支援**一個外置螢幕**，而我有兩個：

- 一個34吋曲面小米螢幕；
- 一個29吋Lenovo超闊螢幕。

![枱面上一個曲面超闊螢幕，仲有鍵盤、滑鼠同耳機](/images/articles/pexels-minhphuc-workspace-20648391.webp)

為咗兩個都駁到，我用咗個**Ugreen CM555**擴充底座（型號90325，亦都叫做Revodok Pro 312）。有少少貴，但係值得。佢用**DisplayLink**：一個叫DisplayLink Manager嘅軟件，幫Mac加螢幕，再經USB線將畫面傳過去。[我嘅多螢幕擺法](/zh-hk/20260810-double-moniteur-portable-blackview-dcm6)就係靠佢。

![一部手提電腦駁住USB-C轉接器](/images/articles/pexels-pixabay-461461.webp)

寫code樣樣都掂，睇Netflix就唔掂。

## Netflix黑畫面，有聲冇畫

駁住DisplayLink螢幕嗰陣，條片開始播，有聲，但係個畫面一路都係黑嘅。DisplayLink喺[自己嘅文件](https://support.displaylink.com/knowledgebase/articles/830301-content-protected-video-does-not-play-on-mac-while){target="_blank" rel="noopener"}度認咗呢個問題。唔止Netflix中招，Disney+、Amazon Prime Video、HBO、YouTube TV、Udemy同iTunes都受影響。

最煩嘅係，照DisplayLink講，**只要駁住一個DisplayLink螢幕，受保護嘅影片就可能喺所有螢幕都俾人攔住**，包括Mac自己個螢幕。

原因係DisplayLink螢幕冇駁落顯示卡。個軟件會複製螢幕畫面，再經USB傳出去。所以macOS先會叫你畀「螢幕錄製」權限佢（[Deux Ordis](https://deuxordis.xyz/blog/displaylink-mac-autorisations/){target="_blank" rel="noopener"}，法文）。但係Netflix啲片有防複製保護，唔會行呢條路，你見到嘅就係一個黑色長方形。

Netflix自己嘅說明頁面冇提DisplayLink。對於Mac上面有聲嘅黑畫面，佢哋建議更新瀏覽器或者換第二個，仲講明唔再支援AirPlay、螢幕鏡像同「並行」（Sidecar）（[Netflix說明](https://help.netflix.com/en/node/11634){target="_blank" rel="noopener"}）。

## 方法1：熄咗硬件加速（Chrome或者Edge）

呢個係DisplayLink同Anker建議嘅方法。喺**Google Chrome**同**Microsoft Edge**有效，喺Safari同Firefox就唔得（[Anker](https://service.anker.com/article-description/What-Should-I-Do-If-Protected-Videos-Won-t-Play-On-My-Mac-When-Connected-to-a-DisplayLink-Monitor-A83B3?ref=Home_Page){target="_blank" rel="noopener"}）。

1. 打開Google Chrome或者Microsoft Edge。
2. 去**設定**（右上角嘅三點選單）。
3. 搜尋或者打開**系統**。
4. 熄咗**Use graphics acceleration when available**（可用時使用圖形加速；喺Edge叫「Use hardware acceleration when available」）。
5. 完全結束瀏覽器（Mac上面㩒 `Cmd + Q`），然後再開返。

唔好跳過第5步。喺[DisplayLink論壇](https://www.displaylink.org/forum/showthread.php?t=69146){target="_blank" rel="noopener"}，有個用戶喺2026年1月話，呢個設定要結束再重開Chrome之後先生效。

提一提你：冇咗加速，瀏覽器嘅圖像工作就全部由處理器做。如果Chrome慢咗，睇完戲就開返個選項。

## 方法2：換瀏覽器，或者喺Mac個螢幕睇

DisplayLink仲畀咗兩個簡單嘅選擇（[DisplayLink支援](https://support.displaylink.com/knowledgebase/articles/830301-content-protected-video-does-not-play-on-mac-while){target="_blank" rel="noopener"}）：

- **試吓第二個瀏覽器。**
- **暫時中斷所有DisplayLink螢幕**，睇戲期間喺Mac內置螢幕睇。

貼士：唔使掂啲線。DisplayLink螢幕要DisplayLink Manager行緊先有用。喺選單列個圖示結束佢，啲DisplayLink螢幕就會熄。睇完戲再開返。

## 方法3：將螢幕插落原生視像輸出

想唔改任何設定就喺大螢幕睇，你需要一個**原生視像輸出**：一條USB-C轉HDMI或者DisplayPort嘅線，或者一個唔用DisplayLink嘅轉接器（[Deux Ordis](https://deuxordis.xyz/blog/displaylink-mac-autorisations/){target="_blank" rel="noopener"}、[Reddit](https://www.reddit.com/r/mac/comments/18yui77/how_to_stream_netflixhulu_while_using_a/){target="_blank" rel="noopener"}）。唔係個個USB-C轉接器都用DisplayLink，但係有啲係。買之前睇清楚產品頁。

### Ugreen CM555擴充底座上面，HDMI 2插口係原生

好消息，Ugreen CM555擴充底座唔係所有視像插口都經DisplayLink。**HDMI 2**插口（寫住8K嗰個）係原生輸出，冇DisplayLink Manager都用得。HDMI 1插口同DisplayPort就經DisplayLink（[DisplayLink論壇](https://www.displaylink.org/forum/archive/index.php/t-69160.html){target="_blank" rel="noopener"}）。

所以，將你睇戲嗰個螢幕插落HDMI 2插口。

兩個限制：

- **得一個原生輸出。** 基本版M1 Mac就係得一個，所以淨係得一個螢幕可以用HDMI 2插口，另一個繼續行DisplayLink。
- **另一個螢幕仲係可能會阻住。** 照DisplayLink講，駁住嘅DisplayLink螢幕可能會攔住所有螢幕嘅影片。如果HDMI 2嗰個螢幕仲係黑，睇戲期間就結束DisplayLink Manager，或者用方法1。

想知邊個螢幕喺原生插口，就結束DisplayLink Manager。仲着緊嗰個，就係插喺原生插口嘅。

## 三個方法一覽表

| 方法 | 點做 | 限制 |
|---|---|---|
| 熄咗硬件加速 | 喺Chrome或者Edge改設定，跟住㩒 `Cmd + Q` | Safari同Firefox唔得 |
| 換瀏覽器或者用Mac個螢幕 | 換個瀏覽器，或者結束DisplayLink Manager | 睇戲期間DisplayLink螢幕會熄 |
| 原生視像輸出 | 將螢幕插落CM555嘅HDMI 2插口，或者用USB-C轉HDMI線 | 基本版M1 Mac得一個原生輸出 |

*2026年11月8號更正：方法2而家跟返[DisplayLink嘅文件](https://support.displaylink.com/knowledgebase/articles/830301-content-protected-video-does-not-play-on-mac-while){target="_blank" rel="noopener"}，佢建議暫時中斷所有DisplayLink螢幕。只要仲駁住一個，淨係喺Mac個螢幕睇係唔夠嘅。另外補充咗Netflix說明頁面嘅講法。*

---

*相片：[Luca Sammarco](https://www.pexels.com/photo/6142159/)、[minhphuc .workspace](https://www.pexels.com/photo/20648391/)同[Pixabay](https://www.pexels.com/photo/461461/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，兩個螢幕寫code，一個睇Netflix*
