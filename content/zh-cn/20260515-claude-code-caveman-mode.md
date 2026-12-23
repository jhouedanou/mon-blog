---
title: "Claude Code穴居人模式：少说废话"
image: "/images/articles/claude-caveman.webp"
createdAt: "2026-05-15"
updatedAt: "2026-11-08T12:00:00Z"
description: "Claude Code穴居人模式让智能体像穴居人一样说话：token更少，代码不变。Caveman 4.1怎么装，到底能省多少。"
searchIntent: "怎样用Caveman插件减少Claude Code的token消耗。"
tags: ["教程", "开发", "人工智能"]
---

> *少token能行，干嘛多token。*

Claude Code穴居人模式的出发点是：你用Claude是按token付钱的，而Claude话很多。它解释，它换个说法再讲一遍，它夸你，它先准备一段漂亮的开场白，然后才写下两行有用的代码。

Julius Brussee受够了，于是发布了[Caveman](https://github.com/JuliusBrussee/caveman)，一个给Claude Code（以及30多种其他AI智能体）用的插件，强迫智能体像穴居人一样说话。**脑子还是大。嘴巴变小。**

项目的README在2026年5月宣称，在10个真实提示词上，平均能**减少65%的输出token**，长篇解释最多减少87%，技术准确性保持100%。更近的测量结果就低调多了（见下文）。

---

## 前后对比

**普通Claude（69个token）**：

> “你的React组件之所以重新渲染，很可能是因为你在每个渲染周期都创建了一个新的对象引用。当你把内联对象作为prop传递时，React的浅比较每次都会把它看成不同的对象，从而触发重新渲染。我建议使用useMemo来缓存这个对象。”

**穴居人Claude（19个token）**：

> “每次渲染新对象引用。内联对象prop = 新引用 = 重新渲染。用useMemo包住。”

修复方法一样，token少了大约72%。

---

## 穴居人模式的原理

Caveman往智能体里放一个*skill*文件。这个skill告诉它：不要废话，不要客套，可以用残缺的句子，代码和路径要逐字节保留。

具体到Claude Code，有一个hook会在每次会话时写一个小小的标志文件，所以Claude从第一条消息起就说穴居人话，你不用输入`/caveman`。

有个好玩的事，2026年3月的一篇论文（[*Brevity Constraints Reverse Performance Hierarchies in Language Models*](https://arxiv.org/abs/2604.00025)）表明，在某些基准测试上，强迫大模型说得简洁，准确率能提高26个百分点。

---

## 在Claude Code里安装穴居人模式

一行命令就够了。脚本会检测出所有已安装的智能体，并给每一个放好skill。它需要Node.js 22.13+，重复运行也没问题。下面的命令固定在4.1.0版，这一版发布于2026年11月8日，也是本次更新时[官方安装页](https://github.com/JuliusBrussee/caveman/blob/main/INSTALL.md)上的版本。最新版本号请到那里查看。

### macOS、Linux、WSL、Git Bash

```bash
curl -fsSL https://raw.githubusercontent.com/JuliusBrussee/caveman/v4.1.0/install.sh | bash
```

### Windows（PowerShell 5.1+）

```powershell
irm https://raw.githubusercontent.com/JuliusBrussee/caveman/v4.1.0/install.ps1 | iex
```

大约需要30秒，没有安装的智能体会被跳过。想先看看脚本会做什么，又不写入任何东西，就把`| bash`换成`| bash -s -- --dry-run`。

### 只装Claude Code，或者只要skill

只给Claude Code装，以插件的形式：

```bash
claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman
```

如果你已经在Claude Code会话里，用斜杠命令也一样：先`/plugin marketplace add JuliusBrussee/caveman`，再`/plugin install caveman@caveman`。

如果你只想要简短的回答，其他的都不要：

```bash
npx skills add JuliusBrussee/caveman -g
```

### 完整的CLI，第4版新增

从4.0版起，[README](https://github.com/JuliusBrussee/caveman#install){target="_blank" rel="noopener"}主推的是另一条命令，它还会安装`caveman`命令行工具和它的代理（也就是后面要讲的那些“石头”）：

```bash
npx @caveman-ai/cli@latest
```

它会找到你的智能体和登录信息，显示它要改什么，然后等你按回车。如果你在4.0之前就装过Caveman，要保留`@latest`，因为不加的话，运行的会是你机器上的旧版本。

**触发方法**：输入`/caveman`，或者说“*talk like caveman*”。想恢复正常：“*stop caveman*”、“*normal mode*”或`/caveman off`。

> 如果安装程序不顺利，就在仓库的副本里打开你的智能体，对它说“*Read CLAUDE.md and INSTALL.md, install caveman for me.*” 智能体会自己完成安装。

**检查**：Claude Code的状态栏会显示`[CAVEMAN]`。用`claude plugin update caveman@caveman`来**更新**插件（用短名称`caveman`会失败），然后重启Claude Code。

---

## 咕噜等级

Caveman有三种强度，看你受得了多少：

| 命令 | 风格 |
| --- | --- |
| `/caveman` | 默认的穴居人，残缺句子 |
| `/ultracave`（或`/caveman ultra`） | 电报体，只留关键词 |
| `/megacave`（或`/caveman wenyan`） | 文言文，更短 |

随时可以切换：`/caveman ultra`。以前的`lite`和`full`两个等级已经并入`/caveman`。`/caveman status`显示当前模式。想选定新会话启动时用哪个模式，就把`{"defaultMode": "ultracave"}`写进`~/.config/caveman/config.json`。

---

## 有用的命令

| 命令 | 作用 |
| --- | --- |
| `/caveman [level]` | 压缩每一条回答，直到会话结束 |
| `/caveman-commit` | Conventional Commit格式的提交信息，标题不超过50个字符 |
| `/caveman-review` | 一行式PR评论：`L42: 🔴 null deref. Guard it.` |
| `/caveman-stats` | Claude Code本次会话的真实token用量 |
| `/caveman-compress <file>` | 用穴居人话重写一个记忆文件（比如`CLAUDE.md`），并保留备份。视文件而定，token减少23%到49%，**之后每次会话都有效** |
| `/caveman-help` | 一屏看完所有模式和命令 |
| `caveman-shrink` | 压缩MCP工具描述的MCP中间件（可选，安装时加上：`--with-mcp-shrink`，后面跟MCP服务器的命令） |
| `cavecrew-*` | 穴居人子智能体（调查员、建造者、审查员），让主上下文撑得更久 |

Claude Code还会在状态栏显示当前模式的徽标：`[CAVEMAN]`、`[ULTRACAVE]`或`[MEGACAVE]`。

---

## 穴居人模式能省多少token？

2026年5月README里的测量结果，是通过Claude API统计的真实token，共10个提示词：输出平均**减少65%**。

| 任务 | 普通 | Caveman | 节省 |
| --- | ---: | ---: | ---: |
| 解释一个React重新渲染的bug | 1180 | 159 | **87%** |
| 修复认证中间件（token过期） | 704 | 121 | **83%** |
| 配置PostgreSQL连接池 | 2347 | 380 | **84%** |
| `git rebase`对比`merge` | 702 | 292 | 58% |
| 重构callback → async/await | 387 | 301 | 22% |
| 微服务对比单体架构 | 446 | 310 | 30% |
| PR安全审查 | 678 | 398 | 41% |
| Docker多阶段构建 | 1042 | 290 | 72% |
| 调试PostgreSQL竞态条件 | 1200 | 232 | 81% |
| React Error Boundary | 3454 | 456 | **87%** |
| **平均** | **1214** | **294** | **65%** |

注意：这张表是拿Caveman跟没有任何特别指令的Claude比。而项目自己的评测工具当时就已经拿它跟“*Answer concisely*”（简洁回答）这条指令比了，这是个更难超越的基准，今天README用的也是这个。

> **2026年10月的情况**：旧标题里的“75%”，是[2026年5月的README](https://github.com/JuliusBrussee/caveman/blob/e843518438b2cfb404edf00db2d8e64c1d975e34/README.md){target="_blank" rel="noopener"}许下的承诺（“~75% of output tokens”），虽然它自己的测量当时就显示平均只有65%（上面那张表）。后来README在更新的模型上重新做了测量，基准也从没有指令的回答换成了“*Answer concisely*”指令。跟它相比，`/caveman`现在按中位数只多减少3%的输出token，`/ultracave`是35%。新模型已经懂得简洁了。项目现在主打的数字，是整个会话的输入token减少33.2%，靠的是项目自带的代理（[来源：Caveman README](https://github.com/JuliusBrussee/caveman#the-numbers){target="_blank" rel="noopener"}）。

一项独立测量的结论也差不多：JetBrains在Claude Code里跑了86个真实任务，测得输出token大约减少8.5%，对任务成功率和代码质量没有可察觉的影响（[InfoWorld，2026年7月](https://www.infoworld.com/article/4193775/talk-like-a-caveman-prompts-save-tokens-but-far-less-than-promised.html){target="_blank" rel="noopener"}）。

---

## 你需要知道的

穴居人的说话方式（那个skill）只影响**输出token**。推理token（*thinking*）原封不动，所以Claude想得跟以前一样多，只是说得少了。主要的好处是可读性和速度（阅读速度快大约3倍）。省钱是附带的，而且它也有成本，因为skill的规则大约占1160个输入token，如果你是按请求付费（GitHub Copilot），回答变短一分钱也省不了。

第4版的CLI走得更远，连智能体**读取**的内容也压缩（见下文）。它默认会发送使用统计：运行过的命令、token数量、一个安装ID、操作系统和你的IP地址，绝不会发送你的提示词或代码。想关掉它：`caveman telemetry off`或`DO_NOT_TRACK=1`（[README的隐私部分](https://github.com/JuliusBrussee/caveman#privacy){target="_blank" rel="noopener"}）。单独的skill什么都不发送，只有`/caveman-compress`例外，它会把要压缩的文件发给你的模型供应商。

会话开始时自动激活：Claude Code、Codex、Gemini CLI、Cursor、Copilot CLI、opencode和另外几个（内置）。Windsurf、Cline和VS Code里的Copilot：安装时加上`--with-init`，就能得到始终生效的规则文件。其他智能体要用`/caveman`逐次触发（没有hook的Codex用`$caveman`）。

---

## Caveman 4：一次安装，六块“石头”

Julius推崇一种理念：*智能体用更少的东西做更多的事。* 从4.0版起，一切都装进了一个工具，分成六块“石头”，装好CLI之后全部默认开启，每块都有自己的开关（[README](https://github.com/JuliusBrussee/caveman#six-rocks-one-install){target="_blank" rel="noopener"}）：

- **Say less**：穴居人的说话方式，也就是本文讲的这个
- **Read less**：日志、JSON、CSV和测试输出在模型读取之前先压缩，据项目方说，整个Claude Code会话的输入token减少33.2%
- **Auto**：为每个请求选择模型和推理强度；需要一个免费账户，而且你最近的请求会经过Caveman Cloud
- **Blocks**：智能体把自己写的脚本留下来重复使用，不再每次重写
- **Waste fixes**：找出你的token花在了哪里，并在你暂停的时候让提示词缓存保持温热
- **Browse**：网页取回来时已经压缩过

`caveman status`显示哪些是开启的，`caveman off browse`关掉其中一块石头。cavemem（智能体之间的共享记忆）和cavekit（由规格驱动的构建循环）在5月还是分开介绍的，现在已经冻结，后续开发转到了caveman仓库里。六石头。一次装。就这样。

---

## 结论

如果你每天都用Claude Code，又觉得它的回答没完没了，那就装上Caveman。安装只要一行命令、30秒，回答也确实变短，即使测出来的token节省并不多（按现在的README是3%，按JetBrains是8.5%）。解释依然正确，只是没有了花哨的修饰。但还是要读一读，因为不读就推送，正是[氛围编程的极限](/zh-cn/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)，而读懂它们，也属于[开发者身上AI取代不了的东西](/zh-cn/20261016-pourquoi-lia-ne-me-remplacera-pas)。想用手机操控这一切的话，有[Claude Code Remote Control](/zh-cn/20260531-claude-dispatch-smartphone-telecommande-claude-code)。

从3.0.0版起采用Apache-2.0许可证（之前是：skill用MIT，引擎用BSL）。*免费，像大草原上的大猛犸。*

链接：[github.com/JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)


*2026年10月8日更新：新的安装命令（Node.js 22.13+，固定版本号），等级精简为`/caveman`、`/ultracave`和`/megacave`，更新了命令和许可证（Apache-2.0），以及新的基准测试（标题里的“75%”是2026年5月的承诺，并非当前的测量结果），依据是项目的[README](https://github.com/JuliusBrussee/caveman)、[安装页](https://github.com/JuliusBrussee/caveman/blob/main/INSTALL.md)和[许可证说明文件](https://github.com/JuliusBrussee/caveman/blob/main/LICENSING.md)。*

*2026年11月8日更新：命令固定到4.1.0版，新的CLI（`npx @caveman-ai/cli@latest`）和它的六块“石头”，CLI的遥测，skill规则的成本，cavemem和cavekit已冻结，依据是项目的[README](https://github.com/JuliusBrussee/caveman){target="_blank" rel="noopener"}和[安装页](https://github.com/JuliusBrussee/caveman/blob/main/INSTALL.md){target="_blank" rel="noopener"}；补充了JetBrains的独立测量。更正：5月的那张表是拿Caveman跟没有任何指令的Claude比，并不是跟“Answer concisely”指令比。标题不再写百分比。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，废话更少，代码更多。乌嘎布嘎，账单小小。*
