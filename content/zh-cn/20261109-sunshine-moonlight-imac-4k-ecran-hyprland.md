---
title: "Sunshine + Moonlight：把4K iMac当显示器用"
createdAt: "2026-11-09T12:00:00Z"
draft: true
image: "/images/articles/imac-2017-macos-ssd-externe.webp"
description: "2017款4K iMac没有目标显示器模式？有了Sunshine和Moonlight，一根雷雳线就能把它变成Hyprland电脑的显示器。一步一步来。"
summary: "2017款Retina 4K iMac没有目标显示器模式。在运行Omarchy的电脑上装Sunshine，在iMac上装Moonlight，再加一根雷雳线，它照样能变成第二块屏幕。它还能播放声音，它的键盘和鼠标也能控制那台电脑。"
searchIntent: "2017款Retina 4K iMac没有目标显示器模式，怎样用Sunshine、Moonlight和一根雷雳线，把它当作Linux电脑（Hyprland、Omarchy）的显示器？"
tags: ["教程", "苹果", "macos", "mac", "linux", "omarchy", "开源", "硬件"]
---

是的，我知道，我又绕回这个话题了，但我觉得这台电脑太漂亮，不该让它落灰。

下面就讲怎么把我那台2017款21.5英寸Retina 4K iMac，变成我那台运行[Omarchy](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)的2017款MacBook Pro的显示器。你需要两个免费应用，MacBook上装**Sunshine**，iMac上装**Moonlight**，两台机器之间再连一根雷雳线。不用拆开iMac。

这是我写这台iMac的第四篇文章，前三篇分别讲了[Sharp](/zh-cn/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)、[外置SSD](/zh-cn/20261014-installer-macos-ssd-externe-imac-2017)和[OpenDisplay](/zh-cn/20261030-opendisplay-vieil-imac-ecran-mac-linux)。

## 为什么不直接用一根视频线

这台iMac没有**目标显示器模式**（Target Display Mode）。苹果只在2009年到2014年中的部分iMac上提供它，而且系统得是macOS High Sierra或更早的版本（[苹果页面](https://support.apple.com/en-us/105126){target="_blank" rel="noopener"}）。名单上没有任何一台Retina iMac。

iMac的雷雳3接口可以把画面输出到外接显示器（[苹果技术规格](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}），但不能接收画面，没有哪根线、哪个设置能改变这一点。

那就剩下两个办法：

- **软件**：也就是本文的方法。线缆在这里是一条高速网络连接；
- **硬件**：拆掉iMac的主板，换上一块适配它面板的驱动板。这款机型的面板是LG LM215UH1-SDB1，依据是[iFixit的拆解](https://www.ifixit.com/Guide/iMac+Intel+21.5-Inch+Retina+4K+Display+%282017%29+Teardown/92170){target="_blank" rel="noopener"}。不过下单之前，还是先看看你那块面板背面的标签。这样iMac就成了一台直接插线的真正4K显示器，但它不再是电脑了。

我先从软件开始，因为它免费，而且可以还原。

## Sunshine和Moonlight简介

- **Sunshine**是一个开源的串流服务器。它捕获一块屏幕，以视频的形式通过网络发送出去。它是为游戏做的，但也能串流整个桌面。
- **Moonlight**是客户端。在iMac上，它接收视频并全屏显示。
- **Hyprland**是Omarchy的窗口管理器，它会创建一块**虚拟屏幕**。MacBook把它当成一块真正的外接显示器。Sunshine捕获这块虚拟屏幕，iMac负责显示。
- **雷雳线**把两台机器直接连起来，不经过路由器，也不用Wi-Fi。
- **声音**跟着视频一起到iMac上。反过来，iMac的键盘和鼠标可以控制MacBook。声音、键盘和鼠标默认都是开启的（[Sunshine配置](https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html){target="_blank" rel="noopener"}）。

![示意图：Hyprland在MacBook上创建一块虚拟屏幕，Sunshine把它压缩后通过雷雳线发送（10.0.0.1到10.0.0.2），Moonlight在iMac上显示画面并播放声音。iMac的键盘和鼠标控制MacBook。虚拟屏幕必须在Sunshine启动之前就存在。](/images/articles/sunshine-moonlight-schema-en.svg)

## 你需要什么

| 项目 | 说明 |
| --- | --- |
| iMac | 这里是2017款21.5英寸Retina 4K iMac，运行macOS Ventura |
| 发送画面的电脑 | 这里是2017款MacBook Pro，运行Omarchy 4（Hyprland） |
| 线缆 | 一根雷雳3线，两头都插在机器的雷雳接口上 |
| 软件 | 电脑上装Sunshine，iMac上装Moonlight，都免费 |

本文的命令是为**Omarchy 4**写的。这个版本用Lua文件（`~/.config/hypr/*.lua`）配置Hyprland，用NetworkManager管理网络（[Omarchy手册](https://github.com/omacom/omarchy/blob/v4.0.4/manual/35-networking.md){target="_blank" rel="noopener"}）。换成别的发行版，思路一样，但文件不同。

## 第1步：把雷雳线当网络用

把线插到两台机器上。

**在iMac上**：**系统设置 → 网络 → 雷雳网桥 → 详细信息 → TCP/IP**。在**配置IPv4**里选**手动**，然后填：

- IP地址：`10.0.0.2`
- 子网掩码：`255.255.255.0`

**在MacBook上（Omarchy）**，用NetworkManager给这根线建一个固定连接：

```bash
nmcli connection add type ethernet ifname thunderbolt0 con-name imac ipv4.method manual ipv4.addresses 10.0.0.1/24
nmcli connection up imac
ping 10.0.0.2
```

NetworkManager会保留这个连接：以后每次插上线，它都会自动恢复。

如果另一台机器是Mac，插上线时`thunderbolt-net`驱动会自动加载（[Linux内核文档](https://docs.kernel.org/admin-guide/thunderbolt.html){target="_blank" rel="noopener"}）。如果`nmcli`找不到`thunderbolt0`，就用`sudo modprobe thunderbolt-net`手动加载，然后再试一次。

## 第2步：Hyprland里的虚拟屏幕

在`~/.config/hypr/monitors.lua`里，为虚拟屏幕加一行，我把它叫做`imac`：

```lua
hl.monitor({ output = "imac", mode = "3840x2160@60", position = "auto", scale = 2 })
```

语法和这个文件里已有的例子一样（[Omarchy手册，显示器](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}）。只要`imac`这块屏幕还不存在，这一行就什么都不做。

然后创建虚拟屏幕：

```bash
hyprctl output create headless imac
```

iMac的面板是4096 × 2304，为什么用3840 × 2160？

- **3840 × 2160**是标准4K。缩放为`2`时，桌面是1920 × 1080点，文字依然清晰。iMac会把画面放大约7%来填满面板：文字比原生分辨率稍微差一点点。
- **4096 × 2304**正好对上面板，但这个尺寸超出了HEVC的常规限制（5.x级别：每帧最多8,912,896像素，这里是9,437,184）。看你用的是什么芯片，压缩或播放可能会失败（[HEVC级别](https://en.wikipedia.org/wiki/High_Efficiency_Video_Coding_tiers_and_levels){target="_blank" rel="noopener"}）。想试就试，记得在Moonlight里用同样的分辨率。
- **如果画面卡顿**，就改成`mode = "1920x1080@60"`和`scale = 1`。这样更轻，但没那么清晰。

## 第3步：MacBook上的Sunshine

Omarchy有现成的命令（[Omarchy手册，游戏](https://github.com/omacom/omarchy/blob/v4.0.4/manual/26-gaming.md){target="_blank" rel="noopener"}）：

```bash
omarchy install service sunshine
```

根据[它的脚本](https://github.com/omacom/omarchy/blob/v4.0.4/bin/omarchy-install-service-sunshine){target="_blank" rel="noopener"}，这条命令会：

- 安装Sunshine，并在你每次登录时启动它；
- 在防火墙里为私有网络打开Moonlight的端口，包括`10.0.0.0/8`。所以我们这根线也包括在内。没有这一步，Omarchy的防火墙会拦住所有入站流量；
- 添加一个**Sunshine Admin**应用，也就是Sunshine的设置页面，地址是`https://localhost:47990`。

打开**Sunshine Admin**，创建一个登录账户。如果你用浏览器打开，它会警告证书不受信任：这很正常，Sunshine的证书是它自己签的。

然后，在`~/.config/sunshine/sunshine.conf`里，告诉Sunshine要捕获哪块屏幕：

```ini
capture = wlr
output_name = imac
```

- `capture = wlr`通过wlr-screencopy协议捕获屏幕（[Sunshine配置](https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html){target="_blank" rel="noopener"}）。[sunshine-hyprland-virtual-display](https://github.com/jhonsnake/sunshine-hyprland-virtual-display){target="_blank" rel="noopener"}这个项目就是用这种方法配合Hyprland的。
- `output_name`填的是屏幕的名称。Sunshine的文档甚至建议用名称代替编号，因为名称更稳定。
- 声音默认发到iMac。如果你更想在MacBook上听，就加上`stream_audio = disabled`。

最后，重启Sunshine，让它读取这些设置：

```bash
systemctl --user restart sunshine
```

⚠️ **虚拟屏幕必须在Sunshine启动之前就存在。** 根据sunshine-hyprland-virtual-display项目的说明，Sunshine只在启动时读取`output_name`。如果`imac`屏幕还不存在，iMac就会显示MacBook的屏幕，或者一片黑。

## 第4步：iMac上的Moonlight

1. 安装Moonlight，从[moonlight-stream.org](https://moonlight-stream.org/){target="_blank" rel="noopener"}下载，或者用Homebrew：

   ```bash
   brew install --cask moonlight
   ```

2. 打开Moonlight。点**加号 +**，添加主机`10.0.0.1`。
3. 会出现一个PIN码。在MacBook上，把它输入Sunshine Admin的**PIN**标签页。
4. 在Moonlight的设置里，选择：
   - 分辨率：**4K**（3840 × 2160），和虚拟屏幕一样。如果你在第2步选了别的分辨率，这里也用同一个；
   - 每秒帧数：60；
   - 视频编解码器：HEVC；
   - 码率：靠近滑块的最大值。雷雳3线最高可达40 Gb/s（[苹果技术规格](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}），远远超过Moonlight发送的数据量。
5. 启动**Desktop**。

## 第5步：使用这块屏幕

`imac`屏幕用起来就像一台外接显示器。把MacBook的鼠标移过去，或者把一个工作区发过去：

```bash
hyprctl dispatch moveworkspacetomonitor 5 imac
```

把`5`换成你想移动的工作区编号。

**下一次**，MacBook重启之后，虚拟屏幕就没了，但Sunshine会自己启动。重新创建屏幕，然后重启Sunshine：

```bash
hyprctl output create headless imac
systemctl --user restart sunshine
```

**用完以后**，删掉虚拟屏幕。不然窗口可能会在它上面打开，而你看不到：

```bash
hyprctl output remove imac
```

## 如果不管用

- **Moonlight找不到MacBook**：先确认`ping 10.0.0.2`有回应。然后运行`sudo ufw status`：Sunshine的规则带有`omarchy-sunshine`标记。如果你是用别的方式安装的Sunshine，就手动放行这根线：`sudo ufw allow in on thunderbolt0`。
- **iMac显示MacBook的屏幕，或者一片黑**：Sunshine比虚拟屏幕先启动了。确认`imac`出现在`hyprctl monitors`里，然后运行`systemctl --user restart sunshine`。
- **画面模糊**：Moonlight的分辨率和虚拟屏幕的不一致。两边用同一个。
- **4096 × 2304时什么都不显示**：两边都改回3840 × 2160。

## Sunshine加Moonlight，还是OpenDisplay？

我已经[在这台运行Omarchy的MacBook上测试过OpenDisplay](/zh-cn/20261030-opendisplay-vieil-imac-ecran-mac-linux)，它能用：iMac确实显示了扩展桌面。但在Linux上，OpenDisplay只靠处理器压缩画面。在我的MacBook上，它的日志显示，压缩一帧大约要24毫秒，从捕获到发送要60到100毫秒。每秒60帧的话，每16.7毫秒就需要一帧新画面，处理器跟不上这个节奏。

Sunshine则可以用图形芯片来压缩，在英特尔和AMD芯片上通过VA-API实现（[Sunshine README](https://github.com/LizardByte/Sunshine){target="_blank" rel="noopener"}）。要跑4K，Sunshine建议至少用Intel HD Graphics 510。2017款MacBook Pro用的是第7代英特尔芯片（Kaby Lake），比它更新。想确认它能不能压缩HEVC，就运行`vainfo`（软件包`libva-utils`），找一行`VAProfileHEVCMain`，后面跟着`VAEntrypointEncSlice`。

两种方法做的是同一件事：捕获一块虚拟屏幕，压缩成视频，在iMac上显示。区别如下：

| | OpenDisplay | Sunshine和Moonlight |
| --- | --- | --- |
| 安装 | 两个应用；在Linux上，发送端是测试版，得自己编译 | 一条Omarchy命令，再加上网络和虚拟屏幕 |
| Linux上的视频压缩 | 只靠处理器，用H.264 | 靠图形芯片（VA-API），驱动支持的话用HEVC |
| iMac上有声音 | 没有 | 有 |
| iMac的键盘和鼠标 | 不能控制电脑 | 能控制电脑 |
| 原本的用途 | 一块额外的屏幕 | 远程游戏，这里改作屏幕用 |

如果OpenDisplay对你来说够用，就继续用它。如果MacBook的处理器吃力，或者你想用上iMac的声音和键盘，那就试试Sunshine和Moonlight。

**资料来源：**

- [Use your iMac as a display (Target Display Mode)](https://support.apple.com/en-us/105126){target="_blank" rel="noopener"}，Apple Support
- [iMac (Retina 4K, 21.5-inch, 2017) - Technical Specifications](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}，Apple Support
- [iMac Intel 21.5-Inch Retina 4K Display (2017) Teardown](https://www.ifixit.com/Guide/iMac+Intel+21.5-Inch+Retina+4K+Display+%282017%29+Teardown/92170){target="_blank" rel="noopener"}，iFixit：面板型号
- [Thunderbolt, "Networking over Thunderbolt cable" section](https://docs.kernel.org/admin-guide/thunderbolt.html){target="_blank" rel="noopener"}，Linux内核文档
- Omarchy 4.0.4手册：[网络](https://github.com/omacom/omarchy/blob/v4.0.4/manual/35-networking.md){target="_blank" rel="noopener"}、[显示器](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}和[游戏](https://github.com/omacom/omarchy/blob/v4.0.4/manual/26-gaming.md){target="_blank" rel="noopener"}
- [omarchy-install-service-sunshine脚本](https://github.com/omacom/omarchy/blob/v4.0.4/bin/omarchy-install-service-sunshine){target="_blank" rel="noopener"}，Omarchy 4.0.4
- [Sunshine配置](https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html){target="_blank" rel="noopener"}：`capture`、`output_name`、`stream_audio`、键盘和鼠标
- [Sunshine README](https://github.com/LizardByte/Sunshine){target="_blank" rel="noopener"}：用图形芯片压缩（VA-API）
- [sunshine-hyprland-virtual-display](https://github.com/jhonsnake/sunshine-hyprland-virtual-display){target="_blank" rel="noopener"}：Sunshine配合Hyprland虚拟屏幕
- [Using hyprctl](https://wiki.hypr.land/0.49.0/Configuring/Using-hyprctl/){target="_blank" rel="noopener"}，Hyprland wiki：`hyprctl output create`
- [HEVC tiers and levels](https://en.wikipedia.org/wiki/High_Efficiency_Video_Coding_tiers_and_levels){target="_blank" rel="noopener"}，维基百科
- [Moonlight](https://moonlight-stream.org/){target="_blank" rel="noopener"}，官方网站

---
*[Jean-Luc Houédanou](https://houedanou.com)*
