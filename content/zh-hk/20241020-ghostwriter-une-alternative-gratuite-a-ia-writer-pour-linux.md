---
title: "Linux上面嘅iA Writer代替品：Ghostwriter"
image: "/images/articles/mockup.webp"
createdAt: "2024-10-20"
updatedAt: "2026-10-08T12:00:00Z"
id: 2024-10-20
description: "想喺Linux搵iA Writer嘅代替品？Ghostwriter係KDE嘅免費開源Markdown編輯器，一樣有專注模式。附安裝方法同法文串字檢查設定。"
searchIntent: "想喺Linux上面唔受打擾咁用Markdown寫嘢，應該揀邊款iA Writer嘅免費代替品？"
tags: ["科技", "教學"]
summary: "Ghostwriter係Linux上面一款免費開源嘅Markdown編輯器。佢有iA Writer嗰種藍色游標同專注模式，仲支援多種語言嘅串字檢查。"
---

想喺Linux搵一款iA Writer嘅免費代替品？我搵到嗰款叫[Ghostwriter](https://ghostwriter.kde.org/ "Ghostwriter")，係由KDE維護嘅開源Markdown編輯器。

[換咗網誌引擎](/zh-hk/20241005-on-fait-un-peu-le-menage)之後，我先有機會：

1. （重新）認識Markdown呢種語言，而家[我呢個純檔案網誌](/zh-hk/20241021-pendaison-de-cremaillere)就係用佢寫嘅
2. 將我啲唔受打擾嘅寫作環境攞返出嚟抹吓塵，例如OmmWriter同iA Writer

## iA Writer係咪最好嘅Markdown編輯器？

iA Writer係世界上最好嘅Markdown編輯器。原因係：

- 佢個介面冇多餘嘅嘢搞住你，仲有個好易認嘅藍色插入點。
- 佢有「專注」模式，會突出你寫緊嗰一行、嗰一句或者嗰一段，將其他文字調暗。
- iA Writer嘅設計令用家嘅注意力一直留喺文字度，唔會走咗去介面或者排版嗰邊。

可惜iA Writer冇Linux版，淨係得macOS、Windows、iPhone同iPad有得用（[官方網站](https://ia.net/writer)）。

## 喺Linux上面搵iA Writer嘅代替品

我部主力電腦係一部行Linux嘅HP Pro x2二合一平板（準確啲講係最新版嘅Zorin OS Pro），後來我將個系統[複製去大啲嘅SSD](/zh-hk/20241029-cloner-ubuntu)嗰部都係佢。搵iA Writer代替品嗰陣，我發現咗[Ghostwriter](https://ghostwriter.kde.org/ "Ghostwriter")。

## Ghostwriter，一個有力嘅對手

呢款免費應用程式有齊我最鍾意嘅iA Writer功能：

- 嗰個出晒名嘅藍色插入點
- 同iA Writer差唔多嘅專注模式
- 內置串字檢查

## 喺Linux安裝Ghostwriter

### 1. 安裝應用程式

喺Zorin OS、Ubuntu同佢哋嘅衍生版本，Ghostwriter就喺[Ubuntu官方儲存庫](https://launchpad.net/ubuntu/+source/ghostwriter)入面：

```bash
sudo apt install ghostwriter
```

想要最新版本，就改行[Flathub](https://flathub.org/apps/org.kde.ghostwriter)：

```bash
flatpak install flathub org.kde.ghostwriter
```

### 2. 開啟法文串字檢查

想法文串字檢查用得到，就要用下面嘅指令安裝hunspell-fr：

```bash
sudo apt-get install hunspell-fr
```

## 結論

iA Writer依然係Markdown編輯器嘅標杆，不過喺Linux上面，Ghostwriter係一個好掂嘅代替品。如果你用Linux寫嘢，又想要個乾淨嘅編輯器，就試吓佢啦。仲有，[鍾意Linux唔一定要係大鬍鬚嘅程式員](/zh-hk/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)。

*2026年10月8號更新：iA Writer支援macOS、Windows、iPhone同iPad，但係依然冇Linux版。加咗安裝Ghostwriter嘅指令（Ubuntu儲存庫同Flathub）。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，唔受打擾嘅寫作人*
