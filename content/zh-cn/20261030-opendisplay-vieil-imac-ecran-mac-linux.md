---
title: "OpenDisplay：把旧iMac变成Linux显示器"
createdAt: "2026-10-30T15:00:00Z"
image: "/images/articles/opendisplay-macbook-omarchy-imac.webp"
description: "OpenDisplay免费开源，能把旧iMac变成Linux电脑或Mac的显示器，走Wi-Fi也行。一步步教你安装，也讲清楚画质上会损失什么。"
searchIntent: "怎样用OpenDisplay免费把旧iMac变成Mac或Linux电脑的第二块屏幕？画质能有多好？"
tags: ["教程", "苹果", "macos", "mac", "linux", "omarchy", "开源", "硬件"]
---

OpenDisplay是一款免费的开源应用，能把旧iMac变成Linux电脑的显示器，或者一台较新的Mac的第二块屏幕，走Wi-Fi也可以。你只需要在iMac上装一个接收端，在另一台机器上装一个发送端。不过画面是以压缩视频的形式传输的，所以比起用线直接连的屏幕，没那么清晰，也没那么流畅，具体数字我写在下面。

我用自己那台跑着Omarchy的2017款MacBook Pro试过，iMac确实显示出了它的扩展桌面。

![左边是跑着Omarchy的2017款MacBook Pro，终端里是od-sender的安装过程和日志。右边是iMac，显示着MacBook的扩展桌面](/images/articles/opendisplay-macbook-omarchy-imac.webp)

## OpenDisplay简单说

- **免费**：没有订阅，不用账号，不用买适配器。代码是开放的（GPL-3.0许可证），就在[GitHub上](https://github.com/peetzweg/opendisplay){target="_blank" rel="noopener"}。
- **两个应用**：发送端装在生成画面的机器上，接收端装在显示画面的iMac上。
- **一块真正的额外屏幕**：电脑把iMac当作一台显示器。你可以把窗口拖过去。
- **Wi-Fi或线缆**，用在两台Mac之间（雷雳、以太网或USB-C）。从Linux发送，只能走网络。
- **没有服务器**：两台机器之间直接连接。

OpenDisplay也支持iPhone、iPad或安卓平板。这里我只讲iMac。

## 你需要什么

| 项目 | 要求 |
| --- | --- |
| 显示画面的iMac | macOS 12 Monterey或更高版本，也就是2015年末或更新的iMac |
| 发送画面的Mac | macOS 14 Sonoma或更高版本，Intel或Apple芯片 |
| 发送画面的Linux电脑 | Wayland桌面：Hyprland 0.55或更高版本（Omarchy），或者较新的Sway、KDE Plasma、GNOME。不支持X11 |
| 连接 | 同一个网络（Wi-Fi或路由器），或者两台Mac之间用一根线 |

有两个坑：

- **2012到2014年的iMac不能当屏幕用**：它装不了macOS Monterey。这种机器请看[Sharp，它用一根以太网线把iMac变成Mac的第二台显示器](/zh-cn/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)。
- **太旧、装不了Sonoma的Mac不能发送**。比如我的2017款MacBook Pro，最高只能到macOS Ventura。不过装上[Omarchy](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)以后，它就可以当发送端了：照片里就是这套组合。所以才有下面的Linux那种情况。

## 在iMac上安装接收端

两种情况下，这一步都一样。

在iMac上，从[GitHub的最新版本](https://github.com/peetzweg/opendisplay/releases/latest){target="_blank" rel="noopener"}下载`OpenDisplayReceiver.dmg`。把应用拖到**应用程序**里。或者用Homebrew：

```bash
brew install --cask opendisplay-receiver
```

打开**OpenDisplay Receiver**。macOS询问时，允许访问**本地网络**。这时iMac就在等待连接了。

这个应用有苹果的签名和公证，所以第一次打开不会有警告，而且它会自动更新。

## 情况一：iMac当作Mac的第二块屏幕

1. 在较新的Mac上安装发送端：`OpenDisplay.dmg`，在同一个GitHub页面上，或者：

   ```bash
   brew install --cask opendisplay
   ```

2. 打开**OpenDisplay**。在**系统设置 → 隐私与安全性**里，允许**屏幕录制**和**本地网络**。没有这两项权限，iMac会一直黑屏，或者根本不出现，也没有任何错误提示。
3. iMac会出现在应用的设备列表里。选中它。
4. 把一个窗口拖到iMac上。在**系统设置 → 显示器**里排列屏幕。

如果想用线，就用雷雳线或以太网线把两台Mac连起来。如果两台Mac都是较新的macOS，USB-C**数据**线也可以（只能充电的线不行）。OpenDisplay会自己切换到线缆，哪怕正在使用中。

## 情况二：iMac当作Linux电脑的显示器

Linux的发送端叫`od-sender`。它还处于**测试阶段**。

**在Omarchy或Arch上**，编译仓库里自带的包：

```bash
sudo pacman -S --needed base-devel git
git clone https://github.com/peetzweg/opendisplay
cd opendisplay/linux/packaging/arch/opendisplay-sender
./from-checkout.sh -si
```

官方文档写的却是`makepkg -si`。2026年10月30日，在我的机器上，这条命令失败了，报错是`cd: opendisplay-1.25.0/linux: No such file or directory`。同一个文件夹里的`from-checkout.sh`脚本会编译仓库的当前版本（我这里是1.30.1），它能用。

它还会安装编译工具（Rust、clang，在Intel或AMD电脑上还有nasm）。所以它会要你的密码。编译要几分钟，小机器上更久。

**在其他发行版上**（Ubuntu 24.04、Debian 13、Fedora 39或更新的版本），从[发布页面](https://github.com/peetzweg/opendisplay/releases/latest){target="_blank" rel="noopener"}下载现成的压缩包，然后：

```bash
tar xf od-sender-$(uname -m)-unknown-linux-gnu.tar.gz && cd od-sender-$(uname -m)-unknown-linux-gnu
./install.sh
```

接着，在iMac上打开接收端，然后运行：

```bash
od-sender doctor          # checks that your desktop is supported
od-sender list            # lists the screens found on the network
od-sender run --to iMac   # extends the desktop onto the iMac
```

`--to`后面填`list`显示的名称的一部分。在Omarchy上，按**Super + Shift + →**，就能把窗口送到iMac上。按**Ctrl + C**会停止一切，并移除虚拟屏幕。

## 画质上会损失什么

发送端录制一块虚拟屏幕，把它压缩成视频发出去，然后iMac解码这个视频并显示出来，每一步都会让画质差一点，或者增加一点延迟。

**1. 画面压缩得很厉害**。两台Mac之间，视频流最多用18 Mb/s。一个每秒30帧的5K原始画面大约需要10 Gb/s。所以画面被压缩了几百倍。静止的文字表现不错。画面动起来的时候，细节会丢失一小会儿。

**2. 颜色会丢失细节**。颜色是以四分之一的分辨率传输的（4:2:0格式）。白底黑字仍然清晰。彩色文字，比如代码编辑器里的语法高亮，边缘会有点模糊。

**3. 在5K iMac上，清晰和流畅要二选一**。下面是开发者测出来的数据，从M5 Pro的MacBook Pro到2017款5K iMac，用线连接：

| iMac设置 | 发送端画质 | 桌面 | 每秒帧数 | 延迟 |
| --- | --- | --- | --- | --- |
| 默认 | Best | 2560 × 1440 | 约30 | 约30毫秒 |
| 默认 | Fast | 2560 × 1440 | 约58 | 约12毫秒 |
| 1600 × 900 | Best | 1600 × 900 | 约55 | 约15毫秒 |

所以在最高清晰度下，5K iMac每秒显示30帧。看东西、写东西没问题，看视频就差一些。想接近每秒60帧，你就得接受更柔的画面（**Fast**）或者更小的桌面。芯片旧一点，结果也会更低：M1 Pro在5K下会掉到每秒23帧左右。

**4. Intel的Mac会限制分辨率**。更清晰的HEVC格式，只有在发送的Mac是苹果芯片、而且iMac能解码HEVC（2017年以后的大多数Mac）时才会用。否则就是H.264，上限为4096 × 2304像素。在5K iMac上，桌面就会从2560 × 1440降到2048 × 1152点。反过来，非Retina的1920 × 1080 iMac能得到逐像素对应的画面，每秒60帧。

**5. 从Linux发送，更慢也更吃资源**。Linux发送端不用显卡：所有活都由处理器来干。它也没有HEVC。连到5K iMac，延迟大概是55到70毫秒，而连到iPhone大约是20毫秒，处理器也会很忙。在Hyprland上，光标是画进视频里的，所以它跟着鼠标走会慢半拍。而且Linux版官方只在Apple芯片Mac上的Omarchy（Asahi Linux）测试过。在Intel或AMD电脑上，按开发者的说法，它“应该能用”。在我的2017款MacBook Pro上，也就是一台Intel的Mac，它能用。

在这台MacBook上，`od-sender`的日志（照片里看得到）显示，编码一帧大约24毫秒，从采集到发送大约60到100毫秒。在这之上，还要加上网络和iMac显示的时间。屏幕上没有东西动的时候，发送端几乎什么都不发，每秒不到一帧。

机器配置一般的话，降低帧率：

```bash
od-sender run --to iMac --max-fps 30
```

把iMac的分辨率调低，也能减轻负担。

**6. Wi-Fi会带来卡顿**。两台Mac之间，最好用线。走Wi-Fi的话，在发送的Mac上把AirDrop（隔空投送）设为**仅限联系人**或**No One**（不接收）。如果设为**所有人**，Mac的Wi-Fi每秒会暂停两次去寻找设备，每次大约75毫秒，画面每次都会跳一下。

**现在还缺什么**：

- iMac的扬声器不出声音；
- iMac的键盘和鼠标不能控制另一台机器（已经在计划中）；
- 从Linux发送时，视频流没有加密：只在你信任的网络上使用。也没有镜像模式；
- 在Mac这边，OpenDisplay依赖苹果一个没有公开文档的功能：macOS一更新，它就有可能坏掉；
- 发送的Mac的菜单栏里会出现一个紫色圆点。这是正常的：macOS在告诉你屏幕正在被录制；
- iMac仍然是一台开着的电脑：它比普通显示器更耗电。

## 选哪种设置

- **看东西、写东西、写代码**：保留默认设置（发送端用**Best**，iMac用默认分辨率）。
- **又清晰又流畅**：在iMac的**系统设置 → 显示器**里，往“更大文字”那边调一到两档。
- **视频和动画**：在发送端选**Fast**。

## OpenDisplay还是Sharp？

我已经写过[Sharp，它用一根线把旧iMac变成第二台显示器](/zh-cn/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)：它做的是同样的事，但是只能在两台Mac之间用。

- **Sharp**对静止文字是无损传输，所以非常清晰。它能传声音。它支持2012年末以后的iMac，发送的Mac用macOS 12.3就行。但是它需要一根线，而且只能在两台Mac之间用。
- **OpenDisplay**可以走Wi-Fi，可以用Linux电脑当发送端，也支持iPhone和iPad。但是所有画面都经过视频压缩，也没有声音。

两台Mac用线连接，看东西、写代码，Sharp的文字更清晰。如果是Linux电脑，或者要走Wi-Fi，两个里面只有OpenDisplay能用。

如果你想救活的是这台电脑本身，还有另一个办法：[把macOS装到外置SSD上](/zh-cn/20261014-installer-macos-ssd-externe-imac-2017)，不用拆开iMac。

**资料来源：**

- [OpenDisplay官网](https://opendisplay.app/){target="_blank" rel="noopener"}
- [OpenDisplay在GitHub上的README](https://github.com/peetzweg/opendisplay){target="_blank" rel="noopener"}：常见问题、测量数据和对比
- [安装Linux发送端](https://opendisplay.app/docs/linux/install/){target="_blank" rel="noopener"}，官方文档
- [Linux发送端的README](https://github.com/peetzweg/opendisplay/blob/main/linux/README.md){target="_blank" rel="noopener"}：支持的桌面和已知问题
- [from-checkout.sh脚本](https://github.com/peetzweg/opendisplay/blob/main/linux/packaging/arch/opendisplay-sender/from-checkout.sh){target="_blank" rel="noopener"}，在OpenDisplay的仓库里

---
*[Jean-Luc Houédanou](https://houedanou.com)*
