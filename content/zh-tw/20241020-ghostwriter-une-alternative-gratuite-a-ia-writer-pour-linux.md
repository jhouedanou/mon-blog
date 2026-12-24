---
title: "Linux上的iA Writer替代品：Ghostwriter"
image: "/images/articles/mockup.webp"
createdAt: "2024-10-20"
updatedAt: "2026-10-08T12:00:00Z"
id: 2024-10-20
description: "想在Linux上找iA Writer的替代品？Ghostwriter是KDE的免費開源Markdown編輯器，也有專注模式。附安裝方法和法語拼寫檢查設定。"
searchIntent: "在Linux上想不受干擾地用Markdown寫作，該選哪款iA Writer的免費替代品？"
tags: ["科技", "教學"]
summary: "Ghostwriter是Linux上的一款免費開源Markdown編輯器。它有iA Writer那樣的藍色游標和專注模式，還支援多種語言的拼寫檢查。"
---

想在Linux上找一款iA Writer的免費替代品？我找到的叫[Ghostwriter](https://ghostwriter.kde.org/ "Ghostwriter")，一款由KDE維護的開源Markdown編輯器。

[換了部落格引擎](/zh-tw/20241005-on-fait-un-peu-le-menage)之後，我得以：

1. （重新）認識Markdown語言，現在[我這個純檔案部落格](/zh-tw/20241021-pendaison-de-cremaillere)就是用它寫的
2. 把我那些無干擾寫作環境翻出來撣撣灰，比如OmmWriter和iA Writer

## iA Writer是最好的Markdown編輯器嗎？

iA Writer是世界上最好的Markdown編輯器。原因如下：

- 它的介面沒有多餘的干擾，還有一個很有辨識度的藍色插入點。
- 它有「專注」模式，會突出顯示你正在寫的那一行、那一句或那一段，把其餘文字調暗。
- iA Writer的設計讓使用者的注意力始終停留在文字上，不會跑到介面或排版上去。

可惜iA Writer沒有Linux版，只支援macOS、Windows、iPhone和iPad（[官方網站](https://ia.net/writer)）。

## 在Linux上尋找iA Writer的替代品

我的主力電腦是一台執行Linux的HP Pro x2二合一平板（確切地說是最新版的Zorin OS Pro），後來我把系統[克隆到更大的SSD](/zh-tw/20241029-cloner-ubuntu)的也是這一台。在尋找iA Writer替代品的過程中，我發現了[Ghostwriter](https://ghostwriter.kde.org/ "Ghostwriter")。

## Ghostwriter，一個有力的競爭者

這款免費應用帶來了我最喜歡的幾個iA Writer功能：

- 那個出了名的藍色插入點
- 和iA Writer類似的專注模式
- 內建拼寫檢查

## 在Linux上安裝Ghostwriter

### 1. 安裝應用

在Zorin OS、Ubuntu及其衍生版上，Ghostwriter就在[Ubuntu官方倉庫](https://launchpad.net/ubuntu/+source/ghostwriter)裡：

```bash
sudo apt install ghostwriter
```

想要最新版本，就改走[Flathub](https://flathub.org/apps/org.kde.ghostwriter)：

```bash
flatpak install flathub org.kde.ghostwriter
```

### 2. 啟用法語拼寫檢查

要讓法語拼寫檢查正常工作，需要用下面的命令安裝hunspell-fr：

```bash
sudo apt-get install hunspell-fr
```

## 結論

iA Writer依然是Markdown編輯器裡的標杆，但在Linux上，Ghostwriter是非常好的替代品。如果你在Linux上寫作，又想要一個乾淨的編輯器，那就試試它。還有，[喜歡Linux並不需要你是個大鬍子程式設計師](/zh-tw/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)。

*2026年10月8日更新：iA Writer支援macOS、Windows、iPhone和iPad，但仍然沒有Linux版。補充了安裝Ghostwriter的命令（Ubuntu倉庫和Flathub）。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，不受干擾的寫作者*
