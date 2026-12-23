---
title: "迁移后丢掉的SEO排名，我是怎么找回来的"
createdAt: "2026-10-18T20:45:00Z"
image: "/images/articles/pexels-ketut-subiyanto-4246238.webp"
description: "从WordPress迁移到Nuxt以后，SEO排名丢了：网址换了四次，500错误，软404。我靠301重定向、www重定向和真正的404把它找了回来。"
searchIntent: "网站从WordPress迁移到Nuxt以后为什么会丢掉SEO排名？怎么找回来：301重定向、软404、robots.txt、站点地图、www？"
tags: ["开发", "教程", "seo", "nuxt", "cloudflare"]
---

这个博客在2024年10月换了引擎。当时我写过[我为什么离开WordPress改用Nuxt](/zh-cn/20241005-on-fait-un-peu-le-menage)，后来又写了[最后的成果，一个没有数据库、全是文件的博客](/zh-cn/20241021-pendaison-de-cremaillere)。我没写的，是迁移以后丢掉的SEO排名。其实我到今天才完全弄明白，靠的是一个提交一个提交地翻网站的Git历史，把网站还原成不同日期的样子。

主要的问题出在网址上，跟Nuxt的关系没那么大。同一篇文章的网址换了四次，将近两年时间里，旧网址哪儿也去不了。

## 迁移之前谷歌知道什么

在WordPress的时候，博客放在`www.houedanou.com`，网址的格式是`/year/month/title/`。比如：

```
https://www.houedanou.com/2022/09/cette-application-nest-pas-disponible-dans-votre-pays-la-solution/
```

谷歌收录的就是这些网址，其他网站的链接指向的也是它们。

而新网站一直放在`houedanou.com`，没有`www`。光这一点，就等于整个网站都换了地址。而且WordPress时期的文章，只有最后几篇搬到了新网站：现在线上最老的文章是2024年9月5日的。

## 一篇文章，四个网址

用Nuxt Content的时候，文件在`content/`文件夹里的位置就是页面的网址。所以换个方式整理文件，就等于换网址。我这么干了三次：

| 时期 | 网址格式 | 变了什么 |
|---|---|---|
| 2024年10月10日 → 18日 | `/2024/09/djamo-adieu-frais…` | 文件按年和月整理 |
| 2024年10月18日 → 12月20日 | `/fr/2024/09/djamo-adieu-frais…` | 加了语言文件夹 |
| 2024年12月20日 → 2026年3月26日 | `/fr/djamo-adieu-frais…` | 去掉了年和月的文件夹 |
| 2026年3月26日起 | `/fr/20240905-djamo-adieu-frais…` | 文件名开头加了日期，方便排序 |

英文版走的是同一条路，还多绕了一个弯：它在2025年3月被删掉，2026年9月又重新建了起来。

没有重定向的话，在谷歌眼里，每次改动都是一个新页面。它发现一个不认识的网址，旧的那个从索引里消失，指向旧网址的链接也就没用了。

## 访客打开旧网址会看到什么

答案要看是哪个时期，而且没有一个是对的。

**2024年10月到2026年3月：500错误**。网站由Vercel上的服务器渲染。碰到不认识的网址，文章页面会去找一篇不存在的文章，然后崩溃（`Cannot read properties of null (reading 'title')`）。我把网站还原成2025年12月的样子，随便打开一个旧网址都是500错误……`/robots.txt`也是，因为它根本不存在。

当`robots.txt`返回服务器错误时，[谷歌会停止抓取网站12小时](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt){target="_blank" rel="noopener"}，接下来30天使用这个文件最后一个已知的版本，再往后就当它不存在。长远来看不是什么灾难，但开头开得很糟，偏偏还是谷歌该来发现新网站的时候。

**2026年3月底到9月：一个“找不到文章”的页面，返回200代码**。网站[从Vercel搬到了Cloudflare](/zh-cn/20260402-vercel-cloudflare-pages-migration)。不认识的网址会显示一条错误信息，可服务器回答的是“200，一切正常”。谷歌把这叫作*软404*（soft 404）：页面说自己不存在，却当作存在的页面返回。偏偏在2026年3月26日，所有文章的网址刚刚全换了一遍。于是有五个月的时间，谷歌记住的每个网址都回答“找不到文章”，没有任何重定向。

**2026年9月：服务器错误**。支撑网站的Cloudflare Worker老是超出CPU时间限制，主要是因为有机器人在找敏感文件。连锁反应就是，真正的读者看到了522错误，连首页都是。这件事我写在[关于Cloudflare Workers的CPU限制和机器人的那篇文章](/zh-cn/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)里。

**至于`www`上的旧WordPress：522错误，一直到2026年10月18日**。`www.houedanou.com`没有重定向到`houedanou.com`。Cloudflare收到请求，却发现后面没有服务器。每个指向WordPress网站的旧链接，落到的都是这个错误。

## 其他缺失的信号

网址是问题的大头，但翻历史的时候，我还发现了一连串帮倒忙的小毛病：

- **2026年7月之前，文章没有`canonical`标签**。这个标签告诉谷歌，一个页面以哪个网址为准。
- **每篇文章三个主标题（H1）**，这是一开始的情况：网站标志、页面模板的标题，还有写在Markdown文件里的标题。最后几个重复的在2026年10月才消失。
- **分享预览是坏的**。2026年9月之前，分享图片用的是相对路径，指向一个WebP文件，而X和LinkedIn不显示这种格式。
- **一条提问的meta描述**。2026年7月到10月，搜索结果里显示的是`searchIntent`字段（文章回答的那个问题），而没有显示摘要。
- **每个页面都有一个临时重定向**。2026年4月到9月，Cloudflare用307把`/a-propos`重定向到`/a-propos/`，而canonical标签声明的却是末尾没有斜杠的版本。

## 我怎么把SEO排名找回来的

### 用301重定向每一个旧网址

这是最重要的一项修复，就跟[给PrestaShop商店换域名](/zh-cn/20260331-migrer-prestashop-nouveau-nom-de-domaine)的时候一样。头九个重定向是2026年9月1日做的。在[我9月22日那篇关于Cloudflare Workers的CPU限制的文章](/zh-cn/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)里，我写过所有旧网址都会重定向到对的文章。那是错的：还缺42个。

有了Git历史，就能把它们全找出来。每个时期，你都知道每个文件在`content/`里的位置，也就知道它的网址是什么。今天，有51个旧网址重定向到了对的文章：

```js
export const EXACT_REDIRECTS = {
  // FR, flat URLs (December 20, 2024 → March 26, 2026)
  '/fr/restons-zen': '/fr/20241022-restons-zen',
  '/fr/ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux':
    '/fr/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux',
  // FR, /fr/YYYY/MM/<slug> (October 18 → December 20, 2024)
  '/fr/2024/10/restons-zen': '/fr/20241022-restons-zen',
  // …
}
```

完整的列表在网站的仓库里：[redirects.js](https://github.com/jhouedanou/mon-blog/blob/master/redirects.js){target="_blank" rel="noopener"}。

有两个坑：

- **301代码必须明确写出来**。默认情况下，Nuxt（通过Nitro）用307代码重定向，意思是“临时”。如果是临时重定向，[谷歌会在结果里保留旧网址](https://developers.google.com/search/docs/crawling-indexing/301-redirects){target="_blank" rel="noopener"}。用301，它才会显示新的。
- **网址不一定等于文件名**。Nuxt Content会去掉重音符号，并全部转成小写：`chersCommerciaux.md`的网址是`/fr/cherscommerciaux`，`on-fait-un-peu-le-ménage.md`的网址是`/fr/on-fait-un-peu-le-menage`。重定向到文件名，就会得到404。

### 把`www`重定向到不带`www`的域名

从2026年10月18日起，`www.houedanou.com/<path>`用301重定向到`houedanou.com/<path>`，路径和参数都保留。这不是在网站代码里设置的，而是在Cloudflare控制台里（Rules，然后Redirect Rules）：

- 来源网址：`https://www.houedanou.com/*`
- 目标网址：`https://houedanou.com/${1}`
- 代码：301，勾选“Preserve query string”

现在，指向WordPress网站的旧链接会落到主域名上。如果文章有对应的版本，就会被重定向。如果没有，得到的是一个干净的404，而不再是522错误。

### 其余的一律返回真正的404

没有对应内容的网址，不应该重定向到首页：谷歌会把这当成*软404*。它应该返回404。从2026年9月23日起，网站完全提前生成，以普通文件的形式提供。不认识的网址会得到网站的404页面，带着真正的404代码。

### 准确的站点地图

现在站点地图里每篇文章只列一次，带着真实的发布或更新日期。今天我还从里面删掉了53个空的标签页：语言切换按钮会从`/en/tags/africa`跳到`/tags/africa`，那是个一篇文章都没有的页面，网站却照样生成，还告诉了谷歌。

### HTML标签，一个一个来

每个页面都有canonical标签，英文页面的语言声明正确，只有一个H1，每篇文章都有120到160个字符的描述，分享图片是1200 × 630像素的JPEG。没什么惊人的，但这些以前全都没有。

## 我没找回来的

- **WordPress时期的文章**。它们不在新网站上，所以那些网址没有地方可以重定向。要找回它们，我需要一份准确的网址列表：WordPress的导出文件，或者Search Console里的404页面。
- **一路上删掉的三篇文章**：《一个偷你密码的骗局》、《网络喷子都是小丑》和《我怎么用Nuxt 3做了我的网站》。它们的网址返回404，这就是正确的回答。

## 网站今天的状况

2026年10月18日，我给线上的网站做了一次审查。细节在仓库里：[排名审查](https://github.com/jhouedanou/mon-blog/blob/master/docs/audit-positionnement-2026-10-18.md){target="_blank" rel="noopener"}。得出的结果是这样的：

- **做得好的**。这次更新之前站点地图列出的344个网址，全部返回200。现在它列出293个：减去53个空标签页，加上这篇文章的法文版和英文版。每个页面都有canonical标签、唯一的H1（有一个例外，今天修好了）和描述。`robots.txt`存在，并且指向站点地图。
- **拖后腿的**。Lighthouse在模拟手机环境下，SEO给了92/100，无障碍100/100，但性能方面首页只有59/100，文章页58/100。最大的可见元素要5到7秒才显示出来。一部分延迟来自第三方脚本：Google Tag Manager和Infolinks广告会让浏览器卡住230到330毫秒。
- **我需要盯着的**。从10月13日起，如果访客的浏览器语言不是法语，网站会自动把他们带到英文版。谷歌的机器人不会被重定向，所以收录不受影响。但是谷歌[不建议用这种重定向](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites){target="_blank" rel="noopener"}，它更希望有一个简单的语言切换按钮。
- **我还没有的**。每个查询的真实排名，只能在Search Console里看到。搜索引擎会拦截自动查询，而且一个从美国搜索的工具，完全说明不了谷歌在法国或科特迪瓦的结果。下次汇报会用Search Console的数字：404页面、被排除的页面，还有被重定向的文章点击量怎么变化。

## 我记住了什么

用Nuxt Content，给文件改名就等于给页面搬家。整理、改名或者删除之前，先把重定向写好。要是忘了，Git历史里留着每一个旧网址的记录，所以几个月以后你还是可以把重定向补上。

过几个星期我再来汇报，带上Search Console的数字。如果曲线没有回升，你也会知道的。

---

*照片：[Ketut Subiyanto](https://www.pexels.com/photo/4246238/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，数字搬家工，包重定向*
