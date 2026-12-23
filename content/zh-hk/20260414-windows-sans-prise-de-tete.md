---
title: "唔使微軟帳戶都裝到Windows 11"
image: "/images/articles/windows11-bypass.webp"
createdAt: "2026-04-14"
updatedAt: "2026-11-08T12:00:00Z"
description: "2026年唔使微軟帳戶安裝Windows 11：Rufus、BYPASSNRO、加入網域……有咩方法喺你個版本仲用得，又有咩陷阱要避開。"
searchIntent: "點樣用本機帳戶安裝Windows 11，而唔使開微軟帳戶？"
tags: ["教學", "windows", "系統管理"]
---

如果你啱啱format完部機，Windows 11會夾硬要你用微軟帳戶，去到2026年，開一個本機用戶已經變得好複雜。2026年11月，唔使微軟帳戶安裝Windows 11仍然做得到，最穩陣嘅方法係用Rufus整一隻USB手指，佢會預先開定個本機帳戶。安裝嗰陣自己打嘅指令得唔得，就要睇你個組建版本。

> **警告**：呢篇文章含有超出合理份量嘅介面壞咗怨氣，最少兩句天書咁嘅指令，仲有一個發現，原來「截斷個網」由頭到尾都係你個問題嘅一半答案。

---

## 微軟夾硬要你用網上帳戶

由最近嗰幾個Windows 11更新開始，微軟認定本機帳戶太老土，係2000年嘅嘢。而且白紙黑字寫住：「個人使用嘅Windows 11專業版同Windows 11家用版，喺裝置初始設定期間需要連接互聯網同埋使用微軟帳戶」（[Windows 11規格](https://www.microsoft.com/en-us/windows/windows-11-specifications){target="_blank" rel="noopener"}）。

啲舊招唔得喇：

- 好似`no@thankyou.com`咁嘅假電郵（睇[呢段講解短片](https://www.youtube.com/clip/Ugkxbe-HidbA7gWD_7QvNu3tKLagXSGvShm4)）會畀人拒絕。
- 閂咗個瀏覽器嚟跳過呢步，唔得喇。
- 如果你留空張表格，微軟會迫你再填過。
- 登入畫面上面嘅「了解更多」（Learn more）連結，2026年9月仲開到本機帳戶嘅建立頁面，10月就畀人塞咗（[PCWorld](https://www.pcworld.com/article/3259577/windows-11s-easy-local-account-trick-is-dead-patched-by-microsoft.html){target="_blank" rel="noopener"}）。

呢個係生意嚟，因為一個登入咗微軟帳戶嘅用戶，就係一個畀人追蹤、畀人同步、困喺雲端生態入面嘅用戶。

但係有時，你需要一部喺本機運作嘅機，一部二手Surface、一部測試用嘅虛擬機，或者一部你想攞返出嚟用嘅舊手提電腦，嗰陣你就卡住咗。

微軟唔係奸角，不過Windows 11係為企業而設，係為肯活喺雲端嘅用戶而設，冇諗過啲想保住自己電腦自主權嘅非洲開發者。

---

## 唔使微軟帳戶安裝Windows 11嘅方法，由易到難排

開始之前要知道，**時機好關鍵**，因為全部都要睇你行邊句指令，同埋喺安裝過程嘅邊一刻行。

### 方法1：`OOBE\BYPASSNRO`（真正嘅方法，如果你趕得切）

呢個係行得通嘅非官方方法，最少喺啱嘅時機係得嘅。

> **小心，要睇你個組建版本**：微軟由26200.5516版本開始攞走咗`bypassnro.cmd`指令碼，嗰個係為Windows 11 25H2做準備嘅版本（[Windows Latest](https://windowslatest.com/2025/03/29/windows-11-is-not-killing-off-hack-that-lets-you-bypass-microsoft-account-but-it-takes-more-efforts-now/)）。如果系統唔認得呢句指令，喺某啲映像檔度，同一個命令提示字元（`Shift+F10`）仲接受佢本來會建立嘅登錄機碼：`reg add HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\OOBE /v BypassNRO /t REG_DWORD /d 1 /f`，跟住用`shutdown /r /t 0`重新開機。另一條出名嘅捷徑`start ms-cxh:localonly`，亦都喺Insider版本26220.6772攞走咗（[PCWorld](https://www.pcworld.com/article/2932975/microsoft-kills-two-more-ways-to-install-windows-11-with-local-accounts.html)）。用你隻ISO試咗先，至好指望佢。
>
> **之後**，微軟喺2025年10月宣佈，要攞走安裝期間開本機帳戶嘅「已知機制」，理由係佢哋會跳過一啲設定畫面，令部裝置「未完全設定好就攞嚟用」（[Windows Insider網誌](https://blogs.windows.com/windows-insider/2025/10/06/announcing-windows-11-insider-preview-build-26220-6772-dev-channel/){target="_blank" rel="noopener"}）。各家嘅測試結果唔一致：喺2025年10月嘅Insider版本度，Pureinfotech見到登錄機碼仲用得（指南喺2026年9月更新過，[Pureinfotech](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}），Windows Latest就話唔得。2026年10月，Windows Latest再補充話，呢句指令、呢個登錄機碼同`ms-cxh:localonly`淨係喺一啲較舊嘅公開映像檔先用得（[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}）。如果係最近嘅ISO，唔好賭喺佢度。

**但係**，你一定要喺部電腦連上網絡**之前**行。好荒謬，不過就係咁。

**步驟**：

1. 你喺Windows 11嘅第一個畫面（問你用咩語言嗰個）
2. 撳`Shift+F10`打開命令提示字元
3. 輸入：`OOBE\BYPASSNRO`
4. 撳Enter，等佢重新開機
5. 重新開機之後，保持離線（唔好連WiFi、拔走條網線，或者用`ipconfig /release`，睇方法2）：Windows就會畀你喺冇互聯網嘅情況下繼續，仲會顯示開本機帳戶嘅畫面，唔再問你攞微軟帳戶
6. 開你嘅本機用戶，搞掂

**時機**：喺語言/地區畫面，未撳「下一步」去連網絡之前，亦都喺任何互聯網連線之前。

**如果你未試之前部電腦已經上咗網**：呢個方法已經太遲，淨係截斷個網（方法2）都唔夠。剩返嘅路有：專業版可以加入網域（方法5），用住微軟帳戶先、之後再轉做本機帳戶（第5個陷阱），或者用Rufus手指重新安裝（方法4）。

---

### 方法2：最後一刻截斷個網（粗暴但有效嘅招）

如果你已經去到開帳戶嘅畫面，而Windows唔肯接受本機帳戶，咁仲有呢個方法。

> **說明**：淨係截斷個網已經唔夠。由Windows 11 22H2開始，安裝期間冇網絡嘅話，微軟攞走咗開本機帳戶嘅選項（[Rufus常見問題](https://github.com/pbatard/rufus/wiki/FAQ){target="_blank" rel="noopener"}），而且前面引用嘅規格亦都要求家用版同專業版連網。所以`ipconfig /release`係一套方法嘅下半場：當BypassNRO登錄機碼已經設好（方法1），佢可以令離線選項出現，好似[Pureinfotech嘅操作步驟](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}咁，或者配合Rufus手指用（方法4）。

個竅門係**夾硬斷開網絡**，因為冇互聯網，Windows就會畀你用本機帳戶。

**步驟**：

1. 你喺開微軟帳戶嘅畫面
2. 撳`Shift+F10`打開命令提示字元
3. 輸入：`ipconfig /release`
4. 等句指令行完（幾秒）
5. 閂咗個命令提示字元
6. 撳左箭嘴**返回**
7. 撳**下一步**
8. Windows偵測到冇網絡連線，就會畀你用本機帳戶
9. 開你嘅用戶

**安裝完之後**：打開命令提示字元（`Win+R` → `cmd`），輸入`ipconfig /renew`，就攞得返個互聯網連線。或者重新開機，兩樣都得。

**點解得（喺佢得嘅時候）**：啟用咗BypassNRO之後，淨係上到網嘅時候，Windows先會夾硬要微軟帳戶。冇互聯網，就冇雲端檢查，所以本機帳戶就准用。

---

### 方法3：「有創意」嘅電郵（冇咁可靠，但係快）

有啲用戶話，輸入一個花巧啲嘅電郵，例如有粗口或者古怪字元嘅，會搞到個驗證死機，送你返去開本機帳戶嘅畫面。

例子：`nope.nope.nope@nope.nope`或者`no@thankyou.combattant@nope.com`

呢個睇彩數。2024年對某啲人係得嘅，但係[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}測試過嘅近期版本已經封咗佢。我寫喺度係為咗留個紀錄，你唔好指望佢。

---

### 方法4：RUFUS（高手嘅做法）

如果你用**RUFUS**（最好嘅USB手指製作工具，冇得拗）整一隻可以開機嘅手指，入面有個選項可以攞走微軟帳戶嘅要求，令你完全唔使經過呢一步。

**點做**：

1. 下載[RUFUS](https://rufus.ie/)
2. 揀你隻Windows 11 ISO（22H2或者更新嘅版本），撳**START**
3. 喺彈出嚟嘅「Windows User Experience」視窗度，剔選「Create a local account with username:」（用以下用戶名稱開本機帳戶），輸入你嘅用戶名稱。再剔選「Remove requirement for an online Microsoft account」（攞走網上微軟帳戶嘅要求）
4. 用手指開機安裝，一次都唔會問你攞微軟帳戶

喺2026年，最緊要嘅係「Create a local account」嗰個選項。根據[Rufus原始碼](https://github.com/pbatard/rufus/blob/master/src/wue.c){target="_blank" rel="noopener"}，「Remove requirement...」只不過係加入BypassNRO登錄機碼，即係微軟廢緊嘅嗰個。「Create a local account」就係將帳戶寫入安裝回應檔，呢種部署機制[微軟有文件說明](https://learn.microsoft.com/en-us/windows-hardware/customize/desktop/unattend/microsoft-windows-shell-setup-useraccounts-localaccounts){target="_blank" rel="noopener"}：根據程式碼入面嘅註解，Windows嗰陣會跳過微軟帳戶嗰步，連住網都一樣。呢句註解係22H2時期嘅，但係喺2026年10月，Windows Latest仍然將Rufus列喺剩返嘅出路入面。帳戶開嗰陣冇密碼：第一次登入嘅時候，Windows會叫你設一個。

根據[Rufus常見問題](https://github.com/pbatard/rufus/wiki/FAQ)，如果淨係剔「Remove requirement...」，咁就要去到開帳戶嘅畫面嗰陣網絡係斷開嘅，先會有本機帳戶畀你揀。咁嘅話，拔走條網線，或者唔好連WiFi。

**優點**：
- 同微軟零互動
- 本機帳戶一開始就開好
- 如果你成日安裝Windows，呢個係最乾淨嘅方法
- 唔使搞命令列

**缺點**：
- 你需要一隻USB手指（最少8 GB）
- 要預先花少少時間準備

---

### 方法5：Windows 11專業版同加入網域

如果你裝嘅係專業版，仲有一道留畀企業嘅門。當Windows問你想點樣設定部裝置，揀公司或者學校嘅設定，跟住喺登入選項度揀「Domain join instead」（改為加入網域）。Windows就會畀你用本機帳戶（[Pureinfotech](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}、[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}）。

淨限專業版：Windows 11家用版加入唔到網域。

---

## 啲陷阱

### 1. **喺`OOBE\BYPASSNRO`之前已經連咗網絡**

如果你已經撳咗WiFi，仲連咗上去，`OOBE\BYPASSNRO`指令**就唔會再有效**。

Windows已經喺網上「核實」咗你需要一個微軟帳戶。句指令嚟得太遲。

**解決方法**：淨係截斷個網（方法2）唔夠，因為BypassNRO冇生效。專業版就行加入網域（方法5）；唔係嘅話，用微軟帳戶登入，之後再轉做本機帳戶（第5個陷阱），或者用Rufus手指由頭嚟過（方法4）。

### 2. **張表格拒絕你嘅「假」電郵**

電郵驗證收緊咗，`no@thankyou.com`過唔到喇，佢嘅各種變體都一樣（[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}）。

唔好再諗呢招，2022年仲得，而家唔得喇。

### 3. **問都唔問你就自動重新開機**

有時，Windows 11會喺開帳戶嗰步之後重新開機，跟住你發現冇咗互聯網連線。

**呢個係正常嘅**。打開命令提示字元，輸入`ipconfig /renew`。或者正正常常重新開機。

### 4. **命令提示字元打唔開**

如果`Shift+F10`冇反應，試吓`Ctrl+Alt+Delete` → 登出 → 跟住喺登入畫面撳`Shift+F10`。

或者打開協助工具選項（如果可以，撳`Win+U`）：有時會彈個選單出嚟，畀你啟動`cmd.exe`。

### 5. **你已經開咗微軟帳戶，而家後悔**

唔使慌，仲有得改。喺設定 → 帳戶 → 你的資訊入面，「改為以本機帳戶登入」呢個選項可以將你嘅工作階段轉做本機帳戶，啲檔案會保留（[Pureinfotech嘅逐步指南](https://pureinfotech.com/switch-from-microsoft-account-to-local-account-windows-11/)）。你亦都可以喺設定 → 帳戶 → 其他使用者開一個新嘅本機用戶，不過個微軟帳戶仲會喺度。

所以方法1或者方法2一定要喺開微軟帳戶**之前**用。一有咗，要避開佢就麻煩好多。

### 6. **你見到「無法連線到安全性伺服器」嘅訊息**

即係話冇互聯網連線，而呢個正正就係目的。如果BypassNRO生效咗（或者你係用Rufus手指安裝），繼續落去：5秒之後Windows就會畀你用本機帳戶。

---

## 總結表

| 方法 | 時機 | 難度 | 可靠程度 | 壓力指數 |
|----------|--------|-----------|-----------|---|
| `OOBE\BYPASSNRO` | 連網之前 | ⭐ | 睇組建版本（近期版本已經攞走） | 時機啱就係零 |
| 截斷個網 | 喺帳戶畫面 | ⭐⭐ | 要配合BypassNRO或者Rufus先得 | 中等（你要截斷個網） |
| 有創意嘅電郵 | 任何時候 | ⭐ | 近期版本已經封咗 | 唔得嘅話好高 |
| RUFUS | 安裝之前 | ⭐ | 最穩陣（「本機帳戶」選項） | 零（乾淨嘅方法） |
| 加入網域（專業版） | 安裝期間 | ⭐⭐ | 淨限專業版 | 低，如果你有專業版 |

---

## 典型場面（你而家可能經歷緊嗰個）

1. ✅ 你喺一部二手Surface度啟動Windows 11
2. ✅ 語言畫面，完美
3. ❌ 你諗都冇諗就撳咗下一步
4. ❌ Windows畀你揀WiFi，你慣性咁連咗上去
5. ❌ 開微軟帳戶嘅畫面，弊喇
6. ❌ 你喺啲選單度搵「本機帳戶」，乜都冇
7. ❌ 你試`no@thankyou.com`，畀人拒絕
8. ❌ 你喺命令提示字元打`OOBE\BYPASSNRO`，唔得（太遲）
9. 🔴 你開始慌

**去到呢一步**：唔好諗住淨係靠`ipconfig /release`，要BypassNRO生效咗佢先有用。專業版就行加入網域（方法5）。唔係嘅話，有兩條出路：

- 用微軟帳戶登入，之後再轉做本機帳戶（第5個陷阱）；
- 或者用Rufus手指重新安裝，剔選「Create a local account」（方法4）。

---

## 微軟點解要咁做

有三個原因：

1. **用戶數據**：微軟帳戶 = 數據同步 = 用戶側寫 = 洞察
2. **控制**：雲端帳戶容易啲監察同鎖定
3. **追加銷售**：Windows 11家用版好落力咁推微軟帳戶。

微軟有權偏幫自己個生態，但係你都有權想要一部本機運作嘅機。

---

## 有咩替代品？

如果Windows 11激死你（可以理解），記住[唔使做大鬍子程式員都可以鍾意Mac同Linux](/zh-hk/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)：

- **Windows 10**：本機帳戶，冇煩惱。2025年10月停止支援，不過攞嚟做測試機冇問題。而且係免費嘅。
- **Linux**（Ubuntu、Fedora、Pop!_OS）：預設就係本機帳戶，免費，零追蹤，效能更好（喺舊手提電腦度，[Omarchy令我部2017年嘅MacBook Pro起死回生](/zh-hk/20261013-retournement-de-veste-omarchy-macbook-pro-2017)）。裝好之後，你甚至可以[複製成個Ubuntu又唔會冇咗啲資料](/zh-hk/20241029-cloner-ubuntu)。
- **macOS**：iCloud帳戶可有可無，不過Mac又貴又封閉。

但係如果你一定要用Windows 11，呢啲方法係得嘅，首選Rufus。

---

## 一句總結

**用Rufus整定隻手指，剔選「Create a local account」；冇得咁做嘅話，就喺連WiFi之前行`OOBE\BYPASSNRO`，跟住用`ipconfig /release`截斷個網，再重新行一次開帳戶嘅步驟。**

唔優雅，亦都唔係我哋對2026年嘅期望，但係佢得，對一個啱啱收到一部翻新Surface、一部舊測試機或者一部唔聽話嘅虛擬機嘅人嚟講，呢個係無價嘅。

---

## 延伸閱讀

- **RUFUS**：[https://rufus.ie/](https://rufus.ie/)，最好嘅USB手指製作工具
- **事後開本機帳戶**：設定 → 帳戶 → 其他使用者
- **移除微軟帳戶**：設定 → 帳戶 → 你的資訊 → 管理我的微軟帳戶

*2026年10月8號更新：微軟喺近期嘅Windows 11版本攞走咗`bypassnro.cmd`（[Windows Latest](https://windowslatest.com/2025/03/29/windows-11-is-not-killing-off-hack-that-lets-you-bypass-microsoft-account-but-it-takes-more-efforts-now/)），之後又喺Insider版本攞走咗`start ms-cxh:localonly`（[PCWorld](https://www.pcworld.com/article/2932975/microsoft-kills-two-more-ways-to-install-windows-11-with-local-accounts.html)）：加咗後備嘅登錄機碼，根據[常見問題](https://github.com/pbatard/rufus/wiki/FAQ)更正咗RUFUS嘅操作步驟，仲更正咗第5個陷阱（之後可以轉返做本機帳戶）。*

*2026年11月8號更新：微軟宣佈要攞走安裝期間開本機帳戶嘅「已知機制」（[Windows Insider網誌](https://blogs.windows.com/windows-insider/2025/10/06/announcing-windows-11-insider-preview-build-26220-6772-dev-channel/){target="_blank" rel="noopener"}），「了解更多」連結亦都喺2026年10月畀人塞咗（[PCWorld](https://www.pcworld.com/article/3259577/windows-11s-easy-local-account-trick-is-dead-patched-by-microsoft.html){target="_blank" rel="noopener"}）：加咗各句指令喺唔同版本嘅狀況（[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}、[Pureinfotech](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}）、而家最穩陣嘅Rufus「Create a local account」選項（[Rufus原始碼](https://github.com/pbatard/rufus/blob/master/src/wue.c){target="_blank" rel="noopener"}），同埋Windows 11專業版嘅加入網域。說明：由Windows 11 22H2開始，淨係截斷個網已經唔夠（[Rufus常見問題](https://github.com/pbatard/rufus/wiki/FAQ){target="_blank" rel="noopener"}），假電郵亦都封咗。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，微軟唔鍾意呢篇文章*
