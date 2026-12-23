---
title: "在Linux上用NETUM A401S：Claude让它开了口"
createdAt: "2026-10-21T16:00:00Z"
image: "/images/articles/pexels-towfiqu-barbhuiya-9755391.webp"
description: "在Linux上用NETUM A401S：我的蓝牙热敏打印机原本只能从一个Android应用打印。Claude破解了它的语言CPCL。现在它能打印了，还带一个小组件。"
searchIntent: "怎样从Linux向一台没有驱动的A4蓝牙热敏打印机（NETUM / Zjiang A401S，ScanPrint应用）打印，AI又怎样帮忙找出它的协议？"
tags: ["linux", "omarchy", "人工智能", "氛围编程", "硬件", "开源", "开发"]
---

几天前，我的NETUM A401S热敏打印机在Linux上还是用不了，这时候Ryan Doyle在X上分享了一个有意思的实验。他把自己那台智能电视的商品页发给Claude，只问了一句“你能黑进这玩意儿吗？”，AI就一步一步带着他做。他的电视不再有广告，也不再有强塞的应用，界面更快了，屏保也换成了他自己喜欢的（[TechCrunch](https://techcrunch.com/2026/10/19/people-are-using-ai-to-make-their-smart-tvs-dumb-again/){target="_blank" rel="noopener"}）。

网上说他给自己的电视来了一次“vibe coding”，TechCrunch则说这是让智能电视“重新变笨”。我倒觉得他是让它变聪明了，因为一台只听主人话的电视，才终于配得上 *smart* 这个词。

这个点子已经在GitHub上被人接了过去，有[tv-vibehack](https://github.com/Gathin23/tv-vibehack){target="_blank" rel="noopener"}和[dumbtv](https://github.com/humblemuzzu/dumbtv){target="_blank" rel="noopener"}这样的项目。原理都一样：Android电视跟我们的手机有同一个调试工具ADB，Claude就用它把那些乱七八糟的东西关掉（[It's FOSS](https://itsfoss.com/news/debloat-smart-tv/){target="_blank" rel="noopener"}）。

这让我有了个主意。在[我对2017款MacBook Pro上的Omarchy的评测](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)里，我最后留下了一台还没来得及试的打印机。既然Claude能让电视变聪明，那它说不定也能让我的打印机在Linux上工作。

我答应过告诉你它到底能不能打印。它能打印。Claude找出了问题所在，并且修好了，额外还送了我一个小组件。

## 一台只肯跟Android合作的NETUM A401S

这台打印机是NETUM卖的**A401S**，一台小巧的便携式A4热敏打印机，不用墨水，有电池，有蓝牙，还有一个叫**ScanPrint**的Android应用。从手机上，一切正常。

从我那台跑Omarchy的2017款MacBook Pro上，什么反应都没有。上一篇文章里，我安慰自己说CUPS打印服务是预装好的，可你还是得有驱动。而驱动根本不存在，CUPS里什么都没有，文档归结起来就一句“请下载应用”。

Android电视可以用谷歌自带的调试工具来控制，但我的打印机没有这种东西，我们得自己找出它用的协议。

## Claude展开调查

我在终端里打开了Claude Code，自从换到Omarchy以来，我一直把问题丢给它，这次我把这个也交给了它。

### 它会哔哔叫，但什么都不打印

蓝牙扫描马上就找到了它：`A401S-XXXXXX`，带着“打印机”图标。问它有哪些服务，它两种都报了出来：

- 经典的**串口配置文件**（SPP，`0x1101`）；
- 好几个**低功耗蓝牙（Bluetooth Low Energy）** 服务（`18f0`、`fee7`、`ff00`……）。

大多数小型热敏打印机都懂**ESC/POS**，也就是小票打印机的语言，所以我们从这里开始。Claude用Python打开一条蓝牙串口通道（RFCOMM），什么都不用安装，只靠`socket`模块：

```python
s = socket.socket(socket.AF_BLUETOOTH, socket.SOCK_STREAM, socket.BTPROTO_RFCOMM)
s.connect(("28:D4:1E:XX:XX:XX", 1))
```

不用配对，连接就通了。Claude发了一张ESC/POS图像（`GS v 0`），结果……响了两声，一行都没打印出来。换成A4全宽，一样；加上页面结束命令，还是一样。

### 绕道低功耗蓝牙

既然串口没有结果，下一条线索就是BLE，因为手机用的说不定就是它。Linux的蓝牙协议栈BlueZ总是走经典蓝牙去连接，因为这台打印机两种都支持。不过从3.14版开始，Python可以直接通过低功耗打开一条ATT通道（[Python文档](https://docs.python.org/3/library/socket.html){target="_blank" rel="noopener"}）：

```python
s = socket.socket(socket.AF_BLUETOOTH, socket.SOCK_SEQPACKET, socket.BTPROTO_L2CAP)
s.bind(("00:00:00:00:00:00", 0, 4, socket.BDADDR_LE_PUBLIC))
s.connect((addr, 0, 4, socket.BDADDR_LE_PUBLIC))
```

这样我们就能列出它的服务：一条数据通道`ff02`，带有**基于信用的流量控制**（打印机先报出`01 07`，再报出`02 f4 00`，意思是“可以提前发7个包，每个最多244字节”），还有一条`ff80`通道，对什么都回答`ERROR`。后面这条是蓝牙模块的AT命令接口，最好别去碰。

这一趟长了见识，但纸上还是什么都没有，ESC/POS不行，另一个常见的家族“Luck Jingle”格式也不行。它收了数据，却从来不回应。

### 正确的线索在应用里

打破僵局的是应用的名字。我们拿到了ScanPrint的APK（`com.netum.scanprint`），用[jadx](https://github.com/skylot/jadx){target="_blank" rel="noopener"}把它反编译了。界面是用Flutter写的，但蓝牙部分还是Java。

**1. 这个型号有特殊待遇。**

```java
if (name.startsWith("A401S") || name.startsWith("A403S") || name.startsWith("LT-D80S")) {
    dpi = 300; dotsPerMm = 12;
} else {
    dpi = 203; dotsPerMm = 8;
}
```

这是一台300 dpi的打印机，不是203 dpi。之前发过去的所有宽度都是错的。

**2. 传输走的确实是经典串口**（`00001101-…`，SPP）。最早那次尝试的通道是对的，但内容错了。

**3. 语言是CPCL**，不是ESC/POS。应用是这样拼出文本的：

```
! 0 300 300 3480 1
PW 2496
DENSITY 2
MYPHOTOS 0
CG 312 13 0 0 <binary data>
...
FORM
PRINT
```

图像被切成一条一条的：`CG`是原始数据的条带，`GG`是用**LZO**压缩过的条带。页面以`FORM`和`PRINT`结尾。在这一切之前，还有一条二进制命令用来设定纸张类型。

而且，这台打印机**用JSON回答**。应用查询状态的请求是：

```
1F 57 10 00 30 02 0A 00 00 00 52 45 41 44 5F 49 4E 46 4F 00   ("READ_INFO")
```

回答是：

```json
{"brand":"zjiang","model":"A401S","hardVer":"v1.2","softVer":"1.01",
 "battery":14,"charger":0,"paperType":0,"printerStatus":6}
```

这证实了原厂是Zjiang，也终于解释了那几声哔哔，因为根据应用的代码，`printerStatus: 6`的意思是**电量低**，而它当时只剩14%。所以，卡住打印的是语言。

## 从Linux打印出的第一页

格式对了，测试条带终于打了出来，打印机也确认了：

```json
{"printResult":"success","printMsg":"77"}
```

接着是一整页A4，用ImageMagick生成的PBM格式。这种黑白格式每个点一个比特（最高位在左边，1表示黑色），正好就是`CG`要的，不需要任何转换。

有一个问题，发送一页没有压缩的内容要**4分钟**，那是1 MB。应用会用MiniLZO压缩条带，而且那个Java类就叫`NativeMiniLZO`。MiniLZO就是LZO1X-1算法，各大Linux发行版里的`liblzo2`库都提供它（[LZO](https://www.oberhumer.com/opensource/lzo/){target="_blank" rel="noopener"}）。几行`ctypes`就够了：

```python
lib = ctypes.CDLL(ctypes.util.find_library("lzo2"))
lib.lzo1x_1_compress(src, len(src), dst, ctypes.byref(dst_len), workmem)
```

于是一条测试条带从几十KB缩小到了**8 KB，3秒就发完**。

## 额外收获：一条命令和一个小组件

### `a401s-print`命令

`a401s-print`是一个Python脚本，不需要安装任何Python包，靠的都是Linux的标准工具：BlueZ、ImageMagick、Poppler和liblzo2。

```bash
a401s-print --status
#  Imprimante : zjiang A401S (A401S-XXXXXX, 28:D4:1E:XX:XX:XX)
#  État       : prête
#  Batterie   : 31 %

a401s-print rapport.pdf            # all pages
a401s-print -p 2-3 rapport.pdf     # a few pages
a401s-print --photo photo.jpg      # dithering for photos
```

它会自己找到打印机，用`pdftoppm`把PDF转成300 dpi，缩放到A4宽度，压缩，发送，然后等待每一页的JSON确认。

### Omarchy状态栏里的小组件

因为Omarchy想怎么配置都行，所以打印机现在在顶栏里有了自己的图标。点一下会打开一个面板，上面有实时状态和电量，一个打开文件选择器的按钮，浓度（浅、普通、深），照片模式，还有进度条。面板只是调用`a401s-print --json`，它会在打印的每一步输出一行事件。

小组件只在**面板打开的时候**才查询打印机，因为每次查询都要建立一次蓝牙连接，而每次连接打印机都会哔一声。要是每30秒刷新一次，很快就会让人受不了。

代码（命令、小组件和协议说明）采用MIT许可证。如果你有A403S或者LT-D80S，应用对待它们跟A401S是一样的，所以应该直接就能用。我很想知道你用下来怎么样。

## 我从中记住了什么

- **那几声哔哔先是表示连接，然后是表示电量低。** 要是先读一下打印机的状态，就能省下时间，但前提是得知道那条命令。
- **BLE是一条错误的线索。** 从第一次尝试起，串口就是对的，缺的是正确的语言。
- **应用的名字比多少次瞎猜都管用。** APK一反编译，整个协议就在大约一百行Java代码里。
- **不懂的东西别碰。** 那条`ff80`通道，也就是蓝牙模块AT命令用的那条，本来可以用来给模块改名，也可能把它弄坏。我们在那里只发过读取请求，一弄明白它是什么就不再碰它了。电视那边，可不是人人都这么小心，TechCrunch就引用了一个人的话，说他用Claude把自己的Android电视弄成了砖。

## 我的发行版漂流到此为止

发行版漂流者（distro hopper）就是频繁更换Linux发行版的人，总在寻找那个一上来什么都能用的版本。我就当过，先是在我的HP Pro x2平板上用Zorin OS，那时我在上面发现了[Ghostwriter](/zh-cn/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux)，然后[又是Zorin，装在一台MacBook上](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)，Wi-Fi从来没有好过，再然后是[抵制之后又不情不愿装上的Omarchy](/zh-cn/20261008-omarchy-dhh-homme-dotfiles)。

我想，我的漂流今天结束了。

Omarchy并不完美，你也读过我跟妙控鼠标和外接显示器较劲的事。但是，发行版漂流者的希望常常是下一个发行版会有合适的驱动，而我的打印机在任何发行版上都没有驱动，它却照样能打印，就从我桌面的状态栏上。当驱动根本不存在的时候，换发行版去找它没有意义，你得把它写出来。

## Linux的力量

对我来说，Linux的力量在于，它是一个从来不会对你说“这个不支持”的系统，这一点远远超过平铺式桌面、主题或者开机时的*Matrix*数字雨，虽然这些我也很在乎。在那里，蓝牙是一个socket，Python用标准模块就能打开，图像是一个PBM文件，压缩是每个发行版都自带的免费库。在Linux这边，一切早就在那里了，有文档，又开放，我们要做的只是把它们拼起来。

Claude做了调查，Linux提供了工具，什么都没有锁上。Ryan Doyle让他的电视变聪明了。我的打印机还是只懂CPCL，但现在Linux可以把CPCL发给它了，用的是一台被厂商抛弃的MacBook，和一台厂商从来没想过Linux的打印机。

## 资料来源

- Sarah Perez, TechCrunch, ["People are using AI to make their smart TVs dumb again"](https://techcrunch.com/2026/10/19/people-are-using-ai-to-make-their-smart-tvs-dumb-again/){target="_blank" rel="noopener"}, October 19, 2026
- Abhishek Prakash, It's FOSS, ["People Are Using AI to Get Rid of Smart TV Ads and Make Their TVs Faster"](https://itsfoss.com/news/debloat-smart-tv/){target="_blank" rel="noopener"}, October 19, 2026
- Ryan Doyle在X上的[原帖](https://x.com/doooyle/status/2111196679680540724){target="_blank" rel="noopener"}
- GitHub，[tv-vibehack](https://github.com/Gathin23/tv-vibehack){target="_blank" rel="noopener"}和[dumbtv](https://github.com/humblemuzzu/dumbtv){target="_blank" rel="noopener"}
- Python，[socket模块文档](https://docs.python.org/3/library/socket.html){target="_blank" rel="noopener"}
- GitHub，[jadx](https://github.com/skylot/jadx){target="_blank" rel="noopener"}，Android应用反编译器
- Markus Oberhumer，[LZO和miniLZO](https://www.oberhumer.com/opensource/lzo/){target="_blank" rel="noopener"}

---

*照片：[Towfiqu barbhuiya](https://www.pexels.com/photo/9755391/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，退休的发行版漂流者*
