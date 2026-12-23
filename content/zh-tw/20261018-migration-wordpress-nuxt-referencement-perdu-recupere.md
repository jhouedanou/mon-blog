---
title: "遷移後丟掉的SEO排名，我是怎麼找回來的"
createdAt: "2026-10-18T20:45:00Z"
image: "/images/articles/pexels-ketut-subiyanto-4246238.webp"
description: "從WordPress遷移到Nuxt以後，SEO排名丟了：網址換了四次，500錯誤，軟404。我靠301重定向、www重定向和真正的404把它找了回來。"
searchIntent: "網站從WordPress遷移到Nuxt以後為什麼會丟掉SEO排名？怎麼找回來：301重定向、軟404、robots.txt、站點地圖、www？"
tags: ["開發", "教學", "seo", "nuxt", "cloudflare"]
---

這個部落格在2024年10月換了引擎。當時我寫過[我為什麼離開WordPress改用Nuxt](/zh-cn/20241005-on-fait-un-peu-le-menage)，後來又寫了[最後的成果，一個沒有資料庫、全是檔案的部落格](/zh-cn/20241021-pendaison-de-cremaillere)。我沒寫的，是遷移以後丟掉的SEO排名。其實我到今天才完全弄明白，靠的是一個提交一個提交地翻網站的Git歷史，把網站還原成不同日期的樣子。

主要的問題出在網址上，跟Nuxt的關係沒那麼大。同一篇文章的網址換了四次，將近兩年時間裡，舊網址哪兒也去不了。

## 遷移之前Google知道什麼

在WordPress的時候，部落格放在`www.houedanou.com`，網址的格式是`/year/month/title/`。比如：

```
https://www.houedanou.com/2022/09/cette-application-nest-pas-disponible-dans-votre-pays-la-solution/
```

Google收錄的就是這些網址，其他網站的連結指向的也是它們。

而新網站一直放在`houedanou.com`，沒有`www`。光這一點，就等於整個網站都換了地址。而且WordPress時期的文章，只有最後幾篇搬到了新網站：現在線上最老的文章是2024年9月5日的。

## 一篇文章，四個網址

用Nuxt Content的時候，檔案在`content/`資料夾裡的位置就是頁面的網址。所以換個方式整理檔案，就等於換網址。我這麼幹了三次：

| 時期 | 網址格式 | 變了什麼 |
|---|---|---|
| 2024年10月10日 → 18日 | `/2024/09/djamo-adieu-frais…` | 檔案按年和月整理 |
| 2024年10月18日 → 12月20日 | `/fr/2024/09/djamo-adieu-frais…` | 加了語言資料夾 |
| 2024年12月20日 → 2026年3月26日 | `/fr/djamo-adieu-frais…` | 去掉了年和月的資料夾 |
| 2026年3月26日起 | `/fr/20240905-djamo-adieu-frais…` | 檔名開頭加了日期，方便排序 |

英文版走的是同一條路，還多繞了一個彎：它在2025年3月被刪掉，2026年9月又重新建了起來。

沒有重定向的話，在Google眼裡，每次改動都是一個新頁面。它發現一個不認識的網址，舊的那個從索引裡消失，指向舊網址的連結也就沒用了。

## 訪客開啟舊網址會看到什麼

答案要看是哪個時期，而且沒有一個是對的。

**2024年10月到2026年3月：500錯誤**。網站由Vercel上的伺服器渲染。碰到不認識的網址，文章頁面會去找一篇不存在的文章，然後崩潰（`Cannot read properties of null (reading 'title')`）。我把網站還原成2025年12月的樣子，隨便開啟一箇舊網址都是500錯誤……`/robots.txt`也是，因為它根本不存在。

當`robots.txt`返回伺服器錯誤時，[Google會停止抓取網站12小時](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt){target="_blank" rel="noopener"}，接下來30天使用這個檔案最後一個已知的版本，再往後就當它不存在。長遠來看不是什麼災難，但開頭開得很糟，偏偏還是Google該來發現新網站的時候。

**2026年3月底到9月：一個「找不到文章」的頁面，返回200程式碼**。網站[從Vercel搬到了Cloudflare](/zh-cn/20260402-vercel-cloudflare-pages-migration)。不認識的網址會顯示一條錯誤資訊，可伺服器回答的是「200，一切正常」。Google把這叫作*軟404*（soft 404）：頁面說自己不存在，卻當作存在的頁面返回。偏偏在2026年3月26日，所有文章的網址剛剛全換了一遍。於是有五個月的時間，Google記住的每個網址都回答「找不到文章」，沒有任何重定向。

**2026年9月：伺服器錯誤**。支撐網站的Cloudflare Worker老是超出CPU時間限制，主要是因為有機器人在找敏感檔案。連鎖反應就是，真正的讀者看到了522錯誤，連首頁都是。這件事我寫在[關於Cloudflare Workers的CPU限制和機器人的那篇文章](/zh-cn/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)裡。

**至於`www`上的舊WordPress：522錯誤，一直到2026年10月18日**。`www.houedanou.com`沒有重定向到`houedanou.com`。Cloudflare收到請求，卻發現後面沒有伺服器。每個指向WordPress網站的舊連結，落到的都是這個錯誤。

## 其他缺失的訊號

網址是問題的大頭，但翻歷史的時候，我還發現了一連串幫倒忙的小毛病：

- **2026年7月之前，文章沒有`canonical`標籤**。這個標籤告訴Google，一個頁面以哪個網址為準。
- **每篇文章三個主標題（H1）**，這是一開始的情況：網站標誌、頁面模板的標題，還有寫在Markdown檔案裡的標題。最後幾個重複的在2026年10月才消失。
- **分享預覽是壞的**。2026年9月之前，分享圖片用的是相對路徑，指向一個WebP檔案，而X和LinkedIn不顯示這種格式。
- **一條提問的meta描述**。2026年7月到10月，搜尋結果裡顯示的是`searchIntent`欄位（文章回答的那個問題），而沒有顯示摘要。
- **每個頁面都有一個臨時重定向**。2026年4月到9月，Cloudflare用307把`/a-propos`重定向到`/a-propos/`，而canonical標籤宣告的卻是末尾沒有斜槓的版本。

## 我怎麼把SEO排名找回來的

### 用301重定向每一箇舊網址

這是最重要的一項修復，就跟[給PrestaShop商店換域名](/zh-cn/20260331-migrer-prestashop-nouveau-nom-de-domaine)的時候一樣。頭九個重定向是2026年9月1日做的。在[我9月22日那篇關於Cloudflare Workers的CPU限制的文章](/zh-cn/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)裡，我寫過所有舊網址都會重定向到對的文章。那是錯的：還缺42個。

有了Git歷史，就能把它們全找出來。每個時期，你都知道每個檔案在`content/`裡的位置，也就知道它的網址是什麼。今天，有51箇舊網址重定向到了對的文章：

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

完整的列表在網站的倉庫裡：[redirects.js](https://github.com/jhouedanou/mon-blog/blob/master/redirects.js){target="_blank" rel="noopener"}。

有兩個坑：

- **301程式碼必須明確寫出來**。預設情況下，Nuxt（透過Nitro）用307程式碼重定向，意思是「臨時」。如果是臨時重定向，[Google會在結果裡保留舊網址](https://developers.google.com/search/docs/crawling-indexing/301-redirects){target="_blank" rel="noopener"}。用301，它才會顯示新的。
- **網址不一定等於檔名**。Nuxt Content會去掉重音符號，並全部轉成小寫：`chersCommerciaux.md`的網址是`/fr/cherscommerciaux`，`on-fait-un-peu-le-ménage.md`的網址是`/fr/on-fait-un-peu-le-menage`。重定向到檔名，就會得到404。

### 把`www`重定向到不帶`www`的域名

從2026年10月18日起，`www.houedanou.com/<path>`用301重定向到`houedanou.com/<path>`，路徑和引數都保留。這不是在網站程式碼裡設定的，而是在Cloudflare控制台裡（Rules，然後Redirect Rules）：

- 來源網址：`https://www.houedanou.com/*`
- 目標網址：`https://houedanou.com/${1}`
- 程式碼：301，勾選「Preserve query string」

現在，指向WordPress網站的舊連結會落到主域名上。如果文章有對應的版本，就會被重定向。如果沒有，得到的是一個乾淨的404，而不再是522錯誤。

### 其餘的一律返回真正的404

沒有對應內容的網址，不應該重定向到首頁：Google會把這當成*軟404*。它應該返回404。從2026年9月23日起，網站完全提前生成，以普通檔案的形式提供。不認識的網址會得到網站的404頁面，帶著真正的404程式碼。

### 準確的站點地圖

現在站點地圖裡每篇文章只列一次，帶著真實的發布或更新日期。今天我還從裡面刪掉了53個空的標籤頁：語言切換按鈕會從`/en/tags/africa`跳到`/tags/africa`，那是個一篇文章都沒有的頁面，網站卻照樣生成，還告訴了Google。

### HTML標籤，一個一個來

每個頁面都有canonical標籤，英文頁面的語言宣告正確，只有一個H1，每篇文章都有120到160個字元的描述，分享圖片是1200 × 630像素的JPEG。沒什麼驚人的，但這些以前全都沒有。

## 我沒找回來的

- **WordPress時期的文章**。它們不在新網站上，所以那些網址沒有地方可以重定向。要找回它們，我需要一份準確的網址列表：WordPress的匯出檔案，或者Search Console裡的404頁面。
- **一路上刪掉的三篇文章**：《一個偷你密碼的騙局》、《網路噴子都是小丑》和《我怎麼用Nuxt 3做了我的網站》。它們的網址返回404，這就是正確的回答。

## 網站今天的狀況

2026年10月18日，我給線上的網站做了一次審查。細節在倉庫裡：[排名審查](https://github.com/jhouedanou/mon-blog/blob/master/docs/audit-positionnement-2026-10-18.md){target="_blank" rel="noopener"}。得出的結果是這樣的：

- **做得好的**。這次更新之前站點地圖列出的344個網址，全部返回200。現在它列出293個：減去53個空標籤頁，加上這篇文章的法文版和英文版。每個頁面都有canonical標籤、唯一的H1（有一個例外，今天修好了）和描述。`robots.txt`存在，並且指向站點地圖。
- **拖後腿的**。Lighthouse在模擬手機環境下，SEO給了92/100，無障礙100/100，但效能方面首頁只有59/100，文章頁58/100。最大的可見元素要5到7秒才顯示出來。一部分延遲來自第三方指令碼：Google Tag Manager和Infolinks廣告會讓瀏覽器卡住230到330毫秒。
- **我需要盯著的**。從10月13日起，如果訪客的瀏覽器語言不是法語，網站會自動把他們帶到英文版。Google的機器人不會被重定向，所以收錄不受影響。但是Google[不建議用這種重定向](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites){target="_blank" rel="noopener"}，它更希望有一個簡單的語言切換按鈕。
- **我還沒有的**。每個查詢的真實排名，只能在Search Console裡看到。搜尋引擎會攔截自動查詢，而且一個從美國搜尋的工具，完全說明不了Google在法國或象牙海岸的結果。下次彙報會用Search Console的數字：404頁面、被排除的頁面，還有被重定向的文章點選量怎麼變化。

## 我記住了什麼

用Nuxt Content，給檔案改名就等於給頁面搬家。整理、改名或者刪除之前，先把重定向寫好。要是忘了，Git歷史裡留著每一箇舊網址的記錄，所以幾個月以後你還是可以把重定向補上。

過幾個星期我再來彙報，帶上Search Console的數字。如果曲線沒有回升，你也會知道的。

---

*照片：[Ketut Subiyanto](https://www.pexels.com/photo/4246238/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，數字搬家工，包重定向*
