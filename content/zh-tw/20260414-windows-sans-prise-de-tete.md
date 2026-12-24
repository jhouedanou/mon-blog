---
title: "不用微軟帳戶安裝Windows 11"
image: "/images/articles/windows11-bypass.webp"
createdAt: "2026-04-14"
updatedAt: "2026-11-08T12:00:00Z"
description: "2026年不用微軟帳戶安裝Windows 11：Rufus、BYPASSNRO、加入域……哪些方法在你的版本上還管用，又有哪些坑要避開。"
searchIntent: "怎麼用本地帳戶安裝Windows 11，而不用建立微軟帳戶？"
tags: ["教學", "windows", "系統管理"]
---

如果你剛格式化了一台電腦，Windows 11會非要你用微軟帳戶不可，到了2026年，建立一個本地使用者已經變得很複雜。2026年11月，不用微軟帳戶安裝Windows 11仍然可行，最穩妥的辦法是用Rufus做一個隨身碟，它會提前把本地帳戶建好。安裝過程中手動輸入的命令管不管用，要看你的版本號。

> **警告**：本文含有超出合理劑量的介面崩潰怨氣，至少兩條天書一樣的命令，還有一個發現，原來「斷網」從一開始就是你問題的一半答案。

---

## 微軟強制使用線上帳戶

從最近的幾個Windows 11補丁開始，微軟認定本地帳戶太老土了，是2000年的東西。而且白紙黑字寫著：「個人使用的Windows 11專業版和Windows 11家庭版在裝置初始設定期間需要連線網際網路並使用微軟帳戶」（[Windows 11規格](https://www.microsoft.com/en-us/windows/windows-11-specifications){target="_blank" rel="noopener"}）。

老辦法不管用了：

- 像`no@thankyou.com`這樣的假郵箱（看[這個講解片段](https://www.youtube.com/clip/Ugkxbe-HidbA7gWD_7QvNu3tKLagXSGvShm4)）會被拒絕。
- 關掉瀏覽器來跳過這一步，不管用了。
- 如果你把表單留空，微軟會逼你重新填。
- 登入介面上的「瞭解更多」（Learn more）連結，2026年9月還能開啟本地帳戶的建立頁面，10月就被堵上了（[PCWorld](https://www.pcworld.com/article/3259577/windows-11s-easy-local-account-trick-is-dead-patched-by-microsoft.html){target="_blank" rel="noopener"}）。

這是生意，因為一個登入了微軟帳戶的使用者，就是一個被跟蹤、被同步、待在雲生態裡的使用者。

可是有時候，你需要一台在本地執行的機器，一台二手Surface、一台測試用的虛擬機器，或者一台你想重新用起來的舊筆記本，這時候你就卡住了。

微軟不是壞人，但Windows 11是為企業做的，是為願意活在雲端的使用者做的，沒考慮那些想保住自己數字獨立的非洲開發者。

---

## 不用微軟帳戶安裝Windows 11的辦法，按容易程度排列

開始之前要知道，**時機非常關鍵**，因為一切都取決於你執行哪條命令，以及在安裝過程的哪一刻執行。

### 方法1：`OOBE\BYPASSNRO`（真正的辦法，前提是你趕得及）

這是管用的非官方辦法，至少在對的時機管用。

> **注意，這要看你的版本號**：微軟從26200.5516版本開始去掉了`bypassnro.cmd`指令碼，那是為Windows 11 25H2做準備的版本（[Windows Latest](https://windowslatest.com/2025/03/29/windows-11-is-not-killing-off-hack-that-lets-you-bypass-microsoft-account-but-it-takes-more-efforts-now/)）。如果系統不認這條命令，在某些映象上，同一個命令提示符（`Shift+F10`）還接受它原本建立的那個登錄檔項：`reg add HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\OOBE /v BypassNRO /t REG_DWORD /d 1 /f`，然後用`shutdown /r /t 0`重啟。另一個出名的捷徑`start ms-cxh:localonly`，也從Insider版本26220.6772裡去掉了（[PCWorld](https://www.pcworld.com/article/2932975/microsoft-kills-two-more-ways-to-install-windows-11-with-local-accounts.html)）。先用你的ISO試過，再指望它。
>
> **後來**，微軟在2025年10月宣佈，要去掉安裝過程中建立本地帳戶的「已知機制」，理由是它們會跳過一些設定介面，讓裝置「沒有完全配置好就投入使用」（[Windows Insider部落格](https://blogs.windows.com/windows-insider/2025/10/06/announcing-windows-11-insider-preview-build-26220-6772-dev-channel/){target="_blank" rel="noopener"}）。各家的測試結果不一致：在2025年10月的Insider版本上，Pureinfotech看到登錄檔項還能用（指南在2026年9月更新過，[Pureinfotech](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}），Windows Latest那邊就不行。2026年10月，Windows Latest又補充說，這條命令、這個登錄檔項和`ms-cxh:localonly`只在一些較舊的公開映象上管用（[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}）。如果是最近的ISO，別把寶押在上面。

**但是**，你必須在電腦連上網路**之前**執行它。很荒唐，可事情就是這樣。

**步驟**：

1. 你在Windows 11的第一個介面（問你用什麼語言的那個）
2. 按`Shift+F10`開啟命令提示符
3. 輸入：`OOBE\BYPASSNRO`
4. 回車，等它重啟
5. 重啟以後，保持離線（不連WiFi、拔掉網線，或者用`ipconfig /release`，見方法2）：Windows就會讓你在沒有網際網路的情況下繼續，並顯示建立本地帳戶的介面，不再要求微軟帳戶
6. 建立你的本地使用者，搞定

**時機**：在語言/地區介面，點「下一步」去連線網路之前，也在任何網際網路連線之前。

**如果你在嘗試之前已經讓電腦連了網**：這個方法已經來不及了，光斷網（方法2）也不夠。剩下的路有：專業版可以加入域（方法5），先用微軟帳戶、之後再切換成本地帳戶（第5個坑），或者用Rufus 隨身碟重新安裝（方法4）。

---

### 方法2：最後一刻斷網（粗暴但有效的招）

如果你已經到了建立帳戶的介面，而Windows不肯接受本地帳戶，那還有這個辦法。

> **說明**：光斷網已經不夠了。從Windows 11 22H2開始，在安裝過程沒有網路的情況下，微軟去掉了建立本地帳戶的選項（[Rufus常見問題](https://github.com/pbatard/rufus/wiki/FAQ){target="_blank" rel="noopener"}），而且前面引用的規格也要求家庭版和專業版聯網。所以`ipconfig /release`是一套辦法的後半段：在BypassNRO登錄檔項已經設好的情況下（方法1），它能讓離線選項出現，就像[Pureinfotech的操作步驟](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}那樣，或者配合Rufus 隨身碟使用（方法4）。

訣竅是**強制斷開網路**，因為沒有網際網路，Windows就會讓你用本地帳戶。

**步驟**：

1. 你在建立微軟帳戶的介面
2. 按`Shift+F10`開啟命令提示符
3. 輸入：`ipconfig /release`
4. 等命令執行完（幾秒鐘）
5. 關掉命令提示符
6. 點左箭頭**返回**
7. 點**下一步**
8. Windows檢測到沒有網路連線，讓你用本地帳戶
9. 建立你的使用者

**安裝完成以後**：開啟命令提示符（`Win+R` → `cmd`），輸入`ipconfig /renew`，就能恢復網際網路連線。或者重啟，兩種都行。

**為什麼管用（在它管用的時候）**：啟用BypassNRO以後，只有能上網的時候，Windows才強制要求微軟帳戶。沒有網際網路，就沒有云端檢查，於是本地帳戶就被允許了。

---

### 方法3：「有創意」的郵箱（沒那麼可靠，但是快）

有些使用者說，輸入一個花哨一點的郵箱，比如帶髒話或者奇怪字元的，會讓驗證崩潰，把你送回建立本地帳戶的介面。

例子：`nope.nope.nope@nope.nope`或者`no@thankyou.combattant@nope.com`

這個看運氣。2024年對一些人管用過，但是[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}測試的近期版本已經把它堵住了。我寫在這裡是為了留個記錄，你可別指望它。

---

### 方法4：RUFUS（高手的做法）

如果你用**RUFUS**（最好的隨身碟啟動盤製作工具，沒有之一）做一個可啟動隨身碟，裡面有個選項可以去掉微軟帳戶的要求，讓你完全不用經歷這一步。

**怎麼做**：

1. 下載[RUFUS](https://rufus.ie/)
2. 選擇你的Windows 11 ISO（22H2或更新版本），點**START**
3. 在彈出的「Windows User Experience」窗口裡，勾選「Create a local account with username:」（用以下使用者名稱建立本地帳戶），輸入你的使用者名稱。再勾選「Remove requirement for an online Microsoft account」（去掉線上微軟帳戶的要求）
4. 用隨身碟啟動並安裝，一次都不會問你要微軟帳戶

在2026年，真正要緊的是「Create a local account」這個選項。根據[Rufus原始碼](https://github.com/pbatard/rufus/blob/master/src/wue.c){target="_blank" rel="noopener"}，「Remove requirement...」只是加上BypassNRO登錄檔項，也就是微軟正在廢掉的那個。「Create a local account」則是把帳戶寫進安裝應答檔案，這是一種[微軟有文件說明](https://learn.microsoft.com/en-us/windows-hardware/customize/desktop/unattend/microsoft-windows-shell-setup-useraccounts-localaccounts){target="_blank" rel="noopener"}的部署機制：按照程式碼裡的註釋，Windows這時候會跳過微軟帳戶那一步，連著網也一樣。這條註釋是22H2時期的，但在2026年10月，Windows Latest仍然把Rufus列在剩下的出路裡。帳戶建立時沒有密碼：第一次登入時，Windows會讓你設一個。

根據[Rufus常見問題](https://github.com/pbatard/rufus/wiki/FAQ)，如果只勾選「Remove requirement...」，那麼只有在你走到建立帳戶的介面時網路是斷開的，才會出現本地帳戶選項。這種情況下，拔掉網線，或者別連WiFi。

**優點**：
- 跟微軟零互動
- 本地帳戶從一開始就建好
- 如果你經常安裝Windows，這是最乾淨的辦法
- 不用折騰命令列

**缺點**：
- 你需要一個隨身碟（至少8 GB）
- 要提前花點時間準備

---

### 方法5：Windows 11專業版和加入域

如果你裝的是專業版，還留著一扇給企業用的門。Windows問你想怎麼設定裝置的時候，選工作或學校的設定，然後在登入選項裡選「Domain join instead」（改為加入域）。Windows就會給你一個本地帳戶（[Pureinfotech](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}、[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}）。

只限專業版：Windows 11家庭版不能加入域。

---

## 坑

### 1. **在`OOBE\BYPASSNRO`之前就連了網路**

如果你已經點了WiFi並且連上了，`OOBE\BYPASSNRO`命令**就不管用了**。

Windows已經在網上「核實」過，你需要一個微軟帳戶。命令來得太晚了。

**解決辦法**：光斷網（方法2）不夠，因為BypassNRO沒有生效。專業版就走加入域（方法5）；不然的話，用微軟帳戶登入，之後再切換成本地帳戶（第5個坑），或者用Rufus 隨身碟從頭再來（方法4）。

### 2. **表單拒絕你的「假」郵箱**

郵箱驗證收緊了，`no@thankyou.com`再也過不了，它的各種變體也一樣（[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}）。

忘了這招吧，2022年還管用，現在不行了。

### 3. **不問你就自動重啟**

有時候，Windows 11會在建立帳戶那一步之後重啟，然後你發現自己沒有網際網路連線。

**這是正常的**。開啟命令提示符，輸入`ipconfig /renew`。或者正常重啟一次。

### 4. **命令提示符打不開**

如果`Shift+F10`不管用，試試`Ctrl+Alt+Delete` → 登出 → 然後在登入介面按`Shift+F10`。

或者開啟輔助功能選項（如果可以，按`Win+U`）：有時候會出現一個選單，能讓你啟動`cmd.exe`。

### 5. **你已經建立了微軟帳戶，現在後悔了**

別慌，還有得改。在設定 → 帳戶 → 帳戶資訊裡，「改用本地帳戶登入」這個選項可以把你的會話轉成本地帳戶，檔案都會保留（[Pureinfotech的分步指南](https://pureinfotech.com/switch-from-microsoft-account-to-local-account-windows-11/)）。你也可以在設定 → 帳戶 → 其他使用者裡建立一個新的本地使用者，但是微軟帳戶還會待在那裡。

所以方法1或方法2必須在建立微軟帳戶**之前**用。一旦有了，要繞過去就更麻煩了。

### 6. **你看到「無法連線到安全伺服器」的訊息**

這說明沒有網際網路連線，而這正是目的。如果BypassNRO生效了（或者你是用Rufus 隨身碟安裝的），繼續往下走：5秒鐘以後Windows就會讓你用本地帳戶。

---

## 彙總表

| 方法 | 時機 | 難度 | 可靠性 | 壓力指數 |
|----------|--------|-----------|-----------|---|
| `OOBE\BYPASSNRO` | 聯網之前 | ⭐ | 看版本號（近期版本已去掉） | 時機對了就是零 |
| 斷網 | 在帳戶介面 | ⭐⭐ | 只有配合BypassNRO或Rufus才行 | 中等（你得斷網） |
| 有創意的郵箱 | 隨時 | ⭐ | 近期版本已堵住 | 不管用的話非常高 |
| RUFUS | 安裝之前 | ⭐ | 最穩妥（「本地帳戶」選項） | 零（乾淨的辦法） |
| 加入域（專業版） | 安裝過程中 | ⭐⭐ | 只限專業版 | 低，前提是你有專業版 |

---

## 典型場景（你大概正在經歷的那個）

1. ✅ 你在一台二手Surface上啟動Windows 11
2. ✅ 語言介面，完美
3. ❌ 你想都沒想就點了下一步
4. ❌ Windows讓你連WiFi，你習慣性地連上了
5. ❌ 建立微軟帳戶的介面，糟了
6. ❌ 你在選單裡找「本地帳戶」，什麼都沒有
7. ❌ 你試了`no@thankyou.com`，被拒絕
8. ❌ 你在命令提示符裡輸入`OOBE\BYPASSNRO`，不管用（太晚了）
9. 🔴 你慌了

**到了這一步**：別指望單靠`ipconfig /release`，只有BypassNRO生效了它才管用。專業版就走加入域（方法5）。不然的話，有兩條出路：

- 用微軟帳戶登入，之後再切換成本地帳戶（第5個坑）；
- 或者用Rufus 隨身碟重新安裝，勾上「Create a local account」選項（方法4）。

---

## 微軟為什麼這麼做

有三個原因：

1. **使用者資料**：微軟帳戶 = 資料同步 = 使用者畫像 = 洞察
2. **控制**：雲端帳戶更容易監控和鎖定
3. **追加銷售**：Windows 11家庭版非常賣力地推微軟帳戶。

微軟有權偏袒自己的生態，但你也有權想要一台本地的機器。

---

## 有什麼替代品？

如果Windows 11讓你受不了（可以理解），記住[不用當大鬍子程式設計師也能愛上Mac和Linux](/zh-tw/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)：

- **Windows 10**：本地帳戶，不折騰。2025年10月停止支援，但拿來當測試機沒問題。而且免費。
- **Linux**（Ubuntu、Fedora、Pop!_OS）：預設就是本地帳戶，免費，零跟蹤，效能更好（在舊筆記本上，[Omarchy讓我的2017款MacBook Pro起死回生](/zh-tw/20261013-retournement-de-veste-omarchy-macbook-pro-2017)）。裝好以後，你甚至可以[克隆你的Ubuntu而不丟資料](/zh-tw/20241029-cloner-ubuntu)。
- **macOS**：iCloud帳戶可有可無，但是Mac又貴又封閉。

但如果你只能用Windows 11，這些辦法是管用的，首選Rufus。

---

## 一句話總結

**用Rufus準備好隨身碟，勾上「Create a local account」選項；要是沒有，就在連WiFi之前執行`OOBE\BYPASSNRO`，然後用`ipconfig /release`斷網，再重新走一遍建立帳戶的步驟。**

這不優雅，也不是我們對2026年的期待，但是它管用，對一個剛收到一台翻新Surface、一台舊測試機或者一個不聽話的虛擬機器的人來說，這是無價的。

---

## 延伸閱讀

- **RUFUS**：[https://rufus.ie/](https://rufus.ie/)，最好的隨身碟啟動盤製作工具
- **事後建立本地帳戶**：設定 → 帳戶 → 其他使用者
- **刪除微軟帳戶**：設定 → 帳戶 → 帳戶資訊 → 管理我的微軟帳戶

*2026年10月8日更新：微軟從近期的Windows 11版本裡去掉了`bypassnro.cmd`（[Windows Latest](https://windowslatest.com/2025/03/29/windows-11-is-not-killing-off-hack-that-lets-you-bypass-microsoft-account-but-it-takes-more-efforts-now/)），後來又從Insider版本裡去掉了`start ms-cxh:localonly`（[PCWorld](https://www.pcworld.com/article/2932975/microsoft-kills-two-more-ways-to-install-windows-11-with-local-accounts.html)）：加上了備用的登錄檔項，根據[常見問題](https://github.com/pbatard/rufus/wiki/FAQ)更正了RUFUS的操作步驟，還更正了第5個坑（之後可以切換回本地帳戶）。*

*2026年11月8日更新：微軟宣佈要去掉安裝過程中建立本地帳戶的「已知機制」（[Windows Insider部落格](https://blogs.windows.com/windows-insider/2025/10/06/announcing-windows-11-insider-preview-build-26220-6772-dev-channel/){target="_blank" rel="noopener"}），「瞭解更多」連結也在2026年10月被堵上了（[PCWorld](https://www.pcworld.com/article/3259577/windows-11s-easy-local-account-trick-is-dead-patched-by-microsoft.html){target="_blank" rel="noopener"}）：加上了各條命令在不同版本上的狀況（[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}、[Pureinfotech](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}）、目前最穩妥的Rufus「Create a local account」選項（[Rufus原始碼](https://github.com/pbatard/rufus/blob/master/src/wue.c){target="_blank" rel="noopener"}），以及Windows 11專業版的加入域。說明：從Windows 11 22H2開始，光斷網已經不夠了（[Rufus常見問題](https://github.com/pbatard/rufus/wiki/FAQ){target="_blank" rel="noopener"}），假郵箱也被堵住了。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，微軟不喜歡這篇文章*
