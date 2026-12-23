---
title: "Cloudflare没有被黑，只是一些比特币玩家不高兴了"
createdAt: "2026-12-09T20:30:00Z"
image: "/images/articles/pexels-karolina-grabowska-5980888.webp"
description: "一个谁都找不到的工程师，五个凭空冒出来的“红色警报”，还有一次算到Cloudflare头上的苹果故障。被黑传闻从哪里来，我又为什么觉得烦。"
searchIntent: "Cloudflare在2026年12月被黑了吗？传闻从哪里来，是谁先说的，Cloudflare怎么说？"
tags: ["观点", "安全", "cloudflare", "加密货币"]
---

好吧，从昨晚开始，X上有一部分人坚信Cloudflare被黑了。这个博客就托管在Cloudflare上，我有好几个项目跑在Cloudflare Workers上，我的VPN用的是WARP，也就是Cloudflare的VPN，所以在慌之前，我先查了一下。

我没找到任何被黑的证据。我找到的是一大堆加密货币账号，自从上星期比特币下跌以后，就对Cloudflare的CEO怀恨在心。

![一枚金色比特币放在手机上，屏幕显示着红色的价格走势图](/images/articles/pexels-karolina-grabowska-5980888.webp)

## 事情从Matthew Prince的一条帖子开始

12月2日，NSA、CISA和白宫国家网络总监办公室发表了一份联合声明。借助AI得到的发现“影响到目前正在使用的部分密码技术的安全”，但是它们“并没有对这些密码技术构成直接而广泛的威胁”，[Gizmodo这样报道](https://gizmodo.com/cloudflare-ceo-sparks-massive-crypto-sell-off-with-encryption-warning-2000848670){target="_blank" rel="noopener"}。

当天晚上，Cloudflare的CEO Matthew Prince在X上写道：“别忽视这件事。别低估它。”有人问他哪些东西受影响，他回答：“就当所有用RSA或椭圆曲线密码学的东西都是。”又有人问RSA-2048是不是被破解了，他回复说“还有比这更糟的事”，然后删掉了这条回复。

比特币靠的就是椭圆曲线，第二天早上，它最多跌了14%，从59,300美元跌到大约50,900美元。同一天，Cloudflare宣布会在2027年之前把整个网络换成后量子加密，而不是等到2029年，它的股票[收盘上涨13.2%](https://unusualwhales.com/news/cloudflare-stock-jumps-post-quantum-encryption-warning-2026-12-03){target="_blank" rel="noopener"}。

到了12月8日，Prince又来了一次。在一条讲比特币和量子计算的帖子下面，他补了一句：“而且原来连量子计算机都用不着……”，[据IBTimes报道](https://www.ibtimes.co.uk/cloudflare-hack-rumours-bitcoin-cryptography-warnings-1837652){target="_blank" rel="noopener"}。

## 传闻怎么越滚越大

同一天，阿比让时间17点30分，也就是UTC时间，Calle，一位在X上叫@callebtc的加密货币开发者，写道他“听到可信的传闻”，说Cloudflare的系统里有“关乎存亡的漏洞”。他的帖子浏览量超过一百万，[据The Bay Area Brief报道](https://thebayareabrief.com/articles/cloudflare-matthew-prince-bitcoin-vagueposting-crypto-backlash-fake-breach-rumors-stock-dec-9-2026){target="_blank" rel="noopener"}。不到三个小时以后，MDBitcoin这个账号用全大写字母声称，Cloudflare“被AI攻破了”。

21点27分，Cameron Winklevoss宣布，他已经把Winklevoss Capital的网站搬到了AWS，Gemini（他和他兄弟创办的交易所，跟谷歌的AI没有关系）也会跟着搬。大约二十分钟以后，一个自称是“Cloudflare高级工程师”的账号发帖说，“过去24小时里有5个不同的内部红色警报”，[Cyber Kendra讲述了经过](https://www.cyberkendra.com/2026/12/cloudflare-hack-rumors-fact-check.html){target="_blank" rel="noopener"}。这条帖子的[浏览量超过80万](https://www.fool.com/investing/2026/12/09/bitcoin-vs-cloudflare-what-investors-need-to-know-about-the-feud/){target="_blank" rel="noopener"}，一个小时以后，同一个账号说自己只是“听到些小道消息，转述一下而已”，[据Android Authority报道](https://www.androidauthority.com/cloudflare-hacked-viral-claims-3744377/){target="_blank" rel="noopener"}。没有人能证实它的主人在Cloudflare工作，The Bay Area Brief引用的Decrypt说，整件事是“一场加密货币推特圈串通好的恶作剧”。

到了夜里，出问题的是苹果。从0点37分起，它的状态页面显示App Store、Apple Music和Apple TV有问题，X上的人就怪到Cloudflare头上。Calle甚至写道，“Cloudflare被攻破，把苹果也拖垮了”。苹果没有说明故障的原因，而Cloudflare那天晚上列出的唯一一起事故，是它某个网络服务的配置问题，0点07分就解决了，比苹果早半个小时。

更妙的是，币安创始人赵长鹏回复了其中一条红色警报的帖子，写了句“他们的CEO担心的是比特币……”，外加一个笑脸表情，然后发了一份Cloudflare替代品的名单。法国账号Cyberattaque.org今天下午[把这场狂热总结得很好](https://x.com/CyberattaqueOrg/status/2130700342258020506){target="_blank" rel="noopener"}。

## Cloudflare怎么说

Cloudflare只说了一句话。发言人告诉Investing.com，公司“运营正常”，状态页面上也没有任何安全事故，只有日常的小事故和计划内的维护。股票倒是在这个星期三华尔街开盘之前最多跌了5.7%，据The Motley Fool说，上午还跌着大约3%。

而且Cloudflare真出问题的时候，它会说出来。2025年11月18日，[它的网络瘫痪了好几个小时](https://blog.cloudflare.com/18-november-2025-outage/){target="_blank" rel="noopener"}，Cloudflare在自己的博客上发表了详细的说明。10月26日，它甚至自己公开了[Workers AI的一次数据泄露](https://blog.cloudflare.com/kv-cache-exposure-remediation/){target="_blank" rel="noopener"}，其中一个模型有155条回答包含了其他客户的数据。一家会把这种错误公布出来的公司，会去隐瞒一次互联网流量都被解密的黑客攻击，像Calle什么证据都没拿出来就声称的那样，我很难相信。

## 我为什么觉得烦

所以是的，我知道，Matthew Prince是自找的。先说“有人给我们通报过了，很严重，但我什么都不能告诉你们”，再删掉一条回复，六天以后又拿比特币说一句俏皮话，这让一切都含含糊糊，而当你管着这么大一家公司，含糊是会撼动市场的。一个早上亏掉14%，会不高兴，我理解。

但是Prince说的是加密方法的弱点，NSA也刚刚警告过这件事。加密货币账号们却凭空编出了一起Cloudflare的事故，还配上一个没人能查明身份的内部证人。

而且这个传闻影响的不只是炒币的人。如果Cloudflare真的被黑了，我就得更换我的API令牌和Workers里的密钥，检查每个项目的日志，通知我为之工作的人，还要琢磨我的VPN里都经过了些什么。Jen Zhu是X上另一个加密货币圈的声音，当她[写道](https://www.androidauthority.com/cloudflare-hacked-viral-claims-3744377/){target="_blank" rel="noopener"}“为了你自己的安全，赶紧把所有东西搬出Cloudflare”，总会有某个人，在某个地方，大半夜地把自己的网站搬走。

搬家是会留下痕迹的。今年春天，这个博客[从Vercel搬到Cloudflare](/zh-cn/20260402-vercel-cloudflare-pages-migration)，网址也变了，我花了五个月才发现[旧网址不再重定向了](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)。所以因为一个匿名账号的一句话，大半夜搬家会是什么样子，我宁愿不去想。

再说了，比特币玩家有句口号，“Don't trust, verify”，不要相信，要验证。昨天晚上，他们相信了一个他们谁都没法验证的账号。

## 我什么都不搬

所以就这样吧，我什么都不搬。博客留在Cloudflare，我的Workers也是，WARP继续开着。如果哪天Cloudflare真的被黑了，我会在它的博客上看到，有时间、有原因、有该怎么做。那些只是转述听来的话的“高级工程师”，我就留给比特币玩家吧。

_照片：[Karolina Grabowska (Kaboompics)](https://www.pexels.com/photo/close-up-of-a-bitcoin-coin-lying-on-a-screen-displaying-a-stock-market-chart-5980888/){target="_blank" rel="noopener"}，来自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
