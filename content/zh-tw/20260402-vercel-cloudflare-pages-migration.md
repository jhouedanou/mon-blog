---
title: "從Vercel搬到Cloudflare Pages：告別帳單"
image: "/images/articles/cloudflarevercel.webp"
createdAt: "2026-04-02"
description: "我是怎麼把一個Nuxt網站從Vercel遷移到Cloudflare Pages的：頻寬不限量，帳單為零，還有我不得不闖過的四個部署錯誤。"
updatedAt: "2026-11-08T12:00:00Z"
searchIntent: "怎麼把Nuxt專案從Vercel遷移到Cloudflare Pages，好降低託管成本？"
tags: ["教學", "開發", "非洲"]
---

你把自己的業餘小專案放到Vercel上，一切都好……直到第一張帳單出現。

我也經歷過，所以在這裡講講，我是怎麼把這個Nuxt部落格從Vercel遷移到Cloudflare Pages，一直把託管帳單降到0非洲法郎的。

> **警告**：本文含有大量不合理的錯誤資訊、挫敗感，以及至少一個拒絕工作的網頁表單。心臟不好的人慎入。

只不過，在我[被迫從cPanel搬到CyberPanel](/zh-cn/20260327-cpanel-cyberpanel-migration)，又沒法支付許可證費用以後（謝謝唐納德大叔🫡……呃，不對，這事跟他沒關係：是GIM-UEMOA跟Visa/Mastercard在較勁），我對自己說：**既然要選工具，那最好是免費的，也最好是好用的。**

就這樣我發現，要用上很棒的託管，其實不一定要花錢。

---

## Vercel的問題（以及我為什麼必須搬）

Vercel用起來非常舒服。

- 從GitHub部署，點三下就行
- 免費HTTPS
- 全球CDN
- 免費的Edge Functions

但免費額度是**每月100 GB頻寬**。一旦超過（或者快到了），價格就漲得很快。在免費的Hobby方案上，超出某個限額，通常要等30天才能再用這項資源；要想馬上繼續用，就得升到Pro，每個成員每月20美元（[Vercel Hobby方案](https://vercel.com/docs/plans/hobby){target="_blank" rel="noopener"}）。

我要託管好幾個個人專案（包括這個部落格，[2024年從WordPress換到了Nuxt](/zh-cn/20241005-on-fait-un-peu-le-menage)，還有其他一些數字實驗），帳單就越積越多。

Vercel不差，但它更適合拿到融資的新創公司，對想保持獨立的非洲開發者來說就沒那麼合適了。

---

## 為什麼選Cloudflare Pages？

好吧，首先，Cloudflare並不完美，但就我做的事情來說，它是我找到的價效比最高的免費選擇。

原因如下：

### 1. **不限量的頻寬**

用Vercel：每月100 GB（免費），再往上就貴了。
用Cloudflare Pages：**不限量**。

如果你的部落格突然火了（樂觀的情況），你一分錢都不用多付。

### 2. **完整的SSR**（免費的Edge Functions）

跟GitHub Pages（只支援靜態）不一樣，Cloudflare Pages免費支援**edge functions**。

實際上，我可以提供動態內容、API呼叫和服務端渲染，而且不用額外花錢。

我的Nuxt 3 SSR在上面跑得很順，沒出過問題。

### 3. **非常快的CDN**

Cloudflare擁有全世界[最大的資料中心網路之一](https://www.cloudflare.com/network/){target="_blank" rel="noopener"}。你的網站由離使用者最近的Cloudflare伺服器提供。

**我們本地使用者的延遲更低**。

### 4. **每天100,000次請求（免費）**

我的部落格剛剛遷移完，在Cloudflare Pages上的第一天用了**每天100,000次額度裡的492次**，所以餘量大得很。

Vercel限制頻寬，Cloudflare限制請求數，但每天有100,000次，你的網站得爆紅才會碰到這個上限。

### 5. **簡單得離譜的配置**

- 每月3,000分鐘構建時間（免費，部署了好幾次才用掉27分鐘，餘量很大）。這是[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/){target="_blank" rel="noopener"}的額度；Pages型別的專案按構建次數算，每月500次（[Cloudflare Pages的限制](https://developers.cloudflare.com/pages/platform/limits/){target="_blank" rel="noopener"}）
- 直接連線GitHub
- 每次push自動部署
- SSL證書自動續期
- 每天200,000個可觀測性事件（日誌、追蹤）

幾乎簡單得過頭了，至少理論上是這樣，所以在慶祝之前，先看看下面的「坑」那一節。😬

### 6. **自定義域名的價格**

Cloudflare指向自定義域名不收任何費用。你保留自己的域名註冊商（Namecheap、GoDaddy，隨便哪家），Cloudflare提供DNS。

免費的。

---

## 我是怎麼從Vercel遷移到Cloudflare Pages的（你也可以）

### 第1步：修改Nitro預設

在`nuxt.config.js`（或`nuxt.config.ts`）裡：

```js
export default defineNuxtConfig({
  nitro: {
    preset: 'cloudflare-pages'
  }
})
```

Nuxt配置裡只需要改這一處。

### 第2步：建立`wrangler.toml`檔案

放在專案的根目錄。**注意**：配置取決於你的專案在Cloudflare上是怎麼建立的。

**如果你的專案是Pages專案**（透過Cloudflare Pages建立）：

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
pages_build_output_dir = "./dist"
```

**如果你的專案是Workers專案**（或者控制台強迫你用`npx wrangler deploy`）：

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
main = "dist/_worker.js/index.js"

[assets]
directory = "./dist"
```

怎麼知道是哪一種？試試在控制台裡修改部署命令。如果改不了，那就是Workers專案，用第二種配置。

### 第3步：連線你的GitHub倉庫

1. 開啟[Cloudflare Pages](https://pages.cloudflare.com)
2. 「Create a project」 → 「Connect to Git」
3. 選擇你的GitHub倉庫
4. 構建命令：`yarn run build`（或`npm run build`）
5. 部署命令：`npx wrangler deploy`（如果是Workers專案，由Cloudflare強制規定）
6. 構建輸出目錄：透過`wrangler.toml`自動檢查

**注意**：Cloudflare控制台裡的「Build configuration」表單有時候會鬧脾氣。我想改部署命令的時候，碰到過`An internal error prevented the form from submitting`這樣的錯誤。如果你也碰到，別硬來，改你的`wrangler.toml`就好。

### 第4步：指向你的域名

在你的DNS註冊商那裡（我用的是GoDaddy）：

**方案A**（推薦）：使用Cloudflare的域名伺服器：
- 把域名伺服器換成Cloudflare的
- 剩下的由Cloudflare處理

**方案B**：只用CNAME：
- 新增一條CNAME：`www` → `your-project.pages.dev`
- Cloudflare會給你準確的地址

你可以把DNS留在GoDaddy，只加一條CNAME，也可以全部搬到Cloudflare（同樣免費）。

不過要注意，方案B只適用於Pages專案的子域名，比如`www`。根域名（`example.com`）需要用Cloudflare的域名伺服器（[Pages自定義域名](https://developers.cloudflare.com/pages/configuration/custom-domains/){target="_blank" rel="noopener"}），而Workers專案的自定義域名需要一個已啟用的Cloudflare區域（[Workers自定義域名](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/){target="_blank" rel="noopener"}）。這兩種情況都選方案A。

---

## 坑（因為坑總是有的）

### 1. **環境變數**

確保你所有的環境變數都在Cloudflare Pages控制台裡配置好了。我差點就把API金鑰明晃晃地晾在外面…… 😅

### 2. **重定向和重寫**

Cloudflare用的是`_redirects`或`_headers`，不用`vercel.json`。改起來很容易，但你得知道有這回事。

`_redirects`的例子：

```
/old-page /new-page 301
/api/* https://api.example.com/:splat 200
```

順便把你的舊地址都做上301重定向。在這個部落格上，我過了好幾個月才做，代價是什麼，我寫在了[關於遷移後丟掉SEO的那篇文章](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)裡。

### 3. **`wrangler.toml`**

這一個讓我花了好幾個小時，在難懂的錯誤資訊和有bug的Cloudflare控制台之間團團轉。

**第一個錯誤**：我的`wrangler.toml`裡有一段`[site]`配置，寫著`bucket = "./dist"`，是舊的Workers Sites方式留下來的。所以Wrangler去找一個根本不存在的`workers-site/index.js`檔案：

```
✘ [ERROR] The entry-point file at "workers-site/index.js" was not found.
```

**第二個錯誤**：我把它換成了`pages_build_output_dir = "./dist"`，這對Cloudflare **Pages**來說是正確的配置。只不過，我在控制台裡的部署命令是`npx wrangler deploy`，這是給**Workers**用的命令，不是給Pages用的，結果就是：

```
▲ [WARNING] It seems that you have run `wrangler deploy` on a Pages project,
  `wrangler pages deploy` should be used instead.

✘ [ERROR] Missing entry-point to Worker script or to assets directory
```

**第三個錯誤**：我想在Cloudflare控制台裡把部署命令改成`npx wrangler pages deploy dist/`。但表單一直退回來：

```
An internal error prevented the form from submitting. Please try again.
Invalid request body
```

就連不帶引數的`npx wrangler pages deploy`也報同樣的錯，除了`npx wrangler deploy`，表單什麼都不接受，真讓人憋屈。

**最終的解決辦法**：既然控制台非要我用`npx wrangler deploy`，那我就改`wrangler.toml`，讓**這條命令**能跑通。也就是說，把它配置成一個提供靜態資源的Workers專案：

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
main = "dist/_worker.js/index.js"

[assets]
directory = "./dist"
```

- `main`指向Nuxt自動生成在`dist/_worker.js/index.js`裡的SSR worker
- `[assets]`告訴Wrangler從`./dist`提供靜態檔案

我以為結束了，可是沒有。

**第四個錯誤**：構建通過了，Wrangler讀到了配置，開始掃描`dist/`資料夾裡的515個檔案……然後慌了，因為它在裡面發現了`_worker.js/`資料夾。它拒絕把它作為公開資源上傳（也有道理，因為那是私有的服務端程式碼）：

```
✘ [ERROR] Uploading a Pages _worker.js directory as an asset.
  This could expose your private server-side code to the public Internet.
```

解決辦法是在`dist/`裡建立一個`.assetsignore`檔案，內容是`_worker.js`。只不過`dist/`每次構建都會重新生成，所以得自動建立。我改了`package.json`裡的構建指令碼：

```json
"build": "nuxt build && echo _worker.js > dist/.assetsignore"
```

四個部署錯誤，最後靠一個`echo`收場。

在Cloudflare那邊，「Pages」和「Workers」專案的界線很模糊。如果你的專案是在Workers那邊建立的，控制台就會強迫你用`wrangler deploy`。相應地改好你的`wrangler.toml`，別忘了`.assetsignore`，最重要的是，**別跟控制台的表單較勁**，因為贏的會是它。

### 4. **預渲染時的404錯誤**

構建的時候，你會在日誌裡看到`[404] Document not found!`。別慌。

如果你在Nuxt Content裡用了`documentDriven: true`，這是正常的。爬蟲會給每條路由都找一個markdown文件，包括`/manifest.json`和`/robots.txt`，而它們顯然不是文章。

在你的Nitro配置裡加上`failOnError: false`，這些錯誤就不會卡住構建了：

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

### 5. **悄無聲息的構建失敗**

有時候Cloudflare構建你的網站，一個錯誤都沒有……但結果是壞的。一定要看構建日誌。

### 6. **GitHub的授權**

確保Cloudflare對你的倉庫有正確的許可權。如果你的構建被限速，問題往往就出在這裡。

---

## 從Vercel搬到Cloudflare Pages，我得到了什麼

| 指標 | Vercel | Cloudflare |
|----------|--------|-----------|
| 費用 | 0美元（每月100 GB） | 0美元（不限量） |
| SSR | ✅ | ✅ |
| 速度 | ⚡⚡⚡ | ⚡⚡⚡⚡ |
| 頻寬 | 每月100 GB | 不限量 |
| 包含的請求數 | 每月100萬次 | 每天100,000次（第1天用了492次） |
| 每月構建分鐘數 | 6,000 | 3,000（2天用了27分鐘） |
| Edge functions | 有一些免費的 | 包含（每天100,000次請求） |
| 配置難易度 | ⭐⭐⭐ | ⭐（經過4個錯誤和一個`echo`） |
| 技術支援 | 好 | 優秀 |

我得到的是零財務壓力，效能一樣好，甚至更好。

---

## 其他免費的Vercel替代品呢？

為了講得完整：

- **GitHub Pages**：免費，但只支援靜態（沒有SSR）。適合作品集或者簡單的部落格。
- **Netlify**：很紮實，完整的SSR，免費方案有300個積分（頻寬按積分扣）。是Cloudflare的一個不錯的替代品。
- **Render**：免費，但服務閒置以後會「睡著」。不太適合部落格。

但跟這三個比，Cloudflare Pages每次都贏。

---

## 我意識到它跑起來了的那一刻

2026年4月2日我的那個下午，按順序：

1. ❌ 找不到`workers-site/index.js`（過時的Workers Sites配置）
2. ❌ `Missing entry-point`（Pages和Workers衝突）
3. ❌ Cloudflare控制台拒絕儲存（`An internal error prevented the form from submitting`）
4. ❌ `_worker.js`被當成公開資源上傳（服務端程式碼暴露在網際網路上）
5. ✅ 一句`echo _worker.js > dist/.assetsignore`，全都好了

如果有Cloudflare的人在讀這篇文章：**你們的構建配置表單是壞的**。而且Pages和Workers的區別一點都不清楚。

但一旦配置好了，說實話，你得到的是這樣：

TTFB：約120 ms\
頁面渲染：瞬間\
帳單：0非洲法郎

自從從cPanel搬到CyberPanel，我學到了一件事：**免費的開源工具能把活幹好，哪怕有時候配置起來很折磨人。**

Cloudflare Pages是一項很出色的服務，要讓它跑起來很折騰，但一旦跑起來，你不會後悔。

對一個要應付貨幣兌換、銀行手續費和隨機支付失敗的非洲開發者來說，**一個能用的免費工具是無價之寶**，哪怕讓它跑起來要賠上你幾根頭髮（對我來說沒什麼大不了，反正剩下的也不多了）。

*2026年10月8日更新：第1步的例子已經更正；Nitro的配置鍵是`preset`（單數，一個普通字串），跟第4個坑裡的例子一樣（[Nitro文件](https://nitro.build/deploy/providers/cloudflare)）。表格裡的「Edge functions」一行現在寫的是免費方案的上限，每天100,000次請求（[Cloudflare Workers定價](https://developers.cloudflare.com/workers/platform/pricing/)）。Netlify改成了按積分計費：免費方案給300個積分，每GB頻寬消耗20個（[Netlify定價](https://www.netlify.com/pricing/)）。最後，Nitro文件現在建議新的部署用Cloudflare Workers，不再首推Pages，而這個部落格已經完全不用Worker了：它以靜態檔案的形式提供（[原因在這裡](/zh-cn/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)）。*

*更正，2026年11月8日：「謝謝唐納德大叔」這句話不公平。銀行卡付款受阻，是因為GIM-UEMOA的第31號決定，它給Visa和Mastercard下了最後通牒，要求在2026年3月31日之前合規（[Financial Afrik](https://www.financialafrik.com/2026/01/29/uemoa-les-cartes-visa-et-mastercard-ont-90-jours-pour-se-conformer/){target="_blank" rel="noopener"}）。在表格裡，Vercel其實公佈了免費方案的請求額度：每月100萬次（[Hobby方案](https://vercel.com/docs/plans/hobby){target="_blank" rel="noopener"}），不是「未公佈」。同一天補充的內容：超出Vercel免費方案會怎麼樣，Workers和Pages構建額度的區別，以及CNAME方案的限制。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，一直在找不會砸碎存錢罐的工具*
