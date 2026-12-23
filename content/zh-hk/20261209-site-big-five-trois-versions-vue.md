---
title: "Big Five網站嘅三個Vue版本"
createdAt: "2026-12-09T17:00:00Z"
image: "/images/articles/bigfive-v3-nuxt-content.webp"
description: "Big Five網站嘅三個版本：先係Nuxt 2同BootstrapVue，跟住係Nuxt 3同JSON檔案，最後係Nuxt Content。每次都有Figma設計稿。"
searchIntent: "用Vue整嘅公司網站，點樣由Nuxt 2加BootstrapVue，搬去Nuxt 3加JSON檔案，再搬去Nuxt Content同Nuxt Studio？"
tags: ["開發", "nuxt", "vibe coding"]
---

好啦，Big Five嘅網站而家去到第三版，我喺呢間公司做過數碼方案總監。三個版本都係用Vue整嘅，而且全部仲喺網上，所以我可以逐個畀你睇。

三次都係由一份Figma設計稿開始。版本之間唔同嘅，係個網站點樣砌，同埋啲內容擺喺邊。

## v1，Vue 2同BootstrapVue

![Big Five網站嘅第1版，頂部有個大型項目輪播，上面係Big Five嘅標誌](/images/articles/bigfive-v1-nuxt2-bootstrapvue.webp)

[第一版](https://big-five-abidjan.onrender.com/){target="_blank" rel="noopener"}行[Nuxt 2](https://v2.nuxt.com/){target="_blank" rel="noopener"}，即係Vue 2，加埋[BootstrapVue](https://bootstrap-vue.org/){target="_blank" rel="noopener"}，佢將Bootstrap 4嘅組件帶咗入Vue 2。一打開就係個大型項目輪播，有法文同英文。內容擺喺JSON檔案度，每一頁、每種語言一個檔案，由第一版嘅Nuxt Content去讀。

Vue 2由[2023年12月31號](https://v2.vuejs.org/eol/){target="_blank" rel="noopener"}起就冇人維護喇，而BootstrapVue係為Vue 2而整嘅。

## v2，Vue 3同JSON檔案

![Big Five網站嘅第2版，左邊係選單，紫色畫面介紹間公司，右邊係導覽圓點](/images/articles/bigfive-v2-nuxt3-json.webp)

[第二版](https://bigfive-ip7v.onrender.com/){target="_blank" rel="noopener"}轉咗用Nuxt 3，即係Vue 3，加埋[BootstrapVueNext](https://bootstrap-vue-next.github.io/bootstrap-vue-next/){target="_blank" rel="noopener"}，佢為Bootstrap 5同Vue 3做同一樣嘅嘢。公司介紹嘅文案、個案、方案同聯絡資料都喺JSON檔案入面，頁面打開嗰陣直接載入。喺電腦度，首頁係一屏一屏咁睇嘅，用滑鼠滾輪或者鍵盤，靠嘅係[Swiper](https://swiperjs.com/){target="_blank" rel="noopener"}。

![第2版嘅方案頁面，五欄，每欄有張相同一個圓形標誌，分別係Big City、Big CRM、Big Formations、Big Dashboard同Big Activations](/images/articles/bigfive-v2-solutions.webp)

「方案」嗰部分嘅動畫好有挑戰性。

## v3，Nuxt Content同少少vibe coding

[第三版](https://www.bigfive.solutions/){target="_blank" rel="noopener"}就係今日喺bigfive.solutions上線嗰個，行Nuxt 4，加埋[Nuxt Content](https://content.nuxt.com/){target="_blank" rel="noopener"}。冇數據庫。啲文案擺喺Git儲存庫入面嘅Markdown同YAML檔案度，喺[Nuxt Studio](https://nuxt.studio/){target="_blank" rel="noopener"}度改，佢會將每次改動儲存做GitHub上面嘅一個commit，跟住Vercel就會自動重新部署個網站。呢一版，我亦都做咗少少vibe coding。

三個版本而家都喺[我嘅作品集](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}入面。

## 我最鍾意嘅

所以就係咁啦，上緊線嘅係v3，但係我最鍾意嘅係v2。

_截圖：Big Five網站嘅三個版本，喺2026年12月9號擷取。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
