---
title: "不用微软账户安装Windows 11"
image: "/images/articles/windows11-bypass.webp"
createdAt: "2026-04-14"
updatedAt: "2026-11-08T12:00:00Z"
description: "2026年不用微软账户安装Windows 11：Rufus、BYPASSNRO、加入域……哪些方法在你的版本上还管用，又有哪些坑要避开。"
searchIntent: "怎么用本地账户安装Windows 11，而不用创建微软账户？"
tags: ["教程", "windows", "系统管理"]
---

如果你刚格式化了一台电脑，Windows 11会非要你用微软账户不可，到了2026年，创建一个本地用户已经变得很复杂。2026年11月，不用微软账户安装Windows 11仍然可行，最稳妥的办法是用Rufus做一个U盘，它会提前把本地账户建好。安装过程中手动输入的命令管不管用，要看你的版本号。

> **警告**：本文含有超出合理剂量的界面崩溃怨气，至少两条天书一样的命令，还有一个发现，原来“断网”从一开始就是你问题的一半答案。

---

## 微软强制使用在线账户

从最近的几个Windows 11补丁开始，微软认定本地账户太老土了，是2000年的东西。而且白纸黑字写着：“个人使用的Windows 11专业版和Windows 11家庭版在设备初始设置期间需要连接互联网并使用微软账户”（[Windows 11规格](https://www.microsoft.com/en-us/windows/windows-11-specifications){target="_blank" rel="noopener"}）。

老办法不管用了：

- 像`no@thankyou.com`这样的假邮箱（看[这个讲解片段](https://www.youtube.com/clip/Ugkxbe-HidbA7gWD_7QvNu3tKLagXSGvShm4)）会被拒绝。
- 关掉浏览器来跳过这一步，不管用了。
- 如果你把表单留空，微软会逼你重新填。
- 登录界面上的“了解更多”（Learn more）链接，2026年9月还能打开本地账户的创建页面，10月就被堵上了（[PCWorld](https://www.pcworld.com/article/3259577/windows-11s-easy-local-account-trick-is-dead-patched-by-microsoft.html){target="_blank" rel="noopener"}）。

这是生意，因为一个登录了微软账户的用户，就是一个被跟踪、被同步、待在云生态里的用户。

可是有时候，你需要一台在本地运行的机器，一台二手Surface、一台测试用的虚拟机，或者一台你想重新用起来的旧笔记本，这时候你就卡住了。

微软不是坏人，但Windows 11是为企业做的，是为愿意活在云端的用户做的，没考虑那些想保住自己数字独立的非洲开发者。

---

## 不用微软账户安装Windows 11的办法，按容易程度排列

开始之前要知道，**时机非常关键**，因为一切都取决于你运行哪条命令，以及在安装过程的哪一刻运行。

### 方法1：`OOBE\BYPASSNRO`（真正的办法，前提是你赶得及）

这是管用的非官方办法，至少在对的时机管用。

> **注意，这要看你的版本号**：微软从26200.5516版本开始去掉了`bypassnro.cmd`脚本，那是为Windows 11 25H2做准备的版本（[Windows Latest](https://windowslatest.com/2025/03/29/windows-11-is-not-killing-off-hack-that-lets-you-bypass-microsoft-account-but-it-takes-more-efforts-now/)）。如果系统不认这条命令，在某些镜像上，同一个命令提示符（`Shift+F10`）还接受它原本创建的那个注册表项：`reg add HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\OOBE /v BypassNRO /t REG_DWORD /d 1 /f`，然后用`shutdown /r /t 0`重启。另一个出名的捷径`start ms-cxh:localonly`，也从Insider版本26220.6772里去掉了（[PCWorld](https://www.pcworld.com/article/2932975/microsoft-kills-two-more-ways-to-install-windows-11-with-local-accounts.html)）。先用你的ISO试过，再指望它。
>
> **后来**，微软在2025年10月宣布，要去掉安装过程中创建本地账户的“已知机制”，理由是它们会跳过一些设置界面，让设备“没有完全配置好就投入使用”（[Windows Insider博客](https://blogs.windows.com/windows-insider/2025/10/06/announcing-windows-11-insider-preview-build-26220-6772-dev-channel/){target="_blank" rel="noopener"}）。各家的测试结果不一致：在2025年10月的Insider版本上，Pureinfotech看到注册表项还能用（指南在2026年9月更新过，[Pureinfotech](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}），Windows Latest那边就不行。2026年10月，Windows Latest又补充说，这条命令、这个注册表项和`ms-cxh:localonly`只在一些较旧的公开镜像上管用（[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}）。如果是最近的ISO，别把宝押在上面。

**但是**，你必须在电脑连上网络**之前**运行它。很荒唐，可事情就是这样。

**步骤**：

1. 你在Windows 11的第一个界面（问你用什么语言的那个）
2. 按`Shift+F10`打开命令提示符
3. 输入：`OOBE\BYPASSNRO`
4. 回车，等它重启
5. 重启以后，保持离线（不连WiFi、拔掉网线，或者用`ipconfig /release`，见方法2）：Windows就会让你在没有互联网的情况下继续，并显示创建本地账户的界面，不再要求微软账户
6. 创建你的本地用户，搞定

**时机**：在语言/地区界面，点“下一步”去连接网络之前，也在任何互联网连接之前。

**如果你在尝试之前已经让电脑连了网**：这个方法已经来不及了，光断网（方法2）也不够。剩下的路有：专业版可以加入域（方法5），先用微软账户、之后再切换成本地账户（第5个坑），或者用Rufus U盘重新安装（方法4）。

---

### 方法2：最后一刻断网（粗暴但有效的招）

如果你已经到了创建账户的界面，而Windows不肯接受本地账户，那还有这个办法。

> **说明**：光断网已经不够了。从Windows 11 22H2开始，在安装过程没有网络的情况下，微软去掉了创建本地账户的选项（[Rufus常见问题](https://github.com/pbatard/rufus/wiki/FAQ){target="_blank" rel="noopener"}），而且前面引用的规格也要求家庭版和专业版联网。所以`ipconfig /release`是一套办法的后半段：在BypassNRO注册表项已经设好的情况下（方法1），它能让离线选项出现，就像[Pureinfotech的操作步骤](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}那样，或者配合Rufus U盘使用（方法4）。

诀窍是**强制断开网络**，因为没有互联网，Windows就会让你用本地账户。

**步骤**：

1. 你在创建微软账户的界面
2. 按`Shift+F10`打开命令提示符
3. 输入：`ipconfig /release`
4. 等命令执行完（几秒钟）
5. 关掉命令提示符
6. 点左箭头**返回**
7. 点**下一步**
8. Windows检测到没有网络连接，让你用本地账户
9. 创建你的用户

**安装完成以后**：打开命令提示符（`Win+R` → `cmd`），输入`ipconfig /renew`，就能恢复互联网连接。或者重启，两种都行。

**为什么管用（在它管用的时候）**：启用BypassNRO以后，只有能上网的时候，Windows才强制要求微软账户。没有互联网，就没有云端检查，于是本地账户就被允许了。

---

### 方法3：“有创意”的邮箱（没那么可靠，但是快）

有些用户说，输入一个花哨一点的邮箱，比如带脏话或者奇怪字符的，会让验证崩溃，把你送回创建本地账户的界面。

例子：`nope.nope.nope@nope.nope`或者`no@thankyou.combattant@nope.com`

这个看运气。2024年对一些人管用过，但是[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}测试的近期版本已经把它堵住了。我写在这里是为了留个记录，你可别指望它。

---

### 方法4：RUFUS（高手的做法）

如果你用**RUFUS**（最好的U盘启动盘制作工具，没有之一）做一个可启动U盘，里面有个选项可以去掉微软账户的要求，让你完全不用经历这一步。

**怎么做**：

1. 下载[RUFUS](https://rufus.ie/)
2. 选择你的Windows 11 ISO（22H2或更新版本），点**START**
3. 在弹出的“Windows User Experience”窗口里，勾选“Create a local account with username:”（用以下用户名创建本地账户），输入你的用户名。再勾选“Remove requirement for an online Microsoft account”（去掉在线微软账户的要求）
4. 用U盘启动并安装，一次都不会问你要微软账户

在2026年，真正要紧的是“Create a local account”这个选项。根据[Rufus源代码](https://github.com/pbatard/rufus/blob/master/src/wue.c){target="_blank" rel="noopener"}，“Remove requirement...”只是加上BypassNRO注册表项，也就是微软正在废掉的那个。“Create a local account”则是把账户写进安装应答文件，这是一种[微软有文档说明](https://learn.microsoft.com/en-us/windows-hardware/customize/desktop/unattend/microsoft-windows-shell-setup-useraccounts-localaccounts){target="_blank" rel="noopener"}的部署机制：按照代码里的注释，Windows这时候会跳过微软账户那一步，连着网也一样。这条注释是22H2时期的，但在2026年10月，Windows Latest仍然把Rufus列在剩下的出路里。账户创建时没有密码：第一次登录时，Windows会让你设一个。

根据[Rufus常见问题](https://github.com/pbatard/rufus/wiki/FAQ)，如果只勾选“Remove requirement...”，那么只有在你走到创建账户的界面时网络是断开的，才会出现本地账户选项。这种情况下，拔掉网线，或者别连WiFi。

**优点**：
- 跟微软零互动
- 本地账户从一开始就建好
- 如果你经常安装Windows，这是最干净的办法
- 不用折腾命令行

**缺点**：
- 你需要一个U盘（至少8 GB）
- 要提前花点时间准备

---

### 方法5：Windows 11专业版和加入域

如果你装的是专业版，还留着一扇给企业用的门。Windows问你想怎么设置设备的时候，选工作或学校的设置，然后在登录选项里选“Domain join instead”（改为加入域）。Windows就会给你一个本地账户（[Pureinfotech](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}、[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}）。

只限专业版：Windows 11家庭版不能加入域。

---

## 坑

### 1. **在`OOBE\BYPASSNRO`之前就连了网络**

如果你已经点了WiFi并且连上了，`OOBE\BYPASSNRO`命令**就不管用了**。

Windows已经在网上“核实”过，你需要一个微软账户。命令来得太晚了。

**解决办法**：光断网（方法2）不够，因为BypassNRO没有生效。专业版就走加入域（方法5）；不然的话，用微软账户登录，之后再切换成本地账户（第5个坑），或者用Rufus U盘从头再来（方法4）。

### 2. **表单拒绝你的“假”邮箱**

邮箱验证收紧了，`no@thankyou.com`再也过不了，它的各种变体也一样（[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}）。

忘了这招吧，2022年还管用，现在不行了。

### 3. **不问你就自动重启**

有时候，Windows 11会在创建账户那一步之后重启，然后你发现自己没有互联网连接。

**这是正常的**。打开命令提示符，输入`ipconfig /renew`。或者正常重启一次。

### 4. **命令提示符打不开**

如果`Shift+F10`不管用，试试`Ctrl+Alt+Delete` → 注销 → 然后在登录界面按`Shift+F10`。

或者打开辅助功能选项（如果可以，按`Win+U`）：有时候会出现一个菜单，能让你启动`cmd.exe`。

### 5. **你已经创建了微软账户，现在后悔了**

别慌，还有得改。在设置 → 账户 → 账户信息里，“改用本地账户登录”这个选项可以把你的会话转成本地账户，文件都会保留（[Pureinfotech的分步指南](https://pureinfotech.com/switch-from-microsoft-account-to-local-account-windows-11/)）。你也可以在设置 → 账户 → 其他用户里创建一个新的本地用户，但是微软账户还会待在那里。

所以方法1或方法2必须在创建微软账户**之前**用。一旦有了，要绕过去就更麻烦了。

### 6. **你看到“无法连接到安全服务器”的消息**

这说明没有互联网连接，而这正是目的。如果BypassNRO生效了（或者你是用Rufus U盘安装的），继续往下走：5秒钟以后Windows就会让你用本地账户。

---

## 汇总表

| 方法 | 时机 | 难度 | 可靠性 | 压力指数 |
|----------|--------|-----------|-----------|---|
| `OOBE\BYPASSNRO` | 联网之前 | ⭐ | 看版本号（近期版本已去掉） | 时机对了就是零 |
| 断网 | 在账户界面 | ⭐⭐ | 只有配合BypassNRO或Rufus才行 | 中等（你得断网） |
| 有创意的邮箱 | 随时 | ⭐ | 近期版本已堵住 | 不管用的话非常高 |
| RUFUS | 安装之前 | ⭐ | 最稳妥（“本地账户”选项） | 零（干净的办法） |
| 加入域（专业版） | 安装过程中 | ⭐⭐ | 只限专业版 | 低，前提是你有专业版 |

---

## 典型场景（你大概正在经历的那个）

1. ✅ 你在一台二手Surface上启动Windows 11
2. ✅ 语言界面，完美
3. ❌ 你想都没想就点了下一步
4. ❌ Windows让你连WiFi，你习惯性地连上了
5. ❌ 创建微软账户的界面，糟了
6. ❌ 你在菜单里找“本地账户”，什么都没有
7. ❌ 你试了`no@thankyou.com`，被拒绝
8. ❌ 你在命令提示符里输入`OOBE\BYPASSNRO`，不管用（太晚了）
9. 🔴 你慌了

**到了这一步**：别指望单靠`ipconfig /release`，只有BypassNRO生效了它才管用。专业版就走加入域（方法5）。不然的话，有两条出路：

- 用微软账户登录，之后再切换成本地账户（第5个坑）；
- 或者用Rufus U盘重新安装，勾上“Create a local account”选项（方法4）。

---

## 微软为什么这么做

有三个原因：

1. **用户数据**：微软账户 = 数据同步 = 用户画像 = 洞察
2. **控制**：云端账户更容易监控和锁定
3. **追加销售**：Windows 11家庭版非常卖力地推微软账户。

微软有权偏袒自己的生态，但你也有权想要一台本地的机器。

---

## 有什么替代品？

如果Windows 11让你受不了（可以理解），记住[不用当大胡子程序员也能爱上Mac和Linux](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)：

- **Windows 10**：本地账户，不折腾。2025年10月停止支持，但拿来当测试机没问题。而且免费。
- **Linux**（Ubuntu、Fedora、Pop!_OS）：默认就是本地账户，免费，零跟踪，性能更好（在旧笔记本上，[Omarchy让我的2017款MacBook Pro起死回生](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)）。装好以后，你甚至可以[克隆你的Ubuntu而不丢数据](/zh-cn/20241029-cloner-ubuntu)。
- **macOS**：iCloud账户可有可无，但是Mac又贵又封闭。

但如果你只能用Windows 11，这些办法是管用的，首选Rufus。

---

## 一句话总结

**用Rufus准备好U盘，勾上“Create a local account”选项；要是没有，就在连WiFi之前运行`OOBE\BYPASSNRO`，然后用`ipconfig /release`断网，再重新走一遍创建账户的步骤。**

这不优雅，也不是我们对2026年的期待，但是它管用，对一个刚收到一台翻新Surface、一台旧测试机或者一个不听话的虚拟机的人来说，这是无价的。

---

## 延伸阅读

- **RUFUS**：[https://rufus.ie/](https://rufus.ie/)，最好的U盘启动盘制作工具
- **事后创建本地账户**：设置 → 账户 → 其他用户
- **删除微软账户**：设置 → 账户 → 账户信息 → 管理我的微软账户

*2026年10月8日更新：微软从近期的Windows 11版本里去掉了`bypassnro.cmd`（[Windows Latest](https://windowslatest.com/2025/03/29/windows-11-is-not-killing-off-hack-that-lets-you-bypass-microsoft-account-but-it-takes-more-efforts-now/)），后来又从Insider版本里去掉了`start ms-cxh:localonly`（[PCWorld](https://www.pcworld.com/article/2932975/microsoft-kills-two-more-ways-to-install-windows-11-with-local-accounts.html)）：加上了备用的注册表项，根据[常见问题](https://github.com/pbatard/rufus/wiki/FAQ)更正了RUFUS的操作步骤，还更正了第5个坑（之后可以切换回本地账户）。*

*2026年11月8日更新：微软宣布要去掉安装过程中创建本地账户的“已知机制”（[Windows Insider博客](https://blogs.windows.com/windows-insider/2025/10/06/announcing-windows-11-insider-preview-build-26220-6772-dev-channel/){target="_blank" rel="noopener"}），“了解更多”链接也在2026年10月被堵上了（[PCWorld](https://www.pcworld.com/article/3259577/windows-11s-easy-local-account-trick-is-dead-patched-by-microsoft.html){target="_blank" rel="noopener"}）：加上了各条命令在不同版本上的状况（[Windows Latest](https://www.windowslatest.com/2026/10/13/one-click-let-you-escape-microsofts-forced-sign-in-on-windows-11-of-course-microsoft-killed-it/){target="_blank" rel="noopener"}、[Pureinfotech](https://pureinfotech.com/bypass-microsoft-account-setup-windows-11/){target="_blank" rel="noopener"}）、目前最稳妥的Rufus“Create a local account”选项（[Rufus源代码](https://github.com/pbatard/rufus/blob/master/src/wue.c){target="_blank" rel="noopener"}），以及Windows 11专业版的加入域。说明：从Windows 11 22H2开始，光断网已经不够了（[Rufus常见问题](https://github.com/pbatard/rufus/wiki/FAQ){target="_blank" rel="noopener"}），假邮箱也被堵住了。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，微软不喜欢这篇文章*
