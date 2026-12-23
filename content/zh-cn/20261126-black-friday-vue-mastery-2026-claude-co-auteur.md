---
title: "Vue Mastery 2026黑色星期五：一年的Vue.js课程打三折"
createdAt: "2026-11-26T09:00:00Z"
image: "/images/articles/pexels-nemuel-6424590.webp"
description: "Vue Mastery的2026黑色星期五：一年的Vue.js课程优惠70%。我为什么用它，还有Claude怎么把自己变成了我的提交的共同作者。"
searchIntent: "Vue Mastery 2026黑色星期五的优惠是什么，订阅包含哪些内容，怎么去掉提交里Claude Code的Co-Authored-By那一行？"
tags: ["开发", "vue", "黑色星期五", "Claude Code", "人工智能"]
---

*2026年12月22日更新：vuemastery.com打不开了。我试过的每个页面都显示“Site Not Found”，也没找到任何官方解释。所以我不再推荐预付一年的钱，这篇文章里的Vue Mastery链接目前也都打不开。*

今天是黑色星期五，这么多优惠里，有一个跟我有关。Vue Mastery，我用来提高Vue.js水平的平台，正在做[一年订阅优惠70%](https://www.vuemastery.com/black-friday)的活动，按页面上按钮的说法，就是便宜210美元。

我写这个，是因为这个博客跑在Nuxt上，也就是跑在Vue上，还因为我不是氛围编程的人。后面我也会聊聊Claude，因为它没问过我的意见，就把自己变成了我的提交的共同作者。

## Vue Mastery 2026黑色星期五的优惠

优惠已经上线了，年度订阅便宜70%。页面上还有两个更贵的套餐，399美元和999美元，包含进阶课程，以及Nuxt和Pinia的认证。

不过，页面没写截止日期，所以如果你对这个优惠感兴趣，换了我可不会指望等到下个星期。

Vue Mastery还在[价格页面](https://www.vuemastery.com/pricing)上说，头14天之内可以申请退款，另外学生有折扣，发邮件申请就行。

## 订阅里有什么

页面上写着有21门课程、143场演讲和73小时视频，讲的是Vue 3、Composition API、组合式函数（composables）、Pinia、Vue Router、Nuxt、TypeScript、Vite和Vitest。其中两门课由Vue和Vite的创造者尤雨溪（Evan You）来讲，包括“Vue 3 Deep Dive with Evan You”，平台还说，一部分订阅费会给Vue.js项目。

如果你不想花钱，也有免费课程，比如“Intro to Vue 3”、“What is Pinia?”或者“What is a Composable?”，注册一个免费账户，还能下载Vue 3、Nuxt、Pinia和Vue Router的速查表。

## 为什么我宁愿学Vue

很长时间里，[我都不想要AI](/zh-cn/20261016-pourquoi-lia-ne-me-remplacera-pas)，因为我怕它替我把活干了，怕丢掉我花了好多年才学会的手艺。现在我用它，但我还是想看懂自己放到网上的代码。

自从我[离开WordPress](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)，这个博客就一直跑在Nuxt上，所以我去上课，而没有让AI替我把网站写出来。我已经说过我怎么看[氛围编程的局限](/zh-cn/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)，生成你读不懂的代码，在第一个严重的bug出现之前都没问题，到了那天，你就需要一个懂Vue的人。

亲手写过一条规则的人能把它讲清楚，而靠提示词得来的人，得去问别人自己的应用到底在干什么，这就是我继续学习的原因。

## 说唱也经历过同样的事

好吧，我要绕到嘻哈音乐去说几句，因为这部电影我已经看过了。说唱有过Treach的唇舌功夫，有过RZA和DJ Premier切的采样，有过Dr. Dre的混音、Timbaland的疯狂创意和Just Blaze的多面手本事，这些人有热情、有天赋，而且早在工具变得好用之前很久，就学会了自己的手艺。（对我来说，Treach始终是真正的史上最强，这一点我死都不改口。《Feel Me Flow》是首神曲。）

后来，[FL Studio](/zh-cn/20261026-lemon-studio-clone-fl-studio)、Auto-Tune和MIDI循环谁都能用了，随便一个人都能出歌，不用会写词，不用会切采样，也不用会混人声。于是我们迎来了Shawty Redd的复制品的复制品，还有一些Sexyy Red，总之就是一帮只为钱来的模仿者，待在什么都卖不出去的小圈子里，污染电波。

氛围编程是我这一行的同一个问题。有了Claude Code，随便一个人都能发布应用，连一个函数都不用会读，我们看到的是现有应用的复制品的复制品，做得很快，为的是钱，而且同样什么都卖不出去。

所以是的，我知道，FL Studio从来没有妨碍谁有才华，Claude也没有。但是工具代替不了手艺，说唱是这样，写代码也是这样。

## 我怎么用Claude

所以是的，我知道，我也用Claude。不过我的用法是在VS Code里用Opus，就做两件事。我把跑不起来的代码交给它，让它找bug，还让它自动做提交，连提交信息一起写好。

## Claude把自己变成了共同作者

让我意外的就在这里：在我的提交最下面，多了一行`Co-Authored-By`，写着模型的名字和地址`noreply@anthropic.com`，也就是说，在GitHub上，Claude出现在作者名单里，就排在我旁边。

我什么都没要求过。这是Claude Code的默认行为，[设置文档](https://code.claude.com/docs/en/settings)里有一个叫`attribution`的设置，可以修改或隐藏这一行。

## 把Claude从共同作者里去掉

想去掉这一行的话，打开`~/.claude/settings.json`文件，加上这个。

```json
{
  "attribution": {
    "commit": "",
    "pr": ""
  }
}
```

`commit`留空，就会去掉提交里的那一行，`pr`留空，就会去掉拉取请求里的“Generated with Claude Code”字样。旧的`includeCoAuthoredBy`设置还在，但文档已经把它标为弃用，而且已经做好的提交会保留共同作者，因为这个设置只对后面的提交生效。

至于我，这一行已经没那么困扰我了，因为我看得懂自己的代码。

## 两个我都留着

所以就这样吧，我留着Vue Mastery来学习，留着Claude来调试和做提交。如果你用Vue或Nuxt工作，想弄懂自己部署的是什么，[Vue Mastery的黑色星期五优惠](https://www.vuemastery.com/black-friday)正是入手的好时候，而且付钱之前，免费课程足够让你看看这种形式适不适合你。

至于那些说学开发没用的人，等着他们的是难过的明天。

_照片：[Nemuel Sereti](https://www.pexels.com/@nemuel/){target="_blank" rel="noopener"}，来自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)，自己提交的第一作者*
