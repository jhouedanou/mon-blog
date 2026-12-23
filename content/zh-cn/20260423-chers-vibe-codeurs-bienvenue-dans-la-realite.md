---
title: "氛围编程的局限：欢迎来到NBA"
image: "/images/articles/welcomeToTheNBA.webp"
createdAt: "2026-04-23"
description: "Claude Code上氛围编程（vibe coding）的局限：像Bronny James那样进了场，却没为这一行付出代价。还有Anthropic在2026年4月上演的连续剧。"
searchIntent: "不掌握开发这一行的基本功，氛围编程真的能让你做出软件吗？"
tags: ["开发", "人工智能", "Claude Code", "Anthropic", "氛围编程", "观点"]
---

氛围编程（vibe coding）的局限，不管是在Claude Code上还是别的地方，用一个篮球回合就能说清楚。

## “欢迎来到NBA”的时刻

2024年10月，20岁的Bronny James，篮球史上最伟大的球员之一的儿子，冲着Kevin Durant起跳扣篮。 
KD把他盖了。 
盖得很狠。 
解说员管这叫 *welcome to the league moment*，“孩子，欢迎来到NBA”，就是你发现真正的水平跟你想象的完全不是一回事的那一刻。

Bronny目前常规赛场均[2.9分、0.5个篮板和1.2次助攻](https://www.basketball-reference.com/players/j/jamesbr02.html){target="_blank" rel="noopener"}，打了42场。这是板凳末端球员的数据。这孩子有进步空间，这点没问题，他年轻，运动能力强，基因也在那里。但他能进湖人的名单，首先是因为LeBron James向球队施压，要跟自己的儿子一起打球。如果Bronny叫Bronny Smith（而不是James），他现在就在发展联盟的South Bay，没有人会谈论他。

如果天赋跟不上，如果他停止进步，如果他的姓氏还是唯一的理由，Bronny的职业生涯就会跟Smush Parker一样。Smush在2005到2007年是湖人的首发控卫，[生涯场均9分，5个赛季，6支球队](https://www.basketball-reference.com/players/p/parkesm01.html){target="_blank" rel="noopener"}，然后去了中国，再然后就被人遗忘了。这种球员，[据Smush自己说](https://www.nbcsports.com/nba/news/smush-parker-kobe-bryant-refused-to-talk-to-me-during-lakers-practices){target="_blank" rel="noopener"}，Kobe告诉过他，他“没有资格跟他说话”。

你应该看得出我想说什么了。

## 氛围程序员带着特权入场

有了氛围编程，靠着Claude Code、GPT或者Copilot，你带着特权进了这场“比赛”。你用大白话敲提示词来生成代码，得到一个看上去能用的结果，然后就部署了。 

你自我介绍说，你是开发者。

只不过，你的*welcome to the NBA moment*迟早会来。晚上11点服务器宕机的那天。安全审计查出大窟窿的那天。客户问你为什么200个用户的数据库有40 GB的那天。问题太具体、提示词解决不了、你只能不靠AI自己调试的那天。

或者是你把套餐里的额度全部用光的那天。

## 我用Claude Code做什么（以及不做什么）

我写代码十多年了。我一路学过来，靠的是Udemy、OpenClassrooms（那时候它还叫Site du Zéro）、Grafikart的PHP教程，还有没有Stack Overflow、对着段错误熬过的那些不眠之夜。我在每月3欧元的OVH共享主机上手动传过FTP。我把项目从jQuery迁移到Vue，从Vue 2迁移到Vue 3，从Nuxt 2迁移到Nuxt 3。我在星期天凌晨2点处理过合并冲突。 

**总之，氛围编程出现之前，我就学会写代码了。**

而今天，没错，我每天都用Claude Code。它让我一次就搞定了职业生涯里最复杂的Laravel项目，游戏化系统、SaaS平台、API集成，这些本来要花我两个星期。

我不做的事：

我不碰Skills，也不碰智能体。就像你正在读的这个博客，我先自己写代码（结构、逻辑、架构），然后让Claude Code来修正和优化。 

**AI校对我的代码，它不替我写代码。** 


打开终端之前，我就知道自己想要什么，我知道某个中间件为什么在那里，也知道某个Eloquent关联为什么是`hasMany`而不是`belongsToMany`。Claude Code让我干活更快，但不会代替我干活。

氛围程序员正好反过来。他们从一句提示词开始，拿到结果，既不看代码也不看质量，就推到生产环境，不知道自己部署了什么，也不明白它为什么能跑。 

等到它跑不起来的那天，因为那天总会来，他们就傻眼了。

## 氛围程序员是这一行的祸害

**氛围程序员是这一行的祸害。**

每个人都应该用AI。我怪他们的，是他们把*生成代码*和*会写代码*混为一谈。他们从来没遇到过[让他们哭出来的bug](/zh-cn/20260707-je-suis-encore-vivant)。他们从来没花过整个周末去弄明白，为什么一个`float`会毁掉整个布局。他们从来没跟客户解释过，为什么[把PrestaShop迁移到新域名](/zh-cn/20260331-migrer-prestashop-nouveau-nom-de-domaine)要一天，而不是三个小时。

他们什么都靠提示词，不看代码，不检查质量，也不明白生成出来的东西会带来什么后果。

这就好比Bronny James在一场对初中生的友谊赛里拿了30分，然后宣布自己比Kobe还强，可是场合很重要，对手的强弱和失败的经历也很重要。

## 与此同时，在Anthropic……

好像这些还不够似的，做Claude Code的Anthropic也接二连三地出洋相。给没跟上的人简单回顾一下2026年4月：

**源代码泄露。** 


3月31日，Anthropic因为npm包里落下的一个source map文件，意外公开了Claude Code的全部源代码，也就是[51.2万行TypeScript、1,906个文件](https://venturebeat.com/security/claude-code-512000-line-source-leak-attack-paths-audit-security-leaders){target="_blank" rel="noopener"}。几个小时之内，代码就被镜像到了GitHub上，被复刻了几万次。 

**先是降智，然后是Opus 4.7的惨败。** 

Opus 4.6被悄悄降级了好几个星期，回答变短，不好好听指令，连正当的请求也拒绝。AMD的一位高级总监[写道](https://github.com/anthropics/claude-code/issues/42796){target="_blank" rel="noopener"}：“Claude已经退步到了不能再信任它做复杂工程的地步”。4月16日发布的Opus 4.7本来是要补救的，结果让事情更糟：一个让消耗最多增加35%的[新分词器](https://www.anthropic.com/news/claude-opus-4-7){target="_blank" rel="noopener"}，一堆API的bug，还有推理得更少的“自适应推理”。Pro订阅用户问3个问题就到上限了。

**把Claude Code从Pro套餐里拿掉。**

4月21日，Anthropic没有发任何公告，就在定价页面上把Claude Code从每月20美元的套餐里拿掉了。原来打勾的地方变成了一道横线。 
文档也被悄悄改了。社区有了反应之后，增长负责人说这是“[对2%新注册用户的测试](https://www.theregister.com/2026/04/22/anthropic_removes_claude_code_pro/){target="_blank" rel="noopener"}”，只不过公开页面是对所有人都改了。

不用说，竞争对手OpenAI那边马上就开起了玩笑。

**还有下架Opus 4.5。** 在Reddit上，Opus 4.5粉丝的帖子越来越多（*“sad”*、*“heartbroken”*）。很多人认为它是最可靠的模型，它却就这么随随便便被下架了。

靠氛围编程写出来的源代码泄露了，性能缩水，定价不透明，沟通一塌糊涂，对一家自称“负责任的AI实验室”的公司来说，这一下可够呛。

## 有门槛是件好事

好了。 
我说出来了。其实我觉得，这一行有门槛是件好事。

我不愿意活在一个随便什么人花一天写出个应用就自称开发者的世界里。就像我不愿意相信，Bronny James因为父亲是LeBron就配得上他在NBA的位置。

进步的空间是有的，Bronny有，氛围程序员也有。Bronny可以下苦功，改进投篮（尤其是三分球，这孩子弹跳很好，但跳投难看得要命），练好防守，成为一个像样的NBA球员。氛围程序员可以学好基本功，弄懂AI生成的东西，成为真正的开发者。

但如果他们满足于靠一个不是自己挣来的优势待在那里（一个靠LeBron的名字，另一些靠Claude Code的提示词），从来不下必要的功夫去理解这场比赛，那么他们的职业生涯就会像Smush Parker那样收场，没有人会记得他们的名字。

## 那我们这些老家伙呢？

[有经验的开发者会越来越值钱](/zh-cn/20261016-pourquoi-lia-ne-me-remplacera-pas)。当人人都能生成代码，价值就转移到了另一些人身上，他们能**分清好代码和看上去好的代码**，能设计出规模上去了也撑得住的系统，能在AI产生幻觉的时候调试，能做出提示词里没有的技术决定。

而对像我这样的开发者来说，人在阿比让，付的是美元，赚的是非洲法郎，如果Anthropic把Claude Code从20美元涨到100美元，那就是从每月12,000非洲法郎涨到60,000非洲法郎。很多非洲开发者没办法说服自己花这笔钱。

## 写给氛围程序员和Anthropic

周末玩玩的氛围程序员们，你们的*welcome to the NBA moment*就要来了，做好准备吧。

至于Anthropic，振作一点。我们选你们，是因为你们本该是这个行业里负责任的大人，结果你们在星期二下午5点偷偷改定价页面。

---
*[Jean-Luc Houédanou](https://houedanou.com)。对了……Smush Parker和J Cole单挑，谁会赢？*
