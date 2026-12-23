---
title: "CleanMyMac嘅免費替代品：MacSai同Mole"
createdAt: "2026-09-01"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/macao.webp"
description: "CleanMyMac嘅兩個免費替代品：功能逐樣跟足嘅MacSai，同指令列工具Mole。仲有應該揀邊個，PureMac都計埋。"
searchIntent: "2026年喺Mac上面應該裝邊啲免費開源嘅CleanMyMac替代品？"
tags: ["macOS", "開源", "清理工具", "自由軟件", "Homebrew"]
---

7月，我同你講過[PureMac，一款免費開源嘅Mac清理工具](/zh-hk/20260718-puremac-nettoyeur-mac-gratuit-open-source)，冇遙測。之後情況都冇變：蘋果焊死嘅SSD好快就爆（你可以[將macOS裝落外置SSD](/zh-hk/20261014-installer-macos-ssd-externe-imac-2017)，不過嗰個係另一個故事），而CleanMyMac就要你訂閱，去清啲macOS自己都識清嘅快取。

之後，又有兩款CleanMyMac嘅免費替代品引起咗我注意：MacSai同Mole。佢哋完全唔似，就係因為咁，我先將佢哋擺埋一齊講。

## MacSai，擺明車馬嘅CleanMyMac翻版

[MacSai](https://github.com/iliyami/MacSai)係免費嘅開源軟件，用BSD授權，用Swift 6同SwiftUI寫。呢個項目嘅目標係重現CleanMyMac所有重要功能，冇訂閱，冇廣告，亦冇遙測。程式碼係公開嘅，個app經蘋果公證，項目方話有超過480個自動化測試。

一款完整嘅清理工具應該有嘅，佢都有：系統快取同日誌，識得搵返app漏低嗰啲檔案嘅移除工具（垃圾桶唔會乜都清走，我喺[《唔使係鬍鬚佬程式員都可以鍾意Mac同Linux》](/zh-hk/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)講過），惡意軟件掃描，開機項目管理，重複檔案偵測，仲有一張視覺化嘅磁碟地圖，用嚟搵最大嘅資料夾。精簡通用二進制檔呢個功能，我喺第度未見過，佢可以將Apple晶片Mac上面啲app嘅Intel部分剷走。

喺我部MacBook第一次開嗰陣，一次Smart Scan就掟咗5.66 GB入垃圾桶，有系統垃圾檔案，亦有瀏覽痕跡。冇嘢係永久刪除嘅，全部都會先入macOS嘅垃圾桶，所以如果你唔肯定，仲有時間攞返個檔案出嚟。

佢需要macOS 14或以上。安裝只要一行指令：

```bash
brew install --cask mac-sai
```

項目嘅[Releases頁面](https://github.com/iliyami/MacSai/releases/latest)亦有DMG可以下載。

## Mole，畀住喺終端機嘅人

[Mole](https://github.com/tw93/Mole)由tw93開發，行嘅係相反嘅路，冇視窗，冇掣，所有嘢都喺終端機度做。呢個項目免費，用GPL授權開源，將CleanMyMac、AppCleaner、DaisyDisk同iStat Menus做嘅嘢，全部塞晒入一個二進制檔。

```bash
brew install mole
```

裝好之後，個指令叫做`mo`。要記住嘅有呢四個：

```bash
mo clean       # deep cleanup of caches and app leftovers
mo uninstall   # complete removal of an application
mo analyze     # visual disk explorer
mo status      # real-time system dashboard
```

令我心動嘅，係每個有破壞性嘅指令都有嘅`--dry-run`選項：Mole會先畀你睇佢打算刪啲咩，之後先會掂啲檔案。佢會留低操作日誌，你亦可以用白名單保護某啲快取。如果你成日都喺終端機度，咁樣快過任何介面。

開發者仲有個圖像版，叫Mole for Mac，將同一批工具分做一個個主題「星球」。呢個版本要畀錢，一次過買斷，大約19美元，冇訂閱，仲有免費試用，每樣工具用得兩次。終端機版繼續免費。

## 應該揀邊個CleanMyMac免費替代品？

如果你想要介面，想要一個完整嘅CleanMyMac替代品，就揀MacSai。如果你住喺終端機，就揀Mole。如果你想搵一個乾淨、冇花巧嘅移除工具，[PureMac](/zh-hk/20260718-puremac-nettoyeur-mac-gratuit-open-source)依然好好用。

三款嘅程式碼都係任何人睇得，冇嘢會離開你部機，你亦一蚊都唔使畀。CleanMyMac就講唔到呢句喇。

*更正，2026年10月8日：刪走咗Smart Scan按類別嘅明細（4.42 GB同2.96 GB），因為兩個加埋同掟入垃圾桶嘅5.66 GB總數唔夾。*

---
[Jean-Luc Houédanou](https://houedanou.com)
