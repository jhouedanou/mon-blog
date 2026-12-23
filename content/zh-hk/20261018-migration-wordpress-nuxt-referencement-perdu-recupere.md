---
title: "搬站之後冇咗嘅SEO排名，我點樣攞返嚟"
createdAt: "2026-10-18T20:45:00Z"
image: "/images/articles/pexels-ketut-subiyanto-4246238.webp"
description: "由WordPress搬去Nuxt之後，SEO排名冇咗：網址轉咗四次，500錯誤，軟404。我靠301重新導向、www重新導向同真正嘅404將佢攞返嚟。"
searchIntent: "網站由WordPress搬去Nuxt之後點解會冇咗SEO排名？點樣攞返嚟：301重新導向、軟404、robots.txt、網站地圖、www？"
tags: ["開發", "教學", "seo", "nuxt", "cloudflare"]
---

呢個網誌喺2024年10月換咗引擎。嗰陣我寫過[我點解離開WordPress轉用Nuxt](/zh-hk/20241005-on-fait-un-peu-le-menage)，之後又寫咗[最後嘅成果，一個冇資料庫、全部係檔案嘅網誌](/zh-hk/20241021-pendaison-de-cremaillere)。我冇寫嘅，係搬完之後冇咗嘅SEO排名。其實我到今日先完全搞明白，靠嘅係逐個commit咁睇返網站嘅Git歷史，將個網站還原做唔同日期嘅樣。

主要嘅問題出喺啲網址度，同Nuxt關係冇咁大。同一篇文章嘅網址轉咗四次，差唔多兩年時間，啲舊網址去唔到任何地方。

## 搬之前Google知道啲咩

用WordPress嗰陣，網誌放喺`www.houedanou.com`，網址嘅格式係`/year/month/title/`。例如：

```
https://www.houedanou.com/2022/09/cette-application-nest-pas-disponible-dans-votre-pays-la-solution/
```

Google收錄咗嘅就係呢啲網址，其他網站嘅連結指住嘅都係佢哋。

而新網站一直都放喺`houedanou.com`，冇`www`。淨係呢樣，已經等於成個網站轉咗地址。而且WordPress時期嘅文章，淨係得最後嗰幾篇搬咗去新網站：而家網上最舊嘅文章係2024年9月5號嘅。

## 一篇文章，四個網址

用Nuxt Content嘅時候，檔案喺`content/`資料夾嘅位置就係頁面嘅網址。所以用第二個方式執檔案，就等於轉網址。我咁樣做咗三次：

| 時期 | 網址格式 | 變咗啲咩 |
|---|---|---|
| 2024年10月10號 → 18號 | `/2024/09/djamo-adieu-frais…` | 檔案按年同月整理 |
| 2024年10月18號 → 12月20號 | `/fr/2024/09/djamo-adieu-frais…` | 加咗語言資料夾 |
| 2024年12月20號 → 2026年3月26號 | `/fr/djamo-adieu-frais…` | 攞走咗年同月嘅資料夾 |
| 2026年3月26號起 | `/fr/20240905-djamo-adieu-frais…` | 檔名開頭加咗日期，方便排序 |

英文版行嘅係同一條路，仲兜多咗一個圈：佢喺2025年3月畀我刪咗，2026年9月又重新整返。

冇重新導向嘅話，對Google嚟講，每次改動都係一個新頁面。佢發現一個唔識嘅網址，舊嗰個喺索引度消失，指住舊網址嘅連結亦都冇晒用。

## 訪客開舊網址會見到啲咩

答案要睇係邊個時期，而且冇一個係啱嘅。

**2024年10月至2026年3月：500錯誤**。網站由Vercel嘅伺服器渲染。遇到唔識嘅網址，文章頁面會去搵一篇唔存在嘅文章，然後死機（`Cannot read properties of null (reading 'title')`）。我將網站還原做2025年12月嘅樣，求其開一個舊網址都係500錯誤……`/robots.txt`都係，因為佢根本唔存在。

當`robots.txt`回應伺服器錯誤，[Google會停止檢索個網站12個鐘](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt){target="_blank" rel="noopener"}，跟住30日用呢個檔案最後一個已知嘅版本，再之後就當佢唔存在。長遠嚟講唔係咩災難，但係個開頭好差，仲要啱啱係Google應該嚟發現新網站嘅時候。

**2026年3月底至9月：一個「搵唔到文章」嘅頁面，回應200代碼**。網站[由Vercel搬咗去Cloudflare](/zh-hk/20260402-vercel-cloudflare-pages-migration)。唔識嘅網址會顯示一個錯誤訊息，但係伺服器答嘅係「200，一切正常」。Google叫呢樣嘢做*軟404*（soft 404）：個頁面話自己唔存在，但係當佢存在咁樣送出嚟。偏偏喺2026年3月26號，所有文章嘅網址啱啱轉晒。於是足足五個月，Google記住嘅每個網址都答「搵唔到文章」，冇任何重新導向。

**2026年9月：伺服器錯誤**。撐住網站嘅Cloudflare Worker成日超出CPU時間限制，主要係因為有啲機械人喺度搵敏感檔案。連鎖反應就係，真正嘅讀者見到522錯誤，連首頁都係。呢件事我寫咗喺[關於Cloudflare Workers嘅CPU限制同啲機械人嗰篇文章](/zh-hk/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)。

**至於`www`上面嘅舊WordPress：522錯誤，一直到2026年10月18號**。`www.houedanou.com`冇重新導向去`houedanou.com`。Cloudflare收到請求，但係發現後面冇伺服器。每條指去WordPress網站嘅舊連結，去到嘅都係呢個錯誤。

## 其他欠咗嘅訊號

網址係問題嘅大頭，但係睇返歷史嗰陣，我仲發現咗一連串幫倒忙嘅小毛病：

- **2026年7月之前，文章冇`canonical`標籤**。呢個標籤話畀Google知，一個頁面以邊個網址為準。
- **每篇文章三個主標題（H1）**，呢個係初初嘅情況：網站標誌、頁面範本嘅標題，同埋寫喺Markdown檔案嘅標題。最後幾個重複嘅，到2026年10月先冇咗。
- **分享預覽係壞嘅**。2026年9月之前，分享圖片用嘅係相對路徑，指住一個WebP檔案，而X同LinkedIn唔會顯示呢種格式。
- **一條問問題嘅meta描述**。2026年7月至10月，搜尋結果顯示嘅係`searchIntent`欄位（文章回答嘅嗰條問題），冇顯示到摘要。
- **每個頁面都有一個臨時重新導向**。2026年4月至9月，Cloudflare用307將`/a-propos`重新導向去`/a-propos/`，而canonical標籤聲明嘅就係尾冇斜線嘅版本。

## 我點樣將SEO排名攞返嚟

### 用301重新導向每一個舊網址

呢個係最重要嘅一項修復，就同[幫PrestaShop網店轉域名](/zh-hk/20260331-migrer-prestashop-nouveau-nom-de-domaine)嗰陣一樣。頭九個重新導向係2026年9月1號做嘅。喺[我9月22號嗰篇關於Cloudflare Workers嘅CPU限制嘅文章](/zh-hk/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)，我寫過所有舊網址都會重新導向去啱嘅文章。嗰句係錯嘅：仲爭42個。

有咗Git歷史，就可以將佢哋全部搵晒出嚟。每個時期，你都知道每個檔案喺`content/`嘅位置，即係知道佢嘅網址係咩。今日，有51個舊網址重新導向去啱嘅文章：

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

完整嘅清單喺網站嘅儲存庫度：[redirects.js](https://github.com/jhouedanou/mon-blog/blob/master/redirects.js){target="_blank" rel="noopener"}。

有兩個陷阱：

- **301代碼一定要明確寫出嚟**。預設情況下，Nuxt（經Nitro）用307代碼重新導向，意思係「臨時」。如果係臨時重新導向，[Google會喺結果度保留舊網址](https://developers.google.com/search/docs/crawling-indexing/301-redirects){target="_blank" rel="noopener"}。用301，佢先會顯示新嗰個。
- **網址唔一定等於檔名**。Nuxt Content會攞走啲重音符號，再全部轉做細楷：`chersCommerciaux.md`嘅網址係`/fr/cherscommerciaux`，`on-fait-un-peu-le-ménage.md`嘅網址係`/fr/on-fait-un-peu-le-menage`。重新導向去檔名，就會得到404。

### 將`www`重新導向去冇`www`嘅域名

由2026年10月18號起，`www.houedanou.com/<path>`用301重新導向去`houedanou.com/<path>`，路徑同參數都保留。呢樣嘢唔係喺網站嘅程式碼度設定，而係喺Cloudflare控制台度（Rules，跟住Redirect Rules）：

- 來源網址：`https://www.houedanou.com/*`
- 目標網址：`https://houedanou.com/${1}`
- 代碼：301，剔選「Preserve query string」

而家，指去WordPress網站嘅舊連結會去到主域名。如果篇文章有對應嘅版本，就會重新導向。如果冇，得到嘅係一個乾淨嘅404，唔再係522錯誤。

### 其餘嘅一律回應真正嘅404

冇對應內容嘅網址，唔應該重新導向去首頁：Google會當佢係*軟404*。佢應該回應404。由2026年9月23號起，網站完全預先生成，以普通檔案嘅形式提供。唔識嘅網址會得到網站嘅404頁面，仲有真正嘅404代碼。

### 準確嘅網站地圖

而家網站地圖每篇文章淨係列一次，附上真實嘅發佈或者更新日期。今日我仲喺入面刪走咗53個空嘅標籤頁：語言切換掣會由`/en/tags/africa`去咗`/tags/africa`，嗰個頁面一篇文章都冇，但係網站照樣生成，仲通知埋Google。

### 啲HTML標籤，逐個逐個嚟

每個頁面都有canonical標籤，英文頁面嘅語言聲明正確，淨係得一個H1，每篇文章都有120至160個字元嘅描述，分享圖片係1200 × 630像素嘅JPEG。冇咩特別犀利，但係呢啲以前全部都冇。

## 我攞唔返嘅

- **WordPress時期嘅文章**。佢哋唔喺新網站度，所以嗰啲網址冇地方可以重新導向。想攞返佢哋，我需要一份準確嘅網址清單：WordPress嘅匯出檔，或者Search Console入面嘅404頁面。
- **中途刪咗嘅三篇文章**：《一個偷你密碼嘅騙局》、《網上搞事友都係小丑》同《我點樣用Nuxt 3整咗我個網站》。佢哋嘅網址回應404，而呢個就係正確嘅回應。

## 網站今日嘅狀況

2026年10月18號，我幫線上嘅網站做咗一次審查。細節喺儲存庫度：[排名審查](https://github.com/jhouedanou/mon-blog/blob/master/docs/audit-positionnement-2026-10-18.md){target="_blank" rel="noopener"}。得出嘅結果係咁：

- **做得好嘅**。今次更新之前網站地圖列出嘅344個網址，全部回應200。而家佢列出293個：減去53個空標籤頁，加上呢篇文章嘅法文版同英文版。每個頁面都有canonical標籤、唯一嘅H1（有一個例外，今日整返好）同描述。`robots.txt`存在，而且指住網站地圖。
- **拖後腿嘅**。Lighthouse喺模擬手機環境下，SEO畀咗92/100，無障礙100/100，但係效能方面首頁淨係得59/100，文章頁58/100。最大嘅可見元素要5至7秒先顯示到。一部分延遲嚟自第三方指令碼：Google Tag Manager同Infolinks廣告會令瀏覽器窒住230至330毫秒。
- **我要睇實嘅**。由10月13號起，如果訪客嘅瀏覽器語言唔係法文，網站會自動將佢哋帶去英文版。Google嘅機械人唔會畀人重新導向，所以收錄冇受影響。但係Google[唔建議用呢種重新導向](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites){target="_blank" rel="noopener"}，佢寧願有一個簡單嘅語言切換掣。
- **我仲未有嘅**。每個查詢嘅真實排名，淨係可以喺Search Console睇到。搜尋引擎會攔截自動查詢，而且一個喺美國搜尋嘅工具，完全說明唔到Google喺法國或者科特迪瓦嘅結果。下次匯報會用Search Console嘅數字：404頁面、被排除嘅頁面，同埋重新導向咗嘅文章點擊量點樣變化。

## 我記住咗啲咩

用Nuxt Content，幫檔案改名就等於幫頁面搬屋。執檔案、改名或者刪除之前，寫好重新導向先。如果唔記得咗，Git歷史留低咗每一個舊網址嘅紀錄，所以幾個月之後你仲可以補返啲重新導向。

過幾個禮拜我再嚟匯報，帶埋Search Console嘅數字。如果條曲線冇升返，你都會知道。

---

*相片：[Ketut Subiyanto](https://www.pexels.com/photo/4246238/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，數碼搬屋佬，包埋重新導向*
