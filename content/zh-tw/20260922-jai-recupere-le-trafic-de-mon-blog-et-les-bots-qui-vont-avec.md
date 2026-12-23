---
title: "Cloudflare Workers的CPU超限？都怪機器人"
createdAt: "2026-09-22T19:30:00Z"
image: "/images/articles/worker-cpu-depassements-septembre-2026.webp"
description: "Cloudflare Workers的CPU上限一天撞上百次：掃描器在找一個早就不在了的WordPress。診斷過程，用WAF規則擋住機器人，最後乾脆不用Worker。"
updatedAt: "2026-10-18T20:45:00Z"
searchIntent: "為什麼Cloudflare Workers上的網站會超出免費方案的10 ms CPU上限，怎麼找出造成這個問題的機器人和掃描器，又怎麼用WAF規則擋住它們，而不用升級到付費方案？"
tags: ["開發", "教學", "資安", "cloudflare", "nuxt"]
---

> **更新，9月23日。** 這篇文章發出去以後，我乾脆把Worker去掉了：網站現在以普通檔案的形式提供，CPU的問題也跟著沒了。下面講的是第一次修復的經過，也就是我9月22日做的那些。後續在文章最後。

> **更正，10月18日。** 下面那段說，每個舊網址都會重定向到對應的文章。這是錯的：只有九個做到了。另外42個從10月18日起才有重定向；具體怎麼做的，我寫在[WordPress → Nuxt遷移：我丟了SEO，又是怎麼找回來的](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)裡。

這個部落格在WordPress上跑了很久。後來它[搬到了Nuxt](/zh-cn/20241005-on-fait-un-peu-le-menage)，又搬到了[Cloudflare](/zh-cn/20260402-vercel-cloudflare-pages-migration)，而這段時間裡，幾百個舊地址一直留在Google的索引裡、別的網站的連結裡，還有幾位忠實讀者的書籤裡。最近幾週，我終於做了清理：每個舊網址都重定向到對應的文章，而所有屬於WordPress那套機制的東西都返回410，這個響應是告訴Google「這個頁面沒了，別再來要了」（後來它變成了404，文章最後會講）。

流量回來了，跟著一起來的還有機器人，它們把我的網站推過了Cloudflare Workers的CPU上限。

## Cloudflare發來的CPU超限郵件

一天早上，我的收件箱裡出現了這個：

```
Your Workers hit the free tier CPU time limit at least 100+ times in the past 24 hours
Upgrade to increase limit
```

當時這個網站由一個Cloudflare Worker提供，也就是一個在他們資料中心裡執行的小程式。免費方案給它每個請求10毫秒的處理器時間。超過了，Cloudflare就會殺掉正在執行的程式，給訪客返回一個錯誤。也就是說，一天有上百次，有人開啟的是一個壞掉的頁面。

我幾乎所有的頁面都是在部署時提前生成好的，以普通檔案的形式提供，根本不會喚醒Worker。所以它本來只該在少數幾種情況下執行：RSS訂閱、站點地圖，以及對應不到任何檔案的地址。

就是最後這一點，給了我線索。

## 分析資料說了什麼

我查詢了Cloudflare的分析API，看之前24小時的資料。Worker經歷了這些：

| 請求的結果 | 次數 |
|---|---|
| 正常響應 | 668 |
| 因CPU超限被殺掉 | 1,201 |
| 訪客在響應之前就離開了 | 61 |

到達Worker的請求裡，有百分之六十二最後被殺掉了。文章開頭的圖表按天顯示了9月15日以來同樣的情況：橙色的就是被切斷的部分。

接著，我看了看被請求的都是哪些地址。我以為會是文章網址打錯字。結果，失敗的請求裡最常見的是這些：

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

這些檔案在這個網站上從來沒有存在過。這些請求來自掃描器，它們在碰到的每個域名上，都去試一遍匆忙的開發者有時候會亂丟的檔案清單：帶密碼的配置檔案、Git倉庫、雲服務的訪問金鑰。當然，還有[WordPress的登入頁](/zh-cn/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)，因為WordPress支撐著[將近四成的網站](https://w3techs.com/technologies/details/cm-wordpress){target="_blank" rel="noopener"}，試一試總不吃虧。

這些訪客自稱用的瀏覽器也值得一看：

```
(empty)                                       421 requests
nginx-ssl early hints                         408
Mozilla/5.0 (compatible; MSIE 10.0; ...)      263
More Firefox 1.0 user agents strings -->>     222
```

Internet Explorer 10已經死了十年了。而「More Firefox 1.0 user agents strings -->>」根本不是瀏覽器，它是一個列出瀏覽器標識的網頁上，某個連結的文字。有人把整個頁面都複製進了自己的工具，連標題一起，於是這個工具就頂著這個名字掃描整個網路。

從地理上看，美國、德國、新加坡和中國遠遠排在法國和象牙海岸前面，儘管我的讀者絕大多數都住在後面這兩個國家。

## 為什麼代價這麼大

一個找不到的檔案，本來應該幾乎不花什麼成本。只不過我的網站是用Nuxt做的，當一個地址對應不到任何文章時，Nuxt就按照吩咐做事，渲染出錯誤頁面，一個漂亮的頁面，帶著網站的佈局、翻譯，還有推薦給迷路讀者的三篇最新文章。為了得出這三條推薦，它會載入完整的文章列表。

這一切，就為了一個在找`/postgres/.env`、而且永遠不會讀回覆的機器人。

渲染這個頁面有741 KB，光它自己就把10毫秒的預算衝破了。所以掃描器每試探一次，就喚醒一次Worker，Worker開始渲染錯誤頁面，渲染到一半就被殺掉。更糟的是，當Worker不停地超限時，Cloudflare最後連正常的請求也會殺掉。我在分析資料裡發現首頁有522個錯誤，也就是說，有讀者因為機器人在找一個早就不在了的WordPress而受了牽連。

## 我改了什麼

### 在Worker裡快速回應

第一件事，就是別再為一個根本不會看的傢伙渲染頁面。舊的WordPress地址先是得到一個手寫的410，445位元組，不經過Nuxt。掃描器的試探得到的是一個更乾巴巴的404。9月22日時它是這個樣子（現在出現的是網站自己的404頁面）：

```
$ curl -si https://houedanou.com/.env | head -4
HTTP/2 404
content-type: text/plain; charset=utf-8
cache-control: public, max-age=3600
x-robots-tag: noindex

404 Not Found
```

十四個位元組，再加一個快取頭，這樣下一次同樣的試探就由Cloudflare自己回應了。識別用的模式只需要幾條正規表示式：以點開頭的路徑段（`.env`、`.git`、`.aws`），指令碼或備份的副檔名（`.php`、`.bak`、`.key`、`.sql`），不存在的靜態檔案（要是存在，早就直接提供了，不會喚醒Worker），還有別的CMS的目錄結構。

Nuxt的錯誤頁面連同它的推薦，留給了打錯文章網址的真人。我只是不再讓它載入文章的完整正文，因為只顯示三個標題根本用不著。

順便，同一次調查還查出了另一處浪費：文章列表為了顯示標題和日期，會載入全部48篇文章的全文。至於閱讀時間，每次顯示都要把全部文字走一遍重新計算。現在它在部署時算一次，跟文章存在一起。

### 用Cloudflare的WAF規則擋住機器人

回應得快當然好，但最好的辦法還是根本不讓這些請求到達網站。即使是免費方案，Cloudflare也允許你建立五條在上游生效的防火牆規則。在那裡被擋住的請求不會喚醒Worker，所以也不花任何代價。順便說一句，這些規則現在還在用。

我建立了三條：

1. **掃描器的路徑**：任何以點開頭的路徑段（`/.well-known/`除外），`.php`、`.env`、`.bak`、`.key`、`.sql`這類副檔名，以及任何包含`wp-`、`xmlrpc`、`phpinfo`、`phpmyadmin`的地址。經過Cloudflare驗證的機器人是例外，首先就是Googlebot，這樣它們在舊地址上還能一直收到錯誤響應，最後就會忘掉這些地址。
2. **假瀏覽器**：空標識、「nginx-ssl early hints」、「MSIE」，還有我們的老朋友「More Firefox 1.0 user agents strings」。
3. **資料採集者**：SEO工具的機器人（Ahrefs、DotBot、Semrush），它們爬取網站，好把報告賣給別人，還有AI公司的採集器（CCBot、GPTBot、ClaudeBot、Bytespider、Amazonbot）。Cloudflare還提供一個「Block AI bots」開關，覆蓋後面這一類，而且會替我保持更新。

免費方案的規則語言不支援正規表示式，所以得把`contains`和`ends_with`條件一條條疊起來。三條完整的規則放在網站的倉庫裡，可以直接貼上：[docs/cloudflare-waf.md](https://github.com/jhouedanou/mon-blog/blob/master/docs/cloudflare-waf.md)。

### 在robots.txt裡提醒有禮貌的機器人

最後，`robots.txt`現在明確禁止訪問`/wp-admin/`、`/wp-login.php`等地址。這對掃描器沒有任何影響，它們不讀這個檔案，但能讓守規矩的機器人不用每個月都回來看看WordPress是不是又出現了。

## 接下來呢？

在免費方案上，預算是按毫秒算的，不是按歐元算的，在怪自己的程式碼之前，最好先看看是誰在消耗這個預算，而在我這裡，就是那些掃描器。

重定向確實把從舊地址來的訪客帶回來了。它也讓掃描器知道這個域名有回應，鼓勵了它們繼續試。回頭看，解決辦法比上面寫的這些都簡單，因為一個所有頁面都提前生成好的部落格，根本不需要一個程式來提供頁面。下面的更新講的就是這個。

過幾天我會再看看計數器。如果圖表裡的橙色沒有降到零，你會聽我說起的🙂

## 更新，9月23日：Worker整個不要了

第二天，Cloudflare又給我發了同一封郵件。沒錯，它統計的是最近24小時，所以有一部分超限發生在修改之前。但我又做了幾個測試，發現了兩個沒堵上的洞。像`/api/_content/query/abc.json`這樣的地址，把`abc`換成什麼都行，還是會喚醒Worker，它的回應是把部落格的全部內容都發出去，也就是1.2 MB的JSON，遠遠超過10毫秒能幹的活。而文章網址裡的一個錯字，還是會觸發錯誤頁面的完整渲染。

我沒有再加一條例外，而是問自己，既然每個頁面都已經提前生成好了，這個Worker到底有什麼用，答案是沒多大用。現在網站以一組靜態檔案的形式發布，後面沒有任何程式。Cloudflare自己提供頁面、處理舊地址的重定向、返回404頁面，而這些工作在免費方案上沒有CPU上限。

代價是，舊的WordPress地址現在返回404，不再是410。對Google來說差別很小，反正它都會忘掉，只是慢一點。防火牆規則保留著，它們還是能讓網站不用給那些拿了頁面也沒用的機器人提供頁面。

---

*圖表：2026年9月15日至22日mon-blog這個Worker的呼叫次數，資料來自Cloudflare的分析API。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
