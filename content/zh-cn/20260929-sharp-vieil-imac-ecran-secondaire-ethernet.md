---
title: "用网线把旧iMac变成第二台显示器"
createdAt: "2026-09-29T20:30:00Z"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/sharp-imac-ecran-secondaire.webp"
description: "不用目标显示器模式，把旧iMac当成新款Mac（包括Apple芯片机型）的第二台显示器：Sharp，免费，通过以太网工作。安装方法和局限。"
searchIntent: "不用目标显示器模式，也不买昂贵的线材或转接器，怎么把旧iMac当成MacBook或Apple芯片Mac的第二台显示器？"
tags: ["教程", "苹果", "macos", "mac", "开源", "硬件", "效率"]
---

我们很多人都有一台旧iMac放在角落里。屏幕还是很漂亮，但背后的电脑已经变慢，macOS也不再给它更新了。

思路就是把旧iMac当成新款Mac的第二台显示器，包括Apple芯片的Mac。实际操作一直很麻烦，直到有了**Sharp**，这是我在[Reddit（r/iMac）](https://www.reddit.com/r/iMac/comments/1wsm7f8/use_your_imac_as_a_highresolution_display_over/)上看到的一款免费开源应用，一根网线就能搞定。

![MacBook和iMac通过Sharp的镜像模式显示同一画面](/images/articles/sharp-imac-ecran-secondaire.webp)

## 为什么目标显示器模式不够用

苹果以前提供过**目标显示器模式**（Target Display Mode），可以把iMac当屏幕用，但它有三个大缺点：

- 只支持**2009到2014年的部分iMac**；
- **不支持Apple芯片的Mac**（M1、M2、M3……）；
- 5K Retina的iMac**从来都不**兼容。

另一个选择是**隔空播放到Mac**，但iMac必须是2019年或更新的，更老的型号不能当接收端。

剩下的就是用专门硬件的方案（比如Luna Display加密狗）、付费软件，或者要折腾很久的变通办法。

## Sharp能做什么

Sharp由开发者Amine Rostane制作。第一个版本Sharp 1.0 Beta 1在2026年9月24日发布，目前还是测试版。它有这些功能：

- **两台Mac用一根网线相连**，可以直连（不需要光猫或路由器），也可以都用网线接到同一台交换机；
- 从beta 2开始，**雷雳线**也可以用（通过macOS的雷雳网桥），而且Sharp会优先选它，其次才是以太网；
- 两种模式：**Mirror**（两块屏幕显示同一个桌面）和**Extend**（iMac变成一块额外的屏幕）；
- **声音**可以从iMac的扬声器播放；
- **免费开源**（GPLv3许可证），[代码在GitHub上](https://github.com/amineross/sharp)；
- **英特尔和Apple芯片**的Mac用同一个安装程序。

## 为什么文字能保持清晰

就像名字说的，文字保持清晰（sharp），这也是这个应用最大的长处。

起初的难题是，标准（千兆）以太网太慢，传不了原始画面。4K每秒60帧需要大约十二倍的带宽，所以画面必须压缩。

视频压缩（H.264）看电影没问题，但用在文字或代码上，字母会变糊，边缘会脏。

所以Sharp结合了两种方法：

1. **画面在动的时候**（滚动、视频），它发送压缩视频，显示保持流畅。
2. **画面停下来的时候**，它发送64 × 64像素的**无损**小方块，一块一块替换掉视频。

所以你滚动页面时很流畅，停下来阅读时，文字又变清晰了，一个像素都不差。

每个方块都带一个版本号，Sharp在放置之前会跟当前显示的画面核对，这样旧方块就不会盖住更新的画面。

## 需要准备什么

| 项目 | 要求 |
| --- | --- |
| 发送画面的Mac | macOS 12.3（Monterey）或更高版本 |
| 在iMac上播放声音 | 发送端Mac需要macOS 14.2（Sonoma）或更高版本 |
| 当显示器用的iMac | macOS 10.15（Catalina）或更高版本，也就是2012年末或更新的iMac |
| 更老的英特尔iMac | macOS 10.13.6（High Sierra），使用专用接收端（从beta 2开始） |
| 线材 | 普通网线（RJ45），如果两台Mac都有接口也可以用雷雳线 |
| 转接器 | 如果你的Mac没有网口，需要USB-C转**千兆**以太网转接器 |

两点提醒：

- **买千兆转接器**（1 Gbit/s）。100 Mbit/s的型号往往最便宜，但太慢。
- **网线几乎不花钱。** 你家里可能已经有一根，是跟着光猫一起来的。总共就是一根线的钱，需要的话再加一个转接器。比目标显示器模式要求的雷雳线和苹果转接器便宜多了。

## 五步把iMac设置成第二台显示器

应用是英文的，按钮名称按原样给出。

### 1. 在两台Mac上下载Sharp

在**每台Mac**上打开[aminerostane.com/sharp](https://aminerostane.com/sharp)，下载安装程序。也可以在[GitHub的发布页](https://github.com/amineross/sharp/releases)找到。

如果你的iMac卡在macOS 10.13.6（High Sierra），就改装**Sharp-Receiver-High-Sierra**，这是一个只能当显示器用的接收端，在GitHub发布页里有。

### 2. 放进“应用程序”

打开磁盘映像，把**Sharp**拖进**应用程序**文件夹，然后从那里打开。两台Mac都这样做。

Sharp必须在“应用程序”里，重启之后才能继续用。

### 3. 允许它打开

如果macOS拦住了首次启动，就去**系统设置 → 隐私与安全性**，然后在Sharp那里点击**仍要打开**。

在旧版macOS上，去**系统偏好设置 → 安全性与隐私**里找。

### 4. 选择每台Mac的角色

**在新款Mac上**，选择**Send this Mac**，并允许：

- **屏幕录制**（必须）；
- **系统音频**（只有想让声音从iMac出来时才需要）。

如果macOS提示，就重新打开Sharp。然后点击**Done**。

**在iMac上**，选择**Use as a display**。

两台Mac上，Sharp请求时都要允许访问**本地网络**。如果macOS防火墙开着，也要允许Sharp的传入连接。

### 5. 插上线

用网线（或雷雳线）把两台Mac连起来。Sharp会自己找到另一台Mac，并选好合适的连接。

在菜单栏打开Sharp。如果在另一台Mac的名字上方看到**Connected**，就好了，画面正在传输。

## 镜像还是扩展显示

Sharp默认以**Mirror**模式启动，两块屏幕显示同一个桌面。

想要更多空间，就选**Extend**。然后在**系统设置 → 显示器**里，按照你桌上的摆放排列屏幕。剩下的就是把窗口拖到iMac上。

## 有用的设置

在菜单栏里：

- **Cursor**：两个滑块，调整iMac上指针的大小和颜色。
- **Sound**：扬声器图标，选择声音从哪里播放（Mac或iMac）。
- **Pause Sharp**：暂停传输，之后可以从原处继续。

在设置窗口里（齿轮图标）：

- **Resolution**：可选项取决于iMac的屏幕。默认情况下，Sharp保持在相当于**2560 × 1440**的分辨率。高于这个的选项标着**Experimental**（实验性）。所以5K的iMac默认不会以5K启动。
- **Start Sharp when I log in**：登录时自动启动Sharp。
- **Advanced**：为每台配对的Mac保存单独的设置，如果你有好几个网口，还可以选用哪一个。
- **Reports → Create report**：生成一份报告，出问题时可以附到GitHub的issue里。

## 局限

Sharp很有前途，但要记住这几点：

- **没有Wi-Fi。** 必须用网线或雷雳线。
- **只能Mac对Mac。** 不支持Windows电脑，也不支持iPad。如果是Linux电脑或Wi-Fi连接，看看[OpenDisplay，它能把旧iMac变成Linux电脑或Mac的显示器](/zh-cn/20261030-opendisplay-vieil-imac-ecran-mac-linux)，代价是文字没那么清晰。
- **2012年末以前的iMac受限制。** 它们装不了macOS Catalina。只有运行macOS 10.13.6（High Sierra）的才能当显示器，并且要用专用接收端。
- **Extend模式比较脆弱。** 它依赖苹果一项没有公开文档的功能，macOS更新可能会把它弄坏。如果这个模式失败，Sharp会自己退回Mirror。
- **不保证5K。** 作者还没有验证过这个分辨率下的性能。
- **iMac仍然是一台开着的电脑。** 它比单纯的显示器耗电。任何一台Mac进入睡眠，传输就会停，唤醒后恢复。
- **它还是测试版**（截至2026年10月8日为1.0 Beta 2.2），而且只有一位开发者。会有一些bug。

## Sharp适合谁

如果你家里有一台不再用的2012到2020年的iMac，还有一台更新的Mac，Sharp就能用一根网线的钱给你第二块屏幕。

如果你想救活的是电脑本身，那就[把macOS装到外置SSD上](/zh-cn/20261014-installer-macos-ssd-externe-imac-2017)，不用拆机，2017年的iMac就又能用了。

出门在外，你总不会背着一台iMac。那就看看我对[便携双屏显示器](/zh-cn/20260810-double-moniteur-portable-blackview-dcm6)的评测。

**资料来源：**

- [Sharp announcement article](https://aminerostane.com/articles/sharp/), Amine Rostane
- [Sharp source code on GitHub](https://github.com/amineross/sharp)
- [Discussion on Reddit (r/iMac)](https://www.reddit.com/r/iMac/comments/1wsm7f8/use_your_imac_as_a_highresolution_display_over/)
- [Sharp release notes on GitHub](https://github.com/amineross/sharp/releases)

*2026年10月8日更新：Sharp仍是测试版（1.0 Beta 2.2）。从beta 2开始，它也支持雷雳线，并为运行macOS 10.13.6的英特尔Mac提供接收端；现在它还会请求访问本地网络。来源：[发布说明](https://github.com/amineross/sharp/releases)和[README](https://github.com/amineross/sharp)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
