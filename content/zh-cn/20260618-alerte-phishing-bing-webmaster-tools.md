---
title: "假冒Bing网站管理员工具的钓鱼页面排在谷歌最前面"
image: "/images/hazars.jpg"
createdAt: "2026-06-18"
updatedAt: "2026-10-08T12:00:00Z"
description: "谷歌的赞助结果里有假冒Bing Webmaster Tools的钓鱼页面，专偷网站管理员的微软和谷歌账号密码。教你怎么识破，中招了怎么办。"
searchIntent: "在交出谷歌或微软账号密码之前，怎么认出假的Bing Webmaster Tools页面？"
tags: []
---

平时在这个博客上，我爱开玩笑，但这次不开，因为有个假冒Bing Webmaster Tools的钓鱼页面就挂在谷歌最上面。

今天早上，我在谷歌上搜“bing webmaster tools”。为了客户的工作，这个词我经常搜。第一条结果是赞助链接，排在所有自然搜索结果上面，它不是微软的。

它是个钓鱼页面，而且做得很像。

## 假的Bing Webmaster Tools页面露出了什么马脚

网址是`camp.recettee.com`，跟微软和Bing一点关系都没有。可是这个页面一五一十地照抄了Bing Webmaster Tools的官方首页：微软Bing的标志，“想让你的网站获得更多用户吗？”的口号，免费SEO/GEO工具的承诺，还有“500美元广告赠金”的横幅。

接着就是陷阱，一个“请登录，选择方便你使用的账号”的窗口，有两个登录选项：

- 微软
- 谷歌

真正的Bing Webmaster Tools也可以用谷歌账号登录，从2018年就可以了（[Search Engine Journal](https://www.searchenginejournal.com/bing-webmaster-tools-now-social-login-option/236569/)）。所以光看这两个按钮，什么也证明不了，这也正是这个仿冒页面让人信以为真的地方。在这里，放两个按钮是为了多骗一些人。不管你点哪个，你的账号密码都交给了攻击者。

我本来很想放一段视频，但我以前的博客就是发了一段类似的视频以后，丢掉了搜索排名。你就将就看截图吧。

![假的Bing Webmaster Tools页面截图](/images/hazars.jpg)

## 为什么这种攻击特别危险

这次钓鱼瞄准的是做网站的专业人士：网站管理员、SEO顾问、替客户管理网站的公司。

在这一行，一个谷歌或微软账号控制着：

- Search Console和Bing Webmaster Tools，也就是你管理的每个网站的收录；
- Google Ads，连带着一个有效的付款方式；
- Analytics和Tag Manager；
- 很多时候，还有域名注册商、主机和对应邮箱的访问权限。

这些账号里只要有一个被攻破，就足以让一个网站从搜索结果里消失、流量被劫走、广告预算被花光，最坏的情况下，一家机构在网上的一切都会被人完全控制。对于管理好几个客户网站的专业人士来说，所有客户会同时暴露在危险里。

最让我担心的是，攻击者花钱买了Google Ads，排到了微软官网前面。*恶意广告*（malvertising）就是这么运作的：买下一个关键词，占住第一的位置，赌大多数人不看网址就点第一个链接。

## 怎么识破假冒Bing Webmaster Tools的钓鱼页面

- **每次都检查网址**。官方地址是`bing.com/webmasters`。如果域名既不是`microsoft.com`也不是`bing.com`，就关掉标签页。`camp.recettee.com`上从来没有过任何微软服务。
- **别相信登录按钮**。Bing Webmaster Tools支持微软、谷歌和Facebook账号，所以钓鱼页面可以显示一模一样的选项。只有地址栏里的域名靠得住。
- **永远不要从赞助结果登录**。凡是要输密码的服务（Search Console、Bing、你的银行、你的主机商），都自己手动输入网址，或者用你自己保存的书签。别理广告。邮件也一样：我拆解过一封[358.25美元的假Zoho续费邮件](/zh-cn/20260831-faux-mail-renouvellement-zoho-358-dollars)，用的是同样的套路。

## 已经输入了账号密码怎么办

如果你已经输入了账号密码，赶快行动：

- 马上修改你的微软和/或谷歌密码；
- 如果还没开双重验证（MFA），就把它打开。就算密码泄露了，它也能保护你；
- 撤销正在进行的登录会话，检查跟账号关联的应用；
- 检查Search Console、Bing Webmaster Tools和Google Ads，看看有没有你不认识的访问权限、网站或支出；
- 如果你管理的某个WordPress网站在你不知情的时候变了样，[查日志，找出黑客是从哪里进来的](/zh-cn/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)；
- 向谷歌举报这条广告，并把这个网站举报为钓鱼网站。

## 点之前

我们整天都在加固服务器、[给PHP漏洞打补丁](/zh-cn/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)、保护配置，可是某天早上，咖啡还没喝，在赞助结果上点一下，就足以让一切都完蛋。

检查一下你的标签页，提醒你的同事，养成先看网址再点的习惯。

*2026年10月8日更新：更正我的一个错误。真正的Bing Webmaster Tools确实可以用谷歌账号登录（[Search Engine Journal](https://www.searchenginejournal.com/bing-webmaster-tools-now-social-login-option/236569/)），所以这个按钮本身不是钓鱼的标志。唯一可靠的线索还是域名。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
