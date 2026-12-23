---
title: "Akai MPK Mini力度：我弹得更响的设置"
createdAt: "2026-12-22T11:50:00Z"
image: "/images/articles/akai-mpk-mini-mk3-bureau.webp"
description: "Akai MPK Mini MK3的力度：隐藏的Full Level模式，我推荐的v1到v4数值，以及它们会让你损失哪些细腻变化。"
searchIntent: "怎么调整Akai MPK Mini MK3的琴键力度，做电子音乐该选哪些数值？"
tags: ["教程", "音乐", "工具"]
---

事情是从我休假时开始的，我想上[Vue Mastery](https://www.vuemastery.com/){target="_blank" rel="noopener"}继续学我的Vue.js课程。什么都打不开。每个页面都显示“Site Not Found”，[我上个月还在推荐](/zh-cn/20261126-black-friday-vue-mastery-2026-claude-co-auteur)的网站没了。

好吧，课上不了，我就转去做音乐，结果从一个免费插件一路折腾到了我那台Akai MPK Mini MK3的隐藏模式。如果你只是为了力度设置来的，[在这里](#我推荐的数值)。

## Blink，12月25日前免费

这个插件叫[Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}，由Mercurial Tones制作，能把音频转成MIDI，也就是你的软件或键盘可以重新弹奏的音符。你可以用**Single**模式给它一段合成器乐句或一段钢琴录音，也可以用**Multi**模式给它一首完整的歌，这时它会把人声、音乐和贝斯分到三条轨道上。[这个视频](https://www.youtube.com/watch?v=KnhimCCFM_c){target="_blank" rel="noopener"}演示了它怎么用。

12月25日前免费，之后是49欧元，制作方说优惠期间拿到的那份永远归你。它支持macOS 11及更高版本，以及64位的Windows 10及更高版本，格式有VST3、AAX和独立应用，Mac上还有AU。

有了一首歌的音符，你就想自己弹出来，而MPK Mini就在这时候拖后腿了。

## 键盘弹出来太轻

每个琴键都会给你的软件发一个1到127的数字，也就是力度，告诉它你按得多重，从而决定声音放多大。出厂状态下，MPK Mini MK3发出的数字偏低。[一位记录了自己音符数据的用户](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"}说，大多数按键都低于64，有时低到8，用力按也很少超过100。

**Full Level**按钮会把力度强制设为127，但只对打击垫有效。琴键的话，得进入一个Akai在文档里没提到的模式，我是在[一位日本作者的页面](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}上找到的。作者说改这些数值风险自负，不过你随时可以手动改回出厂数值。

## 隐藏的Full Level模式

用USB接上键盘，打开一个能发声的软件，这样能听到自己在改什么。然后分三步。

1. 按住**Full Level**大约五秒。K1到K5旋钮会换成新的功能。
2. 转动**K1到K4**来改 `v1` 到 `v4`，范围从1.0到40.0。数值越高，按键产生的力度越大。**K5**改的是 `Black bal`，从0.5x到2.0x，也就是黑键相对白键的灵敏度。
3. 再按住**Full Level**大约五秒来保存。

四个数值从 `v1` 到 `v4` 必须一直递减。一边转一边弹，你马上就能听出变化。

## 我推荐的数值

设置A和B来自YouTube上的一条评论，评论里说它们出自[第一个视频](https://www.youtube.com/watch?v=WFDqQWKLc-U){target="_blank" rel="noopener"}和[第二个视频](https://www.youtube.com/watch?v=nhXld7YFEEw){target="_blank" rel="noopener"}。出厂数值也记下来，因为键盘上没有恢复它们的按钮。

| 数值 | 出厂 | 设置A（我用的） | 设置B |
|---|---|---|---|
| `v1` | 24.0 | 20.6 | 24.0 |
| `v2` | 06.0 | 20.4 | 15.2 |
| `v3` | 04.0 | 11.4 | 08.2 |
| `v4` | 02.4 | 07.0 | 02.4 |
| `Black bal` | 0.7x | 0.9x | 0.7x |

用设置A，中等力道按下去，出来几乎跟用力按一样响，轻按也还听得见，黑键只比白键多用一点点力。设置B只抬高曲线中段，适合想让键盘没那么软绵绵、又不想把力度全部压平的人。

## 代价是什么

对，我知道，用设置A，键盘几乎分不出轻轻拂过的键和重重敲下的键。钢琴、Rhodes电钢琴或弦乐需要这种差别，这样弹一首抒情曲会很平。这类音乐，就保留出厂数值，或者用设置B。

但在电子音乐里，底鼓、贝斯或合成器和弦需要响亮，而且音量稳定，强弱差别留到混音时处理。录进去的音符太轻，也不用再拿鼠标一个个改了。

## 我又用回硬件了

所以就这样吧，我本想学Vue.js，结果调了一台键盘。我那台就留在设置A，配上[MPC Beats，Akai的免费软件](https://jeanluchouedanou.blogspot.com/2021/09/mpc-beats-un-logiciel-de-creation.html){target="_blank" rel="noopener"}（法语文章），还有[Mac上的Koala Sampler](/zh-cn/20260822-koala-sampler-gratuit-mac-boom-bap)。我用回硬件，是因为*手感*更好，而且我宁愿偶尔修一个音符，也不想使出全身力气才听得见自己的和弦。

至于FL Studio的山寨版，比如[这个视频里的那个](https://www.youtube.com/watch?v=ZWYMtii1AdE){target="_blank" rel="noopener"}，别指望我去试，放假也不试。想要FL Studio，就用FL Studio。

_封面图片：我桌上的Akai MPK Mini MK3。_

**资料来源：**

- [Workarounds for velocity issues on a AKAI MPK mini3](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"}, incenp.org, 2022
- [Hardware: MPK mini MK3 (Velocity Curve Settings)](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}, ツキシロ, note.com
- [Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, Mercurial Tones

---
*[Jean-Luc Houédanou](https://houedanou.com)*
