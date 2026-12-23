---
title: "由Vercel搬去Cloudflare Pages：拜拜，帳單"
image: "/images/articles/cloudflarevercel.webp"
createdAt: "2026-04-02"
description: "我點樣將一個Nuxt網站由Vercel搬去Cloudflare Pages：頻寬冇上限，帳單係零，仲有我要闖過嘅四個部署錯誤。"
updatedAt: "2026-11-08T12:00:00Z"
searchIntent: "點樣將Nuxt項目由Vercel搬去Cloudflare Pages，慳返啲寄存費用？"
tags: ["教學", "開發", "非洲"]
---

你將自己個業餘小項目放上Vercel，一切都好好……直到第一張帳單出現。

我都試過，所以喺度講吓，我點樣將呢個Nuxt網誌由Vercel搬去Cloudflare Pages，一路將寄存帳單減到0非洲法郎。

> **警告**：本文含有唔合理咁多嘅錯誤訊息、挫敗感，同埋最少一個拒絕運作嘅網頁表格。心臟唔好嘅人慎入。

不過，喺我[被迫由cPanel搬去CyberPanel](/zh-hk/20260327-cpanel-cyberpanel-migration)，又冇辦法畀到授權費之後（多謝唐納德大叔🫡……呃，唔係，唔關佢事：係GIM-UEMOA同Visa/Mastercard喺度鬥硬），我同自己講：**如果我要揀工具，最好就係免費嘅，亦都最好係好用嘅。**

就係咁我發現，想有正嘅寄存服務，其實唔一定要畀錢。

---

## Vercel嘅問題（同埋點解我一定要搬）

Vercel用落好舒服。

- 由GitHub部署，㩒三下就得
- 免費HTTPS
- 全球CDN
- 免費嘅Edge Functions

但係免費額度係**每個月100 GB頻寬**。一超過（或者就嚟到），價錢就升得好快。喺免費嘅Hobby計劃，超出某個限額，通常要等30日先可以再用嗰項資源；想即刻繼續用，就要升去Pro，每個成員每個月20美元（[Vercel Hobby計劃](https://vercel.com/docs/plans/hobby){target="_blank" rel="noopener"}）。

我要寄存幾個個人項目（包括呢個網誌，[2024年由WordPress轉咗去Nuxt](/zh-hk/20241005-on-fait-un-peu-le-menage)，仲有其他數碼實驗），張帳單就越積越多。

Vercel唔差，但係佢比較啱有融資嘅初創公司，對想保持獨立嘅非洲開發者嚟講就冇咁啱。

---

## 點解揀Cloudflare Pages？

好啦，首先，Cloudflare唔係完美，不過就我做嘅嘢嚟講，佢係我搵到性價比最高嘅免費選擇。

原因係咁：

### 1. **冇上限嘅頻寬**

用Vercel：每個月100 GB（免費），之後就貴喇。
用Cloudflare Pages：**冇上限**。

如果你個網誌突然爆紅（樂觀嘅情況），你一毫子都唔使畀多。

### 2. **完整嘅SSR**（免費嘅Edge Functions）

同GitHub Pages（淨係支援靜態）唔同，Cloudflare Pages免費支援**edge functions**。

實際上，我可以提供動態內容、API呼叫同伺服器端渲染，又唔使畀多錢。

我嘅Nuxt 3 SSR喺上面行得好順，冇出過問題。

### 3. **好快嘅CDN**

Cloudflare有全世界[最大嘅數據中心網絡之一](https://www.cloudflare.com/network/){target="_blank" rel="noopener"}。你個網站會由離用戶最近嘅Cloudflare伺服器提供。

**我哋本地用戶嘅延遲低啲**。

### 4. **每日100,000次請求（免費）**

我個網誌啱啱搬完，喺Cloudflare Pages嘅第一日用咗**每日100,000次額度入面嘅492次**，所以仲有大把位。

Vercel限制頻寬，Cloudflare限制請求次數，但係每日有100,000次，你個網站要爆紅先會撞到呢個上限。

### 5. **簡單到離譜嘅設定**

- 每個月3,000分鐘建置時間（免費，部署咗幾次先用咗27分鐘，仲有大把位）。呢個係[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/){target="_blank" rel="noopener"}嘅額度；Pages類型嘅項目就計建置次數，每個月500次（[Cloudflare Pages嘅限制](https://developers.cloudflare.com/pages/platform/limits/){target="_blank" rel="noopener"}）
- 直接連接GitHub
- 每次push自動部署
- SSL證書自動續期
- 每日200,000個可觀測性事件（日誌、追蹤）

幾乎簡單得滯，最少理論上係，所以慶祝之前，睇咗下面「陷阱」嗰節先。😬

### 6. **自訂網域嘅價錢**

Cloudflare指向自訂網域唔收錢。你保留返自己嘅網域註冊商（Namecheap、GoDaddy，邊間都得），Cloudflare提供DNS。

免費㗎。

---

## 我點樣由Vercel搬去Cloudflare Pages（你都做得到）

### 第1步：改Nitro預設

喺`nuxt.config.js`（或者`nuxt.config.ts`）入面：

```js
export default defineNuxtConfig({
  nitro: {
    preset: 'cloudflare-pages'
  }
})
```

Nuxt設定入面淨係要改呢度。

### 第2步：建立`wrangler.toml`檔案

放喺項目嘅根目錄。**小心**：設定要睇你個項目喺Cloudflare上面係點樣建立嘅。

**如果你個項目係Pages項目**（經Cloudflare Pages建立）：

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
pages_build_output_dir = "./dist"
```

**如果你個項目係Workers項目**（或者控制台逼你用`npx wrangler deploy`）：

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
main = "dist/_worker.js/index.js"

[assets]
directory = "./dist"
```

點知係邊種？試吓喺控制台改部署指令。如果改唔到，就係Workers項目，用第二個設定。

### 第3步：連接你嘅GitHub儲存庫

1. 去[Cloudflare Pages](https://pages.cloudflare.com)
2. 「Create a project」→「Connect to Git」
3. 揀你嘅GitHub儲存庫
4. 建置指令：`yarn run build`（或者`npm run build`）
5. 部署指令：`npx wrangler deploy`（如果係Workers項目，Cloudflare硬性規定）
6. 建置輸出目錄：經`wrangler.toml`自動檢查

**小心**：Cloudflare控制台入面嘅「Build configuration」表格有時會發脾氣。我想改部署指令嗰陣，撞過`An internal error prevented the form from submitting`呢類錯誤。如果你都撞到，唔好夾硬嚟，改你嘅`wrangler.toml`就得。

### 第4步：指向你嘅網域

喺你嘅DNS註冊商度（我用GoDaddy）：

**方案A**（推薦）：用Cloudflare嘅名稱伺服器：
- 將名稱伺服器換成Cloudflare嘅
- 其餘嘅由Cloudflare搞掂

**方案B**：淨係用CNAME：
- 加一條CNAME：`www` → `your-project.pages.dev`
- Cloudflare會畀準確嘅網址你

你可以將DNS留喺GoDaddy，淨係加條CNAME，亦都可以全部搬去Cloudflare（一樣免費）。

不過要小心，方案B淨係啱Pages項目嘅子網域，例如`www`。根網域（`example.com`）要用Cloudflare嘅名稱伺服器（[Pages自訂網域](https://developers.cloudflare.com/pages/configuration/custom-domains/){target="_blank" rel="noopener"}），而Workers項目嘅自訂網域就要有一個已啟用嘅Cloudflare區域（[Workers自訂網域](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/){target="_blank" rel="noopener"}）。兩種情況都揀方案A。

---

## 陷阱（因為永遠都有）

### 1. **環境變數**

確保你所有嘅環境變數都喺Cloudflare Pages控制台設定好。我爭啲就將條API金鑰擺咗喺人人都見到嘅地方…… 😅

### 2. **重新導向同重寫**

Cloudflare用`_redirects`或者`_headers`，唔用`vercel.json`。改起上嚟好易，不過你要知有呢回事先得。

`_redirects`嘅例子：

```
/old-page /new-page 301
/api/* https://api.example.com/:splat 200
```

順便將你啲舊網址都做埋301重新導向。喺呢個網誌，我過咗幾個月先做，代價係咩，我寫咗喺[講搬站之後冇咗SEO嗰篇文章](/zh-hk/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)入面。

### 3. **`wrangler.toml`**

呢個搞咗我幾個鐘，喺啲睇唔明嘅錯誤訊息同一個有bug嘅Cloudflare控制台之間兜圈。

**第一個錯誤**：我個`wrangler.toml`有段`[site]`設定，寫住`bucket = "./dist"`，係舊嘅Workers Sites方法留低嘅。所以Wrangler走去搵一個根本唔存在嘅`workers-site/index.js`檔案：

```
✘ [ERROR] The entry-point file at "workers-site/index.js" was not found.
```

**第二個錯誤**：我將佢換成`pages_build_output_dir = "./dist"`，對Cloudflare **Pages**嚟講呢個係啱嘅設定。不過，我喺控制台嘅部署指令係`npx wrangler deploy`，呢條係畀**Workers**用嘅指令，唔係畀Pages用嘅，結果就係：

```
▲ [WARNING] It seems that you have run `wrangler deploy` on a Pages project,
  `wrangler pages deploy` should be used instead.

✘ [ERROR] Missing entry-point to Worker script or to assets directory
```

**第三個錯誤**：我想喺Cloudflare控制台將部署指令改成`npx wrangler pages deploy dist/`。但係個表格不停彈返轉頭：

```
An internal error prevented the form from submitting. Please try again.
Invalid request body
```

連唔帶參數嘅`npx wrangler pages deploy`都係報同樣嘅錯，除咗`npx wrangler deploy`，個表格乜都唔收，真係激氣。

**最後嘅解決方法**：既然控制台夾硬要我用`npx wrangler deploy`，我就改`wrangler.toml`，令**呢條指令**行得通。即係話，將佢設定成一個提供靜態資源嘅Workers項目：

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
main = "dist/_worker.js/index.js"

[assets]
directory = "./dist"
```

- `main`指向Nuxt自動生成喺`dist/_worker.js/index.js`嘅SSR worker
- `[assets]`話畀Wrangler知由`./dist`提供靜態檔案

我以為完咗，點知唔係。

**第四個錯誤**：建置通過，Wrangler讀到設定，開始掃描`dist/`資料夾入面嘅515個檔案……跟住就慌咗，因為佢喺入面發現咗`_worker.js/`資料夾。佢拒絕當佢係公開資源上載（都有道理，因為嗰啲係私人嘅伺服器端程式碼）：

```
✘ [ERROR] Uploading a Pages _worker.js directory as an asset.
  This could expose your private server-side code to the public Internet.
```

解決方法係喺`dist/`入面建立一個`.assetsignore`檔案，內容係`_worker.js`。不過`dist/`每次建置都會重新生成，所以要自動建立。我改咗`package.json`入面嘅建置腳本：

```json
"build": "nuxt build && echo _worker.js > dist/.assetsignore"
```

四個部署錯誤，最後靠一個`echo`收科。

喺Cloudflare嗰邊，「Pages」同「Workers」項目嘅界線好模糊。如果你個項目係喺Workers嗰邊建立，控制台就會逼你用`wrangler deploy`。跟住去改你嘅`wrangler.toml`，唔好唔記得`.assetsignore`，最緊要係**唔好同控制台個表格鬥**，因為贏嗰個會係佢。

### 4. **預先渲染時嘅404錯誤**

建置嗰陣，你會喺日誌入面見到`[404] Document not found!`。唔使驚。

如果你喺Nuxt Content用咗`documentDriven: true`，呢個係正常嘅。爬蟲會為每條路由都搵一份markdown文件，包括`/manifest.json`同`/robots.txt`，而佢哋明顯唔係文章。

喺你嘅Nitro設定加`failOnError: false`，呢啲錯誤就唔會阻住建置：

```js
nitro: {
  preset: 'cloudflare-pages',
  prerender: {
    crawlLinks: true,
    failOnError: false,
    routes: ['/sitemap.xml', '/feed.xml', '/robots.txt', '/'],
  },
},
```

### 5. **靜靜雞失敗嘅建置**

有時Cloudflare建置你個網站，一個錯誤都冇……但係結果係爛嘅。記住一定要睇建置日誌。

### 6. **GitHub嘅授權**

確保Cloudflare對你個儲存庫有啱嘅權限。如果你嘅建置畀人限速，問題好多時就係出喺呢度。

---

## 由Vercel搬去Cloudflare Pages，我得到啲咩

| 指標 | Vercel | Cloudflare |
|----------|--------|-----------|
| 費用 | 0美元（每個月100 GB） | 0美元（冇上限） |
| SSR | ✅ | ✅ |
| 速度 | ⚡⚡⚡ | ⚡⚡⚡⚡ |
| 頻寬 | 每個月100 GB | 冇上限 |
| 包括嘅請求次數 | 每個月100萬次 | 每日100,000次（第1日用咗492次） |
| 每個月建置分鐘 | 6,000 | 3,000（2日用咗27分鐘） |
| Edge functions | 有啲係免費嘅 | 包括（每日100,000次請求） |
| 設定易唔易 | ⭐⭐⭐ | ⭐（捱過4個錯誤同一個`echo`） |
| 技術支援 | 好 | 優秀 |

我得到嘅係零財務壓力，效能一樣好，甚至更好。

---

## 咁其他免費嘅Vercel替代品呢？

講得齊全啲：

- **GitHub Pages**：免費，但係淨係支援靜態（冇SSR）。啱作品集或者簡單嘅網誌。
- **Netlify**：好穩陣，完整嘅SSR，免費計劃有300個積分（頻寬用積分計）。係Cloudflare嘅一個好嘅替代品。
- **Render**：免費，但係服務冇人用嘅時候會「瞓著」。唔係好啱網誌。

不過同呢三個比，Cloudflare Pages次次都贏。

---

## 我發現佢行得通嘅嗰刻

2026年4月2號我嘅下晝，順住次序：

1. ❌ 搵唔到`workers-site/index.js`（過時嘅Workers Sites設定）
2. ❌ `Missing entry-point`（Pages同Workers衝突）
3. ❌ Cloudflare控制台拒絕儲存（`An internal error prevented the form from submitting`）
4. ❌ `_worker.js`當咗做公開資源上載（伺服器程式碼暴露喺互聯網）
5. ✅ 一句`echo _worker.js > dist/.assetsignore`，樣樣都搞掂

如果有Cloudflare嘅人睇緊呢篇文：**你哋個建置設定表格係壞咗㗎**。而且Pages同Workers嘅分別一啲都唔清楚。

不過一設定好，講真，你得到嘅係咁：

TTFB：約120 ms\
頁面渲染：即時\
帳單：0非洲法郎

自從由cPanel搬去CyberPanel，我學到一樣嘢：**免費嘅開源工具做到嘢，就算有時設定起上嚟好折磨。**

Cloudflare Pages係一項好出色嘅服務，要搞到佢行得好麻煩，但係一行得，你唔會後悔。

對一個要應付貨幣兌換、銀行手續費同隨機付款失敗嘅非洲開發者嚟講，**一件用得嘅免費工具係無價寶**，就算搞到佢行得要賠上你幾條頭髮（我就冇所謂喇，反正都冇剩幾多）。

*2026年10月8號更新：第1步嘅例子已經更正；Nitro嘅設定鍵係`preset`（單數，一個普通字串），同第4個陷阱入面嘅例子一樣（[Nitro文件](https://nitro.build/deploy/providers/cloudflare)）。表格入面「Edge functions」嗰行而家寫嘅係免費計劃嘅上限，每日100,000次請求（[Cloudflare Workers定價](https://developers.cloudflare.com/workers/platform/pricing/)）。Netlify轉咗用積分計費：免費計劃有300個積分，每GB頻寬用20個（[Netlify定價](https://www.netlify.com/pricing/)）。最後，Nitro文件而家建議新嘅部署用Cloudflare Workers，唔再首選Pages，而呢個網誌已經完全唔用Worker：佢以靜態檔案嘅形式提供（[原因喺呢度](/zh-hk/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)）。*

*更正，2026年11月8號：「多謝唐納德大叔」呢句唔公道。銀行卡付款受阻，係因為GIM-UEMOA嘅第31號決定，佢向Visa同Mastercard發咗最後通牒，要佢哋喺2026年3月31號之前合規（[Financial Afrik](https://www.financialafrik.com/2026/01/29/uemoa-les-cartes-visa-et-mastercard-ont-90-jours-pour-se-conformer/){target="_blank" rel="noopener"}）。喺表格入面，Vercel其實有公佈免費計劃嘅請求額度：每個月100萬次（[Hobby計劃](https://vercel.com/docs/plans/hobby){target="_blank" rel="noopener"}），唔係「冇公佈」。同一日補充嘅內容：超出Vercel免費計劃會點，Workers同Pages建置額度嘅分別，同埋CNAME方案嘅限制。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，仲喺度搵緊唔會打爛錢罌嘅工具*
