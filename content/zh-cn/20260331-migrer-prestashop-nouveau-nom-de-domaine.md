---
title: "PrestaShop更换域名又不丢SEO排名"
image: "/images/articles/prestashop-migration-domaine.webp"
createdAt: "2026-03-31"
description: "PrestaShop更换域名又不丢SEO排名：数据库、SSL、缓存、301重定向和Search Console，一步一步来，全部在生产环境里试过。"
updatedAt: "2026-11-08T12:00:00Z"
searchIntent: "怎么给PrestaShop商店更换域名又不丢SEO排名：SSL、301重定向、缓存和Search Console？"
tags: ["教程", "开发"]
---

给PrestaShop商店换域名是个要小心的操作，有经验的开发者也不例外。数据库、缓存、SSL、SEO重定向，坑还真不少。下面是一份一步一步的指南，教你更换PrestaShop域名又不丢SEO排名，在生产环境里试过。

## 换域名之前要准备什么

动手之前，先准备好：

- 服务器的SSH权限（最起码要有phpMyAdmin + FTP）
- 一份完整备份：文件 + 数据库
- 新域名的DNS已经配置好（A记录和CNAME记录指向服务器）。如果走Cloudflare，就通过Cloudflare的域名服务器把域名交给它管，跟[我从Vercel迁移到Cloudflare Pages](/zh-cn/20260402-vercel-cloudflare-pages-migration)那篇文章里的方案A一样
- 一张准备好部署到新域名上的SSL证书

> **黄金法则**：永远不要在高峰时段做这件事。选一个流量低的时段。

## 第1步：更新数据库里的网址

这是整个迁移的主要步骤。PrestaShop把域名存在好几张表里。登录phpMyAdmin或MySQL命令行，执行：

```sql
-- Main shop URL table
UPDATE ps_shop_url 
SET domain = 'nouveau-domaine.com', 
    domain_ssl = 'nouveau-domaine.com' 
WHERE id_shop = 1;

-- Global configuration
UPDATE ps_configuration 
SET value = 'nouveau-domaine.com' 
WHERE name = 'PS_SHOP_DOMAIN';

UPDATE ps_configuration 
SET value = 'nouveau-domaine.com' 
WHERE name = 'PS_SHOP_DOMAIN_SSL';
```

⚠️ 如果你安装时改过`ps_`前缀，记得相应调整。

### 检查旧域名还有没有残留

旧域名有时候也会出现在配置的其他地方：

```sql
-- Find every occurrence
SELECT name, value FROM ps_configuration 
WHERE value LIKE '%ancien-domaine.com%';
```

需要更新的有：

- 这条查询找出来的所有其他键；
- 第三方模块的网址（支付、统计分析等）。

## 第2步：配置文件和`.htaccess`

好消息，域名不存在PrestaShop的配置文件里。在1.7和8.x版本里，`app/config/parameters.php`保存的是数据库账号密码、安全密钥和一些技术设置，没有域名（见[官方参数模板](https://github.com/PrestaShop/PrestaShop/blob/8.2.x/app/config/parameters.yml.dist)）。在1.6版本里，`config/settings.inc.php`起同样的作用。只有当数据库也要搬到新服务器，或者换了账号密码，你才需要动这些文件。

所以域名是在数据库里设置的（第1步），如果后台还进得去，也可以在后台设置：**Shop Parameters > Traffic & SEO**，商店网址那一块，“Shop domain”和“SSL domain”两个字段（[PrestaShop 8文档](https://docs.prestashop-project.org/v.8-documentation/user-guide/configuring-shop/shop-parameters/traffic/seo-and-urls)）。

要检查的文件是商店根目录下的`.htaccess`。在里面找旧域名，找到了就替换掉。

```bash
grep -n "ancien-domaine.com" .htaccess
```

## 第3步：SSL证书

如果你用Let's Encrypt，给新域名生成一张新证书：

```bash
# With Certbot (Apache)
sudo certbot --apache -d nouveau-domaine.com -d www.nouveau-domaine.com

# With Certbot (Nginx / OpenLiteSpeed)
sudo certbot certonly --webroot -w /var/www/nouveau-domaine -d nouveau-domaine.com
```

在CyberPanel上（[我为什么从cPanel换到CyberPanel](/zh-cn/20260327-cpanel-cyberpanel-migration)）更简单：**Websites > List Websites > SSL > Issue SSL**。

然后在PrestaShop后台启用SSL：
**Shop Parameters > General > Enable SSL**，还有**Enable SSL on all pages**。

## 第4步：清空缓存

PrestaShop的缓存非常霸道。不清掉，你就会一直原地打转。

```bash
# Delete the application cache
rm -rf var/cache/prod/* var/cache/dev/*
```

在LiteSpeed或OpenLiteSpeed上，别指望用`lswsctrl`清这个缓存，因为它只能启动、停止或重新加载服务器（[OpenLiteSpeed源代码](https://github.com/litespeedtech/openlitespeed/blob/master/dist/bin/lswsctrl){target="_blank" rel="noopener"}）。如果商店用了LiteSpeed Cache模块，就在PrestaShop后台清它的缓存（[LiteSpeed Cache for PrestaShop文档](https://docs.litespeedtech.com/lscache/lscps/){target="_blank" rel="noopener"}）。

你也可以走后台：**Advanced Parameters > Performance > Clear cache**。

## 第5步：做301重定向，别丢掉SEO排名

对SEO来说，这是最重要的一步。没有301重定向，你积累的排名会全部丢掉。这个博客就经历过，没有重定向的旧地址让我付出了什么代价，我写在[迁移后丢掉的SEO排名，我是怎么找回来的](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)里。

在旧域名上，把这个`.htaccess`放到根目录：

```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^(www\.)?ancien-domaine\.com$ [NC]
RewriteRule ^(.*)$ https://nouveau-domaine.com/$1 [R=301,L]
```

如果你用Nginx：

```nginx
server {
    server_name ancien-domaine.com www.ancien-domaine.com;
    return 301 https://nouveau-domaine.com$request_uri;
}
```

如果你用OpenLiteSpeed，就在vhost里或者通过CyberPanel加一条重写规则。

> **这些重定向至少保留一年**。谷歌处理域名变更需要时间，它建议重定向“尽可能长时间地保留，一般至少1年”（[Google Search Central](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes){target="_blank" rel="noopener"}）。

## 第6步：更新第三方服务

逐个检查：

- **Google Search Console**：把新域名添加为资源，等301重定向做好以后，用*Change of Address*（地址更改）工具；新旧两个资源都必须归你所有（[Search Console帮助](https://support.google.com/webmasters/answer/9370220?hl=en){target="_blank" rel="noopener"}）
- **Google Analytics / Matomo**：更新网站网址
- **Google Merchant Center**：如果你做Shopping广告
- **支付模块**：更新回调/webhook网址（PayPal、Stripe、CinetPay等）。不改的话，付款确认会悄无声息地失败
- **站点地图**：在后台或你的SEO模块里重新生成，然后到Search Console提交
- **社交网络和目录网站**：凡是出现旧域名的地方，都更新链接

## 第7步：迁移后的检查

在宣布迁移完成之前，确认以下几点：

- ✅ 首页能通过HTTPS正常打开
- ✅ 用新域名能进后台
- ✅ 下单流程从头到尾都能走通（加入购物车 → 付款 → 确认）
- ✅ 交易邮件里显示的是正确的域名
- ✅ 从旧域名过来的301重定向有效
- ✅ sitemap.xml能打开，里面的网址是对的
- ✅ 商品图片显示正常（CMS内容里没有写死指向旧域名的网址）

## 附加步骤：多店铺

如果你的PrestaShop配置成了多店铺模式，检查一下**Advanced Parameters > Multistore**，确认旧域名没有还挂在那里当活动店铺。这是个经典的坑，会造成重定向循环。

## “可是2026年了，谁还用PrestaShop？”

**比你想的多得多**。

在非洲法语区，PrestaShop依然是部署量非常大的方案，原因很务实，它是免费的开源电商CMS，每年35,000非洲法郎的随便哪个共享主机都能跑。你既不需要用美元付Shopify的订阅费，那笔付款可能因为一个地缘政治决定一夜之间就被卡住，也不需要一个可以单方面决定关掉整个地区账户的美国SaaS平台。

没错，我对这几年占领了网络的SaaS模式有怨气。不过扯远了……PrestaShop是**你的**服务器，**你的**数据库，**你的**文件。没人能切断你进自己商店的路。

在法国和欧洲，PrestaShop仍然支撑着[几万家商店](https://www.blogdumoderateur.com/woocommerce-shopify-prestashop-cms-e-commerce-francais/){target="_blank" rel="noopener"}，有中小企业、手工艺人，还有小众品牌，他们既没有预算，也不想搬到一个每卖一单都要抽成的平台上去。

所以是的，后台界面还是2010年代的样子，文档很容易让人迷路，有些模块我们宁愿它免费，而不是在市场里卖80欧元，还有那个模板系统，上手一点都不容易。

但是在2026年，数字主权已经成了每天都要面对的需求，手里有一个从头到尾都归你控制的电商工具，这个优势是很多现代方案给不了的。

PrestaShop很低调，但它还在用。

*2026年10月8日更新：第2步已更正。跟第一版说的相反，域名并不存在`parameters.php`或`settings.inc.php`里，第1步里提到的`PS_COOKIE_DOMAIN`键在PrestaShop里也不存在（[源代码](https://github.com/PrestaShop/PrestaShop)）。*

*2026年11月8日更正：第4步，在OpenLiteSpeed上，`lswsctrl`没有`purgeall`命令；正确的方法写在命令下面。第5步，重定向的保留时间现在按谷歌的建议，至少一年（原来写的是“至少6到12个月”），Search Console的地址更改工具也加上了出处。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，电商老兵，并以此为荣*
