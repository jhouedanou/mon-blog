---
title: "CleanMyMac的免費替代品：MacSai和Mole"
createdAt: "2026-09-01"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/macao.webp"
description: "CleanMyMac的兩個免費替代品：功能一一對應的MacSai，和命令列工具Mole。還有該選哪個，PureMac也算在內。"
searchIntent: "2026年在Mac上該裝哪些免費開源的CleanMyMac替代品？"
tags: ["macOS", "開源", "清理工具", "自由軟體", "Homebrew"]
---

7月，我跟你聊過[PureMac，一款免費開源的Mac清理工具](/zh-cn/20260718-puremac-nettoyeur-mac-gratuit-open-source)，沒有遙測。從那以後情況沒變：蘋果焊死的SSD很快就滿（你總可以[把macOS裝到外接SSD上](/zh-cn/20261014-installer-macos-ssd-externe-imac-2017)，不過那是另一回事了），而CleanMyMac要你訂閱，去清那些macOS自己完全會清的快取。

後來，又有兩款CleanMyMac的免費替代品引起了我的注意：MacSai和Mole。它們完全不像，正因為這樣，我才把它們放在一起講。

## MacSai，毫不掩飾的CleanMyMac克隆

[MacSai](https://github.com/iliyami/MacSai)是免費的開源軟體，採用BSD許可證，用Swift 6和SwiftUI編寫。這個專案的目標是復刻CleanMyMac所有重要的功能，沒有訂閱，沒有廣告，也沒有遙測。程式碼是公開的，應用經過蘋果公證，專案方說有480多個自動化測試。

一款完整的清理工具該有的，它都有：系統快取和日誌，能找出應用遺漏檔案的解除安裝器（廢紙簍並不會清掉所有東西，我在[《不用是大鬍子程式設計師也能愛上Mac和Linux》](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)裡說過），惡意軟體掃描，啟動項管理，重複檔案檢測，還有一張視覺化的磁碟地圖，用來找出最大的資料夾。精簡通用二進位制檔案這個功能，我在別處沒見過，它能把Apple晶片Mac上應用裡的Intel部分去掉。

在我的MacBook上第一次啟動時，一次Smart Scan把5.66 GB送進了廢紙簍，有系統垃圾檔案，也有瀏覽痕跡。沒有任何東西被永久刪除，全部先進macOS的廢紙簍，所以要是你不確定，還有時間把檔案找回來。

它需要macOS 14或更高版本。安裝只要一行命令：

```bash
brew install --cask mac-sai
```

專案的[Releases頁面](https://github.com/iliyami/MacSai/releases/latest)上也有DMG可以下載。

## Mole，給住在終端裡的人

[Mole](https://github.com/tw93/Mole)由tw93開發，走的是相反的路，沒有視窗，沒有按鈕，一切都在終端裡進行。這個專案免費，採用GPL許可證開源，把CleanMyMac、AppCleaner、DaisyDisk和iStat Menus做的事塞進了一個二進位制檔案裡。

```bash
brew install mole
```

裝好以後，命令叫`mo`。要記住的有這四個：

```bash
mo clean       # deep cleanup of caches and app leftovers
mo uninstall   # complete removal of an application
mo analyze     # visual disk explorer
mo status      # real-time system dashboard
```

打動我的是每個破壞性命令都有的`--dry-run`選項：Mole會先給你看它打算刪什麼，之後才會碰檔案。它會保留操作日誌，你也可以用白名單保護某些快取。如果你整天都在終端裡，這比任何介面都快。

開發者還提供圖形版Mole for Mac，把同樣的工具分成一個個主題「星球」。這個版本要付費，一次性買斷，大約19美元，沒有訂閱，還有免費試用，每個工具可以用兩次。終端版仍然免費。

## 該選哪個CleanMyMac免費替代品？

如果你想要圖形介面，想要一個完整的CleanMyMac替代品，就選MacSai。如果你住在終端裡，就選Mole。如果你要的是一個乾淨、不花哨的解除安裝器，[PureMac](/zh-cn/20260718-puremac-nettoyeur-mac-gratuit-open-source)依然很好用。

這三款的程式碼誰都可以看，沒有任何資料離開你的電腦，你也一分錢不用花。CleanMyMac可不能這麼說。

*更正，2026年10月8日：刪掉了Smart Scan按類別的明細（4.42 GB和2.96 GB），因為兩者之和跟送進廢紙簍的5.66 GB總數對不上。*

---
[Jean-Luc Houédanou](https://houedanou.com)
