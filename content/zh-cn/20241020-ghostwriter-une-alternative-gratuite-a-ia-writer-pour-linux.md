---
title: "Linux上的iA Writer替代品：Ghostwriter"
image: "/images/articles/mockup.webp"
createdAt: "2024-10-20"
updatedAt: "2026-10-08T12:00:00Z"
id: 2024-10-20
description: "想在Linux上找iA Writer的替代品？Ghostwriter是KDE的免费开源Markdown编辑器，也有专注模式。附安装方法和法语拼写检查设置。"
searchIntent: "在Linux上想不受干扰地用Markdown写作，该选哪款iA Writer的免费替代品？"
tags: ["科技", "教程"]
summary: "Ghostwriter是Linux上的一款免费开源Markdown编辑器。它有iA Writer那样的蓝色光标和专注模式，还支持多种语言的拼写检查。"
---

想在Linux上找一款iA Writer的免费替代品？我找到的叫[Ghostwriter](https://ghostwriter.kde.org/ "Ghostwriter")，一款由KDE维护的开源Markdown编辑器。

[换了博客引擎](/zh-cn/20241005-on-fait-un-peu-le-menage)之后，我得以：

1. （重新）认识Markdown语言，现在[我这个纯文件博客](/zh-cn/20241021-pendaison-de-cremaillere)就是用它写的
2. 把我那些无干扰写作环境翻出来掸掸灰，比如OmmWriter和iA Writer

## iA Writer是最好的Markdown编辑器吗？

iA Writer是世界上最好的Markdown编辑器。原因如下：

- 它的界面没有多余的干扰，还有一个很有辨识度的蓝色插入点。
- 它有“专注”模式，会突出显示你正在写的那一行、那一句或那一段，把其余文字调暗。
- iA Writer的设计让用户的注意力始终停留在文字上，不会跑到界面或排版上去。

可惜iA Writer没有Linux版，只支持macOS、Windows、iPhone和iPad（[官方网站](https://ia.net/writer)）。

## 在Linux上寻找iA Writer的替代品

我的主力电脑是一台运行Linux的HP Pro x2二合一平板（确切地说是最新版的Zorin OS Pro），后来我把系统[克隆到更大的SSD](/zh-cn/20241029-cloner-ubuntu)的也是这一台。在寻找iA Writer替代品的过程中，我发现了[Ghostwriter](https://ghostwriter.kde.org/ "Ghostwriter")。

## Ghostwriter，一个有力的竞争者

这款免费应用带来了我最喜欢的几个iA Writer功能：

- 那个出了名的蓝色插入点
- 和iA Writer类似的专注模式
- 内置拼写检查

## 在Linux上安装Ghostwriter

### 1. 安装应用

在Zorin OS、Ubuntu及其衍生版上，Ghostwriter就在[Ubuntu官方仓库](https://launchpad.net/ubuntu/+source/ghostwriter)里：

```bash
sudo apt install ghostwriter
```

想要最新版本，就改走[Flathub](https://flathub.org/apps/org.kde.ghostwriter)：

```bash
flatpak install flathub org.kde.ghostwriter
```

### 2. 启用法语拼写检查

要让法语拼写检查正常工作，需要用下面的命令安装hunspell-fr：

```bash
sudo apt-get install hunspell-fr
```

## 结论

iA Writer依然是Markdown编辑器里的标杆，但在Linux上，Ghostwriter是非常好的替代品。如果你在Linux上写作，又想要一个干净的编辑器，那就试试它。还有，[喜欢Linux并不需要你是个大胡子程序员](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)。

*2026年10月8日更新：iA Writer支持macOS、Windows、iPhone和iPad，但仍然没有Linux版。补充了安装Ghostwriter的命令（Ubuntu仓库和Flathub）。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，不受干扰的写作者*
