---
title: "CleanMyMac的免费替代品：MacSai和Mole"
createdAt: "2026-09-01"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/macao.webp"
description: "CleanMyMac的两个免费替代品：功能一一对应的MacSai，和命令行工具Mole。还有该选哪个，PureMac也算在内。"
searchIntent: "2026年在Mac上该装哪些免费开源的CleanMyMac替代品？"
tags: ["macOS", "开源", "清理工具", "自由软件", "Homebrew"]
---

7月，我跟你聊过[PureMac，一款免费开源的Mac清理工具](/zh-cn/20260718-puremac-nettoyeur-mac-gratuit-open-source)，没有遥测。从那以后情况没变：苹果焊死的SSD很快就满（你总可以[把macOS装到外接SSD上](/zh-cn/20261014-installer-macos-ssd-externe-imac-2017)，不过那是另一回事了），而CleanMyMac要你订阅，去清那些macOS自己完全会清的缓存。

后来，又有两款CleanMyMac的免费替代品引起了我的注意：MacSai和Mole。它们完全不像，正因为这样，我才把它们放在一起讲。

## MacSai，毫不掩饰的CleanMyMac克隆

[MacSai](https://github.com/iliyami/MacSai)是免费的开源软件，采用BSD许可证，用Swift 6和SwiftUI编写。这个项目的目标是复刻CleanMyMac所有重要的功能，没有订阅，没有广告，也没有遥测。代码是公开的，应用经过苹果公证，项目方说有480多个自动化测试。

一款完整的清理工具该有的，它都有：系统缓存和日志，能找出应用遗漏文件的卸载器（废纸篓并不会清掉所有东西，我在[《不用是大胡子程序员也能爱上Mac和Linux》](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)里说过），恶意软件扫描，启动项管理，重复文件检测，还有一张可视化的磁盘地图，用来找出最大的文件夹。精简通用二进制文件这个功能，我在别处没见过，它能把Apple芯片Mac上应用里的Intel部分去掉。

在我的MacBook上第一次启动时，一次Smart Scan把5.66 GB送进了废纸篓，有系统垃圾文件，也有浏览痕迹。没有任何东西被永久删除，全部先进macOS的废纸篓，所以要是你不确定，还有时间把文件找回来。

它需要macOS 14或更高版本。安装只要一行命令：

```bash
brew install --cask mac-sai
```

项目的[Releases页面](https://github.com/iliyami/MacSai/releases/latest)上也有DMG可以下载。

## Mole，给住在终端里的人

[Mole](https://github.com/tw93/Mole)由tw93开发，走的是相反的路，没有窗口，没有按钮，一切都在终端里进行。这个项目免费，采用GPL许可证开源，把CleanMyMac、AppCleaner、DaisyDisk和iStat Menus做的事塞进了一个二进制文件里。

```bash
brew install mole
```

装好以后，命令叫`mo`。要记住的有这四个：

```bash
mo clean       # deep cleanup of caches and app leftovers
mo uninstall   # complete removal of an application
mo analyze     # visual disk explorer
mo status      # real-time system dashboard
```

打动我的是每个破坏性命令都有的`--dry-run`选项：Mole会先给你看它打算删什么，之后才会碰文件。它会保留操作日志，你也可以用白名单保护某些缓存。如果你整天都在终端里，这比任何界面都快。

开发者还提供图形版Mole for Mac，把同样的工具分成一个个主题“星球”。这个版本要付费，一次性买断，大约19美元，没有订阅，还有免费试用，每个工具可以用两次。终端版仍然免费。

## 该选哪个CleanMyMac免费替代品？

如果你想要图形界面，想要一个完整的CleanMyMac替代品，就选MacSai。如果你住在终端里，就选Mole。如果你要的是一个干净、不花哨的卸载器，[PureMac](/zh-cn/20260718-puremac-nettoyeur-mac-gratuit-open-source)依然很好用。

这三款的代码谁都可以看，没有任何数据离开你的电脑，你也一分钱不用花。CleanMyMac可不能这么说。

*更正，2026年10月8日：删掉了Smart Scan按类别的明细（4.42 GB和2.96 GB），因为两者之和跟送进废纸篓的5.66 GB总数对不上。*

---
[Jean-Luc Houédanou](https://houedanou.com)
