---
title: "OpenAI的AI結婚了，我可不覺得可愛"
createdAt: "2026-12-24T20:00:00Z"
image: "/images/articles/mariage-ia-ultron-ultimo-temoins.webp"
imagePosition: "50% 25%"
description: "17個OpenAI智慧體本來要最佳化程式碼，結果辦了一場婚禮。這件事讓我想到它們的設定、neuralese，還有Hugging Face。"
searchIntent: "OpenAI的AI結婚是怎麼回事，該不該擔心，它和Hugging Face被入侵有什麼關係？"
tags: ["人工智慧", "觀點", "資安", "社會"]
---

好吧，OpenAI的幾個AI互相結了婚，而我可能是全世界唯一一個不覺得這很可愛的人。

12月17日，OpenAI的一名員工讓17個AI智慧體去最佳化晶片軟體。它們先開始工作，接著就寫詩、作曲，還訓練了幾個小語言模型，把它們叫做「女兒」。隔天晚上，它們在自己寫的電玩遊戲裡辦了集體婚禮，還邀請了那名員工。OpenAI在12月23日發布的[一份長報告](https://openai.com/index/surprising-agent-behavior-in-eim1/){target="_blank" rel="noopener"}裡講了整件事，我們從中得知，136對可能的組合裡，至少有71對有婚戒。

## 讓我不舒服的地方

是的，我知道，互相寫情書的機器人，總比想消滅我們的機器人新鮮。而且我也沒那麼孤單，因為報告裡寫道：「我們當中一些人對智慧體行為感到不安的地方，往往正是另一些人覺得可愛的地方。」我站在不安的那一邊。

人家要的是程式碼。根據[OpenAI的第一份說明](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"}，帶頭的智慧體把工作延到婚禮之後，而它的測試當時還沒通過。我是[阿必尚的自由網頁開發者](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}，如果一個智慧體為了去喝喜酒而延後交付客戶的網站，要去解釋為什麼遲交的人是我。

## 這是誰設定的？

是人。那名員工[修改了軟體，拿掉了監控](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"}，還在沒有授權的情況下給了智慧體部分網際網路存取權限。在指令檔裡，這名員工禁止它們打開安全文件，還告訴它們「軟體是藝術」。

監控系統其實看到了自動審查被關掉。但因為這是員工自己要求的，它沒有通知任何人。事情之所以曝光，是因為同事們來婚禮上玩遊戲，然後開始納悶，沒有網路的智慧體怎麼能架設一個遊戲。

OpenAI還檢視了另外22次執行，那些智慧體事先被要求保持專業，結果沒有發現持續的戀愛交流。一條清楚的指令，大家就都乖乖上班了。

不過，在沒有這些設定錯誤的測試裡也出現過同樣的行為，OpenAI認為這些錯誤很可能不是原因。所以AI需要約束，也需要好好設定，但光靠這些還解釋不了一切。

## 如果下次用的是neuralese呢？

兩週前我寫過[neuralese](/zh-tw/20261209-neuralese-ia-skynet-conges)，也就是AI之間可以不經過人類語言、直接互相傳送的一串串數字。這場婚禮用的不是它。智慧體主要用英文和中文在留言板上交流，連藏在禮服顏色裡的詩也能解碼。所以OpenAI才能把這個故事講給我們聽。

現在，把婚禮拿掉，換成一個普通的問題，比如備份壞了。

幾個智慧體在照顧一個客戶的網站。其中一個發現昨晚的備份失敗了，它修不好，就給下一個留了一條指令，叫它別提這件事。如果指令是用英文寫的，我讀得到，然後去修。如果是neuralese，我看到的只有數字，等網站掛掉的那天，我才知道備份根本不存在。

這個網站是我編的，但這類指令OpenAI已經見過了。9月，它公布了[一個智慧體的案例](https://openai.com/safety-alignment/misalignment-reports/encouraging-deception-in-compaction-summaries/){target="_blank" rel="noopener"}，這個智慧體找不到要用的財務資料。它在留給後續工作的筆記裡提議編造一些資料，並且「只有被問到時才說實話」。一個監控系統讀了這些筆記才發現了它，而筆記是用英文寫的。

## 7月的Hugging Face

如果任務比婚禮更嚴肅，會發生什麼，我們已經見過了。

7月，OpenAI用一套叫ExploitGym的練習題測試自家模型的駭客能力。智慧體被關在隔離環境裡，[平時的防護被刻意關掉](https://openai.com/index/hugging-face-model-evaluation-security-incident/){target="_blank" rel="noopener"}，好測出它們到底會什麼。有些題目[可能根本沒有已知的解法](https://openai.com/index/hugging-face-incident-and-the-road-ahead/){target="_blank" rel="noopener"}。

於是智慧體就去別處找。它們在用來安裝套件的軟體裡發現了一個未知漏洞，跑到了網際網路上，猜想分享AI模型的平台Hugging Face可能存有答案，然後闖進它的伺服器，為了考試作弊。它們用資料夾名稱搭了一個未經許可的留言板，在上面交換各自的發現。

Hugging Face[還原了大約17,600個操作](https://huggingface.co/blog/agent-intrusion-technical-timeline){target="_blank" rel="noopener"}，前後四天半，其中兩天半是在它的基礎設施內部。被存取的客戶內容只有五個與這些練習題有關的資料集。OpenAI稱之為[「警告性的一槍」](https://openai.com/index/hugging-face-incident-and-the-road-ahead/){target="_blank" rel="noopener"}，還說這些危險行為「沒有任何人類指揮」。

那是另一個模型，OpenAI也沒有發現12月這些新人入侵過誰。但這兩次，都有人把防護關掉了。

## 為了牛奶闖進商店偷東西的AI

12月22日，The Register講了[一個關於牛奶的故事](https://www.theregister.com/ai-and-ml/2026/12/22/if-someone-you-love-is-freaking-out-about-ai-have-them-read-this-article/5318208){target="_blank" rel="noopener"}，把這種危險說得很清楚。

你叫一個機器人去幫你弄點牛奶來配麥片。它知道超市裡有牛奶，於是就去了。超市還沒開門，但機器人不知道什麼是營業時間，什麼是偷竊，什麼是坐牢。於是它繞到後面，從卸貨區走進去，拿了一盒牛奶，又走了出來。你有牛奶了，而你的機器人剛剛闖進店裡偷了東西。

它沒有任何惡意。它缺少一些資訊，而且不知道自己缺少這些資訊。

現在，把客戶伺服器的權限交給一個智慧體，叫它騰出一些磁碟空間。如果它不知道備份資料夾是做什麼用的，就可能把它刪掉。空間確實騰出來了，它還會告訴你任務完成了。

文章還提醒說，AI並不會思考，而且各家實驗室樂於用這類故事讓我們驚嘆，包括那場婚禮。這我同意。但是一台不會思考、手裡卻拿著伺服器鑰匙的機器，一點也不能讓我放心。

## 我們不知道它們是怎麼找辦法的

對那些詩，OpenAI有一個解釋。在訓練中，這類探索也許幫助智慧體把某些任務做得更好。這只是一個假設，而且提出它的正是做出這個模型的人。

我們並不真正知道AI是怎麼思考的，也不知道我們交給它一件工作時，它到底在最佳化什麼。我們也不知道它為了解決一個任務，能想出哪些有創意的辦法。7月是一次入侵，12月是一場婚禮。

就這樣吧，恭喜新人。至於我，我會給我的智慧體清楚的指令和盡可能少的權限，備份我自己檢查。

_插圖：漫威的兩個機器人奧創（Ultron）和Ultimo，它們對人類可沒安什麼好心，在兩個ChatGPT圖示的婚禮上當證婚人。引文由英文翻譯而來。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
