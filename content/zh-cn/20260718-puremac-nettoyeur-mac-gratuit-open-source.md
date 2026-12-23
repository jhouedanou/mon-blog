---
title: "PureMac：免费开源的Mac清理工具"
image: "/images/articles/puremac.webp"
createdAt: "2026-07-18"
updatedAt: "2026-10-08T12:00:00Z"
description: "PureMac是一款免费、开源、没有遥测的Mac清理工具：它清理什么，哪些东西会被永久删除，跟CleanMyMac比怎么样。"
searchIntent: "想腾出空间、干净地卸载应用，PureMac是不是一款好用、免费、开源又没有遥测的Mac清理工具？"
tags: ["macOS", "开源", "清理工具", "PureMac", "自由软件", "Homebrew"]
---

如果你在找一款免费又开源的Mac清理工具，那你多半有一台比较新的Mac（Air、Mac mini、入门款MacBook Pro），也很清楚问题在哪：苹果卖的SSD是焊死的，没法升级，而且常常只有256 GB。所以每一个GB都很宝贵，而缓存文件、日志、卸载应用后的残留，最后会占掉很多空间。

为了解决这个问题，大多数人会用CleanMyMac这类应用。麻烦的是它要付费订阅，默认开启遥测，还会弹出“检测到47 GB危险文件！”这种警告，让你白白紧张一场。所以我试了一个替代品，PureMac。

---

## PureMac到底是什么？

PureMac是一款免费开源的macOS卸载和清理工具，用MIT许可证发布。没有订阅，不用注册账号，没有遥测。这个应用从来不会偷偷往回“打电话”。

代码是公开的，所以如果你是开发者（或者只是好奇：[不是程序员也可以爱上Mac和Linux](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)），你可以在删除任何东西之前，自己查清楚它到底做了什么。

---

## 安装PureMac

最简单的办法是在终端里用Homebrew：

```bash
brew install --cask puremac
```

不然你也可以直接从[GitHub的Releases页面](https://github.com/momenbasel/PureMac/releases/latest)下载经过苹果签名和公证的`.dmg`（截至2026年10月8日是3.1.0版），然后把应用拖进`/Applications`。因为它经过公证，所以不需要绕过Gatekeeper的警告。

[开发者的仓库在GitHub上](https://github.com/momenbasel/PureMac)。

如果你更想自己从源代码编译：

```bash
brew install xcodegen
git clone https://github.com/momenbasel/PureMac.git
cd PureMac
xcodegen generate
xcodebuild -project PureMac.xcodeproj -scheme PureMac -configuration Release -derivedDataPath build build
open build/Build/Products/Release/PureMac.app
```

---

## 这款免费的Mac清理工具能做什么

- **应用卸载**：你删除一个应用时，PureMac会用一个10级的匹配引擎，找出它留下的所有文件（偏好设置、缓存、容器、日志）。
- **孤立文件检测**：找出你以前用别的方式删掉的应用留下的残余。
- **系统清理**：系统缓存、“邮件”的文件、废纸篓、Xcode残留、Homebrew缓存、Docker等等。
- **Node缓存清理**：PureMac也会清空JavaScript包管理器（npm、yarn和pnpm）的缓存。如果你是开发者，这些缓存膨胀得很快（好几个GB），在256 GB的SSD上，点一下就能把空间拿回来，差别很明显。
- **定时清理**：你可以让它按固定的间隔自动扫描。

注意：只有卸载应用、删除孤立文件和删除重复文件会经过macOS的废纸篓。按类别清理、定时清理、清空废纸篓，还有Docker和Xcode的清理，都可能永久删除，这是[项目的承诺](https://github.com/momenbasel/PureMac#our-promise)里写的。所以确认之前，先检查一遍你选了什么。好处是这个项目把话白纸黑字写了出来，没有藏着掖着。

还有一点很诚实，跟别的清理工具不同，这个应用不会去试着“释放可清除空间”。那部分空间由macOS自己管理，没有哪个第三方应用能可靠地把它释放出来。PureMac会显示给你看，但不会把它算进“待删除”。

---

## PureMac和CleanMyMac对比

| 标准 | PureMac | CleanMyMac |
| --- | --- | --- |
| 价格 | 免费 | [每年40美元以上](https://apps.apple.com/us/app/cleanmymac/id1339170533?mt=12){target="_blank" rel="noopener"} |
| 开源 | 是（MIT） | 否 |
| 遥测 | 没有 | [有](https://macpaw.com/cleanmymac-privacy-policy){target="_blank" rel="noopener"} |
| 订阅 | 否 | 是 |
| 已签名并公证 | 是 | 是 |
| 应用卸载 | 有 | 有 |
| 卸载应用时经过废纸篓 | 是 | 部分 |
| 对可清除空间说实话 | 是 | 否 |

两者做的清理工作大致相同，差别在于信任。CleanMyMac要求完全磁盘访问权限，可它的代码是封闭的，应用还要收费。PureMac要求同样的权限，但所有决定删除什么的代码都是公开的，可以核查。

---

## 它要求的权限

PureMac需要完全磁盘访问权限，才能读取macOS保护的文件夹（“邮件”、Safari、应用容器）。没有这个权限，有些清理类别和应用容器就碰不到。第一次打开时，引导流程会一步步带你开启它，如果卡住了，应用会自己打开“系统设置”，等权限给了之后再自动重新开始清理。

---

## 我的看法

对一个每天要管服务器和好几台电脑的人来说（包括一台[用外置SSD装上macOS救活的2017款iMac](/zh-cn/20261014-installer-macos-ssd-externe-imac-2017)），这种既不要订阅、也不要你盲目信任的工具，正是我们需要的。如果你想比较一下，我也写过[MacSai和Mole，CleanMyMac的另外两个免费替代品](/zh-cn/20260901-macsai-mole-alternatives-gratuites-cleanmymac)。

如果你想试试：`brew install --cask puremac`。

*2026年10月8日更新：下载链接现在指向最新版本（3.1.0），另外更正了关于删除的说法：只有卸载、孤立文件和重复文件会经过废纸篓，其余的清理可能是永久的，依据是[PureMac的README](https://github.com/momenbasel/PureMac#our-promise)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
