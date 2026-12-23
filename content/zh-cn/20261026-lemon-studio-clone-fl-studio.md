---
title: "Lemon Studio，FL Studio的克隆版：马马虎虎"
createdAt: "2026-10-26T18:30:00Z"
updatedAt: "2026-10-28T15:00:00Z"
image: "/images/articles/lemon-studio.webp"
description: "我测试了Lemon Studio，用Claude做出来的免费FL Studio克隆版：跟原版差得很远。MorningDAW就不同了，它押的是原创。"
searchIntent: "Lemon Studio这个借助AI做出来的免费开源FL Studio克隆版怎么样？该换成哪个免费又原创的音乐制作软件？"
tags: ["观点", "音乐", "人工智能", "开源", "氛围编程"]
---

10月初，我写过[ArtCraft，用Claude重做的Adobe全家桶](/zh-cn/20261009-artcraft-vibe-code-suite-adobe-saaspocalypse)。这一次，轮到FL Studio有了自己的免费开源克隆版，名字叫Lemon Studio。

_更新，2026年10月28日：我测试过了。我的结论在文章最后。_

## Lemon Studio是什么？

Lemon Studio是一款免费的开源音乐制作软件（数字音频工作站，简称DAW），采用GPL-3.0许可证。它用Rust编写，面向Windows、macOS和Linux。界面照搬了FL Studio：Playlist、Channel rack、Piano roll、菜单，全都是。理论上，只要你打开过FL Studio，你就已经会用它了。

根据它的文档，它能做这些事：

- 打开用FL Studio 24.2或更高版本保存的工程；
- 加载VST2、VST3和CLAP插件。截图里的那个是Inphonik的RX1200，模拟的是SP-1200采样器；
- 自带乐器Lemon Sampler、Lemon Trio和Citrus，外加十来个效果器。

跟ArtCraft一样，GitHub上很多提交的共同作者都是Claude。

这个项目跟FL Studio背后的公司Image-Line没有任何关系，它的文档里也写明了。

## 用起来马马虎虎

从我看到的情况来说，它用起来马马虎虎，项目自己也这么讲：“Lemon Studio是pre-alpha软件。”好几个功能都不完整，也没有可以下载的版本，你得自己从源码编译。

要不是我被工作埋得这么深，我会试一试的。

## 但是我已经没那么兴奋了

我已经没那么兴奋了，而且这个行业正在走的方向，我不确定自己喜不喜欢。

9月底是Adobe全家桶，今天是FL Studio。套路都一样，拿一个有名的软件，用AI重做一遍，同样的界面，同样的菜单，同样的使用习惯。

在文档里，Lemon Studio的作者请大家不要把自己的代码用到ArtCraft里，还说明这是一个请求，不是许可证的条件。克隆FL Studio的人，不希望自己的克隆版被别人拿去用。

我理解这个请求，但它说明，当抄袭变得容易，大家就互相抄，而谁也不想被抄。

## 开发的门槛正在倒下

将来，软件开发的门槛可能会倒下。一个开发者，加上Claude，就能重做一家公司花了很多年才做出来的软件。FL Studio从1998年就有了，那时候它还叫FruityLoops。

对买不起它的人来说，这是好消息。我在讲[Koala Sampler，Mac上的免费采样器](/zh-cn/20260822-koala-sampler-gratuit-mac-boom-bap)的文章里写过：很多人在Facebook群里买破解版FL Studio，里面经常带着间谍软件。一个免费又合法的克隆版，比那个强。

但是，如果谁都能把任何东西重做一遍，光重做就不够了。有两件事会变得重要：

- 质量，也就是软件不会做到一半就崩溃，能打开你的旧工程，五年以后还有人维护；
- 原创性，也就是一个新的点子，而不是把已有的软件再抄一份。

AI让抄袭变得容易，质量和原创性却没有变容易。这是我的看法。

## 我测试过了（10月28日更新）

我终于抽出时间试了Lemon Studio，它跟FL Studio差得很远。

- **VST3插件在我的机器上不能用**。可是文档里说它们可以用。
- **我最喜欢的插件会崩溃**。Inphonik的RX1200，模拟SP-1200采样器的那个，我一编辑采样它就崩。

## 如果你想找免费的音乐软件，看看MorningDAW

不如去看看[MorningDAW](https://www.morningdaw.com/){target="_blank" rel="noopener"}，由Morningdew Media的Mattias Holmgren和Nicklas Holmgren开发。它是免费的，没有试用期，没有时间限制，支持macOS、Windows和Linux。你只需要注册一个账号就能下载。

它看起来也是[氛围编程（vibe coding）](/zh-cn/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)做出来的，这一点我承认。[Bedroom Producers Blog](https://bedroomproducersblog.com/2026/10/24/morningdew-media-releases-morningdaw-a-free-daw-for-macos-windows-and-linux/){target="_blank" rel="noopener"}觉得它的界面有“一些vibe coding审美的常见特征”。它还自带一个助手，用你自己的Claude Code账号来运行。开发者没有说明他们是怎么写的代码。

不过MorningDAW是原创的，没有抄袭现有的软件：

- 饼状菜单直接在鼠标下面打开，不用在菜单里来回跑；
- 同一首歌可以在好几种视图里编辑：编曲、钢琴卷帘、pattern、乐谱，甚至还有做chiptune用的tracker；
- 它能导出带可视化效果的视频，方便你把音乐做成视频发布；
- 它有自己的合成器，Wyvern和Ember。

根据它的网站，它支持VST3和CLAP插件，在Mac上还支持Audio Units。

## 资料来源

- GitHub，[Lemon Studio](https://github.com/ItsAlphaNeon/Lemon-Studio){target="_blank" rel="noopener"}，仓库和文档，2026年10月26日和28日查阅
- Morningdew Media，[MorningDAW](https://www.morningdaw.com/){target="_blank" rel="noopener"}，官方网站，2026年10月28日查阅
- Bedroom Producers Blog，[“Morningdew Media releases MorningDAW, a FREE DAW for macOS, Windows, and Linux”](https://bedroomproducersblog.com/2026/10/24/morningdew-media-releases-morningdaw-a-free-daw-for-macos-windows-and-linux/){target="_blank" rel="noopener"}，2026年10月24日

_封面截图：Lemon Studio，开着Inphonik的RX1200插件。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
