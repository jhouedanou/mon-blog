---
title: "Cloudflare Workers的CPU超限？都怪机器人"
createdAt: "2026-09-22T19:30:00Z"
image: "/images/articles/worker-cpu-depassements-septembre-2026.webp"
description: "Cloudflare Workers的CPU上限一天撞上百次：扫描器在找一个早就不在了的WordPress。诊断过程，用WAF规则挡住机器人，最后干脆不用Worker。"
updatedAt: "2026-10-18T20:45:00Z"
searchIntent: "为什么Cloudflare Workers上的网站会超出免费方案的10 ms CPU上限，怎么找出造成这个问题的机器人和扫描器，又怎么用WAF规则挡住它们，而不用升级到付费方案？"
tags: ["开发", "教程", "安全", "cloudflare", "nuxt"]
---

> **更新，9月23日。** 这篇文章发出去以后，我干脆把Worker去掉了：网站现在以普通文件的形式提供，CPU的问题也跟着没了。下面讲的是第一次修复的经过，也就是我9月22日做的那些。后续在文章最后。

> **更正，10月18日。** 下面那段说，每个旧网址都会重定向到对应的文章。这是错的：只有九个做到了。另外42个从10月18日起才有重定向；具体怎么做的，我写在[WordPress → Nuxt迁移：我丢了SEO，又是怎么找回来的](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)里。

这个博客在WordPress上跑了很久。后来它[搬到了Nuxt](/zh-cn/20241005-on-fait-un-peu-le-menage)，又搬到了[Cloudflare](/zh-cn/20260402-vercel-cloudflare-pages-migration)，而这段时间里，几百个旧地址一直留在谷歌的索引里、别的网站的链接里，还有几位忠实读者的书签里。最近几周，我终于做了清理：每个旧网址都重定向到对应的文章，而所有属于WordPress那套机制的东西都返回410，这个响应是告诉谷歌“这个页面没了，别再来要了”（后来它变成了404，文章最后会讲）。

流量回来了，跟着一起来的还有机器人，它们把我的网站推过了Cloudflare Workers的CPU上限。

## Cloudflare发来的CPU超限邮件

一天早上，我的收件箱里出现了这个：

```
Your Workers hit the free tier CPU time limit at least 100+ times in the past 24 hours
Upgrade to increase limit
```

当时这个网站由一个Cloudflare Worker提供，也就是一个在他们数据中心里运行的小程序。免费方案给它每个请求10毫秒的处理器时间。超过了，Cloudflare就会杀掉正在运行的程序，给访客返回一个错误。也就是说，一天有上百次，有人打开的是一个坏掉的页面。

我几乎所有的页面都是在部署时提前生成好的，以普通文件的形式提供，根本不会唤醒Worker。所以它本来只该在少数几种情况下运行：RSS订阅、站点地图，以及对应不到任何文件的地址。

就是最后这一点，给了我线索。

## 分析数据说了什么

我查询了Cloudflare的分析API，看之前24小时的数据。Worker经历了这些：

| 请求的结果 | 次数 |
|---|---|
| 正常响应 | 668 |
| 因CPU超限被杀掉 | 1,201 |
| 访客在响应之前就离开了 | 61 |

到达Worker的请求里，有百分之六十二最后被杀掉了。文章开头的图表按天显示了9月15日以来同样的情况：橙色的就是被切断的部分。

接着，我看了看被请求的都是哪些地址。我以为会是文章网址打错字。结果，失败的请求里最常见的是这些：

```
/.git/HEAD
/_nuxt/../.env
/ml/.env
/api/v1/keys
/wp-login.php
/blog/wp-login.php
/.env.production.bak
/privatekey.key
/dashboard%2F.env
/public_html/.env
/joomla/.env
/mysql/.env
/postgres/.env
/express/.env
/postmark/.env
/phpinfo.php
/.aws/credentials
/google-credentials.json
```

这些文件在这个网站上从来没有存在过。这些请求来自扫描器，它们在碰到的每个域名上，都去试一遍匆忙的开发者有时候会乱丢的文件清单：带密码的配置文件、Git仓库、云服务的访问密钥。当然，还有[WordPress的登录页](/zh-cn/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)，因为WordPress支撑着[将近四成的网站](https://w3techs.com/technologies/details/cm-wordpress){target="_blank" rel="noopener"}，试一试总不吃亏。

这些访客自称用的浏览器也值得一看：

```
(empty)                                       421 requests
nginx-ssl early hints                         408
Mozilla/5.0 (compatible; MSIE 10.0; ...)      263
More Firefox 1.0 user agents strings -->>     222
```

Internet Explorer 10已经死了十年了。而“More Firefox 1.0 user agents strings -->>”根本不是浏览器，它是一个列出浏览器标识的网页上，某个链接的文字。有人把整个页面都复制进了自己的工具，连标题一起，于是这个工具就顶着这个名字扫描整个网络。

从地理上看，美国、德国、新加坡和中国远远排在法国和科特迪瓦前面，尽管我的读者绝大多数都住在后面这两个国家。

## 为什么代价这么大

一个找不到的文件，本来应该几乎不花什么成本。只不过我的网站是用Nuxt做的，当一个地址对应不到任何文章时，Nuxt就按照吩咐做事，渲染出错误页面，一个漂亮的页面，带着网站的布局、翻译，还有推荐给迷路读者的三篇最新文章。为了得出这三条推荐，它会加载完整的文章列表。

这一切，就为了一个在找`/postgres/.env`、而且永远不会读回复的机器人。

渲染这个页面有741 KB，光它自己就把10毫秒的预算冲破了。所以扫描器每试探一次，就唤醒一次Worker，Worker开始渲染错误页面，渲染到一半就被杀掉。更糟的是，当Worker不停地超限时，Cloudflare最后连正常的请求也会杀掉。我在分析数据里发现首页有522个错误，也就是说，有读者因为机器人在找一个早就不在了的WordPress而受了牵连。

## 我改了什么

### 在Worker里快速回应

第一件事，就是别再为一个根本不会看的家伙渲染页面。旧的WordPress地址先是得到一个手写的410，445字节，不经过Nuxt。扫描器的试探得到的是一个更干巴巴的404。9月22日时它是这个样子（现在出现的是网站自己的404页面）：

```
$ curl -si https://houedanou.com/.env | head -4
HTTP/2 404
content-type: text/plain; charset=utf-8
cache-control: public, max-age=3600
x-robots-tag: noindex

404 Not Found
```

十四个字节，再加一个缓存头，这样下一次同样的试探就由Cloudflare自己回应了。识别用的模式只需要几条正则表达式：以点开头的路径段（`.env`、`.git`、`.aws`），脚本或备份的扩展名（`.php`、`.bak`、`.key`、`.sql`），不存在的静态文件（要是存在，早就直接提供了，不会唤醒Worker），还有别的CMS的目录结构。

Nuxt的错误页面连同它的推荐，留给了打错文章网址的真人。我只是不再让它加载文章的完整正文，因为只显示三个标题根本用不着。

顺便，同一次调查还查出了另一处浪费：文章列表为了显示标题和日期，会加载全部48篇文章的全文。至于阅读时间，每次显示都要把全部文字走一遍重新计算。现在它在部署时算一次，跟文章存在一起。

### 用Cloudflare的WAF规则挡住机器人

回应得快当然好，但最好的办法还是根本不让这些请求到达网站。即使是免费方案，Cloudflare也允许你创建五条在上游生效的防火墙规则。在那里被挡住的请求不会唤醒Worker，所以也不花任何代价。顺便说一句，这些规则现在还在用。

我创建了三条：

1. **扫描器的路径**：任何以点开头的路径段（`/.well-known/`除外），`.php`、`.env`、`.bak`、`.key`、`.sql`这类扩展名，以及任何包含`wp-`、`xmlrpc`、`phpinfo`、`phpmyadmin`的地址。经过Cloudflare验证的机器人是例外，首先就是Googlebot，这样它们在旧地址上还能一直收到错误响应，最后就会忘掉这些地址。
2. **假浏览器**：空标识、“nginx-ssl early hints”、“MSIE”，还有我们的老朋友“More Firefox 1.0 user agents strings”。
3. **数据采集者**：SEO工具的机器人（Ahrefs、DotBot、Semrush），它们爬取网站，好把报告卖给别人，还有AI公司的采集器（CCBot、GPTBot、ClaudeBot、Bytespider、Amazonbot）。Cloudflare还提供一个“Block AI bots”开关，覆盖后面这一类，而且会替我保持更新。

免费方案的规则语言不支持正则表达式，所以得把`contains`和`ends_with`条件一条条叠起来。三条完整的规则放在网站的仓库里，可以直接粘贴：[docs/cloudflare-waf.md](https://github.com/jhouedanou/mon-blog/blob/master/docs/cloudflare-waf.md)。

### 在robots.txt里提醒有礼貌的机器人

最后，`robots.txt`现在明确禁止访问`/wp-admin/`、`/wp-login.php`等地址。这对扫描器没有任何影响，它们不读这个文件，但能让守规矩的机器人不用每个月都回来看看WordPress是不是又出现了。

## 接下来呢？

在免费方案上，预算是按毫秒算的，不是按欧元算的，在怪自己的代码之前，最好先看看是谁在消耗这个预算，而在我这里，就是那些扫描器。

重定向确实把从旧地址来的访客带回来了。它也让扫描器知道这个域名有回应，鼓励了它们继续试。回头看，解决办法比上面写的这些都简单，因为一个所有页面都提前生成好的博客，根本不需要一个程序来提供页面。下面的更新讲的就是这个。

过几天我会再看看计数器。如果图表里的橙色没有降到零，你会听我说起的🙂

## 更新，9月23日：Worker整个不要了

第二天，Cloudflare又给我发了同一封邮件。没错，它统计的是最近24小时，所以有一部分超限发生在修改之前。但我又做了几个测试，发现了两个没堵上的洞。像`/api/_content/query/abc.json`这样的地址，把`abc`换成什么都行，还是会唤醒Worker，它的回应是把博客的全部内容都发出去，也就是1.2 MB的JSON，远远超过10毫秒能干的活。而文章网址里的一个错字，还是会触发错误页面的完整渲染。

我没有再加一条例外，而是问自己，既然每个页面都已经提前生成好了，这个Worker到底有什么用，答案是没多大用。现在网站以一组静态文件的形式发布，后面没有任何程序。Cloudflare自己提供页面、处理旧地址的重定向、返回404页面，而这些工作在免费方案上没有CPU上限。

代价是，旧的WordPress地址现在返回404，不再是410。对谷歌来说差别很小，反正它都会忘掉，只是慢一点。防火墙规则保留着，它们还是能让网站不用给那些拿了页面也没用的机器人提供页面。

---

*图表：2026年9月15日至22日mon-blog这个Worker的调用次数，数据来自Cloudflare的分析API。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
