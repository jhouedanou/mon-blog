---
title: "Cloudflare沒有被黑，只是一些比特幣玩家不高興了"
createdAt: "2026-12-09T20:30:00Z"
image: "/images/articles/pexels-karolina-grabowska-5980888.webp"
description: "一個誰都找不到的工程師，五個憑空冒出來的「紅色警報」，還有一次算到Cloudflare頭上的蘋果故障。被黑傳聞從哪裡來，我又為什麼覺得煩。"
searchIntent: "Cloudflare在2026年12月被黑了嗎？傳聞從哪裡來，是誰先說的，Cloudflare怎麼說？"
tags: ["觀點", "資安", "cloudflare", "加密貨幣"]
---

好吧，從昨晚開始，X上有一部分人堅信Cloudflare被黑了。這個部落格就託管在Cloudflare上，我有好幾個專案跑在Cloudflare Workers上，我的VPN用的是WARP，也就是Cloudflare的VPN，所以在慌之前，我先查了一下。

我沒找到任何被黑的證據。我找到的是一大堆加密貨幣帳號，自從上星期比特幣下跌以後，就對Cloudflare的CEO懷恨在心。

![一枚金色比特幣放在手機上，螢幕顯示著紅色的價格走勢圖](/images/articles/pexels-karolina-grabowska-5980888.webp)

## 事情從Matthew Prince的一條帖子開始

12月2日，NSA、CISA和白宮國家網路總監辦公室發表了一份聯合宣告。藉助AI得到的發現「影響到目前正在使用的部分密碼技術的安全」，但是它們「並沒有對這些密碼技術構成直接而廣泛的威脅」，[Gizmodo這樣報道](https://gizmodo.com/cloudflare-ceo-sparks-massive-crypto-sell-off-with-encryption-warning-2000848670){target="_blank" rel="noopener"}。

當天晚上，Cloudflare的CEO Matthew Prince在X上寫道：「別忽視這件事。別低估它。」有人問他哪些東西受影響，他回答：「就當所有用RSA或橢圓曲線密碼學的東西都是。」又有人問RSA-2048是不是被破解了，他回覆說「還有比這更糟的事」，然後刪掉了這條回覆。

比特幣靠的就是橢圓曲線，第二天早上，它最多跌了14%，從59,300美元跌到大約50,900美元。同一天，Cloudflare宣佈會在2027年之前把整個網路換成後量子加密，而不是等到2029年，它的股票[收盤上漲13.2%](https://unusualwhales.com/news/cloudflare-stock-jumps-post-quantum-encryption-warning-2026-12-03){target="_blank" rel="noopener"}。

到了12月8日，Prince又來了一次。在一條講比特幣和量子計算的帖子下面，他補了一句：「而且原來連量子電腦都用不著……」，[據IBTimes報道](https://www.ibtimes.co.uk/cloudflare-hack-rumours-bitcoin-cryptography-warnings-1837652){target="_blank" rel="noopener"}。

## 傳聞怎麼越滾越大

同一天，阿必尚時間17點30分，也就是UTC時間，Calle，一位在X上叫@callebtc的加密貨幣開發者，寫道他「聽到可信的傳聞」，說Cloudflare的系統裡有「關乎存亡的漏洞」。他的帖子瀏覽量超過一百萬，[據The Bay Area Brief報道](https://thebayareabrief.com/articles/cloudflare-matthew-prince-bitcoin-vagueposting-crypto-backlash-fake-breach-rumors-stock-dec-9-2026){target="_blank" rel="noopener"}。不到三個小時以後，MDBitcoin這個帳號用全大寫字母聲稱，Cloudflare「被AI攻破了」。

21點27分，Cameron Winklevoss宣佈，他已經把Winklevoss Capital的網站搬到了AWS，Gemini（他和他兄弟創辦的交易所，跟Google的AI沒有關係）也會跟著搬。大約二十分鐘以後，一個自稱是「Cloudflare高階工程師」的帳號發帖說，「過去24小時裡有5個不同的內部紅色警報」，[Cyber Kendra講述了經過](https://www.cyberkendra.com/2026/12/cloudflare-hack-rumors-fact-check.html){target="_blank" rel="noopener"}。這條帖子的[瀏覽量超過80萬](https://www.fool.com/investing/2026/12/09/bitcoin-vs-cloudflare-what-investors-need-to-know-about-the-feud/){target="_blank" rel="noopener"}，一個小時以後，同一個帳號說自己只是「聽到些小道訊息，轉述一下而已」，[據Android Authority報道](https://www.androidauthority.com/cloudflare-hacked-viral-claims-3744377/){target="_blank" rel="noopener"}。沒有人能證實它的主人在Cloudflare工作，The Bay Area Brief引用的Decrypt說，整件事是「一場加密貨幣推特圈串通好的惡作劇」。

到了夜裡，出問題的是蘋果。從0點37分起，它的狀態頁面顯示App Store、Apple Music和Apple TV有問題，X上的人就怪到Cloudflare頭上。Calle甚至寫道，「Cloudflare被攻破，把蘋果也拖垮了」。蘋果沒有說明故障的原因，而Cloudflare那天晚上列出的唯一一起事故，是它某個網路服務的配置問題，0點07分就解決了，比蘋果早半個小時。

更妙的是，幣安創始人趙長鵬回覆了其中一條紅色警報的帖子，寫了句「他們的CEO擔心的是比特幣……」，外加一個笑臉表情，然後發了一份Cloudflare替代品的名單。法國帳號Cyberattaque.org今天下午[把這場狂熱總結得很好](https://x.com/CyberattaqueOrg/status/2130700342258020506){target="_blank" rel="noopener"}。

## Cloudflare怎麼說

Cloudflare只說了一句話。發言人告訴Investing.com，公司「運營正常」，狀態頁面上也沒有任何安全事故，只有日常的小事故和計劃內的維護。股票倒是在這個星期三華爾街開盤之前最多跌了5.7%，據The Motley Fool說，上午還跌著大約3%。

而且Cloudflare真出問題的時候，它會說出來。2025年11月18日，[它的網路癱瘓了好幾個小時](https://blog.cloudflare.com/18-november-2025-outage/){target="_blank" rel="noopener"}，Cloudflare在自己的部落格上發表了詳細的說明。10月26日，它甚至自己公開了[Workers AI的一次資料洩露](https://blog.cloudflare.com/kv-cache-exposure-remediation/){target="_blank" rel="noopener"}，其中一個模型有155條回答包含了其他客戶的資料。一家會把這種錯誤公佈出來的公司，會去隱瞞一次網際網路流量都被解密的駭客攻擊，像Calle什麼證據都沒拿出來就聲稱的那樣，我很難相信。

## 我為什麼覺得煩

所以是的，我知道，Matthew Prince是自找的。先說「有人給我們通報過了，很嚴重，但我什麼都不能告訴你們」，再刪掉一條回覆，六天以後又拿比特幣說一句俏皮話，這讓一切都含含糊糊，而當你管著這麼大一家公司，含糊是會撼動市場的。一個早上虧掉14%，會不高興，我理解。

但是Prince說的是加密方法的弱點，NSA也剛剛警告過這件事。加密貨幣帳號們卻憑空編出了一起Cloudflare的事故，還配上一個沒人能查明身份的內部證人。

而且這個傳聞影響的不只是炒幣的人。如果Cloudflare真的被黑了，我就得更換我的API令牌和Workers裡的金鑰，檢查每個專案的日誌，通知我為之工作的人，還要琢磨我的VPN裡都經過了些什麼。Jen Zhu是X上另一個加密貨幣圈的聲音，當她[寫道](https://www.androidauthority.com/cloudflare-hacked-viral-claims-3744377/){target="_blank" rel="noopener"}「為了你自己的安全，趕緊把所有東西搬出Cloudflare」，總會有某個人，在某個地方，大半夜地把自己的網站搬走。

搬家是會留下痕跡的。今年春天，這個部落格[從Vercel搬到Cloudflare](/zh-cn/20260402-vercel-cloudflare-pages-migration)，網址也變了，我花了五個月才發現[舊網址不再重定向了](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)。所以因為一個匿名帳號的一句話，大半夜搬家會是什麼樣子，我寧願不去想。

再說了，比特幣玩家有句口號，「Don't trust, verify」，不要相信，要驗證。昨天晚上，他們相信了一個他們誰都沒法驗證的帳號。

## 我什麼都不搬

所以就這樣吧，我什麼都不搬。部落格留在Cloudflare，我的Workers也是，WARP繼續開著。如果哪天Cloudflare真的被黑了，我會在它的部落格上看到，有時間、有原因、有該怎麼做。那些只是轉述聽來的話的「高階工程師」，我就留給比特幣玩家吧。

_照片：[Karolina Grabowska (Kaboompics)](https://www.pexels.com/photo/close-up-of-a-bitcoin-coin-lying-on-a-screen-displaying-a-stock-market-chart-5980888/){target="_blank" rel="noopener"}，來自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
