---
title: "Claude Code原始人模式：少啲吹水"
image: "/images/articles/claude-caveman.webp"
createdAt: "2026-05-15"
updatedAt: "2026-11-08T12:00:00Z"
description: "Claude Code原始人模式令個agent好似原始人咁講嘢：token少啲，code一樣。Caveman 4.1點裝，同埋實際慳到幾多。"
searchIntent: "點樣用Caveman外掛減少Claude Code嘅token用量。"
tags: ["教學", "開發", "人工智能"]
---

> *少token搞得掂，做乜要多token。*

Claude Code原始人模式嘅出發點係：你用Claude係按token畀錢，而Claude又好多嘢講。佢解釋，佢換個講法再講多次，佢讚你，佢仲要準備一段靚靚開場白，先至寫低兩行有用嘅code。

Julius Brussee頂唔順，於是推出咗[Caveman](https://github.com/JuliusBrussee/caveman)，一個畀Claude Code（同埋30幾種其他AI agent）用嘅外掛，逼個agent好似原始人咁講嘢。**個腦仲係大。個口細咗。**

項目嘅README喺2026年5月聲稱，喺10個真實prompt上面，平均可以**減少65%輸出token**，長篇解釋最多減87%，技術準確度100%。近期嘅測量結果就低調好多（睇下面）。

---

## 前後對比

**正常Claude（69個token）**：

> 「你個React組件之所以會重新render，好可能係因為你喺每個render週期都建立咗一個新嘅物件reference。當你將一個inline物件當做prop傳入去，React嘅淺層比較每次都會當佢係另一個物件，於是就觸發重新render。我會建議你用useMemo去記住呢個物件。」

**原始人Claude（19個token）**：

> 「每次render新物件ref。Inline物件prop = 新ref = 重新render。用useMemo包住。」

修正方法一樣，token少咗大約72%。

---

## 原始人模式點運作

Caveman會喺個agent度放一個*skill*檔案。呢個skill同佢講：唔好講廢話，唔好講客套說話，可以用斷句，code同路徑要逐個byte保留。

講返Claude Code，有個hook會喺每次session寫低一個細細嘅標記檔案，所以Claude由第一個訊息開始就講原始人話，你唔使打`/caveman`。

有件幾得意嘅事，2026年3月有篇論文（[*Brevity Constraints Reverse Performance Hierarchies in Language Models*](https://arxiv.org/abs/2604.00025)）指出，喺某啲基準測試上面，逼大模型講得精簡啲，準確度可以提升26個百分點。

---

## 喺Claude Code安裝原始人模式

一行指令就夠。個script會偵測所有裝咗嘅agent，幫每一個放好個skill。佢需要Node.js 22.13+，重複行都冇問題。下面嘅指令固定喺4.1.0版，呢版喺2026年11月8號推出，亦都係今次更新嗰陣[官方安裝頁](https://github.com/JuliusBrussee/caveman/blob/main/INSTALL.md)上面嘅版本。想知最新版本號就去嗰度睇。

### macOS、Linux、WSL、Git Bash

```bash
curl -fsSL https://raw.githubusercontent.com/JuliusBrussee/caveman/v4.1.0/install.sh | bash
```

### Windows（PowerShell 5.1+）

```powershell
irm https://raw.githubusercontent.com/JuliusBrussee/caveman/v4.1.0/install.ps1 | iex
```

大約要30秒，冇裝嘅agent會跳過。想睇吓個script會做啲咩先，又唔寫入任何嘢，就將`| bash`換做`| bash -s -- --dry-run`。

### 淨係裝Claude Code，或者淨係要個skill

淨係幫Claude Code裝，用外掛形式：

```bash
claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman
```

如果你已經喺Claude Code嘅session入面，用斜線指令都一樣：先`/plugin marketplace add JuliusBrussee/caveman`，再`/plugin install caveman@caveman`。

如果你淨係想要短答案，其他都唔要：

```bash
npx skills add JuliusBrussee/caveman -g
```

### 完整嘅CLI，第4版新加

由4.0版開始，[README](https://github.com/JuliusBrussee/caveman#install){target="_blank" rel="noopener"}主打另一條指令，佢仲會裝埋`caveman`指令列工具同佢嘅proxy（即係後面會講嘅「石頭」）：

```bash
npx @caveman-ai/cli@latest
```

佢會搵到你啲agent同登入資料，顯示佢會改啲咩，然後等你撳Enter。如果你喺4.0之前已經裝咗Caveman，就要留返個`@latest`，因為唔加嘅話，行嘅會係你部機上面嗰個舊版本。

**點樣啟動**：打`/caveman`，或者講「*talk like caveman*」。想變返正常：「*stop caveman*」、「*normal mode*」或者`/caveman off`。

> 如果個安裝程式搞唔掂，就喺儲存庫嘅副本入面開你個agent，同佢講「*Read CLAUDE.md and INSTALL.md, install caveman for me.*」 個agent會自己裝好。

**檢查**：Claude Code嘅狀態列會顯示`[CAVEMAN]`。用`claude plugin update caveman@caveman`嚟**更新**個外掛（用短名`caveman`係唔得嘅），然後重新開過Claude Code。

---

## 咕嚕程度

Caveman有三種強度，睇你頂得順幾多：

| 指令 | 風格 |
| --- | --- |
| `/caveman` | 預設原始人，斷句 |
| `/ultracave`（或者`/caveman ultra`） | 電報式，淨係得關鍵字 |
| `/megacave`（或者`/caveman wenyan`） | 文言文，仲短啲 |

隨時都可以轉：`/caveman ultra`。以前嘅`lite`同`full`已經併入咗`/caveman`。`/caveman status`會顯示而家用緊邊個模式。想揀新session一開始用邊個模式，就將`{"defaultMode": "ultracave"}`寫入`~/.config/caveman/config.json`。

---

## 有用嘅指令

| 指令 | 作用 |
| --- | --- |
| `/caveman [level]` | 壓縮每一個答案，直到session完 |
| `/caveman-commit` | Conventional Commit格式嘅commit訊息，標題唔超過50個字元 |
| `/caveman-review` | 一行過嘅PR評論：`L42: 🔴 null deref. Guard it.` |
| `/caveman-stats` | Claude Code呢個session嘅真實token用量 |
| `/caveman-compress <file>` | 用原始人話重寫一個記憶檔案（例如`CLAUDE.md`），並且留低備份。睇檔案而定，token少23%至49%，**之後每次session都有效** |
| `/caveman-help` | 一個畫面睇晒所有模式同指令 |
| `caveman-shrink` | 壓縮MCP工具描述嘅MCP中介軟件（可選，安裝嗰陣加：`--with-mcp-shrink`，後面跟MCP伺服器嘅指令） |
| `cavecrew-*` | 原始人子agent（調查員、建造員、審查員），令主context捱得耐啲 |

Claude Code仲會喺狀態列顯示而家模式嘅標記：`[CAVEMAN]`、`[ULTRACAVE]`或者`[MEGACAVE]`。

---

## 原始人模式慳到幾多token？

以下係2026年5月README嘅測量結果，係經Claude API計嘅真實token，一共10個prompt：輸出平均**減少65%**。

| 工作 | 正常 | Caveman | 慳咗 |
| --- | ---: | ---: | ---: |
| 解釋一個React重新render嘅bug | 1180 | 159 | **87%** |
| 修正認證中介軟件（token過期） | 704 | 121 | **83%** |
| 設定PostgreSQL連線池 | 2347 | 380 | **84%** |
| `git rebase`對`merge` | 702 | 292 | 58% |
| 重構callback → async/await | 387 | 301 | 22% |
| 微服務對單體架構 | 446 | 310 | 30% |
| PR保安審查 | 678 | 398 | 41% |
| Docker多階段build | 1042 | 290 | 72% |
| 幫PostgreSQL race condition除錯 | 1200 | 232 | 81% |
| React Error Boundary | 3454 | 456 | **87%** |
| **平均** | **1214** | **294** | **65%** |

小心：呢個表係攞Caveman同冇任何特別指示嘅Claude比。而項目自己嘅評測工具，嗰陣已經係攞佢同「*Answer concisely*」（精簡回答）呢個指示比，呢個基準難贏啲，亦都係README今日用緊嘅基準。

> **2026年10月嘅情況**：舊標題入面嘅「75%」，係[2026年5月嘅README](https://github.com/JuliusBrussee/caveman/blob/e843518438b2cfb404edf00db2d8e64c1d975e34/README.md){target="_blank" rel="noopener"}許下嘅承諾（「~75% of output tokens」），雖然佢自己嘅測量嗰陣已經顯示平均得65%（上面嗰個表）。之後README用新啲嘅模型重新度過，基準亦都由冇指示嘅答案，換咗做「*Answer concisely*」呢個指示。同佢比，`/caveman`而家按中位數計只係再減到3%輸出token，`/ultracave`就係35%。新模型已經識得精簡。項目而家主打嘅數字，係成個session嘅輸入token減少33.2%，靠嘅係項目自己嘅proxy（[來源：Caveman README](https://github.com/JuliusBrussee/caveman#the-numbers){target="_blank" rel="noopener"}）。

有個獨立測量嘅結果都差唔多：JetBrains喺Claude Code行咗86個真實任務，度到輸出token少咗大約8.5%，對任務成功率同code嘅質素都冇察覺到影響（[InfoWorld，2026年7月](https://www.infoworld.com/article/4193775/talk-like-a-caveman-prompts-save-tokens-but-far-less-than-promised.html){target="_blank" rel="noopener"}）。

---

## 你應該知嘅嘢

原始人嘅講嘢方式（即係個skill）淨係影響**輸出token**。推理token（*thinking*）完全冇變，所以Claude諗嘅嘢同之前一樣多，只係講少咗。最大嘅好處係易讀同快（讀起上嚟快大約3倍）。慳錢係附加嘅，而且佢都有成本，因為個skill嘅規則大約佔1160個輸入token，如果你係按請求畀錢（GitHub Copilot），答案短咗一蚊都慳唔到。

第4版嘅CLI去得更遠，連agent**讀**嘅嘢都壓縮埋（睇下面）。佢預設會傳送使用統計：行過嘅指令、token數量、一個安裝ID、作業系統同你嘅IP地址，永遠唔會傳送你嘅prompt或者code。想熄咗佢：`caveman telemetry off`或者`DO_NOT_TRACK=1`（[README嘅私隱部分](https://github.com/JuliusBrussee/caveman#privacy){target="_blank" rel="noopener"}）。單獨用個skill就乜都唔會傳送，除咗`/caveman-compress`，佢會將要壓縮嘅檔案傳畀你嘅模型供應商。

Session一開始就自動啟動嘅有：Claude Code、Codex、Gemini CLI、Cursor、Copilot CLI、opencode同另外幾個（內置）。Windsurf、Cline同VS Code入面嘅Copilot：安裝嗰陣加`--with-init`，就會有長期生效嘅規則檔案。其他agent就要逐次用`/caveman`啟動（冇hook嘅Codex就用`$caveman`）。

---

## Caveman 4：一次安裝，六嚿「石頭」

Julius推崇一套理念：*個agent用少啲嘢，做多啲嘢。* 由4.0版開始，所有嘢都放晒喺一個工具入面，分做六嚿「石頭」，裝好CLI之後全部都開咗，每嚿都有自己嘅開關（[README](https://github.com/JuliusBrussee/caveman#six-rocks-one-install){target="_blank" rel="noopener"}）：

- **Say less**：原始人嘅講嘢方式，即係呢篇文講嗰樣
- **Read less**：log、JSON、CSV同測試輸出喺模型讀之前先壓縮，據項目方講，成個Claude Code session嘅輸入token少33.2%
- **Auto**：幫每個請求揀模型同推理力度；要有個免費帳戶，而且你最近嘅請求會經過Caveman Cloud
- **Blocks**：個agent會留低自己寫嘅script重用，唔使次次重寫
- **Waste fixes**：搵出你啲token使咗去邊，仲會喺你停手嗰陣keep住prompt快取暖
- **Browse**：網頁攞返嚟嗰陣已經壓縮咗

`caveman status`會顯示邊啲開咗，`caveman off browse`就熄咗其中一嚿石頭。cavemem（agent之間嘅共享記憶）同cavekit（由規格帶動嘅build循環）喺5月仲係分開介紹，而家已經凍結咗，之後嘅開發轉咗去caveman儲存庫度繼續。六石頭。裝一次。係咁多。

---

## 總結

如果你日日用Claude Code開工，又覺得佢啲答案長氣到冇停，就裝Caveman啦。安裝只要一行指令同30秒，答案亦都真係短咗，就算度出嚟慳到嘅token唔算多（按而家嘅README係3%，按JetBrains係8.5%）。啲解釋依然正確，只係冇咗啲花巧嘢。不過都係要讀，因為唔讀就push，正正係[vibe coding嘅極限](/zh-hk/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)，而識得去讀，亦都係[開發者身上AI取代唔到嘅嘢](/zh-hk/20261016-pourquoi-lia-ne-me-remplacera-pas)之一。想用手機控制晒呢啲嘢，就有[Claude Code Remote Control](/zh-hk/20260531-claude-dispatch-smartphone-telecommande-claude-code)。

由3.0.0版開始用Apache-2.0授權（之前係：skill用MIT，引擎用BSL）。*免費，好似大草原上面嘅大長毛象。*

連結：[github.com/JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)


*2026年10月8號更新：新嘅安裝指令（Node.js 22.13+，固定版本號），程度精簡到得返`/caveman`、`/ultracave`同`/megacave`，更新咗指令同授權（Apache-2.0），仲有新嘅基準測試（標題入面嘅「75%」係2026年5月嘅承諾，唔係而家嘅測量結果），根據項目嘅[README](https://github.com/JuliusBrussee/caveman)、[安裝頁](https://github.com/JuliusBrussee/caveman/blob/main/INSTALL.md)同[授權說明檔案](https://github.com/JuliusBrussee/caveman/blob/main/LICENSING.md)。*

*2026年11月8號更新：指令固定喺4.1.0版，新嘅CLI（`npx @caveman-ai/cli@latest`）同佢嘅六嚿「石頭」，CLI嘅遙測，skill規則嘅成本，cavemem同cavekit已經凍結，根據項目嘅[README](https://github.com/JuliusBrussee/caveman){target="_blank" rel="noopener"}同[安裝頁](https://github.com/JuliusBrussee/caveman/blob/main/INSTALL.md){target="_blank" rel="noopener"}；加咗JetBrains嘅獨立測量。更正：5月嗰個表係攞Caveman同冇任何指示嘅Claude比，唔係同「Answer concisely」嗰個指示比。標題唔再寫百分比。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，少啲吹水，多啲code。嗚嘎布嘎，張單細細。*
