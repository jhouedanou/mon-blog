---
title: "在阿比让做自由职业，要预先想好的四个现实"
createdAt: "2026-12-09T19:00:00Z"
image: "/images/articles/pexels-abidjan-tour-16940721.webp"
description: "在阿比让做自由网页开发者：停电断网、付款没个准、WhatsApp，还有让你在人人都氛围编程（vibe coding）的时候脱颖而出的skill。"
searchIntent: "在阿比让做自由网页开发者，要预先考虑哪些问题，怎样保护自己？"
tags: ["非洲", "开发", "氛围编程", "观点"]
---

好吧，我是[阿比让的自由网页开发者](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}，如果你想在这里入行，有四个现实要预先想好。

![阴天下的一座阿比让高楼，前面是棕榈树和一栋矮楼的屋顶](/images/articles/pexels-abidjan-tour-16940721.webp)

## 电力公司和网络都跟你过不去

[CIE](https://www.cie.ci/){target="_blank" rel="noopener"}是科特迪瓦的电力公司，它跟你过不去，你的网络运营商也一样。电会停，网会断，客户照样等着你交付。你得预先做好准备，设备上要准备，给客户的工期里也要留出来。

## 付款没个准

付款没个准。留好你的邮件，因为它们能证明对方提过什么要求、双方谈妥了什么，而且要收到钱才交付。

## 避开WhatsApp，划清界限

你要避开WhatsApp，划清界限。这是我从一个客户身上学到的，就叫他Marc吧，他想重做公司网站的首页。

一切都在WhatsApp上进行。我跟他解释，最好的办法是先出一份设计稿，双方都以它为准来工作。

几个星期后，我把新的设计稿发给他。他的回答是：有些东西要改，而且全部要在十天后完成。我请他把要改的东西列个清单，好让我告诉他这个日期现不现实。

没有回复。

三个星期后，要求又来了，一次一条。我再次向他要清单，得到的是一个含糊的回答。

到头来，一个首页做了好几个月，牵扯了好几个人，来来回回无数次，却始终没有一份要改什么的清单。在WhatsApp上，要求都是一条条短消息发过来的，晚上11点有，早上8点也有，而哪些东西已经确认过，没有任何记录。

## 人人都在氛围编程

人人都在氛围编程（vibe coding）。你的竞争对手出活很快，但不一定做得好。所以你得跟他们不一样。要么用老办法写代码：那就靠你的创意拉开差距。要么聪明地用AI，配上下面这些skill，装到Claude Code里。skill就是一个装着说明的文件夹，智能体在开工前会先读它，这样它就会按某种方式写代码或写文字。

所有命令都带`-a claude-code -y`。`-a`选项用来选择智能体，`-y`跳过确认。

```bash
npx skills add pbakaus/impeccable --skill impeccable -a claude-code -y
npx skills add miqdadbadjuber/anti-slop -a claude-code -y
npx skills add aislon/uizze-mcp --skill uizze-ui-research -a claude-code -y
npx skills add emilkowalski/skills --skill emil-design-eng -a claude-code -y
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a claude-code -y
npx skills add adewale/anti-slop-writing -a claude-code -y
npx skills add blader/humanizer -a claude-code -y
npx skills add hardikpandya/stop-slop --skill stop-slop -a claude-code -y
```

- [Impeccable](https://github.com/pbakaus/impeccable){target="_blank" rel="noopener"}，作者Paul Bakaus，去掉界面里的AI味，改进已有的东西，并用`critique`和`audit`命令检查结果。
- [anti-slop](https://github.com/miqdadbadjuber/anti-slop){target="_blank" rel="noopener"}会安装好几个skill，包括`antislop`、`antislop-ui`和`antislop-copywriting`，还有针对移动端布局、无障碍和代码的版本。
- [uizze-ui-research](https://www.skills.sh/aislon/uizze-mcp/uizze-ui-research){target="_blank" rel="noopener"}让智能体在动手之前先去查真实的界面案例。手动模式免费；完整的Uizze服务要付费，还需要账户。
- [emil-design-eng](https://github.com/emilkowalski/skills){target="_blank" rel="noopener"}，作者Emil Kowalski，主要讲动画，也有一些设计建议。
- [web-design-guidelines](https://github.com/vercel-labs/agent-skills){target="_blank" rel="noopener"}，出自Vercel，用100多条关于无障碍、性能和易用性的规则检查你的界面代码。
- [anti-slop-writing](https://github.com/adewale/anti-slop-writing){target="_blank" rel="noopener"}、[humanizer](https://github.com/blader/humanizer){target="_blank" rel="noopener"}和[stop-slop](https://github.com/hardikpandya/stop-slop){target="_blank" rel="noopener"}负责文字，让它读起来不像AI的回答。

所以就这样吧，如果你在找一个阿比让的自由网页开发者，而且这些事他都已经经历过，[我的作品集在这里](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}。

_封面照片：[Pexels](https://www.pexels.com/photo/16940721/){target="_blank" rel="noopener"}。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
