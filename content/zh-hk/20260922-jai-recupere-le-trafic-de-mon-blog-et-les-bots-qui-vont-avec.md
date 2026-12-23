---
title: "Cloudflare Workers嘅CPU超標？怪啲機械人啦"
createdAt: "2026-09-22T19:30:00Z"
image: "/images/articles/worker-cpu-depassements-septembre-2026.webp"
description: "Cloudflare Workers嘅CPU上限一日撞成百次：啲掃描器搵緊一個一早冇咗嘅WordPress。診斷過程，用WAF規則擋住機械人，最後索性唔用Worker。"
updatedAt: "2026-10-18T20:45:00Z"
searchIntent: "點解Cloudflare Workers上面嘅網站會超出免費計劃嘅10 ms CPU上限，點樣搵出係邊啲機械人同掃描器搞嘅，又點樣用WAF規則擋住佢哋，而唔使升級去付費計劃？"
tags: ["開發", "教學", "保安", "cloudflare", "nuxt"]
---

> **更新，9月23號。** 呢篇文出咗之後，我索性將個Worker拎走咗：網站而家以普通檔案嘅形式提供，CPU嘅問題亦都一齊冇咗。下面講嘅係第一次修正嘅經過，即係我9月22號做嘅嘢。後續喺文章最尾。

> **更正，10月18號。** 下面嗰段話每個舊網址都會重新導向去啱嘅文章。呢句係錯嘅：得九個做到。另外42個由10月18號起先有重新導向；點樣做，我寫咗喺[WordPress → Nuxt搬站：我冇咗SEO，又點樣攞返佢](/zh-hk/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)。

呢個網誌喺WordPress上面行咗好耐。之後佢[搬咗去Nuxt](/zh-hk/20241005-on-fait-un-peu-le-menage)，再搬咗去[Cloudflare](/zh-hk/20260402-vercel-cloudflare-pages-migration)，而呢段時間，幾百個舊網址一直留喺Google嘅索引、其他網站嘅連結，同埋幾位忠實讀者嘅書籤入面。最近幾個星期，我終於執咗一次：每個舊網址都重新導向去啱嘅文章，而所有屬於WordPress嗰套機制嘅嘢就回覆410，即係話畀Google聽「呢版冇咗喇，唔好再嚟攞」（之後佢變咗404，文章最尾會講）。

流量返嚟喇，跟住一齊嚟嘅仲有啲機械人，將我個網站推過咗Cloudflare Workers嘅CPU上限。

## Cloudflare寄嚟嗰封CPU超標電郵

有日朝早，我個收件箱出現咗呢個：

```
Your Workers hit the free tier CPU time limit at least 100+ times in the past 24 hours
Upgrade to increase limit
```

嗰陣呢個網站係由一個Cloudflare Worker提供，即係一個喺佢哋數據中心運行嘅細程式。免費計劃畀佢每個請求10毫秒嘅處理器時間。過咗嘅話，Cloudflare就會殺咗運行緊嘅程式，再回覆一個錯誤畀訪客。即係話，一日有成百次，有人撞入一個壞咗嘅頁面。

我差唔多所有頁面都係部署嗰陣預先生成好，以普通檔案嘅形式提供，完全唔使叫醒個Worker。所以佢本來淨係應該喺少數情況下運行：RSS訂閱、網站地圖，同埋對唔到任何檔案嘅網址。

就係最後呢點，畀咗條線索我。

## 分析數據講啲咩

我查咗Cloudflare嘅分析API，睇之前24小時嘅數據。個Worker經歷咗呢啲：

| 請求嘅結果 | 次數 |
|---|---|
| 正常回應 | 668 |
| 因為CPU超標畀人殺咗 | 1,201 |
| 訪客喺回應之前走咗 | 61 |

去到Worker嘅請求，有百分之六十二最後畀人殺咗。文章最頂嘅圖表逐日顯示9月15號以嚟同樣嘅情況：橙色嗰啲就係畀人截斷嘅部分。

跟住，我睇吓畀人請求嘅係啲咩網址。我以為會係文章網址打錯字。點知，失敗嘅請求入面最常見嘅係呢啲：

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

呢啲檔案喺呢個網站從來都冇存在過。呢啲請求嚟自掃描器，佢哋喺撞到嘅每個網域，都試晒一份清單，入面係趕時間嘅開發者有時會周圍擺嘅檔案：有密碼嘅設定檔、Git儲存庫、雲端嘅存取金鑰。當然，仲有[WordPress嘅登入頁](/zh-hk/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)，因為WordPress撐起咗[將近四成嘅網站](https://w3techs.com/technologies/details/cm-wordpress){target="_blank" rel="noopener"}，試吓都唔蝕底。

呢啲訪客自稱用嘅瀏覽器都值得一睇：

```
(empty)                                       421 requests
nginx-ssl early hints                         408
Mozilla/5.0 (compatible; MSIE 10.0; ...)      263
More Firefox 1.0 user agents strings -->>     222
```

Internet Explorer 10已經死咗十年。而「More Firefox 1.0 user agents strings -->>」根本唔係瀏覽器，係一個列出瀏覽器識別碼嘅網頁上面，某條連結嘅文字。有人將成版嘢連標題一齊抄咗入自己嘅工具，於是個工具就頂住呢個名周圍掃描個網絡。

以地理嚟講，美國、德國、新加坡同中國遠遠排喺法國同科特迪瓦前面，雖然我絕大部分讀者都係住喺後面嗰兩個國家。

## 點解代價咁大

一個搵唔到嘅檔案，本來應該幾乎唔使成本。不過我個網站係用Nuxt整嘅，當一個網址對唔到任何文章，Nuxt就照吩咐做嘢，渲染個錯誤頁面，一版靚靚嘅頁面，有網站嘅版面、翻譯，仲有推介畀蕩失路讀者嘅三篇最新文章。為咗整出呢三個推介，佢會載入成份完整嘅文章清單。

呢一切，就係為咗一個搵緊`/postgres/.env`、而且永遠都唔會睇回覆嘅機械人。

渲染呢版嘢有741 KB，單係佢自己就爆咗10毫秒嘅預算。所以掃描器每試探一次，就叫醒一次Worker，Worker開始渲染錯誤頁面，做到一半就畀人殺咗。更差嘅係，當Worker不停超標，Cloudflare最後連正常嘅請求都會殺埋。我喺分析數據入面發現首頁有522個錯誤，即係有讀者因為啲機械人搵緊一個已經唔喺度嘅WordPress而受牽連。

## 我改咗啲咩

### 喺Worker入面快速回應

第一件事，就係唔好再為一個根本唔會睇嘅傢伙渲染頁面。舊嘅WordPress網址先得到一個手寫嘅410，445位元組，唔經Nuxt。掃描器嘅試探就得到一個更加乾嘅404。9月22號嗰陣佢係咁樣（今日出現嘅係網站自己嘅404頁面）：

```
$ curl -si https://houedanou.com/.env | head -4
HTTP/2 404
content-type: text/plain; charset=utf-8
cache-control: public, max-age=3600
x-robots-tag: noindex

404 Not Found
```

十四個位元組，再加一個快取標頭，等下次一模一樣嘅試探由Cloudflare自己回應。要認出嘅模式用幾條正規表達式就寫得晒：以點開頭嘅路徑段（`.env`、`.git`、`.aws`），腳本或者備份嘅副檔名（`.php`、`.bak`、`.key`、`.sql`），唔存在嘅靜態檔案（如果存在，一早就直接提供咗，唔會叫醒Worker），仲有其他CMS嘅目錄結構。

Nuxt嘅錯誤頁面連埋啲推介，就留返畀打錯文章網址嘅真人。我淨係唔再畀佢載入文章嘅完整內文，因為只係顯示三個標題根本唔需要。

順便，同一次調查仲搵到另一個浪費：文章清單為咗顯示標題同日期，會載入晒全部48篇文章嘅全文。至於閱讀時間，每次顯示都要行晒全部文字重新計過。而家佢喺部署嗰陣計一次，同文章一齊儲存。

### 用Cloudflare嘅WAF規則擋住機械人

回應得快係好，但係最好嘅方法始終係唔畀呢啲請求去到網站。就算係免費計劃，Cloudflare都畀你建立五條喺上游生效嘅防火牆規則。喺嗰度擋住咗嘅請求唔會叫醒Worker，所以唔使任何成本。順帶一提，呢啲規則而家仲用緊。

我建立咗三條：

1. **掃描器嘅路徑**：任何以點開頭嘅路徑段（`/.well-known/`除外），`.php`、`.env`、`.bak`、`.key`、`.sql`呢類副檔名，同埋任何包含`wp-`、`xmlrpc`、`phpinfo`、`phpmyadmin`嘅嘢。經Cloudflare驗證嘅機械人係例外，頭一個就係Googlebot，等佢哋喺舊網址繼續收到錯誤回應，最後就會忘記呢啲網址。
2. **假瀏覽器**：空嘅識別碼、「nginx-ssl early hints」、「MSIE」，仲有我哋嘅老友「More Firefox 1.0 user agents strings」。
3. **數據收集者**：SEO工具嘅機械人（Ahrefs、DotBot、Semrush），佢哋爬個網站，然後賣報告畀其他人，仲有AI公司嘅收集器（CCBot、GPTBot、ClaudeBot、Bytespider、Amazonbot）。Cloudflare仲有個「Block AI bots」開關，包晒後面呢類，而且會幫我保持更新。

免費計劃嘅規則語言唔支援正規表達式，所以要將`contains`同`ends_with`條件一條一條疊上去。三條完整嘅規則放咗喺網站嘅儲存庫，直接貼上就用得：[docs/cloudflare-waf.md](https://github.com/jhouedanou/mon-blog/blob/master/docs/cloudflare-waf.md)。

### 喺robots.txt提醒有禮貌嘅機械人

最後，`robots.txt`而家明確禁止去`/wp-admin/`、`/wp-login.php`等等嘅地方。對掃描器冇任何影響，佢哋唔睇呢個檔案，不過可以令守規矩嘅機械人唔使每個月返嚟睇吓WordPress係咪又出現返。

## 跟住點？

喺免費計劃，預算係用毫秒計，唔係用歐元計，喺怪自己啲code之前，最好先睇吓係邊個用緊呢個預算，而我嘅情況，就係啲掃描器。

重新導向的確將經舊網址嚟嘅訪客帶返嚟。但係佢亦都等掃描器知道呢個網域有回應，鼓勵咗佢哋繼續試。回頭睇，解決方法比上面所有嘢都簡單，因為一個所有頁面都預先生成好嘅網誌，根本唔需要一個程式嚟提供頁面。下面嘅更新就係講呢件事。

過幾日我會再睇吓啲計數器。如果圖表入面嘅橙色冇跌到零，你會聽到我講🙂

## 更新，9月23號：成個Worker都唔要

第二日，Cloudflare又寄咗同一封電郵畀我。係，佢計嘅係最近24小時，所以有一部分超標係喺改動之前發生。不過我再做咗幾個測試，就發現有兩個窿未塞。好似`/api/_content/query/abc.json`咁嘅網址，將`abc`換成乜都得，仲係會叫醒Worker，而佢嘅回應就係將成個網誌嘅內容send晒出去，即係1.2 MB嘅JSON，遠遠超過10毫秒做得到嘅嘢。而文章網址入面一個錯字，仲係會觸發錯誤頁面嘅完整渲染。

我冇再加多一條例外，反而問自己，既然每一版都已經預先生成好，呢個Worker到底有咩用，答案係冇乜用。而家網站以一組靜態檔案嘅形式發佈，後面冇任何程式。Cloudflare自己提供頁面、處理舊網址嘅重新導向、回覆404頁面，而呢啲工作喺免費計劃冇CPU上限。

代價係，舊嘅WordPress網址而家回覆404，唔再係410。對Google嚟講分別好細，反正佢都會忘記，只係慢少少。防火牆規則仲留喺度，佢哋仍然令網站唔使提供頁面畀啲攞咗都冇用嘅機械人。

---

*圖表：2026年9月15號至22號mon-blog呢個Worker嘅調用次數，數據嚟自Cloudflare嘅分析API。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
