---
title: "氛圍編程的局限：歡迎來到NBA"
image: "/images/articles/welcomeToTheNBA.webp"
createdAt: "2026-04-23"
description: "Claude Code上氛圍編程（vibe coding）的局限：像Bronny James那樣進了場，卻沒為這一行付出代價。還有Anthropic在2026年4月上演的連續劇。"
searchIntent: "不掌握開發這一行的基本功，氛圍編程真的能讓你做出軟體嗎？"
tags: ["開發", "人工智慧", "Claude Code", "Anthropic", "氛圍編程", "觀點"]
---

氛圍編程（vibe coding）的局限，不管是在Claude Code上還是別的地方，用一個籃球回合就能說清楚。

## 「歡迎來到NBA」的時刻

2024年10月，20歲的Bronny James，籃球史上最偉大的球員之一的兒子，衝著Kevin Durant起跳扣籃。 
KD把他蓋了。 
蓋得很狠。 
解說員管這叫 *welcome to the league moment*，「孩子，歡迎來到NBA」，就是你發現真正的水準跟你想像的完全不是一回事的那一刻。

Bronny目前常規賽場均[2.9分、0.5個籃板和1.2次助攻](https://www.basketball-reference.com/players/j/jamesbr02.html){target="_blank" rel="noopener"}，打了42場。這是板凳末端球員的資料。這孩子有進步空間，這點沒問題，他年輕，運動能力強，基因也在那裡。但他能進湖人的名單，首先是因為LeBron James向球隊施壓，要跟自己的兒子一起打球。如果Bronny叫Bronny Smith（而不是James），他現在就在發展聯盟的South Bay，沒有人會談論他。

如果天賦跟不上，如果他停止進步，如果他的姓氏還是唯一的理由，Bronny的職業生涯就會跟Smush Parker一樣。Smush在2005到2007年是湖人的首發控衛，[生涯場均9分，5個賽季，6支球隊](https://www.basketball-reference.com/players/p/parkesm01.html){target="_blank" rel="noopener"}，然後去了中國，再然後就被人遺忘了。這種球員，[據Smush自己說](https://www.nbcsports.com/nba/news/smush-parker-kobe-bryant-refused-to-talk-to-me-during-lakers-practices){target="_blank" rel="noopener"}，Kobe告訴過他，他「沒有資格跟他說話」。

你應該看得出我想說什麼了。

## 氛圍編程師帶著特權入場

有了氛圍編程，靠著Claude Code、GPT或者Copilot，你帶著特權進了這場「比賽」。你用大白話敲提示詞來生成程式碼，得到一個看上去能用的結果，然後就部署了。 

你自我介紹說，你是開發者。

只不過，你的*welcome to the NBA moment*遲早會來。晚上11點伺服器當機的那天。安全審計查出大窟窿的那天。客戶問你為什麼200個使用者的資料庫有40 GB的那天。問題太具體、提示詞解決不了、你只能不靠AI自己除錯的那天。

或者是你把套餐裡的額度全部用光的那天。

## 我用Claude Code做什麼（以及不做什麼）

我寫程式碼十多年了。我一路學過來，靠的是Udemy、OpenClassrooms（那時候它還叫Site du Zéro）、Grafikart的PHP教程，還有沒有Stack Overflow、對著段錯誤熬過的那些不眠之夜。我在每月3歐元的OVH共享主機上手動傳過FTP。我把專案從jQuery遷移到Vue，從Vue 2遷移到Vue 3，從Nuxt 2遷移到Nuxt 3。我在星期天凌晨2點處理過合併衝突。 

**總之，氛圍編程出現之前，我就學會寫程式碼了。**

而今天，沒錯，我每天都用Claude Code。它讓我一次就搞定了職業生涯裡最複雜的Laravel專案，遊戲化系統、SaaS平台、API整合，這些本來要花我兩個星期。

我不做的事：

我不碰Skills，也不碰智慧體。就像你正在讀的這個部落格，我先自己寫程式碼（結構、邏輯、架構），然後讓Claude Code來修正和最佳化。 

**AI校對我的程式碼，它不替我寫程式碼。** 


開啟終端之前，我就知道自己想要什麼，我知道某個中介軟體為什麼在那裡，也知道某個Eloquent關聯為什麼是`hasMany`而不是`belongsToMany`。Claude Code讓我幹活更快，但不會代替我幹活。

氛圍編程師正好反過來。他們從一句提示詞開始，拿到結果，既不看程式碼也不看品質，就推到生產環境，不知道自己部署了什麼，也不明白它為什麼能跑。 

等到它跑不起來的那天，因為那天總會來，他們就傻眼了。

## 氛圍編程師是這一行的禍害

**氛圍編程師是這一行的禍害。**

每個人都應該用AI。我怪他們的，是他們把*生成程式碼*和*會寫程式碼*混為一談。他們從來沒遇到過[讓他們哭出來的bug](/zh-cn/20260707-je-suis-encore-vivant)。他們從來沒花過整個週末去弄明白，為什麼一個`float`會毀掉整個佈局。他們從來沒跟客戶解釋過，為什麼[把PrestaShop遷移到新域名](/zh-cn/20260331-migrer-prestashop-nouveau-nom-de-domaine)要一天，而不是三個小時。

他們什麼都靠提示詞，不看程式碼，不檢查品質，也不明白生成出來的東西會帶來什麼後果。

這就好比Bronny James在一場對初中生的友誼賽裡拿了30分，然後宣佈自己比Kobe還強，可是場合很重要，對手的強弱和失敗的經歷也很重要。

## 與此同時，在Anthropic……

好像這些還不夠似的，做Claude Code的Anthropic也接二連三地出洋相。給沒跟上的人簡單回顧一下2026年4月：

**原始碼洩露。** 


3月31日，Anthropic因為npm包裡落下的一個source map檔案，意外公開了Claude Code的全部原始碼，也就是[51.2萬行TypeScript、1,906個檔案](https://venturebeat.com/security/claude-code-512000-line-source-leak-attack-paths-audit-security-leaders){target="_blank" rel="noopener"}。幾個小時之內，程式碼就被映象到了GitHub上，被複刻了幾萬次。 

**先是降智，然後是Opus 4.7的慘敗。** 

Opus 4.6被悄悄降級了好幾個星期，回答變短，不好好聽指令，連正當的請求也拒絕。AMD的一位高階總監[寫道](https://github.com/anthropics/claude-code/issues/42796){target="_blank" rel="noopener"}：「Claude已經退步到了不能再信任它做複雜工程的地步」。4月16日釋出的Opus 4.7本來是要補救的，結果讓事情更糟：一個讓消耗最多增加35%的[新分詞器](https://www.anthropic.com/news/claude-opus-4-7){target="_blank" rel="noopener"}，一堆API的bug，還有推理得更少的「自適應推理」。Pro訂閱使用者問3個問題就到上限了。

**把Claude Code從Pro套餐裡拿掉。**

4月21日，Anthropic沒有發任何公告，就在定價頁面上把Claude Code從每月20美元的套餐裡拿掉了。原來打勾的地方變成了一道橫線。 
文件也被悄悄改了。社群有了反應之後，增長負責人說這是「[對2%新註冊使用者的測試](https://www.theregister.com/2026/04/22/anthropic_removes_claude_code_pro/){target="_blank" rel="noopener"}」，只不過公開頁面是對所有人都改了。

不用說，競爭對手OpenAI那邊馬上就開起了玩笑。

**還有下架Opus 4.5。** 在Reddit上，Opus 4.5粉絲的帖子越來越多（*「sad」*、*「heartbroken」*）。很多人認為它是最可靠的模型，它卻就這麼隨隨便便被下架了。

靠氛圍編程寫出來的原始碼洩露了，效能縮水，定價不透明，溝通一塌糊塗，對一家自稱「負責任的AI實驗室」的公司來說，這一下可夠嗆。

## 有門檻是件好事

好了。 
我說出來了。其實我覺得，這一行有門檻是件好事。

我不願意活在一個隨便什麼人花一天寫出個應用就自稱開發者的世界裡。就像我不願意相信，Bronny James因為父親是LeBron就配得上他在NBA的位置。

進步的空間是有的，Bronny有，氛圍編程師也有。Bronny可以下苦功，改進投籃（尤其是三分球，這孩子彈跳很好，但跳投難看得要命），練好防守，成為一個像樣的NBA球員。氛圍編程師可以學好基本功，弄懂AI生成的東西，成為真正的開發者。

但如果他們滿足於靠一個不是自己掙來的優勢待在那裡（一個靠LeBron的名字，另一些靠Claude Code的提示詞），從來不下必要的功夫去理解這場比賽，那麼他們的職業生涯就會像Smush Parker那樣收場，沒有人會記得他們的名字。

## 那我們這些老傢伙呢？

[有經驗的開發者會越來越值錢](/zh-cn/20261016-pourquoi-lia-ne-me-remplacera-pas)。當人人都能生成程式碼，價值就轉移到了另一些人身上，他們能**分清好程式碼和看上去好的程式碼**，能設計出規模上去了也撐得住的系統，能在AI產生幻覺的時候除錯，能做出提示詞裡沒有的技術決定。

而對像我這樣的開發者來說，人在阿必尚，付的是美元，賺的是非洲法郎，如果Anthropic把Claude Code從20美元漲到100美元，那就是從每月12,000非洲法郎漲到60,000非洲法郎。很多非洲開發者沒辦法說服自己花這筆錢。

## 寫給氛圍編程師和Anthropic

週末玩玩的氛圍編程師們，你們的*welcome to the NBA moment*就要來了，做好準備吧。

至於Anthropic，振作一點。我們選你們，是因為你們本該是這個行業裡負責任的大人，結果你們在星期二下午5點偷偷改定價頁面。

---
*[Jean-Luc Houédanou](https://houedanou.com)。對了……Smush Parker和J Cole單挑，誰會贏？*
