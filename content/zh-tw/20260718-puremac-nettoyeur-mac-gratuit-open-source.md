---
title: "PureMac：免費開源的Mac清理工具"
image: "/images/articles/puremac.webp"
createdAt: "2026-07-18"
updatedAt: "2026-10-08T12:00:00Z"
description: "PureMac是一款免費、開源、沒有遙測的Mac清理工具：它清理什麼，哪些東西會被永久刪除，跟CleanMyMac比怎麼樣。"
searchIntent: "想騰出空間、乾淨地解除安裝應用，PureMac是不是一款好用、免費、開源又沒有遙測的Mac清理工具？"
tags: ["macOS", "開源", "清理工具", "PureMac", "自由軟體", "Homebrew"]
---

如果你在找一款免費又開源的Mac清理工具，那你多半有一台比較新的Mac（Air、Mac mini、入門款MacBook Pro），也很清楚問題在哪：蘋果賣的SSD是焊死的，沒法升級，而且常常只有256 GB。所以每一個GB都很寶貴，而快取檔案、日誌、解除安裝應用後的殘留，最後會佔掉很多空間。

為了解決這個問題，大多數人會用CleanMyMac這類應用。麻煩的是它要付費訂閱，預設開啟遙測，還會彈出「檢測到47 GB危險檔案！」這種警告，讓你白白緊張一場。所以我試了一個替代品，PureMac。

---

## PureMac到底是什麼？

PureMac是一款免費開源的macOS解除安裝和清理工具，用MIT許可證發布。沒有訂閱，不用註冊帳號，沒有遙測。這個應用從來不會偷偷往回「打電話」。

程式碼是公開的，所以如果你是開發者（或者只是好奇：[不是程式設計師也可以愛上Mac和Linux](/zh-tw/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)），你可以在刪除任何東西之前，自己查清楚它到底做了什麼。

---

## 安裝PureMac

最簡單的辦法是在終端裡用Homebrew：

```bash
brew install --cask puremac
```

不然你也可以直接從[GitHub的Releases頁面](https://github.com/momenbasel/PureMac/releases/latest)下載經過蘋果簽名和公證的`.dmg`（截至2026年10月8日是3.1.0版），然後把應用拖進`/Applications`。因為它經過公證，所以不需要繞過Gatekeeper的警告。

[開發者的倉庫在GitHub上](https://github.com/momenbasel/PureMac)。

如果你更想自己從原始碼編譯：

```bash
brew install xcodegen
git clone https://github.com/momenbasel/PureMac.git
cd PureMac
xcodegen generate
xcodebuild -project PureMac.xcodeproj -scheme PureMac -configuration Release -derivedDataPath build build
open build/Build/Products/Release/PureMac.app
```

---

## 這款免費的Mac清理工具能做什麼

- **應用解除安裝**：你刪除一個應用時，PureMac會用一個10級的匹配引擎，找出它留下的所有檔案（偏好設定、快取、容器、日誌）。
- **孤立檔案檢測**：找出你以前用別的方式刪掉的應用留下的殘餘。
- **系統清理**：系統快取、「郵件」的檔案、廢紙簍、Xcode殘留、Homebrew快取、Docker等等。
- **Node快取清理**：PureMac也會清空JavaScript包管理器（npm、yarn和pnpm）的快取。如果你是開發者，這些快取膨脹得很快（好幾個GB），在256 GB的SSD上，點一下就能把空間拿回來，差別很明顯。
- **定時清理**：你可以讓它按固定的間隔自動掃描。

注意：只有解除安裝應用、刪除孤立檔案和刪除重複檔案會經過macOS的廢紙簍。按類別清理、定時清理、清空廢紙簍，還有Docker和Xcode的清理，都可能永久刪除，這是[專案的承諾](https://github.com/momenbasel/PureMac#our-promise)裡寫的。所以確認之前，先檢查一遍你選了什麼。好處是這個專案把話白紙黑字寫了出來，沒有藏著掖著。

還有一點很誠實，跟別的清理工具不同，這個應用不會去試著「釋放可清除空間」。那部分空間由macOS自己管理，沒有哪個第三方應用能可靠地把它釋放出來。PureMac會顯示給你看，但不會把它算進「待刪除」。

---

## PureMac和CleanMyMac對比

| 標準 | PureMac | CleanMyMac |
| --- | --- | --- |
| 價格 | 免費 | [每年40美元以上](https://apps.apple.com/us/app/cleanmymac/id1339170533?mt=12){target="_blank" rel="noopener"} |
| 開源 | 是（MIT） | 否 |
| 遙測 | 沒有 | [有](https://macpaw.com/cleanmymac-privacy-policy){target="_blank" rel="noopener"} |
| 訂閱 | 否 | 是 |
| 已簽名並公證 | 是 | 是 |
| 應用解除安裝 | 有 | 有 |
| 解除安裝應用時經過廢紙簍 | 是 | 部分 |
| 對可清除空間說實話 | 是 | 否 |

兩者做的清理工作大致相同，差別在於信任。CleanMyMac要求完全磁碟訪問許可權，可它的程式碼是封閉的，應用還要收費。PureMac要求同樣的許可權，但所有決定刪除什麼的程式碼都是公開的，可以核查。

---

## 它要求的許可權

PureMac需要完全磁碟訪問許可權，才能讀取macOS保護的資料夾（「郵件」、Safari、應用容器）。沒有這個許可權，有些清理類別和應用容器就碰不到。第一次開啟時，引導流程會一步步帶你開啟它，如果卡住了，應用會自己開啟「系統設定」，等許可權給了之後再自動重新開始清理。

---

## 我的看法

對一個每天要管伺服器和好幾台電腦的人來說（包括一台[用外接SSD裝上macOS救活的2017款iMac](/zh-tw/20261014-installer-macos-ssd-externe-imac-2017)），這種既不要訂閱、也不要你盲目信任的工具，正是我們需要的。如果你想比較一下，我也寫過[MacSai和Mole，CleanMyMac的另外兩個免費替代品](/zh-tw/20260901-macsai-mole-alternatives-gratuites-cleanmymac)。

如果你想試試：`brew install --cask puremac`。

*2026年10月8日更新：下載連結現在指向最新版本（3.1.0），另外更正了關於刪除的說法：只有解除安裝、孤立檔案和重複檔案會經過廢紙簍，其餘的清理可能是永久的，依據是[PureMac的README](https://github.com/momenbasel/PureMac#our-promise)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
