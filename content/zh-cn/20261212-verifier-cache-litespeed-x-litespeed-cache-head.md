---
title: "检查LiteSpeed缓存：curl -I的陷阱"
createdAt: "2026-12-12T15:00:00Z"
image: "/images/articles/pexels-serveur-disques-1148820.webp"
description: "用x-litespeed-cache头检查LiteSpeed缓存：hit和miss是什么意思，为什么页面已经缓存了，curl -I却可能显示miss。"
searchIntent: "怎么检查WordPress网站的LiteSpeed缓存是否生效，怎么看x-litespeed-cache头，为什么HEAD请求（curl -I）会给出错误的miss？"
tags: ["教程", "系统管理", "wordpress", "开发", "linux"]
---

好吧，我是[阿比让的自由网页开发者](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}，我的WordPress网站跑在一台装了[CyberPanel和OpenLiteSpeed](/zh-cn/20260327-cpanel-cyberpanel-migration)的VPS上，用LiteSpeed Cache插件。为了检查缓存有没有生效，我对一个页面运行了 `curl -I`，得到的回答是 `miss`。我以为缓存没用，其实同一个页面用GET请求时，明明好好地从缓存里出来。

要检查LiteSpeed缓存，就看真正的GET请求返回的 `x-litespeed-cache` 头，连续两次，而且不要登录网站。

![服务器机架里的一排硬盘，绿灯亮着](/images/articles/pexels-serveur-disques-1148820.webp)

## x-litespeed-cache头说明什么

LiteSpeed Cache启用时，每个页面都会返回 `x-litespeed-cache` 头。[LiteSpeed文档](https://docs.litespeedtech.com/lscache/lscwp/installation/){target="_blank" rel="noopener"}列出了需要认识的几个值：

- **`miss`**：页面之前还没缓存，LiteSpeed刚把它存下来。第一次访问或者刚清空缓存时，这很正常。
- **`hit`**：页面来自缓存，PHP和数据库什么都没干。
- **`x-litespeed-cache-control: no-cache`**：因为某条排除规则，页面是故意不用缓存返回的。
- **完全没有这个头**：按文档的说法，缓存配置有问题。

如果网站走QUIC.cloud的CDN，要看的头叫 `x-qc-cache`，值同样是 `hit` 和 `miss`。

## curl -I的陷阱

`curl -I` 发送的是HEAD请求。按[MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/HEAD){target="_blank" rel="noopener"}的说法，HEAD请求索取的是服务器对GET请求会返回的头，不带页面内容。理论上，你看到的应该一样。

在我的服务器上，情况不是这样。用HEAD时，`curl -I` 每次都回答 `miss`，而浏览器用GET时得到的是 `hit`。LiteSpeed文档里完全没提HEAD请求，而在同样跑LiteSpeed的QUIC.cloud网站上，`curl -I` 确实会返回 `hit`。所以这取决于配置，也正因为这样，不能靠 `curl -I` 来检查缓存。

## 用GET检查LiteSpeed缓存

这条命令发送真正的GET请求，丢掉页面内容，只显示缓存相关的头：

```bash
curl -s -o /dev/null -D - https://example.com/ | grep -i x-litespeed
```

运行两次。第一次的回答可能是 `miss`，因为页面可能才刚被缓存。第二次应该是 `hit`。如果一直是 `miss`，说明缓存没有留住这个页面，就得去看插件的排除规则。

两点注意：

- **不要登录。** 按[插件文档](https://docs.litespeedtech.com/lscache/lscwp/cache/){target="_blank" rel="noopener"}的说法，已登录用户的页面会进入私有缓存，按IP地址和会话存储。`curl` 不会发送你的Cookie，但登录了WordPress后台的浏览器会。请在无痕窗口里测试。
- **测试对的地址。** 带不带 `www`，用 `http` 还是 `https`，对缓存来说不是同一个页面，而且重定向返回的是它自己的头。

## 不用终端

在浏览器里打开开发者工具，进入“网络”标签页，重新加载页面，点击第一行：`x-litespeed-cache` 头就在响应头里。这是LiteSpeed文档给出的方法，同样不要登录。

LiteSpeed还有一个在线工具，[check.lscache.io](https://check.lscache.io/){target="_blank" rel="noopener"}，它会告诉你页面有没有缓存，并显示各个头。

## 查缓存不再用curl -I

所以就这样吧，`curl -I` 用来看状态码或重定向还是很方便，但查LiteSpeed缓存，我不再用它了。我用GET检查，查两次，不登录，看 `x-litespeed-cache`。

_封面图片：[Pexels](https://www.pexels.com/photo/1148820/){target="_blank" rel="noopener"}。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
