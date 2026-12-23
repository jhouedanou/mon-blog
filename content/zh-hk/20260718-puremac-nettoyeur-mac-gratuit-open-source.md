---
title: "PureMac：免費開源嘅Mac清理工具"
image: "/images/articles/puremac.webp"
createdAt: "2026-07-18"
updatedAt: "2026-10-08T12:00:00Z"
description: "PureMac係一款免費、開源、冇遙測嘅Mac清理工具：佢清啲咩，邊啲嘢會永久刪除，同CleanMyMac比又點。"
searchIntent: "想騰返啲空間、乾淨咁解除安裝應用程式，PureMac係咪一款好用、免費、開源又冇遙測嘅Mac清理工具？"
tags: ["macOS", "開源", "清理工具", "PureMac", "自由軟件", "Homebrew"]
---

如果你搵緊一款免費又開源嘅Mac清理工具，咁你好大機會有部幾新嘅Mac（Air、Mac mini、入門款MacBook Pro），亦都好清楚個問題喺邊：蘋果賣嘅SSD係焊死嘅，冇得升級，而且好多時得256 GB。所以每一個GB都好矜貴，而快取檔案、日誌、解除安裝應用程式之後剩低嘅嘢，最後會佔咗好多空間。

為咗解決呢個問題，大部分人會用CleanMyMac呢類應用程式。麻煩嘅係佢要付費訂閱，預設開咗遙測，仲會彈啲「偵測到47 GB危險檔案！」咁嘅警告出嚟，令你無啦啦驚一餐。所以我試咗個替代品，PureMac。

---

## PureMac到底係咩嚟？

PureMac係一款免費開源嘅macOS解除安裝同清理工具，用MIT授權條款發佈。唔使訂閱，唔使開帳號，冇遙測。呢個應用程式從來唔會偷偷哋「打電話返屋企」。

啲代碼係公開嘅，所以如果你係開發者（或者純粹好奇：[唔係開發者都可以鍾意Mac同Linux](/zh-hk/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)），你可以喺刪除任何嘢之前，自己查清楚佢到底做咗啲咩。

---

## 安裝PureMac

最簡單嘅方法係喺終端機用Homebrew：

```bash
brew install --cask puremac
```

唔係嘅話，你亦都可以直接喺[GitHub嘅Releases頁面](https://github.com/momenbasel/PureMac/releases/latest)下載經蘋果簽署同公證嘅`.dmg`（截至2026年10月8號係3.1.0版），然後將應用程式拖入`/Applications`。因為佢經過公證，所以唔使繞過Gatekeeper嘅警告。

[開發者嘅儲存庫喺GitHub](https://github.com/momenbasel/PureMac)。

如果你想自己由原始碼編譯：

```bash
brew install xcodegen
git clone https://github.com/momenbasel/PureMac.git
cd PureMac
xcodegen generate
xcodebuild -project PureMac.xcodeproj -scheme PureMac -configuration Release -derivedDataPath build build
open build/Build/Products/Release/PureMac.app
```

---

## 呢款免費嘅Mac清理工具做到啲咩

- **解除安裝應用程式**：你刪除一個應用程式嗰陣，PureMac會用一個10級嘅配對引擎，搵晒佢留低嘅所有檔案（偏好設定、快取、容器、日誌）。
- **孤兒檔案偵測**：搵出你以前用其他方法刪走嘅應用程式剩低嘅嘢。
- **系統清理**：系統快取、「郵件」嘅檔案、垃圾桶、Xcode剩低嘅嘢、Homebrew快取、Docker等等。
- **清理Node快取**：PureMac亦都會清空JavaScript套件管理工具（npm、yarn同pnpm）嘅快取。如果你係開發者，呢啲快取脹得好快（幾個GB），喺256 GB嘅SSD上面，撳一下就攞得返啲空間，分別好大。
- **定時清理**：你可以叫佢每隔固定時間自動掃描。

留意：只有解除安裝應用程式、刪除孤兒檔案同刪除重複檔案會經過macOS嘅垃圾桶。按類別清理、定時清理、清空垃圾桶，仲有Docker同Xcode嘅清理，都有可能永久刪除，呢個係[項目嘅承諾](https://github.com/momenbasel/PureMac#our-promise)入面寫嘅。所以確認之前，睇多次你揀咗啲咩。好處係呢個項目白紙黑字寫咗出嚟，冇收收埋埋。

仲有一點好老實，同其他清理工具唔同，呢個應用程式唔會試住去「釋放可清除空間」。嗰部分空間由macOS自己管理，冇邊個第三方應用程式可以可靠咁釋放到佢。PureMac會顯示畀你睇，但係唔會將佢當成「待刪除」。

---

## PureMac同CleanMyMac比較

| 標準 | PureMac | CleanMyMac |
| --- | --- | --- |
| 價錢 | 免費 | [每年40美元以上](https://apps.apple.com/us/app/cleanmymac/id1339170533?mt=12){target="_blank" rel="noopener"} |
| 開源 | 係（MIT） | 唔係 |
| 遙測 | 冇 | [有](https://macpaw.com/cleanmymac-privacy-policy){target="_blank" rel="noopener"} |
| 訂閱 | 唔使 | 要 |
| 已簽署同公證 | 係 | 係 |
| 解除安裝應用程式 | 有 | 有 |
| 解除安裝應用程式時經過垃圾桶 | 係 | 部分 |
| 對可清除空間講真話 | 係 | 唔係 |

兩者做嘅清理工作大致一樣，差別在於信任。CleanMyMac要求「Full Disk Access」（完整磁碟取用權），但係佢啲代碼係封閉嘅，個應用程式仲要收錢。PureMac要求同樣嘅權限，不過所有決定刪除咩嘢嘅代碼都係公開嘅，可以查證。

---

## 佢要求嘅權限

PureMac需要「Full Disk Access」，先可以讀到macOS保護嘅資料夾（「郵件」、Safari、應用程式容器）。冇呢個權限，有啲清理類別同應用程式容器就掂唔到。第一次開嗰陣，引導流程會一步步帶你開佢，如果卡住咗，應用程式會自己打開「系統設定」，等權限畀咗之後再自動重新開始清理。

---

## 我嘅睇法

對一個日日要管理伺服器同幾部電腦嘅人嚟講（包括一部[用外置SSD裝macOS救返生嘅2017年iMac](/zh-hk/20261014-installer-macos-ssd-externe-imac-2017)），呢種唔使訂閱、亦都唔使你盲目信任嘅工具，正正就係我哋需要嘅。如果你想比較吓，我都寫過[MacSai同Mole，CleanMyMac嘅另外兩個免費替代品](/zh-hk/20260901-macsai-mole-alternatives-gratuites-cleanmymac)。

如果你想試吓：`brew install --cask puremac`。

*2026年10月8號更新：下載連結而家指向最新版本（3.1.0），另外更正咗關於刪除嘅講法：只有解除安裝、孤兒檔案同重複檔案會經過垃圾桶，其餘嘅清理有可能係永久嘅，根據係[PureMac嘅README](https://github.com/momenbasel/PureMac#our-promise)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
