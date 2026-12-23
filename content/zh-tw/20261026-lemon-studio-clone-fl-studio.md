---
title: "Lemon Studio，FL Studio的克隆版：馬馬虎虎"
createdAt: "2026-10-26T18:30:00Z"
updatedAt: "2026-10-28T15:00:00Z"
image: "/images/articles/lemon-studio.webp"
description: "我測試了Lemon Studio，用Claude做出來的免費FL Studio克隆版：跟原版差得很遠。MorningDAW就不同了，它押的是原創。"
searchIntent: "Lemon Studio這個藉助AI做出來的免費開源FL Studio克隆版怎麼樣？該換成哪個免費又原創的音樂製作軟體？"
tags: ["觀點", "音樂", "人工智慧", "開源", "氛圍編程"]
---

10月初，我寫過[ArtCraft，用Claude重做的Adobe全家桶](/zh-cn/20261009-artcraft-vibe-code-suite-adobe-saaspocalypse)。這一次，輪到FL Studio有了自己的免費開源克隆版，名字叫Lemon Studio。

_更新，2026年10月28日：我測試過了。我的結論在文章最後。_

## Lemon Studio是什麼？

Lemon Studio是一款免費的開源音樂製作軟體（數字音訊工作站，簡稱DAW），採用GPL-3.0許可證。它用Rust編寫，面向Windows、macOS和Linux。介面照搬了FL Studio：Playlist、Channel rack、Piano roll、選單，全都是。理論上，只要你開啟過FL Studio，你就已經會用它了。

根據它的文件，它能做這些事：

- 開啟用FL Studio 24.2或更高版本儲存的專案；
- 載入VST2、VST3和CLAP外掛。截圖裡的那個是Inphonik的RX1200，模擬的是SP-1200取樣器；
- 自帶樂器Lemon Sampler、Lemon Trio和Citrus，外加十來個效果器。

跟ArtCraft一樣，GitHub上很多提交的共同作者都是Claude。

這個專案跟FL Studio背後的公司Image-Line沒有任何關係，它的文件裡也寫明瞭。

## 用起來馬馬虎虎

從我看到的情況來說，它用起來馬馬虎虎，專案自己也這麼講：「Lemon Studio是pre-alpha軟體。」好幾個功能都不完整，也沒有可以下載的版本，你得自己從原始碼編譯。

要不是我被工作埋得這麼深，我會試一試的。

## 但是我已經沒那麼興奮了

我已經沒那麼興奮了，而且這個行業正在走的方向，我不確定自己喜不喜歡。

9月底是Adobe全家桶，今天是FL Studio。套路都一樣，拿一個有名的軟體，用AI重做一遍，同樣的介面，同樣的選單，同樣的使用習慣。

在文件裡，Lemon Studio的作者請大家不要把自己的程式碼用到ArtCraft裡，還說明這是一個請求，不是許可證的條件。克隆FL Studio的人，不希望自己的克隆版被別人拿去用。

我理解這個請求，但它說明，當抄襲變得容易，大家就互相抄，而誰也不想被抄。

## 開發的門檻正在倒下

將來，軟體開發的門檻可能會倒下。一個開發者，加上Claude，就能重做一家公司花了很多年才做出來的軟體。FL Studio從1998年就有了，那時候它還叫FruityLoops。

對買不起它的人來說，這是好訊息。我在講[Koala Sampler，Mac上的免費取樣器](/zh-cn/20260822-koala-sampler-gratuit-mac-boom-bap)的文章裡寫過：很多人在Facebook群裡買破解版FL Studio，裡面經常帶著間諜軟體。一個免費又合法的克隆版，比那個強。

但是，如果誰都能把任何東西重做一遍，光重做就不夠了。有兩件事會變得重要：

- 品質，也就是軟體不會做到一半就崩潰，能開啟你的舊專案，五年以後還有人維護；
- 原創性，也就是一個新的點子，而不是把已有的軟體再抄一份。

AI讓抄襲變得容易，品質和原創性卻沒有變容易。這是我的看法。

## 我測試過了（10月28日更新）

我終於抽出時間試了Lemon Studio，它跟FL Studio差得很遠。

- **VST3外掛在我的機器上不能用**。可是文件裡說它們可以用。
- **我最喜歡的外掛會崩潰**。Inphonik的RX1200，模擬SP-1200取樣器的那個，我一編輯取樣它就崩。

## 如果你想找免費的音樂軟體，看看MorningDAW

不如去看看[MorningDAW](https://www.morningdaw.com/){target="_blank" rel="noopener"}，由Morningdew Media的Mattias Holmgren和Nicklas Holmgren開發。它是免費的，沒有試用期，沒有時間限制，支援macOS、Windows和Linux。你只需要註冊一個帳號就能下載。

它看起來也是[氛圍編程（vibe coding）](/zh-cn/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)做出來的，這一點我承認。[Bedroom Producers Blog](https://bedroomproducersblog.com/2026/10/24/morningdew-media-releases-morningdaw-a-free-daw-for-macos-windows-and-linux/){target="_blank" rel="noopener"}覺得它的介面有「一些vibe coding審美的常見特徵」。它還自帶一個助手，用你自己的Claude Code帳號來執行。開發者沒有說明他們是怎麼寫的程式碼。

不過MorningDAW是原創的，沒有抄襲現有的軟體：

- 餅狀選單直接在滑鼠下面開啟，不用在選單裡來回跑；
- 同一首歌可以在好幾種視圖裡編輯：編曲、鋼琴捲簾、pattern、樂譜，甚至還有做chiptune用的tracker；
- 它能匯出帶視覺化效果的影片，方便你把音樂做成影片釋出；
- 它有自己的合成器，Wyvern和Ember。

根據它的網站，它支援VST3和CLAP外掛，在Mac上還支援Audio Units。

## 資料來源

- GitHub，[Lemon Studio](https://github.com/ItsAlphaNeon/Lemon-Studio){target="_blank" rel="noopener"}，倉庫和文件，2026年10月26日和28日查閱
- Morningdew Media，[MorningDAW](https://www.morningdaw.com/){target="_blank" rel="noopener"}，官方網站，2026年10月28日查閱
- Bedroom Producers Blog，[「Morningdew Media releases MorningDAW, a FREE DAW for macOS, Windows, and Linux」](https://bedroomproducersblog.com/2026/10/24/morningdew-media-releases-morningdaw-a-free-daw-for-macos-windows-and-linux/){target="_blank" rel="noopener"}，2026年10月24日

_封面截圖：Lemon Studio，開著Inphonik的RX1200外掛。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
