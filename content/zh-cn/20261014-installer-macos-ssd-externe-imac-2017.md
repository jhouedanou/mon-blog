---
title: "在外置SSD上安装macOS（2017款iMac）"
createdAt: "2026-10-14T18:00:00Z"
image: "/images/articles/imac-2017-macos-ssd-externe.webp"
description: "你的2017款iMac很慢？通过USB-C把macOS装到外置SSD上，从它启动，不用拆机。Ventura、OpenCore，还有它的局限。"
searchIntent: "怎样在外置SSD上安装macOS并从它启动，让一台又慢又老的2017款iMac重获新生，而不用拆开iMac更换内置硬盘？"
tags: ["教程", "苹果", "macos", "mac", "硬件", "ssd"]
---

我有一台2017款iMac，被丢在角落里没人管，就是那种你后来都懒得再开的电脑，因为启动要等很久，打开Safari也成了折磨。

原因几乎每次都是内置硬盘，而换掉它并不需要拆开iMac，只要把macOS装到外置SSD上，再从它启动就行。我选了一块1 TB的Lexar SL500，在上面装了macOS Ventura。从那以后，iMac启动快多了。下面一步一步讲怎么做。

![一台2017款iMac从通过USB-C连接的1 TB外置SSD启动](/images/articles/imac-2017-macos-ssd-externe.webp)

## 2017款iMac为什么这么慢

除非购买时选配了SSD，否则2017款iMac出厂时装的是下面这些硬盘之一（苹果的技术规格：[21.5英寸](https://support.apple.com/en-us/111921){target="_blank" rel="noopener"}、[21.5英寸4K](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}和[27英寸5K](https://support.apple.com/en-us/111969){target="_blank" rel="noopener"}）：

- 入门款21.5英寸和3.0 GHz的21.5英寸4K，用的是**1 TB、5,400转的机械硬盘**；
- 3.4 GHz的21.5英寸4K和所有27英寸5K，用的是**Fusion Drive**（一小块SSD搭配一块机械硬盘）。

5,400转的机械硬盘很慢。希捷给自家的硬盘标的是“最高140 MB/s”，而且这是最大值（[希捷规格书](https://www.seagate.com/www-content/datasheets/pdfs/barracuda-2-5-DS1907-2-1907US-en_US.pdf){target="_blank" rel="noopener"}）。实际用起来，更接近100 MB/s。但问题主要出在macOS会不停地读写成千上万个零散的小文件。机械硬盘干这种活特别慢，因为它的磁头每次都得移动。SSD没有活动部件，碰到这么多小文件，差别就在这里。

## 为什么用外置SSD，而不是内置的

更换2017款iMac的内置硬盘是可以做到的，但屏幕是粘在机身上的，你得把它撬下来，再粘回去，还有弄碎它的风险。

外置SSD有三个好处：

- **什么都不用拆**：一根线就够了；
- **可以反悔**：拔掉SSD，iMac又会从原来的硬盘启动（而且它还能[用Sharp当第二块屏幕](/zh-cn/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)）；
- **SSD不会浪费**：哪天iMac彻底罢工了，你还可以把它留着当存储盘。

还有一个好消息，2017款iMac**没有T2芯片**。所以不用改任何安全设置，它就能从外置硬盘启动（[苹果列出的配备T2芯片的Mac](https://support.apple.com/en-us/HT208862){target="_blank" rel="noopener"}）。别把它跟2017款iMac Pro搞混，那台是有的。

## 你需要什么

| 物品 | 说明 |
| --- | --- |
| 一台2017款iMac | 21.5英寸、21.5英寸4K或27英寸5K |
| 一块外置SSD | 建议至少500 GB，想稳妥就选1 TB |
| 合适的线 | USB-C转USB-C，插到iMac的一个Thunderbolt 3端口上 |
| 网络连接 | 用来下载macOS，它有好几个GB |
| 一小时空闲时间 | 下载和安装要花一阵子 |

### 选哪款Lexar SSD

2017款iMac有两个**Thunderbolt 3（USB-C）** 端口。走USB的话，它们最高到**10 Gbps**（[苹果技术规格](https://support.apple.com/en-us/111969){target="_blank" rel="noopener"}），实际大约是**1,000 MB/s**。对装机械硬盘的机型来说，这比原来的硬盘快好几倍。

它还有四个USB-A端口。这些是5 Gbps的USB 3端口，实际大约400 MB/s（[Tom's Hardware](https://www.tomshardware.com/reviews/usb-3-uas-turbo,3215-2.html){target="_blank" rel="noopener"}）。它们也能用，但SSD还是插到USB-C端口上更好。

所以在这台iMac上，20 Gbps的SSD不会比10 Gbps的更快。下面是几款1 TB的Lexar：

| 型号 | 接口 | 标称速度（读取） | 在2017款iMac上 |
| --- | --- | --- | --- |
| [Lexar ES3](https://americas.lexar.com/product/lexar-es3-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2（10 Gbps） | 1,050 MB/s | 约1,000 MB/s |
| [Lexar SL300](https://americas.lexar.com/product/lexar-sl300-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2（10 Gbps） | 1,050 MB/s | 约1,000 MB/s |
| [Lexar SL500](https://americas.lexar.com/product/lexar-sl500-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2x2（20 Gbps） | 2,000 MB/s | 约1,000 MB/s |
| [Lexar Armor 700](https://americas.lexar.com/product/lexar-armor-700-portable-ssd/){target="_blank" rel="noopener"} | USB 3.2 Gen 2x2（20 Gbps） | 2,000 MB/s | 约1,000 MB/s |

2,000 MB/s的型号用的是一种Mac不支持的标准（USB 3.2 Gen 2x2）。连Lexar自己都提醒，在Mac上性能可能会低一些（[SL500产品页](https://americas.lexar.com/product/lexar-sl500-portable-ssd/){target="_blank" rel="noopener"}）。在2017款iMac上，它们会退回到10 Gbps：TechRadar的评测在macOS上测得SL500大约是1,000 MB/s（[TechRadar](https://www.techradar.com/pro/lexar-sl500-portable-ssd-review){target="_blank" rel="noopener"}）。我的SL500就是这种情况，在这台iMac上，它不可能比ES3更快。如果你买SSD只是为了这台iMac，10 Gbps的型号就够了。

## 装哪个版本的macOS

| 版本 | 怎么装 | 适合谁 |
| --- | --- | --- |
| **macOS Ventura 13** | 官方方式，直接从苹果获取 | 简单又稳妥的选择 |
| **macOS Sequoia 15** | 用OpenCore Legacy Patcher（非官方） | 想要更新系统的人 |
| **macOS Tahoe 26** | OpenCore Legacy Patcher的预发布版 | 实验性质，日常用的机器别装 |
| **macOS 27 Golden Gate** | 不可能 | 只支持Apple芯片的Mac |

对2017款iMac，苹果的支持到**Ventura**为止（[Ventura兼容性](https://support.apple.com/en-us/102861){target="_blank" rel="noopener"}）。Sonoma已经不支持它了。最新的版本是**Ventura 13.7.8**，2025年8月20日发布（[苹果](https://support.apple.com/en-us/124929){target="_blank" rel="noopener"}）。从那以后就没有更新了。苹果没有正式说过，但Ventura很可能已经不再维护。

我装的就是Ventura，用的是苹果的官方方法，我先详细讲它，Sequoia放在后面讲。

## 五步把macOS Ventura装到外置SSD上

这些步骤依照的是苹果的[从外置硬盘启动Mac](https://support.apple.com/en-us/111336){target="_blank" rel="noopener"}的方法。你直接在这台iMac上操作，让它先从原来的硬盘启动。

### 1. 接上SSD

用一根USB-C转USB-C的线，把SSD插到iMac背面两个**USB-C**（Thunderbolt 3）端口中的一个。SL500自带一根，其他SSD通常也有。

### 2. 抹掉并格式化SSD

**警告：这一步会清空SSD上的所有内容。** 先把里面的东西备份好。

1. 打开**磁盘工具**（在“应用程序”→“实用工具”里）。
2. 选择**显示 → 显示所有设备**。
3. 在边栏里，选中Lexar SSD层级中**最上面**的那一项（硬盘本身，不是它下面的宗卷）。确认它列在**外置**下面，大小约为1 TB。拿不准的话，就把它拔掉：从列表里消失的那个就是它。
4. 点按**抹掉**，然后选择：
   - **名称**：随你喜欢，比如“Lexar”；
   - **格式**：**APFS**；
   - **方案**：**GUID分区图**。
5. 点按**抹掉**，然后点按**完成**。

苹果推荐用APFS，尤其是对SSD（[磁盘工具](https://support.apple.com/en-us/guide/disk-utility/dskutl14079/mac){target="_blank" rel="noopener"}）。要让Mac能从它启动，必须用GUID方案。

### 3. 下载macOS Ventura

最简单的办法是打开[App Store里的Ventura](https://apps.apple.com/app/macos-ventura/id1638787999?mt=12){target="_blank" rel="noopener"}，点按**获取**。如果打开的是**软件更新**，就点按**下载**。如果下载完之后安装器自己启动了，直接跳到第4步。这个链接来自苹果的[下载并安装macOS](https://support.apple.com/en-us/102662){target="_blank" rel="noopener"}页面。

如果App Store不行，就用终端（内置硬盘上的系统必须是macOS Catalina或更新版本）。这条命令会列出可用的版本：

```bash
softwareupdate --list-full-installers
```

而这条会把Ventura 13.7.8下载到“应用程序”文件夹：

```bash
softwareupdate --fetch-full-installer --full-installer-version 13.7.8
```

不管用哪种办法，最后“应用程序”里都会有**安装macOS Ventura**。

### 4. 把Ventura装到SSD上

1. 打开**安装macOS Ventura**。
2. 接受许可协议。
3. 安装器问要把macOS装到哪里时，它会建议内置硬盘。点按**显示所有磁盘**，然后选择**Lexar SSD**。
4. 点按**继续**，让它自己跑。

iMac会重启好几次。**安装过程中，千万不要拔掉SSD。** 最后，macOS的设置助理会打开：语言、账户、Wi-Fi等等。这时你已经在用SSD上的系统了。

### 5. 把SSD设为启动磁盘

要让iMac每次都从SSD启动：

1. 打开**系统设置 → 通用 → 启动磁盘**。
2. 选择Lexar SSD，然后点按**重新启动**。

如果想每次自己选硬盘，可以用**启动管理器**：开机时按住**Option (⌥)** 键，然后选择硬盘（[苹果](https://support.apple.com/en-us/102603){target="_blank" rel="noopener"}）。如果重启后不管用，就把iMac完全关机再试一次。

## 从macOS恢复安装

如果iMac已经完全没法从内置硬盘启动，就用**macOS恢复**，它会从网上下载系统（[苹果](https://support.apple.com/en-us/102655){target="_blank" rel="noopener"}）：

- 启动时按 **Command (⌘) + R**：重新安装这台Mac上装过的最新版macOS；
- **Option + Command + R**：安装兼容的最新版本，在这里就是Ventura；
- **Shift + Option + Command + R**：安装这台Mac出厂时自带的版本，或者仍然可用的最接近的版本。

选**Option + Command + R**。进入恢复模式后，先打开**磁盘工具**格式化SSD（第2步），再选择**重新安装macOS Ventura**，把目标设为SSD。

你需要普通的网络连接。带登录页面的Wi-Fi（酒店、火车站）不行。最理想的是用一根网线连到你的路由器。

## 用OpenCore Legacy Patcher升级到Sequoia

想要超过Ventura，可以用**OpenCore Legacy Patcher**（OCLP）。这个免费开源的工具会让macOS以为自己跑在受支持的Mac上，再补上缺少的驱动。它支持全部三款2017年的iMac（[支持的机型](https://dortania.github.io/OpenCore-Legacy-Patcher/MODELS.html){target="_blank" rel="noopener"}），从2023年10月的[1.0.0版](https://github.com/dortania/OpenCore-Legacy-Patcher/releases/1.0.0){target="_blank" rel="noopener"}就开始了。

截至2026年10月14日，这个工具的情况是这样的：

- 稳定版**OCLP 2.5.1**（2026年9月19日）支持**Sequoia**（[GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases){target="_blank" rel="noopener"}）。
- **Tahoe**只有预发布版**3.0.0-rc.3**（2026年10月8日）支持。GitHub上提醒你，可能会不稳定，也可能丢失数据（[发布说明](https://github.com/dortania/OpenCore-Legacy-Patcher/releases/tag/3.0.0-rc.3){target="_blank" rel="noopener"}）。
- **macOS 27 Golden Gate**只能在Apple芯片的Mac上运行。没有任何工具能把它装到Intel的iMac上（[MacRumors](https://www.macrumors.com/2026/06/08/macs-compatible-macos-golden-gate/){target="_blank" rel="noopener"}）。

我自己没有试过，我一直用Ventura。配合外置SSD的做法是这样的：

1. 启动进入Ventura（在SSD上），安装OCLP。
2. 在OCLP里点按**Build and Install OpenCore**。工具会列出可以安装OpenCore的硬盘：选择**Lexar SSD**。内置硬盘不会被动到。
3. 重启时按住**Option**，然后选择**EFI Boot**，就是带OpenCore图标的那一项。点按它的时候按住**Control**，就能把它设为默认项（[启动指南](https://dortania.github.io/OpenCore-Legacy-Patcher/BOOT.html){target="_blank" rel="noopener"}）。
4. 通过**EFI Boot**启动之后，打开**系统设置 → 通用 → 软件更新**：Sequoia会出现在那里，像普通更新一样装到SSD上。不然，OCLP也可以制作安装器（**Create macOS Installer**，见[Dortania的指南](https://dortania.github.io/OpenCore-Legacy-Patcher/INSTALLER.html){target="_blank" rel="noopener"}）；这种情况下，要像上面第4步那样，用**显示所有磁盘**来选择SSD。Sequoia的一些特殊情况，在[Dortania的Sequoia页面](https://dortania.github.io/OpenCore-Legacy-Patcher/SEQUOIA-DROP.html){target="_blank" rel="noopener"}上有说明。
5. 进入Sequoia之后，OCLP会提供**系统补丁**（*Post-Install Root Patch*），主要是给Wi-Fi用的。先用网线把iMac连上网：没有网络的话，OCLP第一次可能只会安装Wi-Fi驱动（[安装后的步骤](https://dortania.github.io/OpenCore-Legacy-Patcher/POST-INSTALL.html){target="_blank" rel="noopener"}）。

有三件事要知道：

- **每次macOS更新都会抹掉补丁。** 每次更新之后，你都得用OCLP重新打一遍。
- **没有Apple智能，也没有iPhone镜像。** 这些功能需要Apple芯片的Mac（镜像的话，有T2芯片也行），打不打补丁都一样。
- **这是非官方的。** 出了问题，苹果不会帮你。留好备份。

我建议你先从Ventura开始。如果这台iMac确实有用，你又想要更新的系统，再用OCLP 2.5.1升到Sequoia。Tahoe嘛，只适合拿来折腾。

## 安装之后

### 检查TRIM

**TRIM**能帮SSD长期保持性能。在USB外置SSD上，它不一定管用：这取决于连接SSD和USB的那颗桥接芯片（[The Eclectic Light Company](https://eclecticlight.co/2024/04/09/which-external-drives-have-trim-and-smart-support/){target="_blank" rel="noopener"}）。

想知道你的支不支持，可以在**系统信息**（“应用程序”→“实用工具”）里看SSD那一项：根据连接方式的不同，可能会出现一行**TRIM支持**。如果没有，上面提到的Eclectic Light那篇文章还讲了别的检查办法。就算TRIM不管用，也不用慌：SSD照样能用。只是过几年可能会稍微变慢一点。

### 内置硬盘怎么办

不用急。只要你不抹掉它，它就是你的备用方案：拔掉SSD，iMac就会跟以前一样启动。

等一切都运行顺畅了，你可以在磁盘工具里把它抹掉，用来存大文件，或者当**时间机器**的硬盘来备份SSD。[iCloud锁住我的GitHub仓库那次](/zh-cn/20260925-retrouver-dossier-github-icloud-time-machine)，就是时间机器救了我。放在同一台电脑上的备份代替不了外部备份，但总比没有强。

## 在外置SSD上用macOS的局限

- **SSD必须一直插着。** 如果你在macOS运行时把它拔掉，系统会崩溃，你还可能丢数据。
- **这个安装是跟这台Mac绑定的。** 苹果是这么说的：在这台iMac上设置好的SSD，不是用来启动别的Mac机型的。
- **Ventura一次更新都没有过**，从2025年8月20日到现在。如果每天都要上网用，这是一个安全弱点。
- **USB-A端口更慢。** 大约400 MB/s，而USB-C端口是1,000 MB/s。
- **OpenCore需要维护。** 每次更新后都得重新打补丁，而且什么都不能保证。

## 旧Mac的其他出路

如果你对这台电脑已经没兴趣，但屏幕还是很漂亮，那还有两个选择：[用Sharp把旧iMac变成第二块屏幕](/zh-cn/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)，或者[用OpenDisplay让它当Linux电脑的显示器](/zh-cn/20261030-opendisplay-vieil-imac-ecran-mac-linux)。至于旧的Mac笔记本，我也试过[在我的2017款MacBook Pro上装Omarchy](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)。

**资料来源：**

- [Use an external storage device as a Mac startup disk](https://support.apple.com/en-us/111336), Apple
- Tech specs for the [2017 21.5-inch iMac](https://support.apple.com/en-us/111921), the [2017 4K iMac](https://support.apple.com/en-us/112026) and the [2017 5K iMac](https://support.apple.com/en-us/111969), Apple
- [Mac computers with the Apple T2 Security Chip](https://support.apple.com/en-us/HT208862), Apple
- [macOS Ventura compatibility](https://support.apple.com/en-us/102861) and [security content of Ventura 13.7.8](https://support.apple.com/en-us/124929), Apple
- [Download and install macOS](https://support.apple.com/en-us/102662), [macOS Recovery on an Intel-based Mac](https://support.apple.com/en-us/102655) and [choosing a startup disk](https://support.apple.com/en-us/102603), Apple
- [Erase a disk in Disk Utility](https://support.apple.com/en-us/guide/disk-utility/dskutl14079/mac), Apple
- [OpenCore Legacy Patcher documentation](https://dortania.github.io/OpenCore-Legacy-Patcher/) and [releases on GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases), Dortania
- [Macs compatible with macOS Golden Gate](https://www.macrumors.com/2026/06/08/macs-compatible-macos-golden-gate/), MacRumors
- [Portable SSD product pages](https://americas.lexar.com/product/lexar-sl500-portable-ssd/), Lexar
- [Lexar SL500 review](https://www.techradar.com/pro/lexar-sl500-portable-ssd-review), TechRadar
- [Real-world USB 3 speeds](https://www.tomshardware.com/reviews/usb-3-uas-turbo,3215-2.html), Tom's Hardware
- [BarraCuda 2.5-inch drive datasheet](https://www.seagate.com/www-content/datasheets/pdfs/barracuda-2-5-DS1907-2-1907US-en_US.pdf), Seagate
- [Which external drives support TRIM](https://eclecticlight.co/2024/04/09/which-external-drives-have-trim-and-smart-support/), The Eclectic Light Company

---
*[Jean-Luc Houédanou](https://houedanou.com)*
