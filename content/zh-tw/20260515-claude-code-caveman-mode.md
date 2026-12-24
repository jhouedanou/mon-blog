---
title: "Claude Code穴居人模式：少說廢話"
image: "/images/articles/claude-caveman.webp"
createdAt: "2026-05-15"
updatedAt: "2026-11-08T12:00:00Z"
description: "Claude Code穴居人模式讓智慧體像穴居人一樣說話：token更少，程式碼不變。Caveman 4.1怎麼裝，到底能省多少。"
searchIntent: "怎樣用Caveman外掛減少Claude Code的token消耗。"
tags: ["教學", "開發", "人工智慧"]
---

> *少token能行，幹嘛多token。*

Claude Code穴居人模式的出發點是：你用Claude是按token付錢的，而Claude話很多。它解釋，它換個說法再講一遍，它誇你，它先準備一段漂亮的開場白，然後才寫下兩行有用的程式碼。

Julius Brussee受夠了，於是發布了[Caveman](https://github.com/JuliusBrussee/caveman)，一個給Claude Code（以及30多種其他AI智慧體）用的外掛，強迫智慧體像穴居人一樣說話。**腦子還是大。嘴巴變小。**

專案的README在2026年5月宣稱，在10個真實提示詞上，平均能**減少65%的輸出token**，長篇解釋最多減少87%，技術準確性保持100%。更近的測量結果就低調多了（見下文）。

---

## 前後對比

**普通Claude（69個token）**：

> 「你的React元件之所以重新渲染，很可能是因為你在每個渲染週期都建立了一個新的物件引用。當你把內聯物件作為prop傳遞時，React的淺比較每次都會把它看成不同的物件，從而觸發重新渲染。我建議使用useMemo來快取這個物件。」

**穴居人Claude（19個token）**：

> 「每次渲染新物件引用。內聯物件prop = 新引用 = 重新渲染。用useMemo包住。」

修復方法一樣，token少了大約72%。

---

## 穴居人模式的原理

Caveman往智慧體裡放一個*skill*檔案。這個skill告訴它：不要廢話，不要客套，可以用殘缺的句子，程式碼和路徑要逐位元組保留。

具體到Claude Code，有一個hook會在每次會話時寫一個小小的標誌檔案，所以Claude從第一條訊息起就說穴居人話，你不用輸入`/caveman`。

有個好玩的事，2026年3月的一篇論文（[*Brevity Constraints Reverse Performance Hierarchies in Language Models*](https://arxiv.org/abs/2604.00025)）表明，在某些基準測試上，強迫大模型說得簡潔，準確率能提高26個百分點。

---

## 在Claude Code裡安裝穴居人模式

一行命令就夠了。指令碼會檢測出所有已安裝的智慧體，並給每一個放好skill。它需要Node.js 22.13+，重複執行也沒問題。下面的命令固定在4.1.0版，這一版發布於2026年11月8日，也是本次更新時[官方安裝頁](https://github.com/JuliusBrussee/caveman/blob/main/INSTALL.md)上的版本。最新版本號請到那裡檢視。

### macOS、Linux、WSL、Git Bash

```bash
curl -fsSL https://raw.githubusercontent.com/JuliusBrussee/caveman/v4.1.0/install.sh | bash
```

### Windows（PowerShell 5.1+）

```powershell
irm https://raw.githubusercontent.com/JuliusBrussee/caveman/v4.1.0/install.ps1 | iex
```

大約需要30秒，沒有安裝的智慧體會被跳過。想先看看指令碼會做什麼，又不寫入任何東西，就把`| bash`換成`| bash -s -- --dry-run`。

### 只裝Claude Code，或者只要skill

只給Claude Code裝，以外掛的形式：

```bash
claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman
```

如果你已經在Claude Code會話裡，用斜槓命令也一樣：先`/plugin marketplace add JuliusBrussee/caveman`，再`/plugin install caveman@caveman`。

如果你只想要簡短的回答，其他的都不要：

```bash
npx skills add JuliusBrussee/caveman -g
```

### 完整的CLI，第4版新增

從4.0版起，[README](https://github.com/JuliusBrussee/caveman#install){target="_blank" rel="noopener"}主推的是另一條命令，它還會安裝`caveman`命令列工具和它的代理（也就是後面要講的那些「石頭」）：

```bash
npx @caveman-ai/cli@latest
```

它會找到你的智慧體和登入資訊，顯示它要改什麼，然後等你按回車。如果你在4.0之前就裝過Caveman，要保留`@latest`，因為不加的話，執行的會是你機器上的舊版本。

**觸發方法**：輸入`/caveman`，或者說「*talk like caveman*」。想恢復正常：「*stop caveman*」、「*normal mode*」或`/caveman off`。

> 如果安裝程式不順利，就在倉庫的副本裡開啟你的智慧體，對它說「*Read CLAUDE.md and INSTALL.md, install caveman for me.*」 智慧體會自己完成安裝。

**檢查**：Claude Code的狀態列會顯示`[CAVEMAN]`。用`claude plugin update caveman@caveman`來**更新**外掛（用短名稱`caveman`會失敗），然後重啟Claude Code。

---

## 咕嚕等級

Caveman有三種強度，看你受得了多少：

| 命令 | 風格 |
| --- | --- |
| `/caveman` | 預設的穴居人，殘缺句子 |
| `/ultracave`（或`/caveman ultra`） | 電報體，只留關鍵詞 |
| `/megacave`（或`/caveman wenyan`） | 文言文，更短 |

隨時可以切換：`/caveman ultra`。以前的`lite`和`full`兩個等級已經併入`/caveman`。`/caveman status`顯示當前模式。想選定新會話啟動時用哪個模式，就把`{"defaultMode": "ultracave"}`寫進`~/.config/caveman/config.json`。

---

## 有用的命令

| 命令 | 作用 |
| --- | --- |
| `/caveman [level]` | 壓縮每一條回答，直到會話結束 |
| `/caveman-commit` | Conventional Commit格式的提交資訊，標題不超過50個字元 |
| `/caveman-review` | 一行式PR評論：`L42: 🔴 null deref. Guard it.` |
| `/caveman-stats` | Claude Code本次會話的真實token用量 |
| `/caveman-compress <file>` | 用穴居人話重寫一個記憶檔案（比如`CLAUDE.md`），並保留備份。視檔案而定，token減少23%到49%，**之後每次會話都有效** |
| `/caveman-help` | 一屏看完所有模式和命令 |
| `caveman-shrink` | 壓縮MCP工具描述的MCP中介軟體（可選，安裝時加上：`--with-mcp-shrink`，後面跟MCP伺服器的命令） |
| `cavecrew-*` | 穴居人子智慧體（調查員、建造者、審查員），讓主上下文撐得更久 |

Claude Code還會在狀態列顯示當前模式的徽標：`[CAVEMAN]`、`[ULTRACAVE]`或`[MEGACAVE]`。

---

## 穴居人模式能省多少token？

2026年5月README裡的測量結果，是透過Claude API統計的真實token，共10個提示詞：輸出平均**減少65%**。

| 任務 | 普通 | Caveman | 節省 |
| --- | ---: | ---: | ---: |
| 解釋一個React重新渲染的bug | 1180 | 159 | **87%** |
| 修復認證中介軟體（token過期） | 704 | 121 | **83%** |
| 配置PostgreSQL連線池 | 2347 | 380 | **84%** |
| `git rebase`對比`merge` | 702 | 292 | 58% |
| 重構callback → async/await | 387 | 301 | 22% |
| 微服務對比單體架構 | 446 | 310 | 30% |
| PR安全審查 | 678 | 398 | 41% |
| Docker多階段構建 | 1042 | 290 | 72% |
| 除錯PostgreSQL競態條件 | 1200 | 232 | 81% |
| React Error Boundary | 3454 | 456 | **87%** |
| **平均** | **1214** | **294** | **65%** |

注意：這張表是拿Caveman跟沒有任何特別指令的Claude比。而專案自己的評測工具當時就已經拿它跟「*Answer concisely*」（簡潔回答）這條指令比了，這是個更難超越的基準，今天README用的也是這個。

> **2026年10月的情況**：舊標題裡的「75%」，是[2026年5月的README](https://github.com/JuliusBrussee/caveman/blob/e843518438b2cfb404edf00db2d8e64c1d975e34/README.md){target="_blank" rel="noopener"}許下的承諾（「~75% of output tokens」），雖然它自己的測量當時就顯示平均只有65%（上面那張表）。後來README在更新的模型上重新做了測量，基準也從沒有指令的回答換成了「*Answer concisely*」指令。跟它相比，`/caveman`現在按中位數只多減少3%的輸出token，`/ultracave`是35%。新模型已經懂得簡潔了。專案現在主打的數字，是整個會話的輸入token減少33.2%，靠的是專案自帶的代理（[來源：Caveman README](https://github.com/JuliusBrussee/caveman#the-numbers){target="_blank" rel="noopener"}）。

一項獨立測量的結論也差不多：JetBrains在Claude Code裡跑了86個真實任務，測得輸出token大約減少8.5%，對任務成功率和程式碼品質沒有可察覺的影響（[InfoWorld，2026年7月](https://www.infoworld.com/article/4193775/talk-like-a-caveman-prompts-save-tokens-but-far-less-than-promised.html){target="_blank" rel="noopener"}）。

---

## 你需要知道的

穴居人的說話方式（那個skill）隻影響**輸出token**。推理token（*thinking*）原封不動，所以Claude想得跟以前一樣多，只是說得少了。主要的好處是可讀性和速度（閱讀速度快大約3倍）。省錢是附帶的，而且它也有成本，因為skill的規則大約佔1160個輸入token，如果你是按請求付費（GitHub Copilot），回答變短一分錢也省不了。

第4版的CLI走得更遠，連智慧體**讀取**的內容也壓縮（見下文）。它預設會發送使用統計：執行過的命令、token數量、一個安裝ID、作業系統和你的IP地址，絕不會發送你的提示詞或程式碼。想關掉它：`caveman telemetry off`或`DO_NOT_TRACK=1`（[README的隱私部分](https://github.com/JuliusBrussee/caveman#privacy){target="_blank" rel="noopener"}）。單獨的skill什麼都不傳送，只有`/caveman-compress`例外，它會把要壓縮的檔案發給你的模型供應商。

會話開始時自動啟用：Claude Code、Codex、Gemini CLI、Cursor、Copilot CLI、opencode和另外幾個（內建）。Windsurf、Cline和VS Code裡的Copilot：安裝時加上`--with-init`，就能得到始終生效的規則檔案。其他智慧體要用`/caveman`逐次觸發（沒有hook的Codex用`$caveman`）。

---

## Caveman 4：一次安裝，六塊「石頭」

Julius推崇一種理念：*智慧體用更少的東西做更多的事。* 從4.0版起，一切都裝進了一個工具，分成六塊「石頭」，裝好CLI之後全部預設開啟，每塊都有自己的開關（[README](https://github.com/JuliusBrussee/caveman#six-rocks-one-install){target="_blank" rel="noopener"}）：

- **Say less**：穴居人的說話方式，也就是本文講的這個
- **Read less**：日誌、JSON、CSV和測試輸出在模型讀取之前先壓縮，據專案方說，整個Claude Code會話的輸入token減少33.2%
- **Auto**：為每個請求選擇模型和推理強度；需要一個免費帳戶，而且你最近的請求會經過Caveman Cloud
- **Blocks**：智慧體把自己寫的指令碼留下來重複使用，不再每次重寫
- **Waste fixes**：找出你的token花在了哪裡，並在你暫停的時候讓提示詞快取保持溫熱
- **Browse**：網頁取回來時已經壓縮過

`caveman status`顯示哪些是開啟的，`caveman off browse`關掉其中一塊石頭。cavemem（智慧體之間的共享記憶）和cavekit（由規格驅動的構建迴圈）在5月還是分開介紹的，現在已經凍結，後續開發轉到了caveman倉庫裡。六石頭。一次裝。就這樣。

---

## 結論

如果你每天都用Claude Code，又覺得它的回答沒完沒了，那就裝上Caveman。安裝只要一行命令、30秒，回答也確實變短，即使測出來的token節省並不多（按現在的README是3%，按JetBrains是8.5%）。解釋依然正確，只是沒有了花哨的修飾。但還是要讀一讀，因為不讀就推送，正是[氛圍編程的極限](/zh-tw/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)，而讀懂它們，也屬於[開發者身上AI取代不了的東西](/zh-tw/20261016-pourquoi-lia-ne-me-remplacera-pas)。想用手機操控這一切的話，有[Claude Code Remote Control](/zh-tw/20260531-claude-dispatch-smartphone-telecommande-claude-code)。

從3.0.0版起採用Apache-2.0許可證（之前是：skill用MIT，引擎用BSL）。*免費，像大草原上的大猛獁。*

連結：[github.com/JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)


*2026年10月8日更新：新的安裝命令（Node.js 22.13+，固定版本號），等級精簡為`/caveman`、`/ultracave`和`/megacave`，更新了命令和許可證（Apache-2.0），以及新的基準測試（標題裡的「75%」是2026年5月的承諾，並非當前的測量結果），依據是專案的[README](https://github.com/JuliusBrussee/caveman)、[安裝頁](https://github.com/JuliusBrussee/caveman/blob/main/INSTALL.md)和[許可證說明檔案](https://github.com/JuliusBrussee/caveman/blob/main/LICENSING.md)。*

*2026年11月8日更新：命令固定到4.1.0版，新的CLI（`npx @caveman-ai/cli@latest`）和它的六塊「石頭」，CLI的遙測，skill規則的成本，cavemem和cavekit已凍結，依據是專案的[README](https://github.com/JuliusBrussee/caveman){target="_blank" rel="noopener"}和[安裝頁](https://github.com/JuliusBrussee/caveman/blob/main/INSTALL.md){target="_blank" rel="noopener"}；補充了JetBrains的獨立測量。更正：5月的那張表是拿Caveman跟沒有任何指令的Claude比，並不是跟「Answer concisely」指令比。標題不再寫百分比。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，廢話更少，程式碼更多。烏嘎布嘎，帳單小小。*
