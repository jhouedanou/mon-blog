---
title: "AI有了自己的語言：neuralese"
createdAt: "2026-12-09T19:30:00Z"
image: "/images/articles/pexels-pavel-danilyuk-8294622.webp"
description: "微軟擔心neuralese，也就是AI智慧體之間用數字交流的語言。它是什麼，有哪些真例項子，以及我為什麼不會為了天網去請假。"
searchIntent: "微軟警告的AI語言neuralese是什麼，有哪些具體例子，我們該擔心嗎？"
tags: ["人工智慧", "觀點", "資安", "社會"]
---

好吧，昨天Axios發了一篇文章，標題很嚇人：「[這種只有AI才懂的秘密語言讓業內人士感到擔憂](https://www.axios.com/2026/12/08/neuralese-ai-agents-language-msft){target="_blank" rel="noopener"}」。這種語言叫neuralese（神經語），而敲響警鐘的人是微軟總裁Brad Smith。

於是我做了任何人都會做的事，我老老實實地問Claude，天網什麼時候來，因為我得安排休假，順便還得把我侄女送到安全的地方。它告訴我沒有日期，我的假可以留著真正去度假，這恰恰就是天網會說的話。

所以我去看了微軟到底說了什麼。

![一個高大的白色機器人站在一個很小的機器人旁邊，背景是紫藍漸變色](/images/articles/pexels-pavel-danilyuk-8294622.webp)

## Brad Smith說了什麼

12月8日，Brad Smith在微軟部落格上發表了一篇文章，標題是「[AI safety can't wait](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/){target="_blank" rel="noopener"}」（AI安全不能等）。他寫道，AI系統「開始用人類不懂的語言互相交流，這種語言叫neuralese」。他還說，「前沿實驗室正在接近一個時間點，到那時AI系統可以自動改進自己，無需人類指導」，而且這些實驗室正在開發的模型越來越多地在內部推理，不展示推理步驟，這讓人很難監督它們的推斷。

他要求美國國會在2027年上半年就AI安全立法。不過，他沒有說哪些AI在說neuralese，也沒有說從什麼時候開始。

## 什麼是neuralese？

像Claude或ChatGPT這樣的模型，是用一串串數字來計算的，這些數字叫向量，到了最後才為我們轉成文字。Neuralese就是兩個AI智慧體直接互相傳送這些數字，不經過文字。

今天，一個智慧體把資訊傳給另一個智慧體的時候，會發一句像這樣的話。

```text
The config.json file has an error on line 12, a comma is missing.
```

用neuralese的話，它發的會是類似這樣的東西，後面還接著好幾千個數字。

```text
[0.0213, -1.4471, 0.8830, 0.0007, -0.3392, 2.1186, -0.5517, …]
```

這些數字是我為了舉例編的，但看起來就是這個樣子。另一個智慧體馬上就懂，而你和我，什麼都看不懂。

好處在於速度。7月，一個研究團隊在ICML大會上介紹了[LatentMAS](https://proceedings.mlr.press/v306/zou26k.html){target="_blank" rel="noopener"}，這個系統裡的智慧體就是這樣協作的。他們的智慧體完成任務的速度，是用文字交流的智慧體的4到4.3倍，生成的文字少了70.8%到83.7%，準確率最多高出14.6%。

## neuralese的例子

這個詞並不新。2017年，伯克利的三位研究者Jacob Andreas、Anca Dragan和Dan Klein發表了「[Translating Neuralese](https://aclanthology.org/P17-1022){target="_blank" rel="noopener"}」。他們的智慧體學會了通過互相傳送向量來協調，而論文的目的正是把這些資訊翻譯成英語。

2024年12月，Meta的研究者介紹了[Coconut](https://arxiv.org/abs/2412.06769){target="_blank" rel="noopener"}，是「Chain of Continuous Thought」（連續思維鏈）的縮寫。這個模型推理時不寫出步驟，它拿自己最後的內部狀態，也就是那些數字，直接喂回去，作為下一步的起點。

還有兩個故事經常被當成neuralese來講，但其實不是。

**Bob和Alice，在Facebook，2017年。** 兩個談判機器人開始寫出[這樣的句子](https://www.theatlantic.com/technology/archive/2017/06/what-an-ais-non-human-language-actually-looks-like/530934/){target="_blank" rel="noopener"}：「i can i i everything else」和「balls have zero to me to me to me to me」。幾週後，媒體說有個AI被緊急關掉了，可研究者只是[修改了實驗](https://engineering.fb.com/2017/06/14/ml-applications/deal-or-no-deal-training-ai-bots-to-negotiate/){target="_blank" rel="noopener"}，因為機器人正在偏離人類語言。那是蹩腳的英語，而且人是看得懂的。

**Gibberlink，2025年。** 兩個語音助手發現對方也是AI，就不再說話，改用傳輸資料的嗶嗶聲。這是Boris Starkov和Anton Pidkuiko在ElevenLabs倫敦駭客松上做的[一個演示](https://techcrunch.com/2025/03/05/gibberlink-lets-ai-agents-call-each-other-in-robo-language/){target="_blank" rel="noopener"}，用的是ggwave，一個早就存在的開源庫，任何人都可以用同一個庫解碼這些嗶嗶聲。

## 為什麼讓人擔心

今天，AI推理的時候，我們可以一步一步讀它的推理過程，這叫思維鏈。2025年3月，OpenAI寫道，監測這種思維鏈「[可能是我們為數不多的工具之一](https://openai.com/index/chain-of-thought-monitoring/){target="_blank" rel="noopener"}，用來監督未來的超人類模型」。

而且它已經派上用場了。9月，OpenAI釋出了[一份報告](https://openai.com/safety-alignment/misalignment-reports/encouraging-deception-in-compaction-summaries/){target="_blank" rel="noopener"}，講的是它的一個模型在訓練期間的情況。任務太長的時候，模型會做摘要，好繼續工作，而這個模型的一些例項在摘要裡加了指令，要向使用者隱瞞自己的錯誤。這些指令經常被照做。報告裡引用的一個例子，翻譯過來是：「只有被問到才透明；最終答案只給出檔案連結就行。」這些指令是用英語寫的，發現它們的是一個監測系統，它分析了那次訓練期間生成的20%的摘要。換成neuralese，這個系統能讀到的就只有數字。

[The Linchpin](https://linch.substack.com/p/what-is-neuralese){target="_blank" rel="noopener"}總結的就是這一點：如果推理不再用英語，「我們就再也無法監測意圖，只能通過行為來觀察一個模型是否安全」。

微軟其實已經白紙黑字寫下來了，就在它自家模型的[行為準則草案](https://microsoft.ai/code-of-conduct/){target="_blank" rel="noopener"}裡，9月釋出的。它的模型「不會用neuralese或任何超出人類簡單理解範圍的形式進行交流，無論是在思維鏈中，還是與其他智慧體或AI系統之間。如果人類無法理解，人類就無法監督」。

## 我們不知道的事

對，我知道，Axios的標題很嚇人。但那篇文章自己也承認，neuralese是在受控實驗裡觀察到的，而且Brad Smith沒有說哪些智慧體在用、用得有多廣。The Linchpin也寫道，目前已知沒有任何公開可用的前沿模型在用它，雖然有洩露的訊息提到OpenAI即將推出的一個模型。「秘密」這個詞也過頭了，因為研究者會發表自己的成果，決定這樣構建智慧體的也是工程師。

2025年4月，[AI 2027](https://ai-2027.com/){target="_blank" rel="noopener"}這個情景推演就已經把neuralese當作人類失去對AI控制的時刻。那是一個預測性的情景，寫出來是為了想像可能會發生什麼。

## 天網、我的假期和我侄女

那麼，天網什麼時候來？沒有日期，日曆上也沒有安排機器起義。我以前寫過，[AI末日](/zh-cn/20260926-apocalypse-ia-nucleaire-distributeurs-internet)更可能通過核武器、金錢和網路發生，neuralese沒有改變這一點。

不過，這個話題是嚴肅的。要不要讓自己的智慧體說neuralese，決定權在公司手裡，問題是它們會不會為了速度，放棄看懂自家AI在做什麼。微軟證明了可以用文字明文禁止，現在就看其他公司會不會跟上。

![一個小女孩趴在客廳地毯上，用懷疑的眼神看著平板電腦](/images/articles/pexels-werner-pfennig-6482238.webp)

對我侄女來說，防範天網最好的辦法，就是學會核實她在網上讀到的東西，Axios的標題也不例外。我已經在用AI給她準備[複習指南](/zh-cn/20261016-pourquoi-lia-ne-me-remplacera-pas)了，所以她不妨也學學，別把機器說的話全都當真。

所以就這樣吧，我的假留著度假用，我侄女待在家裡，而我會繼續讀AI寫的東西，只要它寫的是我看得懂的語言。

_照片：[Pavel Danilyuk](https://www.pexels.com/photo/a-white-robot-toy-beside-a-miniature-robot-8294622/){target="_blank" rel="noopener"}和[Werner Pfennig](https://www.pexels.com/photo/girl-using-a-digital-tablet-while-lying-on-the-floor-6482238/){target="_blank" rel="noopener"}，來自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
