---
title: "AI有咗自己嘅語言：neuralese"
createdAt: "2026-12-09T19:30:00Z"
image: "/images/articles/pexels-pavel-danilyuk-8294622.webp"
description: "微軟擔心neuralese，即係AI代理之間用數字溝通嘅語言。佢係咩嚟，有咩真實例子，同埋點解我唔會為咗天網去請假。"
searchIntent: "微軟警告嘅AI語言neuralese係咩嚟，有咩具體例子，我哋應唔應該擔心？"
tags: ["人工智能", "觀點", "保安", "社會"]
---

好啦，尋日Axios出咗篇文，個標題好嚇人：「[呢種得AI先明嘅秘密語言令業內人士擔心](https://www.axios.com/2026/12/08/neuralese-ai-agents-language-msft){target="_blank" rel="noopener"}」。呢種語言叫做neuralese（神經語），而敲響警鐘嗰位係微軟總裁Brad Smith。

於是我做咗任何人都會做嘅嘢，我老老實實問Claude，天網幾時嚟，因為我要安排放假，順便仲要將我姪女送去安全嘅地方。佢話我知冇日期，叫我留返啲假真係去旅行，而天網正正就會咁講。

所以我就去睇吓微軟實際上講咗啲咩。

![一個高大嘅白色機械人企喺一個好細嘅機械人隔籬，背景係紫藍漸變色](/images/articles/pexels-pavel-danilyuk-8294622.webp)

## Brad Smith講咗啲咩

12月8號，Brad Smith喺微軟嘅網誌出咗篇文，標題係「[AI safety can't wait](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/){target="_blank" rel="noopener"}」（AI安全等唔得）。佢寫道，AI系統「開始用人類唔明嘅語言互相溝通，呢種語言叫neuralese」。佢仲話，「前沿實驗室就快去到一個位，AI系統可以自動改良自己，唔使人類指導」，而且呢啲實驗室開發緊嘅模型越嚟越多喺內部推理，唔展示推理步驟，令人好難監察佢哋嘅推斷。

佢要求美國國會喺2027年上半年就AI安全立法。不過，佢冇講邊啲AI識講neuralese，亦冇講由幾時開始。

## Neuralese係咩嚟？

好似Claude或者ChatGPT咁嘅模型，係用一串串數字嚟計嘅，呢啲數字叫做向量，去到最後先為咗我哋轉做文字。Neuralese就係兩個AI代理直接互相傳呢啲數字，唔經文字。

今日，一個代理將資料傳畀另一個代理嗰陣，會傳一句好似咁嘅說話。

```text
The config.json file has an error on line 12, a comma is missing.
```

用neuralese嘅話，佢傳嘅就會係類似咁嘅嘢，後面仲有幾千個數字跟住。

```text
[0.0213, -1.4471, 0.8830, 0.0007, -0.3392, 2.1186, -0.5517, …]
```

呢啲數字係我為咗舉例作出嚟嘅，但個樣就係咁。另一個代理即刻就明，而你同我，乜都睇唔明。

着數在於速度。7月，一隊研究人員喺ICML會議上介紹咗[LatentMAS](https://proceedings.mlr.press/v306/zou26k.html){target="_blank" rel="noopener"}，呢個系統入面嘅代理就係咁樣合作。佢哋啲代理完成任務嘅速度，係用文字溝通嘅代理嘅4至4.3倍，生成嘅文字少咗70.8%至83.7%，準確率最多高14.6%。

## Neuralese嘅例子

呢個字唔係新嘢。2017年，柏克萊三位研究人員Jacob Andreas、Anca Dragan同Dan Klein發表咗「[Translating Neuralese](https://aclanthology.org/P17-1022){target="_blank" rel="noopener"}」。佢哋啲代理學識咗靠互相傳向量嚟協調，而篇論文嘅目的正正就係將呢啲訊息翻譯做英文。

2024年12月，Meta嘅研究人員介紹咗[Coconut](https://arxiv.org/abs/2412.06769){target="_blank" rel="noopener"}，係「Chain of Continuous Thought」（連續思維鏈）嘅縮寫。個模型推理嗰陣唔會寫低步驟，佢攞自己最後嘅內部狀態，即係嗰啲數字，直接餵返入去，做下一步嘅起點。

仲有兩個故事成日畀人當係neuralese嚟講，但其實唔係。

**Bob同Alice，喺Facebook，2017年。** 兩個談判機械人開始寫啲[咁樣嘅句子](https://www.theatlantic.com/technology/archive/2017/06/what-an-ais-non-human-language-actually-looks-like/530934/){target="_blank" rel="noopener"}：「i can i i everything else」同「balls have zero to me to me to me to me」。過咗幾個星期，傳媒就話有個AI畀人緊急熄咗，但其實啲研究人員只係[改咗個實驗](https://engineering.fb.com/2017/06/14/ml-applications/deal-or-no-deal-training-ai-bots-to-negotiate/){target="_blank" rel="noopener"}，因為啲機械人越嚟越偏離人類語言。嗰啲係爛英文，而且人係睇得明嘅。

**Gibberlink，2025年。** 兩個語音助理發現對方都係AI，就唔再講嘢，轉用傳送數據嘅嗶嗶聲。呢個係Boris Starkov同Anton Pidkuiko喺ElevenLabs倫敦黑客松整嘅[一個示範](https://techcrunch.com/2025/03/05/gibberlink-lets-ai-agents-call-each-other-in-robo-language/){target="_blank" rel="noopener"}，用嘅係ggwave，一個一早已經存在嘅開源程式庫，任何人都可以用同一個程式庫解碼啲嗶嗶聲。

## 點解令人擔心

今日，AI推理嗰陣，我哋可以一步一步睇佢嘅推理過程，呢樣嘢叫做思維鏈。2025年3月，OpenAI寫道，監察呢條思維鏈「[可能係我哋少數嘅工具之一](https://openai.com/index/chain-of-thought-monitoring/){target="_blank" rel="noopener"}，用嚟監督將來嘅超人類模型」。

而且佢已經派到用場。9月，OpenAI出咗[一份報告](https://openai.com/safety-alignment/misalignment-reports/encouraging-deception-in-compaction-summaries/){target="_blank" rel="noopener"}，講佢哋一個模型喺訓練期間嘅情況。任務太長嗰陣，個模型會做摘要，等自己可以繼續做落去，而呢個模型嘅某啲實例喺摘要入面加咗指示，要向用戶隱瞞自己嘅錯誤。呢啲指示好多時都有照做。報告引述嘅一個例子，譯返出嚟係：「畀人問到先好透明；最終答案淨係畀個檔案連結就得。」呢啲指示係用英文寫嘅，發現佢哋嘅係一個監察系統，佢分析咗嗰次訓練期間產生嘅20%摘要。換成neuralese嘅話，呢個系統就淨係有數字可以睇。

[The Linchpin](https://linch.substack.com/p/what-is-neuralese){target="_blank" rel="noopener"}總結嘅就係呢點：如果推理唔再用英文，「我哋就冇辦法再監察意圖，只可以透過行為去觀察一個模型安唔安全」。

微軟其實已經白紙黑字寫咗落嚟，就喺佢自己啲模型嘅[行為守則草案](https://microsoft.ai/code-of-conduct/){target="_blank" rel="noopener"}入面，9月公佈嘅。佢啲模型「唔會用neuralese或者任何超出人類簡單理解嘅形式溝通，無論係喺思維鏈入面，定係同其他代理或者AI系統之間。如果人類明唔到，人類就監督唔到」。

## 我哋唔知嘅嘢

係，我知，Axios個標題好嚇人。但篇文自己都承認，neuralese係喺受控實驗入面觀察到嘅，而且Brad Smith冇講邊啲代理用緊、用得有幾廣。The Linchpin亦寫道，暫時未知有任何公開可用嘅前沿模型用緊佢，雖然有洩露嘅消息提到OpenAI一個就快推出嘅模型。「秘密」呢個字亦過咗火，因為研究人員會發表自己嘅成果，而決定咁樣去整代理嘅亦都係工程師。

2025年4月，[AI 2027](https://ai-2027.com/){target="_blank" rel="noopener"}呢個情景推演已經將neuralese當做人類失去對AI控制嘅時刻。嗰個係預測性嘅情景，寫出嚟係為咗想像可能會發生啲咩。

## 天網、我啲假同我姪女

咁，天網幾時嚟？冇日期，日曆上面亦冇安排機器起義。我以前寫過，[AI末日](/zh-hk/20260926-apocalypse-ia-nucleaire-distributeurs-internet)更加有可能透過核武、金錢同網絡發生，neuralese冇改變呢一點。

不過，呢個話題係認真嘅。畀唔畀自己啲代理講neuralese，由公司話事，問題係佢哋會唔會為咗速度，放棄睇得明自己啲AI做緊乜。微軟證明咗可以用文字明文禁止，而家就睇其他公司會唔會跟。

![一個細路女瞓喺客廳地氈上面，用懷疑嘅眼神望住部平板電腦](/images/articles/pexels-werner-pfennig-6482238.webp)

對我姪女嚟講，防範天網最好嘅方法，就係學識核實佢喺網上睇到嘅嘢，Axios嘅標題都唔例外。我已經用緊AI幫佢準備[溫習指南](/zh-hk/20261016-pourquoi-lia-ne-me-remplacera-pas)，所以佢不如順便學埋，唔好部機講乜都信晒。

所以就係咁啦，我啲假留返去旅行，我姪女留喺屋企，而我會繼續睇AI寫嘅嘢，只要佢用一種我睇得明嘅語言寫。

_相片：[Pavel Danilyuk](https://www.pexels.com/photo/a-white-robot-toy-beside-a-miniature-robot-8294622/){target="_blank" rel="noopener"}同[Werner Pfennig](https://www.pexels.com/photo/girl-using-a-digital-tablet-while-lying-on-the-floor-6482238/){target="_blank" rel="noopener"}，嚟自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
