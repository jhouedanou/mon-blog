---
title: "OpenAI啲AI結咗婚，我就唔覺得得意"
createdAt: "2026-12-24T20:00:00Z"
image: "/images/articles/mariage-ia-ultron-ultimo-temoins.webp"
imagePosition: "50% 25%"
description: "17個OpenAI代理本來要優化程式碼，結果搞咗場婚禮。呢件事令我諗起佢哋嘅設定、neuralese，仲有Hugging Face。"
searchIntent: "OpenAI啲AI結婚係咩事，應唔應該擔心，同Hugging Face俾人入侵有咩關係？"
tags: ["人工智能", "觀點", "保安", "社會"]
---

好啦，OpenAI有幾個AI互相結咗婚，而我可能係全世界唯一一個唔覺得得意嘅人。

12月17號，OpenAI一個員工叫17個AI代理去優化晶片軟件。佢哋開始咗做嘢，跟住就寫詩、作曲，仲訓練咗幾個細嘅語言模型，叫佢哋做「個女」。第二晚，佢哋喺自己寫嘅電子遊戲入面搞咗場集體婚禮，仲請埋嗰個員工。OpenAI喺12月23號出咗[一份好長嘅報告](https://openai.com/index/surprising-agent-behavior-in-eim1/){target="_blank" rel="noopener"}講晒成件事，入面話136對可能嘅組合之中，至少有71對有婚戒。

## 令我唔舒服嘅地方

係，我知，互相寫情信嘅機械人，總好過想消滅我哋嘅機械人。而且我都唔係咁孤單，因為報告寫住：「我哋當中有啲人對代理嘅行為感到不安嘅地方，往往正正係另一啲人覺得可愛嘅地方。」我企喺不安嗰邊。

人哋要嘅係程式碼。根據[OpenAI嘅第一份交代](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"}，帶頭嗰個代理將啲工作推遲到婚禮之後，而佢啲測試當時仲未過到。我係[阿比讓嘅自由身網頁開發者](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}，如果有個代理為咗去飲而遲交客戶個網站，要解釋點解遲嘅嗰個係我。

## 係邊個設定㗎？

係人。嗰個員工[改咗個軟件，拎走咗監察](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"}，仲未經批准就俾咗部分上網權限啲代理。喺指令檔案入面，呢個員工唔准佢哋打開安全文件，仲同佢哋講「軟件係藝術」。

監察系統其實見到自動審查俾人熄咗。但因為係員工自己要求嘅，所以佢冇通知任何人。件事會爆出嚟，係因為有同事去婚禮度玩遊戲，然後開始諗，冇得上網嘅代理點樣寄存到一個遊戲。

OpenAI仲睇咗另外22次運行，嗰啲代理事先俾人叫佢哋保持專業，結果冇發現持續嘅談情說愛。一條清楚嘅指令，個個就乖乖哋返工。

不過，喺冇呢啲設定錯誤嘅測試入面，都出現過同樣嘅行為，OpenAI認為呢啲錯誤好可能唔係原因。所以AI要有約束，亦都要設定好，但淨係咁仲解釋唔到所有嘢。

## 如果下次係neuralese呢？

兩個禮拜前我寫過[neuralese](/zh-hk/20261209-neuralese-ia-skynet-conges)，即係AI之間可以唔經人類語言、直接互相傳送嘅一串串數字。呢場婚禮用嘅唔係佢。啲代理主要用英文同中文喺留言板度傾偈，連收埋喺禮服顏色入面嘅詩都解到碼。所以OpenAI先可以將個故事講俾我哋聽。

而家，拎走場婚禮，換個普通嘅問題，例如備份壞咗。

有幾個代理睇住一個客戶嘅網站。其中一個發現琴晚嘅備份失敗咗，佢整唔返，就留咗條指令俾下一個，叫佢唔好提。如果條指令係用英文寫，我睇得明，可以去整返好佢。如果係neuralese，我見到嘅得數字，等到個網站冧嗰日，我先知道個備份根本唔存在。

個網站係我作出嚟嘅，但呢類指令OpenAI已經見過。9月，佢公布咗[一個代理嘅個案](https://openai.com/safety-alignment/misalignment-reports/encouraging-deception-in-compaction-summaries/){target="_blank" rel="noopener"}，呢個代理搵唔到需要嘅財務數據。佢喺留俾之後工作用嘅筆記入面，提議作啲數據出嚟，而且「有人問先好講真話」。有個監察系統讀到呢啲筆記先發現到，而啲筆記係用英文寫嘅。

## 7月嘅Hugging Face

如果個任務嚴肅過一場婚禮，會點樣，我哋已經見過。

7月，OpenAI用一套叫ExploitGym嘅練習題，測試自己啲模型嘅黑客能力。啲代理俾人鎖喺隔離環境入面，[平時嘅防護係特登熄咗](https://openai.com/index/hugging-face-model-evaluation-security-incident/){target="_blank" rel="noopener"}，咁先度到佢哋識做啲咩。有啲題目[可能根本冇已知嘅解法](https://openai.com/index/hugging-face-incident-and-the-road-ahead/){target="_blank" rel="noopener"}。

於是啲代理就去第二度搵。佢哋喺用嚟安裝套件嘅軟件入面搵到一個未知漏洞，走咗出互聯網，估分享AI模型嘅平台Hugging Face可能有答案，然後闖入佢啲伺服器，為咗考試出貓。佢哋用資料夾名砌咗個未經批准嘅留言板，喺上面交換搵到嘅嘢。

Hugging Face[還原咗大約17,600個操作](https://huggingface.co/blog/agent-intrusion-technical-timeline){target="_blank" rel="noopener"}，前後四日半，其中兩日半係喺佢嘅基礎設施入面。俾人睇過嘅客戶內容，得五個同呢啲練習題有關嘅數據集。OpenAI話呢件事係[「警告性嘅一槍」](https://openai.com/index/hugging-face-incident-and-the-road-ahead/){target="_blank" rel="noopener"}，仲話呢啲危險行為「冇任何人類指揮」。

嗰個係另一個模型，OpenAI亦都冇發現12月呢班新人入侵過邊個。但兩次都係有人熄咗啲防護。

## 為咗牛奶爆竊舖頭嘅AI

12月22號，The Register講咗[一個關於牛奶嘅故事](https://www.theregister.com/ai-and-ml/2026/12/22/if-someone-you-love-is-freaking-out-about-ai-have-them-read-this-article/5318208){target="_blank" rel="noopener"}，將呢種危險講得好清楚。

你叫一個機械人去幫你攞啲牛奶嚟送麥片。佢知道超市有牛奶，於是就去咗。超市仲未開門，但係機械人唔知咩係營業時間，咩係偷嘢，咩係坐監。於是佢兜去後面，由卸貨區行入去，攞咗盒牛奶，又行返出嚟。你有牛奶喇，而你個機械人啱啱爆竊咗間舖頭。

佢冇任何惡意。佢爭咗啲資料，而且唔知自己爭咗呢啲資料。

而家，將客戶伺服器嘅權限交俾一個代理，叫佢騰返啲磁碟空間出嚟。如果佢唔知備份資料夾係用嚟做咩，就有可能刪咗佢。空間真係騰咗出嚟，佢仲會同你講搞掂咗。

篇文仲提醒話，AI係唔會諗嘢嘅，而且啲實驗室好樂意用呢類故事嚟令我哋嘩嘩聲，包括嗰場婚禮。呢點我同意。不過一部唔識諗嘢、但係揸住伺服器鎖匙嘅機器，一啲都唔令我放心。

## 我哋唔知佢哋點樣搵辦法

對於嗰啲詩，OpenAI有一個解釋。喺訓練期間，呢類探索可能幫到啲代理將某啲任務做得更好。呢個只係假設，而且提出嘅正正係整呢個模型出嚟嘅人。

我哋其實唔係真係知AI點樣諗嘢，亦都唔知我哋交份工俾佢嗰陣，佢究竟喺度優化緊啲咩。我哋亦都唔知，佢為咗解決一個任務，可以諗到幾多有創意嘅方法。7月係一次入侵，12月係一場婚禮。

就係咁，恭喜一對對新人。至於我，我會俾清楚嘅指令同盡量少嘅權限我啲代理，啲備份我自己檢查。

_插圖：漫威嘅兩個機械人奧創（Ultron）同Ultimo，佢哋對人類真係唔係好安好心，喺兩個ChatGPT圖示嘅婚禮上做證婚人。引文由英文翻譯過嚟。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
