---
title: "Vibe coding嘅局限：歡迎嚟到NBA"
image: "/images/articles/welcomeToTheNBA.webp"
createdAt: "2026-04-23"
description: "喺Claude Code上面vibe coding嘅局限：好似Bronny James咁入到場，但係冇為呢行付出過代價。仲有Anthropic喺2026年4月上演嘅連續劇。"
searchIntent: "唔掌握開發呢行嘅基本功，vibe coding真係可以令你整到軟件出嚟？"
tags: ["開發", "人工智能", "Claude Code", "Anthropic", "vibe coding", "觀點"]
---

Vibe coding嘅局限，無論係喺Claude Code定係其他地方，用一個籃球回合就講得晒。

## 「歡迎嚟到NBA」嘅時刻

2024年10月，20歲嘅Bronny James，籃球史上最偉大球員之一嘅個仔，衝住Kevin Durant起跳入樽。 
KD封咗佢。 
封得好狠。 
評述員叫呢種做 *welcome to the league moment*，「細路，歡迎嚟到NBA」，即係你發現真正嘅水平同你想像中完全係兩回事嗰一刻。

Bronny目前常規賽場均[2.9分、0.5個籃板同1.2次助攻](https://www.basketball-reference.com/players/j/jamesbr02.html){target="_blank" rel="noopener"}，打咗42場。呢啲係板凳最尾嗰啲球員嘅數字。呢個細路有進步空間，冇得拗，佢後生，運動能力好，基因又喺度。但係佢入到湖人嘅名單，首先係因為LeBron James向球隊施壓，要同自己個仔一齊打波。如果Bronny叫Bronny Smith（而唔係James），佢而家就喺發展聯盟嘅South Bay，冇人會講起佢。

如果天份跟唔上，如果佢停滯不前，如果佢個姓仲係唯一嘅理由，Bronny嘅職業生涯就會同Smush Parker一樣。Smush喺2005到2007年係湖人嘅正選控衛，[生涯場均9分，5個球季，6支球隊](https://www.basketball-reference.com/players/p/parkesm01.html){target="_blank" rel="noopener"}，之後去咗中國，再之後就冇人記得。呢種球員，[據Smush自己講](https://www.nbcsports.com/nba/news/smush-parker-kobe-bryant-refused-to-talk-to-me-during-lakers-practices){target="_blank" rel="noopener"}，Kobe同佢講過，佢「冇資格同佢講嘢」。

你應該睇得出我想講咩。

## Vibe coder帶住特權入場

有咗vibe coding，靠Claude Code、GPT或者Copilot，你帶住特權入咗呢場「比賽」。你用日常說話打prompt嚟生成代碼，得到一個睇落用得嘅結果，然後就部署。 

你介紹自己嗰陣，話自己係開發者。

不過，你嘅*welcome to the NBA moment*遲早會嚟。夜晚11點伺服器死咗嗰日。保安審計揭出個大窿嗰日。客戶問你點解200個用戶嘅資料庫有40 GB嗰日。個問題太特定、prompt搞唔掂、你要唔靠AI自己除錯嗰日。

或者係你用晒個計劃入面所有額度嗰日。

## 我用Claude Code做咩（同埋唔做咩）

我寫code寫咗十幾年。我一路學上嚟，靠嘅係Udemy、OpenClassrooms（嗰陣佢仲叫Site du Zéro）、Grafikart嘅PHP教學，同埋冇Stack Overflow、對住segfault捱通宵嘅嗰啲夜晚。我喺每月3歐元嘅OVH共享主機上面手動傳過FTP。我將項目由jQuery搬去Vue，由Vue 2搬去Vue 3，由Nuxt 2搬去Nuxt 3。我喺星期日凌晨2點搞過merge conflict。 

**總之，未有vibe coding之前，我已經學識寫code。**

而今日，係，我日日都用Claude Code。佢令我一次過搞掂咗職業生涯入面最複雜嘅Laravel項目，遊戲化系統、SaaS平台、API整合，呢啲本來要用我兩個禮拜。

我唔做嘅嘢：

我唔掂Skills，亦都唔掂agent。就好似你睇緊嘅呢個網誌咁，我先自己寫code（結構、邏輯、架構），跟住叫Claude Code幫手執同優化。 

**AI校對我嘅code，佢唔會幫我寫code。** 


打開終端機之前，我已經知自己想要啲咩，我知某個middleware點解喺嗰度，亦都知某個Eloquent關聯點解係`hasMany`而唔係`belongsToMany`。Claude Code令我做嘢快咗，但係冇取代我做嘢。

Vibe coder就啱啱相反。佢哋由一句prompt開始，攞咗個結果，唔睇code亦都唔睇質素，就推上production，唔知自己部署咗啲咩，亦都唔明點解佢行得到。 

到佢行唔到嗰日，因為嗰日實會嚟，佢哋就冇晒符。

## Vibe coder係呢行嘅禍害

**Vibe coder係呢行嘅禍害。**

個個都應該用AI。我怪佢哋嘅，係佢哋將*生成代碼*同*識寫code*撈亂咗。佢哋從來未遇過[令佢哋喊出嚟嘅bug](/zh-hk/20260707-je-suis-encore-vivant)。佢哋從來未試過用成個週末去搞清楚，點解一個`float`會整散晒成個版面。佢哋從來未試過同客戶解釋，點解[將PrestaShop搬去新域名](/zh-hk/20260331-migrer-prestashop-nouveau-nom-de-domaine)要一日，而唔係三個鐘。

佢哋乜都靠prompt，唔睇code，唔檢查質素，亦都唔明生成出嚟嘅嘢會帶嚟咩後果。

就好似Bronny James喺一場對初中生嘅友誼賽攞咗30分，跟住宣佈自己勁過Kobe咁，但係場合好重要，對手有幾強同輸過嘅經驗都一樣咁重要。

## 同一時間，喺Anthropic……

好似呢啲仲未夠咁，整Claude Code嘅Anthropic仲要一鑊接一鑊。幫冇跟開嘅人簡單重溫吓2026年4月：

**原始碼外洩。** 


3月31號，Anthropic因為npm套件入面漏低咗一個source map檔案，意外公開咗Claude Code嘅全部原始碼，即係[51.2萬行TypeScript、1,906個檔案](https://venturebeat.com/security/claude-code-512000-line-source-leak-attack-paths-audit-security-leaders){target="_blank" rel="noopener"}。幾個鐘之內，啲code就畀人mirror咗上GitHub，畀人fork咗幾萬次。 

**先係閹割，跟住係Opus 4.7嘅慘劇。** 

Opus 4.6畀人靜靜雞降級咗幾個禮拜，答案短咗，唔好好聽指令，連正當嘅要求都拒絕。AMD一位高級總監[寫道](https://github.com/anthropics/claude-code/issues/42796){target="_blank" rel="noopener"}：「Claude已經退步到唔可以再信佢做複雜工程嘅地步」。4月16號推出嘅Opus 4.7本來係要補鑊，結果搞到仲衰：一個令用量最多升35%嘅[新tokenizer](https://www.anthropic.com/news/claude-opus-4-7){target="_blank" rel="noopener"}，一堆API嘅bug，仲有推理得更少嘅「自適應推理」。Pro訂閱用戶問3條問題就到頂。

**將Claude Code由Pro計劃度攞走。**

4月21號，Anthropic冇出任何公告，就喺定價頁面將Claude Code由每月20美元嘅計劃度攞走咗。原本有剔號嘅位變咗條橫線。 
文件亦都畀人靜靜雞改咗。社群有反應之後，增長主管話呢個係「[對2%新註冊用戶嘅測試](https://www.theregister.com/2026/04/22/anthropic_removes_claude_code_pro/){target="_blank" rel="noopener"}」，不過公開頁面係對所有人都改咗。

唔使講，對手OpenAI嗰邊即刻就開始抽水。

**仲有下架Opus 4.5。** 喺Reddit，Opus 4.5粉絲嘅post越嚟越多（*「sad」*、*「heartbroken」*）。好多人覺得佢係最可靠嘅模型，佢就咁求其其畀人下架咗。

用vibe coding寫出嚟嘅原始碼外洩，效能縮水，定價唔透明，溝通一塌糊塗，對一間自稱「負責任嘅AI實驗室」嘅公司嚟講，呢鑊真係幾大。

## 有門檻係好事

好喇。 
我講咗出嚟。其實我覺得，呢行有門檻係好事。

我唔想活喺一個隨便邊個用一日寫個應用程式出嚟就自稱開發者嘅世界。就好似我唔肯信，Bronny James因為老豆係LeBron就值得佢喺NBA嘅位置。

進步空間係有嘅，Bronny有，vibe coder都有。Bronny可以落苦功，練好射波（特別係三分波，呢個細路彈跳好勁，但係佢個跳投衰到極），練好防守，成為一個似樣嘅NBA球員。Vibe coder可以學好基本功，搞明AI生成嘅嘢，成為真正嘅開發者。

但係如果佢哋滿足於靠一個唔係自己賺返嚟嘅優勢留喺度（一個靠LeBron個名，另一啲靠Claude Code嘅prompt），從來唔落必要嘅功夫去理解呢場比賽，咁佢哋嘅職業生涯就會好似Smush Parker咁收場，冇人會記得佢哋個名。

## 咁我哋呢班老餅呢？

[有經驗嘅開發者會越嚟越值錢](/zh-hk/20261016-pourquoi-lia-ne-me-remplacera-pas)。當個個都生成到代碼，價值就會轉移到另一啲人身上，佢哋可以**分得清好嘅code同睇落好嘅code**，設計到規模大咗都頂得住嘅系統，喺AI產生幻覺嘅時候識得除錯，做到prompt入面冇嘅技術決定。

而對好似我咁嘅開發者嚟講，人喺阿比讓，畀嘅係美元，賺嘅係非洲法郎，如果Anthropic將Claude Code由20美元加到100美元，即係由每月12,000非洲法郎加到60,000非洲法郎。好多非洲開發者都說服唔到自己使呢筆錢。

## 寫畀vibe coder同Anthropic

週末玩吓嘅vibe coder們，你哋嘅*welcome to the NBA moment*就快到，準備定啦。

至於Anthropic，畀心機啲啦。我哋揀你哋，係因為你哋本來應該係呢個行業入面負責任嘅大人，結果你哋喺星期二下晝5點靜靜雞改定價頁面。

---
*[Jean-Luc Houédanou](https://houedanou.com)。係呢……Smush Parker同J Cole單挑，邊個會贏？*
