---
title: "告别WordPress，改用Nuxt：该收拾屋子了"
image: "/images/articles/menage-image.webp"
createdAt: "2024-10-05"
id: 1
description: "告别WordPress，改用Nuxt：安全漏洞太多，插件纠纷不断，我又想用Markdown写作。这里介绍我在Vercel上的Nuxt Content新配置，以及接下来的计划。"
searchIntent: "为什么要放弃WordPress改用Nuxt：没有修补的安全漏洞、插件纠纷，还有用Markdown写博客的愿望？"
tags: ["开发", "科技"]
summary: "我为什么离开WordPress（安全漏洞、插件、臃肿），改用基于Nuxt 3和Nuxt Content的博客，以及当时还没做完的事：设计和Open Graph预览。"
---

我早就想找个好理由甩掉WordPress了，至少不再拿它当博客引擎。这次我真动手了：我要告别WordPress，改用Nuxt。多年来我一直是这个CMS的狂热拥护者，但我得承认，我用它越来越不自在。它简单，又很容易改，给了我无穷的可能，可有些事情实在没救：

- 漏洞实在太多了；
- 这个CMS的未来越来越取决于创始人的心情，他们会看自己跟作者的关系好不好，来[撤销一些必备插件的更新权限](https://wptavern.com/impact-of-wpengines-ban-on-acf-plugin){target="_blank" rel="noopener"}；
- 我再说一遍：有些安全漏洞被发现快一年了，还是没有修补。

## 用Nuxt Content的新配置

另外，用了一年VueJS和Nuxt之后，这些技术让我下定了决心。所以上周初，我决定从头来过，用了一套有点另类的配置：

1. 一个Feedburner上的RSS源，内容来自我的备用博客jhouedanou.blogspot.com；
2. 一个Nuxt 3前端；
3. 全部托管在Vercel上。

后来我意识到，这个项目实在太实验性，太像东拼西凑，我告诉自己可以做得更好。
所以新的配置是这样的：全部用Nuxt（和Nuxt Content）。这个博客的内容会从Markdown文件生成，整个网站托管在Vercel上。

有些文章我以后再迁移过来。

接下来的步骤是：

- 加上Open Graph，还有一个分享功能，比如ShareIt；
- 找一个API来生成文章配图：*DALL-E*要用的那种银行卡，在科特迪瓦根本办不到，而Pexels的API不知为什么总给我一些跟内容毫无关系的图片，比如拿半裸的女人来给[Djamo那篇文章](/zh-cn/20240905-djamo-adieu-frais-de-rejet-bonjour-transferts-faciles-et-solde-discret)配图。  
   *救星大概会是Unsplash*；
- 解决**设计**的问题：因为没错，houedanou.com从来没有加载得这么快过，但说实话，它很丑。

很快再见。

后来的故事：[新的纯文件博客，用Markdown，没有数据库](/zh-cn/20241021-pendaison-de-cremaillere)，[从Vercel搬到Cloudflare Pages](/zh-cn/20260402-vercel-cloudflare-pages-migration)，然后是[迁移之后我丢掉的SEO，以及我怎么把它找回来](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)。

---
*[Jean-Luc Houédanou](https://houedanou.com)，数字搬家工*
