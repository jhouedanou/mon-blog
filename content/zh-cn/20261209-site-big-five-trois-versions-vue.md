---
title: "Big Five网站的三个Vue版本"
createdAt: "2026-12-09T17:00:00Z"
image: "/images/articles/bigfive-v3-nuxt-content.webp"
description: "Big Five网站的三个版本：先是Nuxt 2和BootstrapVue，然后是Nuxt 3和JSON文件，最后是Nuxt Content。每一次都有Figma设计稿。"
searchIntent: "用Vue做的企业网站，怎么从Nuxt 2加BootstrapVue，迁移到Nuxt 3加JSON文件，再到Nuxt Content和Nuxt Studio？"
tags: ["开发", "nuxt", "氛围编程"]
---

好吧，Big Five的网站现在已经是第三版了，我在这家公司当过数字解决方案总监。三个版本都是用Vue做的，而且都还在线上，所以我可以一个接一个地给你看。

这三次，一切都是从一份Figma设计稿开始的。每个版本之间不同的，是网站怎么搭建，内容又放在哪里。

## v1，Vue 2和BootstrapVue

![Big Five网站的第1版，顶部是一个大幅项目轮播，上方是Big Five的标志](/images/articles/bigfive-v1-nuxt2-bootstrapvue.webp)

[第一版](https://big-five-abidjan.onrender.com/){target="_blank" rel="noopener"}跑在[Nuxt 2](https://v2.nuxt.com/){target="_blank" rel="noopener"}上，也就是Vue 2，搭配[BootstrapVue](https://bootstrap-vue.org/){target="_blank" rel="noopener"}，它把Bootstrap 4的组件带到了Vue 2里。一打开就是一个大幅的项目轮播，有法语和英语两种语言。内容放在JSON文件里，每个页面、每种语言一个文件，由第一版的Nuxt Content读取。

Vue 2从[2023年12月31日](https://v2.vuejs.org/eol/){target="_blank" rel="noopener"}起就不再维护了，而BootstrapVue是为Vue 2做的。

## v2，Vue 3和JSON文件

![Big Five网站的第2版，左边是菜单，紫色的画面介绍这家公司，右边是导航圆点](/images/articles/bigfive-v2-nuxt3-json.webp)

[第二版](https://bigfive-ip7v.onrender.com/){target="_blank" rel="noopener"}换到了Nuxt 3，也就是Vue 3，搭配[BootstrapVueNext](https://bootstrap-vue-next.github.io/bootstrap-vue-next/){target="_blank" rel="noopener"}，它为Bootstrap 5和Vue 3做同样的事。公司介绍的文案、案例、解决方案和联系方式都在JSON文件里，页面打开时直接加载。在电脑上，首页是一屏一屏浏览的，用鼠标滚轮或者键盘，靠的是[Swiper](https://swiperjs.com/){target="_blank" rel="noopener"}。

![第2版的解决方案页面，五列，每列有一张照片和一个圆形标志，分别是Big City、Big CRM、Big Formations、Big Dashboard和Big Activations](/images/articles/bigfive-v2-solutions.webp)

“解决方案”那一部分的动画是个挑战。

## v3，Nuxt Content和一点氛围编程

[第三版](https://www.bigfive.solutions/){target="_blank" rel="noopener"}就是今天bigfive.solutions上线的这一版，跑在Nuxt 4上，搭配[Nuxt Content](https://content.nuxt.com/){target="_blank" rel="noopener"}。没有数据库。文案放在Git仓库里的Markdown和YAML文件中，在[Nuxt Studio](https://nuxt.studio/){target="_blank" rel="noopener"}里编辑，它把每次修改作为一个提交保存到GitHub，然后Vercel会自动重新部署网站。这一版，我也做了一点氛围编程（vibe coding）。

三个版本现在都在[我的作品集](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}里。

## 我最喜欢的

所以就这样吧，在线上的是v3，但我最喜欢的是v2。

_截图：Big Five网站的三个版本，截于2026年12月9日。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
