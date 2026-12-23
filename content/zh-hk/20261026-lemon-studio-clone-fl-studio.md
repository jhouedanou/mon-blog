---
title: "Lemon Studio，FL Studio嘅翻版：麻麻哋"
createdAt: "2026-10-26T18:30:00Z"
updatedAt: "2026-10-28T15:00:00Z"
image: "/images/articles/lemon-studio.webp"
description: "我試咗Lemon Studio，用Claude整出嚟嘅免費FL Studio翻版：同正版差好遠。MorningDAW就唔同，佢搏嘅係原創。"
searchIntent: "Lemon Studio呢個用AI幫手整嘅免費開源FL Studio翻版掂唔掂？應該改用邊個免費又原創嘅音樂製作軟件？"
tags: ["觀點", "音樂", "人工智能", "開源", "vibe coding"]
---

10月頭，我寫過[ArtCraft，用Claude重新整過嘅Adobe全套軟件](/zh-hk/20261009-artcraft-vibe-code-suite-adobe-saaspocalypse)。今次輪到FL Studio有咗自己嘅免費開源翻版，個名叫Lemon Studio。

_更新，2026年10月28號：我試咗喇。我嘅結論喺篇文最尾。_

## Lemon Studio係咩嚟？

Lemon Studio係一個免費嘅開源音樂製作軟件（數碼音訊工作站，即係DAW），用GPL-3.0授權。佢用Rust寫，支援嘅目標係Windows、macOS同Linux。個介面照抄FL Studio：Playlist、Channel rack、Piano roll、啲選單，樣樣都係。理論上，你開過FL Studio嘅話，你已經識用佢。

根據佢嘅文件，佢做得到呢啲嘢：

- 打開用FL Studio 24.2或者之後版本儲存嘅工程檔；
- 載入VST2、VST3同CLAP插件。截圖入面嗰個係Inphonik嘅RX1200，模擬SP-1200 sampler；
- 自帶樂器Lemon Sampler、Lemon Trio同Citrus，再加十個八個效果器。

同ArtCraft一樣，GitHub上面好多commit嘅共同作者都係Claude。

呢個項目同FL Studio背後嘅公司Image-Line冇任何關係，佢啲文件都有寫明。

## 用落麻麻哋

以我睇到嘅嚟講，佢用落麻麻哋，個項目自己都係咁話：「Lemon Studio係pre-alpha軟件。」有好幾個功能都未齊，又冇得下載現成版本，你要自己由原始碼編譯。

如果我唔係畀啲工作埋到咁深，我會試吓嘅。

## 不過我已經冇咁興奮

我已經冇咁興奮，而且呢個行業行緊嘅方向，我唔肯定自己鍾唔鍾意。

9月尾係Adobe全套軟件，今日係FL Studio。套路都係一樣，攞一個出名嘅軟件，用AI重新整過，一樣嘅介面，一樣嘅選單，一樣嘅使用習慣。

喺文件入面，Lemon Studio嘅作者叫人唔好將自己啲code用落ArtCraft度，仲講明呢個係請求，唔係授權條件。抄FL Studio嗰個人，唔想自己個翻版畀人攞去用。

我明白呢個請求，但係佢顯示咗，當抄嘢變得容易，大家就你抄我我抄你，而冇人想畀人抄。

## 開發嘅門檻冧緊

將來，軟件開發嘅門檻可能會冧。一個開發者，加埋Claude，就可以重新整返一間公司用咗好多年先整到嘅軟件。FL Studio喺1998年已經有，嗰陣佢仲叫FruityLoops。

對買唔起佢嘅人嚟講，呢個係好消息。我喺講[Koala Sampler，Mac上面嘅免費sampler](/zh-hk/20260822-koala-sampler-gratuit-mac-boom-bap)嗰篇文寫過：好多人喺Facebook群組買crack版FL Studio，入面成日都有間諜軟件。一個免費又合法嘅翻版，好過嗰啲。

不過，如果邊個都可以重新整返任何嘢，淨係重新整就唔夠喇。有兩樣嘢會變得重要：

- 質素，即係個軟件唔會做到一半就死機，開到你啲舊工程檔，五年之後仲有人維護；
- 原創性，即係一個新嘅諗法，而唔係將已經有嘅軟件再抄一次。

AI令抄嘢變得容易，但係冇令質素同原創性變得容易。呢個係我嘅睇法。

## 我試咗喇（10月28號更新）

我終於搵到時間試Lemon Studio，佢同FL Studio差好遠。

- **VST3插件喺我部機用唔到**。但係文件入面寫住係用得嘅。
- **我最鍾意嘅插件會死機**。Inphonik嘅RX1200，即係模擬SP-1200 sampler嗰個，我一編輯sample佢就死。

## 想搵免費音樂軟件，睇吓MorningDAW

不如去睇吓[MorningDAW](https://www.morningdaw.com/){target="_blank" rel="noopener"}，由Morningdew Media嘅Mattias Holmgren同Nicklas Holmgren開發。佢係免費嘅，冇試用期，冇時間限制，macOS、Windows同Linux都有。你淨係要開個帳戶就可以下載。

佢睇落都係[vibe coding](/zh-hk/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)整出嚟嘅，呢點我認。[Bedroom Producers Blog](https://bedroomproducersblog.com/2026/10/24/morningdew-media-releases-morningdaw-a-free-daw-for-macos-windows-and-linux/){target="_blank" rel="noopener"}覺得佢個介面有「一啲vibe coding美學嘅常見特徵」。佢仲有個內置助手，用你自己嘅Claude Code帳戶嚟行。啲開發者冇講佢哋係點寫啲code嘅。

不過MorningDAW係原創嘅，冇抄現有嘅軟件：

- 圓形選單直接喺滑鼠下面彈出嚟，唔使喺啲選單度行嚟行去；
- 同一首歌可以喺幾種檢視模式度編輯：編曲、piano roll、pattern、樂譜，甚至有個整chiptune用嘅tracker；
- 佢可以匯出有視覺效果嘅短片，等你將啲音樂用影片形式發佈；
- 佢有自己嘅合成器，Wyvern同Ember。

根據佢個網站，佢支援VST3同CLAP插件，喺Mac上面仲支援Audio Units。

## 資料來源

- GitHub，[Lemon Studio](https://github.com/ItsAlphaNeon/Lemon-Studio){target="_blank" rel="noopener"}，儲存庫同文件，2026年10月26號同28號查閱
- Morningdew Media，[MorningDAW](https://www.morningdaw.com/){target="_blank" rel="noopener"}，官方網站，2026年10月28號查閱
- Bedroom Producers Blog，[「Morningdew Media releases MorningDAW, a FREE DAW for macOS, Windows, and Linux」](https://bedroomproducersblog.com/2026/10/24/morningdew-media-releases-morningdaw-a-free-daw-for-macos-windows-and-linux/){target="_blank" rel="noopener"}，2026年10月24號

_封面截圖：Lemon Studio，開住Inphonik嘅RX1200插件。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
