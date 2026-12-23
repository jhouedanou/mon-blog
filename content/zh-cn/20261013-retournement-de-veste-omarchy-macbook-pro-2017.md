---
title: "2017款MacBook Pro上的Omarchy：用了三天"
createdAt: "2026-10-13T18:00:00Z"
image: "/images/articles/omarchy-macbook-pro-2017-deux-ecrans.webp"
description: "2017款MacBook Pro上的Omarchy，用了三天：性能、声音、Hyprland、还不能用的东西（蓝牙、外接显示器），还有我的良心。"
searchIntent: "在2017款Intel MacBook Pro上日常使用Omarchy（Arch Linux + Hyprland）是什么体验：性能、音频、蓝牙、外接显示器，以及怎么看它的作者DHH？"
tags: ["linux", "omarchy", "hyprland", "苹果", "开源", "观点"]
---

先从最难的说起，我成了墙头草。

10月8日星期四，我发了一篇文章，说我不会碰DHH的Linux发行版Omarchy，因为他写的那些关于移民的东西。10日星期六，我就把它装到了我那台2017款的旧MacBook Pro上。

有时候得承认自己错了，也得承认自己什么时候向恐惧低了头，这一次，是害怕给他背书的恐惧。我把两个问题混在了一起，一个是这个工具好不好，另一个是我怎么看它的作者，而第一个问题，我连试都没试就下了结论。

我已经解释过[为什么放弃抵制Omarchy](/zh-cn/20261008-omarchy-dhh-homme-dotfiles)，里面有你们的反应，还有让这台MacBook起死回生所需的调整。这一篇是在2017款MacBook Pro上用了三天Omarchy的总结。

## Omarchy是什么？

Omarchy是一个基于Arch Linux的发行版，桌面用的是Hyprland。你不用拿鼠标拖窗口，窗口会自己排好，你用键盘来操控。从快捷键到主题，一切都已经装好、配置好。当前版本是4.0.4，9月15日发布（[GitHub](https://github.com/omacom/omarchy/releases){target="_blank" rel="noopener"}）。

对旧Mac来说是好消息，手册承诺内置支持Intel Mac，安装程序会自己加上博通（Broadcom）Wi-Fi驱动，以及2016和2017款MacBook Pro的键盘驱动（[Omarchy手册](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}）。如果你还记得我那个[在Zorin OS下用不了的Wi-Fi](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)，读到这里真是松了一口气。在我这边，还是得[改一改我的CanalBox路由器的几项设置](/zh-cn/20261008-omarchy-dhh-homme-dotfiles)，这个我已经解释过了。

不过有一点要注意：Omarchy会清空整个硬盘。在Mac上，它不是那种可以跟macOS并排安装的东西。

## 在2017款MacBook Pro上能用的

### 更灵敏的MacBook

这是最先注意到的，MacBook变灵敏了。Omarchy手册说，在一台2019款MacBook Pro上，光是装上这个系统，性能就提高了36%（[Omarchy手册](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}），最重要的是，在我这台上，风扇安静下来了。

在macOS下，只要打开Chrome，风扇就全速狂转。现在，只有我在Docker或[Lerd](https://lerd.sh){target="_blank" rel="noopener"}（Linux上相当于Laravel Herd的工具）上跑大项目的时候，风扇才会转起来，也就是说，它有理由转的时候才转。

我甚至觉得续航也变长了。我没有测过，所以不会给你数字，这只是一种感觉，但这种感觉挥之不去。

### 两天才在Hyprland里找到方向

Hyprland是另一种组织工作的方式。第一天，你到处找窗口，因为每个新应用都会挤到其他应用旁边，把屏幕重新切一遍，你会想自己到底掉进了什么坑。

两天以后，你就找到方向了：一个工作区放一个应用，一切都用键盘，再也没有窗口藏在另一个窗口后面。`Super + Space`打开Omarchy菜单，从那里什么都能找到。

### 想怎么配就怎么配

什么都能配置。主题一次就能换掉终端、浏览器、状态栏、通知和锁屏的样子。Omarchy自带22个主题，你也可以在`~/.config/omarchy/themes/`里自己做（[Omarchy手册](https://github.com/omacom/omarchy/blob/v4.0.4/manual/06-themes.md){target="_blank" rel="noopener"}）。

我当然没忍住，跟Claude一起做了我的黑客帝国（Matrix）主题，一直做到启动画面：我输入解锁硬盘的密码时，绿色的字符雨往下落。这个Plymouth主题已经放到网上，免费，采用MIT许可证：[omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"}。它会跟随当前Omarchy主题的颜色，所以不一定非得是绿色。

![omarchy-matrix-plymouth启动画面：绿色字符雨上方是Omarchy标志和密码输入框](/images/articles/omarchy-matrix-boot.webp)

### 声音，装对驱动就好了

第一个小麻烦，我没有声音。扬声器一声不响，可系统显示的音频输出完全正常。

这是2016和2017款MacBook Pro的已知问题，它们的Cirrus Logic音频芯片，Linux自带的驱动支持得不好（[Arch Wiki](https://wiki.archlinux.org/title/Laptop/Apple){target="_blank" rel="noopener"}）。解决办法是一个社区驱动[snd_hda_macbookpro](https://github.com/davidjo/snd_hda_macbookpro){target="_blank" rel="noopener"}，我装上以后，声音就回来了。我在上一篇文章里[一步一步讲了这个驱动怎么装](/zh-cn/20261008-omarchy-dhh-homme-dotfiles)。在Arch上，它也有AUR软件包：

```bash
yay -S snd-hda-macbookpro-dkms-git
```

Omarchy目前还不会自己安装它。这个问题从9月13日起就在GitHub上开着（[issue #11619](https://github.com/omacom/omarchy/issues/11619){target="_blank" rel="noopener"}）。

### 用Claude排查故障

跟我刚用Linux的那几年相比，这可能是最大的变化。那时候，遇到一个硬件bug，就意味着整个晚上泡在论坛上，读那些2014年的回答，而它们永远跟我的机器对不太上。

现在，AI就在终端里，而且Omarchy把它们内置了：Claude Code、Codex、Gemini，还有十来个别的，都可以直接用，一个快捷键就能启动你默认的智能体（[Omarchy手册](https://github.com/omacom/omarchy/blob/v4.0.4/manual/17-ai.md){target="_blank" rel="noopener"}）。我用的是Claude。我描述问题，贴上错误信息，然后我们一起弄清楚加载了哪个驱动、应该加载哪个、要改哪一行。AI代替不了文档，但它知道去哪里找，而且几秒钟就能找到。对于一台被厂商抛弃的MacBook，这是我从来没有指望过的帮助。

## 不能用的

### Magic Mouse和蓝牙

Magic Mouse（妙控鼠标）能用，但不会自己重新连接，其他蓝牙设备也一样。开机时，或者从睡眠中醒来后，我得手动去把它找回来。

我还没有解决，但有些线索，就跟你分享一下。首先，没有PIN码的鼠标必须标记为“受信任”，否则可能不会自己重新连接（[Arch Wiki](https://wiki.archlinux.org/title/Bluetooth){target="_blank" rel="noopener"}）。把地址换成你鼠标的地址：

```bash
bluetoothctl trust AA:BB:CC:DD:EE:FF
bluetoothctl info AA:BB:CC:DD:EE:FF
```

第二条命令应该显示`Paired`、`Bonded`和`Trusted`都是`yes`。

接着，检查蓝牙是不是开机时就打开，尤其是你的Omarchy早于第4版的话。更早的版本会往`/etc/bluetooth/main.conf`里写入`AutoEnable=false`。4.0版修正了这一点，因为代码里留下的注释自己也承认，这个设置唯一的作用就是让蓝牙每次开机都保持关闭（[Omarchy迁移脚本](https://github.com/omacom/omarchy/blob/v4.0.4/migrations/1786380259.sh){target="_blank" rel="noopener"}）。如果你的机器上还有这一行，就把它注释掉。你还可以在`[General]`部分加上`FastConnectable = true`来加快连接，代价是多耗一点电（[BlueZ](https://github.com/bluez/bluez/blob/master/src/main.conf){target="_blank" rel="noopener"}）。

这些我正在一个个试，哪个有用，我会告诉你。

### 外接显示器

接外接显示器没问题，但要选它的分辨率，还有它相对于MacBook屏幕的位置，就比较复杂了。默认情况下，你得在一个配置文件`~/.config/hypr/monitors.lua`里写代码。对习惯了在macOS设置里拖矩形的人来说，这有点狠。

所以你需要一个额外的工具。Omarchy手册只提到了一个：[Hyprmon](https://github.com/erans/hyprmon){target="_blank" rel="noopener"}，它在终端里把你的显示器显示成一张可以重新排列的地图。它支持配置方案（家里、办公室），设置出错时会自动退回（[Omarchy手册](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}）。小心有个坑：在AUR里，正确的软件包叫`hyprmon-bin`。不带后缀的`hyprmon`是另一个项目。

```bash
yay -S hyprmon-bin
```

我要试的就是这个。当你[从来不只用一块屏幕工作](/zh-cn/20260810-double-moniteur-portable-blackview-dcm6)的时候，这可不是奢侈品。

### 我的良心

然后还有一个问题，没有任何驱动能修好。

我对DHH写的东西，看法没有变。他关于移民的文章还在网上，还是一样让我不舒服，我启动Omarchy的时候，也知道是谁创造了它。我不会假装这种不安已经消失了。

变的是我怎么对待它。Omarchy是自由软件，采用MIT许可证，在GitHub上[有400多人为它做过贡献](https://github.com/omacom/omarchy/graphs/contributors){target="_blank" rel="noopener"}。代码是开放的，我想拿它做什么都行，我的快捷键、我的主题和我的启动画面就是这么来的。Omarchy自称是一个有主见的（*opinionated*）发行版，带着作者的技术选择发布，但没有人强迫你保留这些选择。

对，写这篇文章，我也在给Omarchy做一点宣传，我知道。

我不知道这样够不够，我宁愿告诉你我没有答案，也不想假装这个问题不存在。

## 2017款MacBook又成了我的主力电脑

我没想到会得出这个结论，但从星期六起，我每天都在用我的2017款MacBook Pro，用得甚至比M1 MacBook还多。

M1那台呢，自从我装了macOS 27 “Golden Gate”，就感觉变慢了，我在[关于Mac和Linux的文章](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)里提过。与此同时，这台在macOS Ventura之后就被苹果放弃的机器，打开Chrome毫不费力，一秒钟换好主题，启动时还下着《黑客帝国》的字符雨。你可以让一台旧机器继续活着，不用问任何人批不批准。我之前就已经这么做了，把[旧iMac变成了副屏](/zh-cn/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)。

剩下的是大考，[热敏打印机](/zh-cn/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude)，我还没有时间试。

从纸面上看，Omarchy已经准备好了：CUPS打印服务已经安装并启用，在菜单里搜索“Print Settings”就能添加打印机（[Omarchy常见问题](https://github.com/omacom/omarchy/blob/v4.0.4/manual/46-faq.md){target="_blank" rel="noopener"}）。不过，从4.0.2版起，网络打印机的自动发现被“暂时”禁用了（[版本说明](https://github.com/omacom/omarchy/releases/tag/v4.0.2){target="_blank" rel="noopener"}），我可能得手动把地址填给它。

如果它能打印，我会告诉你；如果它不肯配合，我也会告诉你。反正我们已经知道，我错了是会承认的。

## 资料来源

- Omarchy，[版本说明](https://github.com/omacom/omarchy/releases){target="_blank" rel="noopener"}，包括[4.0.0](https://github.com/omacom/omarchy/releases/tag/v4.0.0){target="_blank" rel="noopener"}和[4.0.2](https://github.com/omacom/omarchy/releases/tag/v4.0.2){target="_blank" rel="noopener"}
- Omarchy 4.0.4手册：[AI](https://github.com/omacom/omarchy/blob/v4.0.4/manual/17-ai.md){target="_blank" rel="noopener"}、[Mac支持](https://github.com/omacom/omarchy/blob/v4.0.4/manual/44-mac-support.md){target="_blank" rel="noopener"}、[主题](https://github.com/omacom/omarchy/blob/v4.0.4/manual/06-themes.md){target="_blank" rel="noopener"}、[显示器](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}和[常见问题](https://github.com/omacom/omarchy/blob/v4.0.4/manual/46-faq.md){target="_blank" rel="noopener"}
- GitHub，[Omarchy issue #11619：Intel MacBook Pro上的音频](https://github.com/omacom/omarchy/issues/11619){target="_blank" rel="noopener"}
- GitHub，[snd_hda_macbookpro](https://github.com/davidjo/snd_hda_macbookpro){target="_blank" rel="noopener"}，MacBook Pro的Cirrus Logic音频驱动
- Arch Wiki，[Laptop/Apple](https://wiki.archlinux.org/title/Laptop/Apple){target="_blank" rel="noopener"}和[Bluetooth](https://wiki.archlinux.org/title/Bluetooth){target="_blank" rel="noopener"}
- BlueZ，[main.conf配置文件](https://github.com/bluez/bluez/blob/master/src/main.conf){target="_blank" rel="noopener"}
- GitHub，[Hyprmon](https://github.com/erans/hyprmon){target="_blank" rel="noopener"}
- Lerd，[lerd.sh](https://lerd.sh){target="_blank" rel="noopener"}

_封面：我的2017款MacBook Pro，运行Omarchy，接着两块外接屏幕。启动画面：[omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"}，用仓库里的图片重新合成（MIT许可证）。_

---
*[Jean-Luc Houédanou](https://houedanou.com)，可以两面穿的外套*
