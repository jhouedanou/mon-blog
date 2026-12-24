---
title: "Mac接DisplayLink，Netflix黑屏怎麼辦"
createdAt: "2026-10-23T21:00:00Z"
updatedAt: "2026-11-08"
image: "/images/articles/pexels-luca-sammarco-6142159.webp"
description: "Mac上Netflix黑屏卻有聲音？問題出在DisplayLink螢幕。三種解決辦法，以及綠聯CM555擴充套件塢上的原生介面是哪個。"
searchIntent: "Mac接了DisplayLink擴充套件塢，影片黑屏但有聲音，怎麼看Netflix？綠聯CM555擴充套件塢哪個介面是原生的？"
tags: ["教學", "蘋果", "macos", "硬體", "科技"]
---

在Mac上，只要有一塊螢幕透過DisplayLink連線，Netflix就會黑屏，但有聲音。三種解決辦法：在Chrome或Edge裡關掉硬體加速；看電影期間換個瀏覽器或斷開DisplayLink螢幕；或者把螢幕插到原生影片輸出上。在綠聯CM555擴充套件塢上，原生輸出是**HDMI 2**介面。

## 我的裝置

我的機器用得很久，能榨出多少就榨出多少：我的[2017款iMac從外接SSD啟動](/zh-tw/20261014-installer-macos-ssd-externe-imac-2017)，我的[2017款MacBook Pro換成了Omarchy](/zh-tw/20261013-retournement-de-veste-omarchy-macbook-pro-2017)。在家裡，我用一台M1 MacBook工作，基礎款，幾乎當桌上型電腦用。

麻煩在於，基礎款M1 Mac只支援**一台外接顯示器**，而我有兩台：

- 一台34英寸曲面小米顯示器；
- 一台29英寸聯想帶魚屏。

![桌上一台曲面帶魚屏，還有鍵盤、滑鼠和耳機](/images/articles/pexels-minhphuc-workspace-20648391.webp)

為了兩台都接上，我用了一個**綠聯CM555**擴充套件塢（型號90325，也以Revodok Pro 312的名字銷售）。有點貴，但值得。它用的是**DisplayLink**：一個叫DisplayLink Manager的軟體，給Mac增加螢幕，再透過USB線把畫面傳過去。[我的多屏佈局](/zh-tw/20260810-double-moniteur-portable-blackview-dcm6)就是靠它實現的。

![一台筆記型電腦連著USB-C轉接器](/images/articles/pexels-pixabay-461461.webp)

寫程式碼一切都好，看Netflix就不行了。

## Netflix黑屏，有聲音沒畫面

接著DisplayLink螢幕時，影片開始播放，聲音也有，但畫面一直是黑的。DisplayLink在[自己的文件](https://support.displaylink.com/knowledgebase/articles/830301-content-protected-video-does-not-play-on-mac-while){target="_blank" rel="noopener"}裡承認了這一點。中招的不只是Netflix，Disney+、Amazon Prime Video、HBO、YouTube TV、Udemy和iTunes也受影響。

最煩人的是，按DisplayLink的說法，**只要接著一塊DisplayLink螢幕，受保護的影片就可能在所有螢幕上被攔住**，包括Mac自己的螢幕。

這是因為DisplayLink螢幕沒有連在顯示卡上。軟體會複製螢幕畫面，再透過USB發出去。所以macOS才會要你給它「螢幕錄製」許可權（[Deux Ordis](https://deuxordis.xyz/blog/displaylink-mac-autorisations/){target="_blank" rel="noopener"}，法語）。但Netflix的影片有防複製保護，不會走這條路，你看到的就是一個黑色矩形。

Netflix自己的幫助頁面沒有提到DisplayLink。對於Mac上有聲音的黑屏，它們建議更新瀏覽器或者換一個，並說明不再支援隔空播放、螢幕映象和隨航（[Netflix幫助](https://help.netflix.com/en/node/11634){target="_blank" rel="noopener"}）。

## 辦法1：關掉硬體加速（Chrome或Edge）

這是DisplayLink和Anker建議的辦法。它在**Google Chrome**和**Microsoft Edge**裡有效，在Safari和Firefox裡不行（[Anker](https://service.anker.com/article-description/What-Should-I-Do-If-Protected-Videos-Won-t-Play-On-My-Mac-When-Connected-to-a-DisplayLink-Monitor-A83B3?ref=Home_Page){target="_blank" rel="noopener"}）。

1. 開啟Google Chrome或Microsoft Edge。
2. 進入**設定**（右上角的三點選單）。
3. 搜尋或開啟**系統**。
4. 關掉**使用圖形加速功能（如果可用）**（在Edge裡是「Use hardware acceleration when available」，即可用時使用硬體加速）。
5. 完全退出瀏覽器（Mac上按 `Cmd + Q`），然後重新開啟。

別跳過第5步。在[DisplayLink論壇](https://www.displaylink.org/forum/showthread.php?t=69146){target="_blank" rel="noopener"}上，有位使用者在2026年1月說，這個設定要退出並重新開啟Chrome之後才生效。

順便說一下：沒有加速，瀏覽器的圖形工作就全由處理器來做。如果Chrome變慢，看完電影再把選項開啟。

## 辦法2：換瀏覽器，或者在Mac的螢幕上看

DisplayLink還給了兩個簡單的選擇（[DisplayLink支援](https://support.displaylink.com/knowledgebase/articles/830301-content-protected-video-does-not-play-on-mac-while){target="_blank" rel="noopener"}）：

- **試試別的瀏覽器。**
- **暫時斷開所有DisplayLink螢幕**，看電影期間在Mac的內建螢幕上看。

小技巧：不用動線。DisplayLink螢幕只有在DisplayLink Manager執行時才工作。從選單欄的圖示退出它，DisplayLink螢幕就會熄滅。看完電影再開啟。

## 辦法3：把螢幕插到原生影片輸出

想不改任何設定就在大螢幕上看，你需要一個**原生影片輸出**：一根USB-C轉HDMI或DisplayPort的線，或者一個不用DisplayLink的轉接器（[Deux Ordis](https://deuxordis.xyz/blog/displaylink-mac-autorisations/){target="_blank" rel="noopener"}、[Reddit](https://www.reddit.com/r/mac/comments/18yui77/how_to_stream_netflixhulu_while_using_a/){target="_blank" rel="noopener"}）。不是每個USB-C轉接器都用DisplayLink，但有些是。買之前先看產品頁面。

### 綠聯CM555擴充套件塢上，HDMI 2介面是原生的

好訊息，綠聯CM555擴充套件塢的影片介面並不是全都走DisplayLink。**HDMI 2**介面（標著8K的那個）是原生輸出，沒有DisplayLink Manager也能用。HDMI 1介面和DisplayPort走的是DisplayLink（[DisplayLink論壇](https://www.displaylink.org/forum/archive/index.php/t-69160.html){target="_blank" rel="noopener"}）。

所以，把你看電影的那塊螢幕插到HDMI 2介面。

兩個限制：

- **只有一個原生輸出。** 基礎款M1 Mac就只有一個，所以只能有一塊螢幕用HDMI 2介面，另一塊還是走DisplayLink。
- **另一塊螢幕還是可能礙事。** 按DisplayLink的說法，接著的DisplayLink螢幕可能會攔住所有螢幕上的影片。如果HDMI 2那塊螢幕還是黑的，看電影期間就退出DisplayLink Manager，或者用辦法1。

想知道哪塊螢幕在原生介面上，就退出DisplayLink Manager。還亮著的那塊，就是插在原生介面上的。

## 三種辦法一覽表

| 辦法 | 怎麼做 | 局限 |
|---|---|---|
| 關掉硬體加速 | 在Chrome或Edge裡改設定，然後按 `Cmd + Q` | Safari和Firefox不行 |
| 換瀏覽器或用Mac的螢幕 | 換個瀏覽器，或退出DisplayLink Manager | 看電影期間DisplayLink螢幕會熄滅 |
| 原生影片輸出 | 把螢幕插到CM555的HDMI 2介面，或用USB-C轉HDMI線 | 基礎款M1 Mac只有一個原生輸出 |

*2026年11月8日更正：辦法2現在按照[DisplayLink的文件](https://support.displaylink.com/knowledgebase/articles/830301-content-protected-video-does-not-play-on-mac-while){target="_blank" rel="noopener"}來寫，它建議暫時斷開所有DisplayLink螢幕。只要還接著一塊，光在Mac的螢幕上看是不夠的。另外補充了Netflix幫助頁面的說法。*

---

*圖片：[Luca Sammarco](https://www.pexels.com/photo/6142159/)、[minhphuc .workspace](https://www.pexels.com/photo/20648391/)和[Pixabay](https://www.pexels.com/photo/461461/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，兩塊螢幕寫程式碼，一塊看Netflix*
