---
title: "从Vercel搬到Cloudflare Pages：告别账单"
image: "/images/articles/cloudflarevercel.webp"
createdAt: "2026-04-02"
description: "我是怎么把一个Nuxt网站从Vercel迁移到Cloudflare Pages的：带宽不限量，账单为零，还有我不得不闯过的四个部署错误。"
updatedAt: "2026-11-08T12:00:00Z"
searchIntent: "怎么把Nuxt项目从Vercel迁移到Cloudflare Pages，好降低托管成本？"
tags: ["教程", "开发", "非洲"]
---

你把自己的业余小项目放到Vercel上，一切都好……直到第一张账单出现。

我也经历过，所以在这里讲讲，我是怎么把这个Nuxt博客从Vercel迁移到Cloudflare Pages，一直把托管账单降到0非洲法郎的。

> **警告**：本文含有大量不合理的错误信息、挫败感，以及至少一个拒绝工作的网页表单。心脏不好的人慎入。

只不过，在我[被迫从cPanel搬到CyberPanel](/zh-cn/20260327-cpanel-cyberpanel-migration)，又没法支付许可证费用以后（谢谢唐纳德大叔🫡……呃，不对，这事跟他没关系：是GIM-UEMOA跟Visa/Mastercard在较劲），我对自己说：**既然要选工具，那最好是免费的，也最好是好用的。**

就这样我发现，要用上很棒的托管，其实不一定要花钱。

---

## Vercel的问题（以及我为什么必须搬）

Vercel用起来非常舒服。

- 从GitHub部署，点三下就行
- 免费HTTPS
- 全球CDN
- 免费的Edge Functions

但免费额度是**每月100 GB带宽**。一旦超过（或者快到了），价格就涨得很快。在免费的Hobby方案上，超出某个限额，通常要等30天才能再用这项资源；要想马上继续用，就得升到Pro，每个成员每月20美元（[Vercel Hobby方案](https://vercel.com/docs/plans/hobby){target="_blank" rel="noopener"}）。

我要托管好几个个人项目（包括这个博客，[2024年从WordPress换到了Nuxt](/zh-cn/20241005-on-fait-un-peu-le-menage)，还有其他一些数字实验），账单就越积越多。

Vercel不差，但它更适合拿到融资的初创公司，对想保持独立的非洲开发者来说就没那么合适了。

---

## 为什么选Cloudflare Pages？

好吧，首先，Cloudflare并不完美，但就我做的事情来说，它是我找到的性价比最高的免费选择。

原因如下：

### 1. **不限量的带宽**

用Vercel：每月100 GB（免费），再往上就贵了。
用Cloudflare Pages：**不限量**。

如果你的博客突然火了（乐观的情况），你一分钱都不用多付。

### 2. **完整的SSR**（免费的Edge Functions）

跟GitHub Pages（只支持静态）不一样，Cloudflare Pages免费支持**edge functions**。

实际上，我可以提供动态内容、API调用和服务端渲染，而且不用额外花钱。

我的Nuxt 3 SSR在上面跑得很顺，没出过问题。

### 3. **非常快的CDN**

Cloudflare拥有全世界[最大的数据中心网络之一](https://www.cloudflare.com/network/){target="_blank" rel="noopener"}。你的网站由离用户最近的Cloudflare服务器提供。

**我们本地用户的延迟更低**。

### 4. **每天100,000次请求（免费）**

我的博客刚刚迁移完，在Cloudflare Pages上的第一天用了**每天100,000次额度里的492次**，所以余量大得很。

Vercel限制带宽，Cloudflare限制请求数，但每天有100,000次，你的网站得爆红才会碰到这个上限。

### 5. **简单得离谱的配置**

- 每月3,000分钟构建时间（免费，部署了好几次才用掉27分钟，余量很大）。这是[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/){target="_blank" rel="noopener"}的额度；Pages类型的项目按构建次数算，每月500次（[Cloudflare Pages的限制](https://developers.cloudflare.com/pages/platform/limits/){target="_blank" rel="noopener"}）
- 直接连接GitHub
- 每次push自动部署
- SSL证书自动续期
- 每天200,000个可观测性事件（日志、追踪）

几乎简单得过头了，至少理论上是这样，所以在庆祝之前，先看看下面的“坑”那一节。😬

### 6. **自定义域名的价格**

Cloudflare指向自定义域名不收任何费用。你保留自己的域名注册商（Namecheap、GoDaddy，随便哪家），Cloudflare提供DNS。

免费的。

---

## 我是怎么从Vercel迁移到Cloudflare Pages的（你也可以）

### 第1步：修改Nitro预设

在`nuxt.config.js`（或`nuxt.config.ts`）里：

```js
export default defineNuxtConfig({
  nitro: {
    preset: 'cloudflare-pages'
  }
})
```

Nuxt配置里只需要改这一处。

### 第2步：创建`wrangler.toml`文件

放在项目的根目录。**注意**：配置取决于你的项目在Cloudflare上是怎么创建的。

**如果你的项目是Pages项目**（通过Cloudflare Pages创建）：

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
pages_build_output_dir = "./dist"
```

**如果你的项目是Workers项目**（或者控制台强迫你用`npx wrangler deploy`）：

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
main = "dist/_worker.js/index.js"

[assets]
directory = "./dist"
```

怎么知道是哪一种？试试在控制台里修改部署命令。如果改不了，那就是Workers项目，用第二种配置。

### 第3步：连接你的GitHub仓库

1. 打开[Cloudflare Pages](https://pages.cloudflare.com)
2. “Create a project” → “Connect to Git”
3. 选择你的GitHub仓库
4. 构建命令：`yarn run build`（或`npm run build`）
5. 部署命令：`npx wrangler deploy`（如果是Workers项目，由Cloudflare强制规定）
6. 构建输出目录：通过`wrangler.toml`自动检查

**注意**：Cloudflare控制台里的“Build configuration”表单有时候会闹脾气。我想改部署命令的时候，碰到过`An internal error prevented the form from submitting`这样的错误。如果你也碰到，别硬来，改你的`wrangler.toml`就好。

### 第4步：指向你的域名

在你的DNS注册商那里（我用的是GoDaddy）：

**方案A**（推荐）：使用Cloudflare的域名服务器：
- 把域名服务器换成Cloudflare的
- 剩下的由Cloudflare处理

**方案B**：只用CNAME：
- 添加一条CNAME：`www` → `your-project.pages.dev`
- Cloudflare会给你准确的地址

你可以把DNS留在GoDaddy，只加一条CNAME，也可以全部搬到Cloudflare（同样免费）。

不过要注意，方案B只适用于Pages项目的子域名，比如`www`。根域名（`example.com`）需要用Cloudflare的域名服务器（[Pages自定义域名](https://developers.cloudflare.com/pages/configuration/custom-domains/){target="_blank" rel="noopener"}），而Workers项目的自定义域名需要一个已激活的Cloudflare区域（[Workers自定义域名](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/){target="_blank" rel="noopener"}）。这两种情况都选方案A。

---

## 坑（因为坑总是有的）

### 1. **环境变量**

确保你所有的环境变量都在Cloudflare Pages控制台里配置好了。我差点就把API密钥明晃晃地晾在外面…… 😅

### 2. **重定向和重写**

Cloudflare用的是`_redirects`或`_headers`，不用`vercel.json`。改起来很容易，但你得知道有这回事。

`_redirects`的例子：

```
/old-page /new-page 301
/api/* https://api.example.com/:splat 200
```

顺便把你的旧地址都做上301重定向。在这个博客上，我过了好几个月才做，代价是什么，我写在了[关于迁移后丢掉SEO的那篇文章](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)里。

### 3. **`wrangler.toml`**

这一个让我花了好几个小时，在难懂的错误信息和有bug的Cloudflare控制台之间团团转。

**第一个错误**：我的`wrangler.toml`里有一段`[site]`配置，写着`bucket = "./dist"`，是旧的Workers Sites方式留下来的。所以Wrangler去找一个根本不存在的`workers-site/index.js`文件：

```
✘ [ERROR] The entry-point file at "workers-site/index.js" was not found.
```

**第二个错误**：我把它换成了`pages_build_output_dir = "./dist"`，这对Cloudflare **Pages**来说是正确的配置。只不过，我在控制台里的部署命令是`npx wrangler deploy`，这是给**Workers**用的命令，不是给Pages用的，结果就是：

```
▲ [WARNING] It seems that you have run `wrangler deploy` on a Pages project,
  `wrangler pages deploy` should be used instead.

✘ [ERROR] Missing entry-point to Worker script or to assets directory
```

**第三个错误**：我想在Cloudflare控制台里把部署命令改成`npx wrangler pages deploy dist/`。但表单一直退回来：

```
An internal error prevented the form from submitting. Please try again.
Invalid request body
```

就连不带参数的`npx wrangler pages deploy`也报同样的错，除了`npx wrangler deploy`，表单什么都不接受，真让人憋屈。

**最终的解决办法**：既然控制台非要我用`npx wrangler deploy`，那我就改`wrangler.toml`，让**这条命令**能跑通。也就是说，把它配置成一个提供静态资源的Workers项目：

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
main = "dist/_worker.js/index.js"

[assets]
directory = "./dist"
```

- `main`指向Nuxt自动生成在`dist/_worker.js/index.js`里的SSR worker
- `[assets]`告诉Wrangler从`./dist`提供静态文件

我以为结束了，可是没有。

**第四个错误**：构建通过了，Wrangler读到了配置，开始扫描`dist/`文件夹里的515个文件……然后慌了，因为它在里面发现了`_worker.js/`文件夹。它拒绝把它作为公开资源上传（也有道理，因为那是私有的服务端代码）：

```
✘ [ERROR] Uploading a Pages _worker.js directory as an asset.
  This could expose your private server-side code to the public Internet.
```

解决办法是在`dist/`里创建一个`.assetsignore`文件，内容是`_worker.js`。只不过`dist/`每次构建都会重新生成，所以得自动创建。我改了`package.json`里的构建脚本：

```json
"build": "nuxt build && echo _worker.js > dist/.assetsignore"
```

四个部署错误，最后靠一个`echo`收场。

在Cloudflare那边，“Pages”和“Workers”项目的界线很模糊。如果你的项目是在Workers那边创建的，控制台就会强迫你用`wrangler deploy`。相应地改好你的`wrangler.toml`，别忘了`.assetsignore`，最重要的是，**别跟控制台的表单较劲**，因为赢的会是它。

### 4. **预渲染时的404错误**

构建的时候，你会在日志里看到`[404] Document not found!`。别慌。

如果你在Nuxt Content里用了`documentDriven: true`，这是正常的。爬虫会给每条路由都找一个markdown文档，包括`/manifest.json`和`/robots.txt`，而它们显然不是文章。

在你的Nitro配置里加上`failOnError: false`，这些错误就不会卡住构建了：

```js
nitro: {
  preset: 'cloudflare-pages',
  prerender: {
    crawlLinks: true,
    failOnError: false,
    routes: ['/sitemap.xml', '/feed.xml', '/robots.txt', '/'],
  },
},
```

### 5. **悄无声息的构建失败**

有时候Cloudflare构建你的网站，一个错误都没有……但结果是坏的。一定要看构建日志。

### 6. **GitHub的授权**

确保Cloudflare对你的仓库有正确的权限。如果你的构建被限速，问题往往就出在这里。

---

## 从Vercel搬到Cloudflare Pages，我得到了什么

| 指标 | Vercel | Cloudflare |
|----------|--------|-----------|
| 费用 | 0美元（每月100 GB） | 0美元（不限量） |
| SSR | ✅ | ✅ |
| 速度 | ⚡⚡⚡ | ⚡⚡⚡⚡ |
| 带宽 | 每月100 GB | 不限量 |
| 包含的请求数 | 每月100万次 | 每天100,000次（第1天用了492次） |
| 每月构建分钟数 | 6,000 | 3,000（2天用了27分钟） |
| Edge functions | 有一些免费的 | 包含（每天100,000次请求） |
| 配置难易度 | ⭐⭐⭐ | ⭐（经过4个错误和一个`echo`） |
| 技术支持 | 好 | 优秀 |

我得到的是零财务压力，性能一样好，甚至更好。

---

## 其他免费的Vercel替代品呢？

为了讲得完整：

- **GitHub Pages**：免费，但只支持静态（没有SSR）。适合作品集或者简单的博客。
- **Netlify**：很扎实，完整的SSR，免费方案有300个积分（带宽按积分扣）。是Cloudflare的一个不错的替代品。
- **Render**：免费，但服务闲置以后会“睡着”。不太适合博客。

但跟这三个比，Cloudflare Pages每次都赢。

---

## 我意识到它跑起来了的那一刻

2026年4月2日我的那个下午，按顺序：

1. ❌ 找不到`workers-site/index.js`（过时的Workers Sites配置）
2. ❌ `Missing entry-point`（Pages和Workers冲突）
3. ❌ Cloudflare控制台拒绝保存（`An internal error prevented the form from submitting`）
4. ❌ `_worker.js`被当成公开资源上传（服务端代码暴露在互联网上）
5. ✅ 一句`echo _worker.js > dist/.assetsignore`，全都好了

如果有Cloudflare的人在读这篇文章：**你们的构建配置表单是坏的**。而且Pages和Workers的区别一点都不清楚。

但一旦配置好了，说实话，你得到的是这样：

TTFB：约120 ms\
页面渲染：瞬间\
账单：0非洲法郎

自从从cPanel搬到CyberPanel，我学到了一件事：**免费的开源工具能把活干好，哪怕有时候配置起来很折磨人。**

Cloudflare Pages是一项很出色的服务，要让它跑起来很折腾，但一旦跑起来，你不会后悔。

对一个要应付货币兑换、银行手续费和随机支付失败的非洲开发者来说，**一个能用的免费工具是无价之宝**，哪怕让它跑起来要赔上你几根头发（对我来说没什么大不了，反正剩下的也不多了）。

*2026年10月8日更新：第1步的例子已经更正；Nitro的配置键是`preset`（单数，一个普通字符串），跟第4个坑里的例子一样（[Nitro文档](https://nitro.build/deploy/providers/cloudflare)）。表格里的“Edge functions”一行现在写的是免费方案的上限，每天100,000次请求（[Cloudflare Workers定价](https://developers.cloudflare.com/workers/platform/pricing/)）。Netlify改成了按积分计费：免费方案给300个积分，每GB带宽消耗20个（[Netlify定价](https://www.netlify.com/pricing/)）。最后，Nitro文档现在建议新的部署用Cloudflare Workers，不再首推Pages，而这个博客已经完全不用Worker了：它以静态文件的形式提供（[原因在这里](/zh-cn/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)）。*

*更正，2026年11月8日：“谢谢唐纳德大叔”这句话不公平。银行卡付款受阻，是因为GIM-UEMOA的第31号决定，它给Visa和Mastercard下了最后通牒，要求在2026年3月31日之前合规（[Financial Afrik](https://www.financialafrik.com/2026/01/29/uemoa-les-cartes-visa-et-mastercard-ont-90-jours-pour-se-conformer/){target="_blank" rel="noopener"}）。在表格里，Vercel其实公布了免费方案的请求额度：每月100万次（[Hobby方案](https://vercel.com/docs/plans/hobby){target="_blank" rel="noopener"}），不是“未公布”。同一天补充的内容：超出Vercel免费方案会怎么样，Workers和Pages构建额度的区别，以及CNAME方案的限制。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，一直在找不会砸碎存钱罐的工具*
