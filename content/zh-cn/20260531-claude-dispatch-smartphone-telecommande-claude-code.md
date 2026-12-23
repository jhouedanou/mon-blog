---
title: "用手机遥控Claude Code：Remote Control上手"
image: "/images/articles/clauderemote.webp"
createdAt: "2026-05-31"
updatedAt: "2026-11-08T12:00:00Z"
description: "Claude Code Remote Control：用手机操控在你电脑上运行的会话。三步设置、支持的套餐、限制，以及它和Dispatch的区别。"
searchIntent: "怎样用Remote Control在智能手机上操控Claude Code会话？"
tags: ["claude-code", "工具", "效率", "开发"]
---

有了Claude Code的Remote Control，你的智能手机就成了遥控器，可以操控在你电脑上运行的Claude Code会话。

总有些日子，你得出门，但代码等不了。

生产环境有个bug，客户又打电话来，20分钟后要在阿比让的另一头开会，或者快下班时突然来了个需求。

你可以认命，说一句“上班就是这样”，然后边抱怨边做。我不是这么干的。少数情况下，我没有[挡掉这些临下班的需求](/zh-cn/20261028-whatsapp-nest-pas-un-moyen-de-communication-professionnel)，那我就回家，打开MacBook，让Claude Code跑起来，既能交付，又不用牺牲自己的生活质量。

这个工作流要归功于Remote Control，也就是我在这篇文章第一版里随口叫成Dispatch的那个Claude Code功能。真正的Dispatch是Cowork那边的对应功能，在Claude Desktop应用里（[MacStories试用过](https://www.macstories.net/stories/hands-on-with-claude-dispatch-for-cowork/)）。[Remote Control](https://code.claude.com/docs/en/remote-control)的原理，就是把你的智能手机变成当前Claude Code会话的遥控器。

## Claude Code Remote Control能做什么

你的代码留在你的电脑上，Claude Code也在那里运行。手机通过加密连接显示你的终端：你能看到Claude在做什么，可以给它写消息，可以批准或拒绝它的操作。你的电脑不会打开任何入站端口，它通过HTTPS连接Anthropic的API，消息也走这条路，用TLS加密。会话记录（你的消息、Claude的回复、它的操作）保存在Anthropic的服务器上，这样才能在你的各个设备之间保持同步；执行过程和文件都留在你的电脑上（[Remote Control文档](https://code.claude.com/docs/en/remote-control#connection-and-security){target="_blank" rel="noopener"}）。

## Remote Control和Dispatch怎么选

两者都从手机上的Claude应用操控，而且Claude都是在你的电脑上干活。区别在于你交给它什么（[文档里的对比](https://code.claude.com/docs/en/remote-control#remote-control-vs-cloud-sessions){target="_blank" rel="noopener"}，[Claude Desktop里的Dispatch](https://code.claude.com/docs/en/desktop#sessions-from-dispatch){target="_blank" rel="noopener"}）：

| | Remote Control | Dispatch |
| --- | --- | --- |
| 在哪里 | Claude Code：终端、Claude Desktop应用或VS Code | Cowork，在Claude Desktop应用里 |
| 在手机上 | 接着用一个已经打开的会话 | 你发一个任务；Claude决定怎么处理，也可以自己打开一个Claude Code会话 |
| 启用方式 | 在会话里输入`/remote-control` | 把手机应用和Claude Desktop配对 |
| 套餐 | Pro、Max、Ultra、Team、Enterprise | Pro、Max、Ultra（不含Team和Enterprise） |

要接着做手头的工作，用Remote Control。出门前想交代一个任务，用Dispatch。

## 三步开启Remote Control

**1. 在终端里打开Claude Code。**

用你的claude.ai账户登录（`/login`），因为Remote Control不支持API密钥。

**2. 生成控制链接**，在当前会话里输入：

```bash
/rc
```

或者

```bash
/remote-control
```

Claude Code会生成一个安全链接和一个二维码。第一次使用时，会弹出对话框让你确认：选**Enable Remote Control**。

想一启动就能远程操控，就运行`claude --remote-control`，代替`claude`。如果想以后都不用再操心，`/config`里有**Enable Remote Control for all sessions**这个选项。

**3. 连接手机**：扫描二维码，或者在iOS或安卓上打开官方Claude应用，点导航栏里的**Code**，在列表里找到对应的会话。在线时，它会带一个电脑图标和一个绿点。如果你还没装应用，在Claude Code里输入`/mobile`，它会显示一个二维码，直接打开对应的应用商店。

就这样。你的会话现在可以用手机操控了。

## 开始之前要知道的事

- **你的电脑必须开着。** Remote Control不会重新启动已停止的会话：`claude`进程必须一直运行。如果你的Mac睡眠了或者断网了，会话会暂停，等机器恢复后，Claude Code会自己重新连接。有一个例外：在服务器模式（`claude remote-control`）下，如果机器醒着但没有网络，大约十分钟后Claude Code就会放弃，你得重新运行命令。
- **它不是自主代理。** 改动由你批准：在默认权限模式下，Claude Code在大多数文件修改、shell命令和网络访问之前都会询问，请求会出现在你的手机上。如果会话运行在更宽松的模式（比如`acceptEdits`），它会直接操作，不再询问（[权限模式](https://code.claude.com/docs/en/permission-modes){target="_blank" rel="noopener"}）。
- **需要订阅。** 这个功能在Pro、Max、Ultra、Team和Enterprise套餐里可用（Team和Enterprise要先由管理员开启）。不支持API密钥，也不支持通过Amazon Bedrock、Google Cloud或Microsoft Foundry使用的Claude。
- **通知。** 在`/config`里打开**Push when actions required**：权限请求和Claude的提问会以通知的形式发到你的手机上（[文档](https://code.claude.com/docs/en/remote-control#mobile-push-notifications){target="_blank" rel="noopener"}）。
- **小屏幕上看短回答。** [Claude Code的caveman模式](/zh-cn/20260515-claude-code-caveman-mode)会让代理用电报式的短句回答，在手机上更容易跟。

我自己的用法很简单，我从来没有把写代码这件事交给Claude Code（[原因我写在关于氛围编程局限的文章里](/zh-cn/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)）。我先写，Claude Code之后再改，不用skills，也不用代理，只有我的终端。Remote Control正好适合这种方式，因为我在哪里都能掌控局面。预览就在智能电视或iPad上看，取决于我在哪个房间。

*2026年10月8日更新：根据[Remote Control官方文档](https://code.claude.com/docs/en/remote-control)做了澄清：这个功能叫Remote Control（Dispatch是Cowork那边的对应功能），Pro、Max、Team和Enterprise套餐都能用，会话显示在应用的Code标签页里，睡眠之后会重新连接。标题也相应更正了（原来写的是“Claude Dispatch”）。*

*2026年11月8日更新：根据[Remote Control官方文档](https://code.claude.com/docs/en/remote-control){target="_blank" rel="noopener"}，增加了Ultra套餐、用`claude --remote-control`启动、推送通知，以及和Dispatch的对比。另有两处澄清更正了原文：会话记录由Anthropic保存（原文说什么都不会传到别处），而且Claude Code并不总是征求你的批准：这取决于会话的权限模式。*

---
*[Jean-Luc Houédanou](https://houedanou.com)。就是这种功能，让内存涨价也有了理由。*
