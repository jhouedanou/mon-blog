---
title: "用手機遙控Claude Code：Remote Control上手"
image: "/images/articles/clauderemote.webp"
createdAt: "2026-05-31"
updatedAt: "2026-11-08T12:00:00Z"
description: "Claude Code Remote Control：用手機操控在你電腦上執行的會話。三步設定、支援的套餐、限制，以及它和Dispatch的區別。"
searchIntent: "怎樣用Remote Control在智慧手機上操控Claude Code會話？"
tags: ["claude-code", "工具", "生產力", "開發"]
---

有了Claude Code的Remote Control，你的智慧手機就成了遙控器，可以操控在你電腦上執行的Claude Code會話。

總有些日子，你得出門，但程式碼等不了。

生產環境有個bug，客戶又打電話來，20分鐘後要在阿必尚的另一頭開會，或者快下班時突然來了個需求。

你可以認命，說一句「上班就是這樣」，然後邊抱怨邊做。我不是這麼幹的。少數情況下，我沒有[擋掉這些臨下班的需求](/zh-cn/20261028-whatsapp-nest-pas-un-moyen-de-communication-professionnel)，那我就回家，開啟MacBook，讓Claude Code跑起來，既能交付，又不用犧牲自己的生活品質。

這個工作流要歸功於Remote Control，也就是我在這篇文章第一版裡隨口叫成Dispatch的那個Claude Code功能。真正的Dispatch是Cowork那邊的對應功能，在Claude Desktop應用裡（[MacStories試用過](https://www.macstories.net/stories/hands-on-with-claude-dispatch-for-cowork/)）。[Remote Control](https://code.claude.com/docs/en/remote-control)的原理，就是把你的智慧手機變成當前Claude Code會話的遙控器。

## Claude Code Remote Control能做什麼

你的程式碼留在你的電腦上，Claude Code也在那裡執行。手機透過加密連線顯示你的終端：你能看到Claude在做什麼，可以給它寫訊息，可以批准或拒絕它的操作。你的電腦不會開啟任何入站埠，它透過HTTPS連線Anthropic的API，訊息也走這條路，用TLS加密。會話記錄（你的訊息、Claude的回覆、它的操作）儲存在Anthropic的伺服器上，這樣才能在你的各個裝置之間保持同步；執行過程和檔案都留在你的電腦上（[Remote Control文件](https://code.claude.com/docs/en/remote-control#connection-and-security){target="_blank" rel="noopener"}）。

## Remote Control和Dispatch怎麼選

兩者都從手機上的Claude應用操控，而且Claude都是在你的電腦上幹活。區別在於你交給它什麼（[文件裡的對比](https://code.claude.com/docs/en/remote-control#remote-control-vs-cloud-sessions){target="_blank" rel="noopener"}，[Claude Desktop裡的Dispatch](https://code.claude.com/docs/en/desktop#sessions-from-dispatch){target="_blank" rel="noopener"}）：

| | Remote Control | Dispatch |
| --- | --- | --- |
| 在哪裡 | Claude Code：終端、Claude Desktop應用或VS Code | Cowork，在Claude Desktop應用裡 |
| 在手機上 | 接著用一個已經開啟的會話 | 你發一個任務；Claude決定怎麼處理，也可以自己開啟一個Claude Code會話 |
| 啟用方式 | 在會話裡輸入`/remote-control` | 把手機應用和Claude Desktop配對 |
| 套餐 | Pro、Max、Ultra、Team、Enterprise | Pro、Max、Ultra（不含Team和Enterprise） |

要接著做手頭的工作，用Remote Control。出門前想交代一個任務，用Dispatch。

## 三步開啟Remote Control

**1. 在終端裡開啟Claude Code。**

用你的claude.ai帳戶登入（`/login`），因為Remote Control不支援API金鑰。

**2. 生成控制連結**，在當前會話裡輸入：

```bash
/rc
```

或者

```bash
/remote-control
```

Claude Code會生成一個安全連結和一個QR Code。第一次使用時，會彈出對話方塊讓你確認：選**Enable Remote Control**。

想一啟動就能遠端操控，就執行`claude --remote-control`，代替`claude`。如果想以後都不用再操心，`/config`裡有**Enable Remote Control for all sessions**這個選項。

**3. 連線手機**：掃描QR Code，或者在iOS或安卓上開啟官方Claude應用，點導航欄裡的**Code**，在列表裡找到對應的會話。線上時，它會帶一個電腦圖示和一個綠點。如果你還沒裝應用，在Claude Code裡輸入`/mobile`，它會顯示一個QR Code，直接開啟對應的應用商店。

就這樣。你的會話現在可以用手機操控了。

## 開始之前要知道的事

- **你的電腦必須開著。** Remote Control不會重新啟動已停止的會話：`claude`程序必須一直執行。如果你的Mac睡眠了或者斷網了，會話會暫停，等機器恢復後，Claude Code會自己重新連線。有一個例外：在伺服器模式（`claude remote-control`）下，如果機器醒著但沒有網路，大約十分鐘後Claude Code就會放棄，你得重新執行命令。
- **它不是自主代理。** 改動由你批准：在預設許可權模式下，Claude Code在大多數檔案修改、shell命令和網路訪問之前都會詢問，請求會出現在你的手機上。如果會話執行在更寬鬆的模式（比如`acceptEdits`），它會直接操作，不再詢問（[許可權模式](https://code.claude.com/docs/en/permission-modes){target="_blank" rel="noopener"}）。
- **需要訂閱。** 這個功能在Pro、Max、Ultra、Team和Enterprise套餐裡可用（Team和Enterprise要先由管理員開啟）。不支援API金鑰，也不支援透過Amazon Bedrock、Google Cloud或Microsoft Foundry使用的Claude。
- **通知。** 在`/config`裡開啟**Push when actions required**：許可權請求和Claude的提問會以通知的形式發到你的手機上（[文件](https://code.claude.com/docs/en/remote-control#mobile-push-notifications){target="_blank" rel="noopener"}）。
- **小螢幕上看短回答。** [Claude Code的caveman模式](/zh-cn/20260515-claude-code-caveman-mode)會讓代理用電報式的短句回答，在手機上更容易跟。

我自己的用法很簡單，我從來沒有把寫程式碼這件事交給Claude Code（[原因我寫在關於氛圍編程局限的文章裡](/zh-cn/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)）。我先寫，Claude Code之後再改，不用skills，也不用代理，只有我的終端。Remote Control正好適合這種方式，因為我在哪裡都能掌控局面。預覽就在智慧電視或iPad上看，取決於我在哪個房間。

*2026年10月8日更新：根據[Remote Control官方文件](https://code.claude.com/docs/en/remote-control)做了澄清：這個功能叫Remote Control（Dispatch是Cowork那邊的對應功能），Pro、Max、Team和Enterprise套餐都能用，會話顯示在應用的Code標籤頁裡，睡眠之後會重新連線。標題也相應更正了（原來寫的是「Claude Dispatch」）。*

*2026年11月8日更新：根據[Remote Control官方文件](https://code.claude.com/docs/en/remote-control){target="_blank" rel="noopener"}，增加了Ultra套餐、用`claude --remote-control`啟動、推送通知，以及和Dispatch的對比。另有兩處澄清更正了原文：會話記錄由Anthropic儲存（原文說什麼都不會傳到別處），而且Claude Code並不總是徵求你的批准：這取決於會話的許可權模式。*

---
*[Jean-Luc Houédanou](https://houedanou.com)。就是這種功能，讓記憶體漲價也有了理由。*
