---
title: "用手機遙控Claude Code：Remote Control點用"
image: "/images/articles/clauderemote.webp"
createdAt: "2026-05-31"
updatedAt: "2026-11-08T12:00:00Z"
description: "Claude Code Remote Control：用手機操控喺你部電腦度行緊嘅session。三步搞掂設定、支援嘅計劃、限制，同埋佢同Dispatch嘅分別。"
searchIntent: "點樣用Remote Control喺智能手機度操控Claude Code嘅session？"
tags: ["claude-code", "工具", "生產力", "開發"]
---

有咗Claude Code嘅Remote Control，你部智能手機就變成遙控器，操控喺你部電腦度行緊嘅Claude Code session。

有啲日子，你一定要出門口，但係啲code等唔到。

Production有個bug，有客又打返嚟，20分鐘後要喺阿比讓另一頭開會，或者就快放工先嚟個要求。

你可以認命，話「返工係咁㗎啦」，然後一路呻一路做。我唔係咁㗎。少數情況下，我冇[擋走呢啲放工前嘅要求](/zh-hk/20261028-whatsapp-nest-pas-un-moyen-de-communication-professionnel)，咁我就返屋企，開MacBook，畀Claude Code行，準時交貨之餘又唔使犧牲自己嘅生活質素。

呢個工作流程，要多謝Remote Control，即係我喺呢篇文章第一版度求其叫咗做Dispatch嘅Claude Code功能。真正嘅Dispatch係Cowork嗰邊嘅對應功能，喺Claude Desktop應用程式入面（[MacStories試過](https://www.macstories.net/stories/hands-on-with-claude-dispatch-for-cowork/)）。[Remote Control](https://code.claude.com/docs/en/remote-control)嘅原理，就係將你部智能手機變成你開緊嗰個Claude Code session嘅遙控器。

## Claude Code Remote Control做到啲咩

你啲code留喺你部電腦，Claude Code亦都係喺嗰度行。手機透過加密連線顯示你個終端機：你睇到Claude做緊乜，可以寫嘢畀佢，可以批准或者拒絕佢嘅動作。你部電腦唔會開任何入站埠，佢用HTTPS連去Anthropic嘅API，啲訊息都係行呢條路，用TLS加密。Session記錄（你嘅訊息、Claude嘅回覆、佢嘅動作）會存喺Anthropic嘅伺服器，咁先可以喺你唔同裝置之間保持同步；執行過程同檔案就留喺你部電腦（[Remote Control文件](https://code.claude.com/docs/en/remote-control#connection-and-security){target="_blank" rel="noopener"}）。

## Remote Control同Dispatch點揀

兩樣都係用手機嘅Claude應用程式操控，而且Claude都係喺你部電腦度做嘢。分別在於你交啲乜畀佢（[文件入面嘅比較](https://code.claude.com/docs/en/remote-control#remote-control-vs-cloud-sessions){target="_blank" rel="noopener"}，[Claude Desktop入面嘅Dispatch](https://code.claude.com/docs/en/desktop#sessions-from-dispatch){target="_blank" rel="noopener"}）：

| | Remote Control | Dispatch |
| --- | --- | --- |
| 喺邊度 | Claude Code：終端機、Claude Desktop應用程式或者VS Code | Cowork，喺Claude Desktop應用程式入面 |
| 喺手機度 | 接返一個已經開咗嘅session | 你send個任務過去；Claude決定點處理，亦可以自己開一個Claude Code session |
| 啟用方法 | 喺session度打`/remote-control` | 將手機應用程式同Claude Desktop配對 |
| 計劃 | Pro、Max、Ultra、Team、Enterprise | Pro、Max、Ultra（唔包Team同Enterprise） |

想繼續做緊嘅嘢，用Remote Control。出門口之前想交低個任務，用Dispatch。

## 三步開啟Remote Control

**1. 喺終端機度開Claude Code。**

用你嘅claude.ai帳戶登入（`/login`），因為Remote Control唔支援API key。

**2. 產生控制連結**，喺開緊嘅session度打：

```bash
/rc
```

或者

```bash
/remote-control
```

Claude Code會產生一條安全連結同一個QR code。第一次用嘅時候，會彈個對話框出嚟叫你確認：揀**Enable Remote Control**。

想一開就可以遙控，就行`claude --remote-control`，代替`claude`。想以後都唔使再諗，`/config`有個**Enable Remote Control for all sessions**選項。

**3. 連接手機**：掃個QR code，或者喺iOS或Android開官方Claude應用程式，撳導覽列嘅**Code**，喺清單度搵返對應嘅session。喺線嗰陣，佢旁邊會有個電腦圖示同一粒綠點。如果你仲未裝應用程式，喺Claude Code度打`/mobile`，佢會顯示一個QR code，直接開去啱用嘅應用程式商店。

搞掂。你個session而家可以用手機操控喇。

## 開始之前要知嘅嘢

- **你部電腦一定要開住。** Remote Control唔會重新啟動停咗嘅session：`claude`個process要一直行住。如果你部Mac瞓咗覺或者斷咗網，個session會暫停，等部機返嚟之後，Claude Code會自己連返。有一個例外：喺伺服器模式（`claude remote-control`）下，如果部機醒住但係冇網絡，大約十分鐘之後Claude Code就會放棄，你要再行多次個指令。
- **佢唔係自主嘅agent。** 啲改動由你批准：喺預設權限模式下，Claude Code喺大部分檔案改動、shell指令同網絡存取之前都會問你，個請求會喺你手機度出現。如果個session用緊寬鬆啲嘅模式（例如`acceptEdits`），佢就會直接做，唔問你（[權限模式](https://code.claude.com/docs/en/permission-modes){target="_blank" rel="noopener"}）。
- **要有訂閱計劃。** 呢個功能喺Pro、Max、Ultra、Team同Enterprise計劃都用得（Team同Enterprise要管理員開咗先）。唔支援API key，亦都唔支援經Amazon Bedrock、Google Cloud或者Microsoft Foundry用嘅Claude。
- **通知。** 喺`/config`度開咗**Push when actions required**：權限請求同Claude嘅問題就會以通知形式send去你部手機（[文件](https://code.claude.com/docs/en/remote-control#mobile-push-notifications){target="_blank" rel="noopener"}）。
- **細芒就睇短答案。** [Claude Code嘅caveman模式](/zh-hk/20260515-claude-code-caveman-mode)會令個agent用電報式嘅短句答你，喺手機度容易跟好多。

我自己嘅用法好簡單，我從來冇將寫code呢樣嘢交畀Claude Code（[點解，我喺講vibe coding局限嗰篇文章解釋過](/zh-hk/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)）。我寫咗先，Claude Code之後先執手尾，唔用skills，亦都唔用agents，淨係用我個終端機。Remote Control啱晒呢種做法，因為我喺邊度都仲係話事嗰個。預覽就喺智能電視或者iPad度睇，睇吓我喺邊間房。

*2026年10月8號更新：根據[Remote Control官方文件](https://code.claude.com/docs/en/remote-control)澄清咗幾點：呢個功能叫Remote Control（Dispatch係Cowork嗰邊嘅對應功能），Pro、Max、Team同Enterprise計劃都用得，session會喺應用程式嘅Code分頁顯示，瞓完覺會自己連返。標題亦都跟住更正咗（之前寫住「Claude Dispatch」）。*

*2026年11月8號更新：根據[Remote Control官方文件](https://code.claude.com/docs/en/remote-control){target="_blank" rel="noopener"}，加咗Ultra計劃、用`claude --remote-control`啟動、推送通知，同埋同Dispatch嘅比較。有兩點澄清更正咗原文：session記錄係由Anthropic儲存嘅（原文話冇嘢會傳去其他地方），而且Claude Code唔係次次都會問你批准：要睇個session用緊咩權限模式。*

---
*[Jean-Luc Houédanou](https://houedanou.com)。就係呢種功能，令RAM加價都加得有道理。*
