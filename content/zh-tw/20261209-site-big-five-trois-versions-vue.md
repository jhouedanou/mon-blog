---
title: "Big Five網站的三個Vue版本"
createdAt: "2026-12-09T17:00:00Z"
image: "/images/articles/bigfive-v3-nuxt-content.webp"
description: "Big Five網站的三個版本：先是Nuxt 2和BootstrapVue，然後是Nuxt 3和JSON檔案，最後是Nuxt Content。每一次都有Figma設計稿。"
searchIntent: "用Vue做的企業網站，怎麼從Nuxt 2加BootstrapVue，遷移到Nuxt 3加JSON檔案，再到Nuxt Content和Nuxt Studio？"
tags: ["開發", "nuxt", "氛圍編程"]
---

好吧，Big Five的網站現在已經是第三版了，我在這家公司當過數字解決方案總監。三個版本都是用Vue做的，而且都還在線上，所以我可以一個接一個地給你看。

這三次，一切都是從一份Figma設計稿開始的。每個版本之間不同的，是網站怎麼搭建，內容又放在哪裡。

## v1，Vue 2和BootstrapVue

![Big Five網站的第1版，頂部是一個大幅專案輪播，上方是Big Five的標誌](/images/articles/bigfive-v1-nuxt2-bootstrapvue.webp)

[第一版](https://big-five-abidjan.onrender.com/){target="_blank" rel="noopener"}跑在[Nuxt 2](https://v2.nuxt.com/){target="_blank" rel="noopener"}上，也就是Vue 2，搭配[BootstrapVue](https://bootstrap-vue.org/){target="_blank" rel="noopener"}，它把Bootstrap 4的元件帶到了Vue 2裡。一開啟就是一個大幅的專案輪播，有法語和英語兩種語言。內容放在JSON檔案裡，每個頁面、每種語言一個檔案，由第一版的Nuxt Content讀取。

Vue 2從[2023年12月31日](https://v2.vuejs.org/eol/){target="_blank" rel="noopener"}起就不再維護了，而BootstrapVue是為Vue 2做的。

## v2，Vue 3和JSON檔案

![Big Five網站的第2版，左邊是選單，紫色的畫面介紹這家公司，右邊是導航圓點](/images/articles/bigfive-v2-nuxt3-json.webp)

[第二版](https://bigfive-ip7v.onrender.com/){target="_blank" rel="noopener"}換到了Nuxt 3，也就是Vue 3，搭配[BootstrapVueNext](https://bootstrap-vue-next.github.io/bootstrap-vue-next/){target="_blank" rel="noopener"}，它為Bootstrap 5和Vue 3做同樣的事。公司介紹的文案、案例、解決方案和聯絡方式都在JSON檔案裡，頁面開啟時直接載入。在電腦上，首頁是一屏一屏瀏覽的，用滑鼠滾輪或者鍵盤，靠的是[Swiper](https://swiperjs.com/){target="_blank" rel="noopener"}。

![第2版的解決方案頁面，五列，每列有一張照片和一個圓形標誌，分別是Big City、Big CRM、Big Formations、Big Dashboard和Big Activations](/images/articles/bigfive-v2-solutions.webp)

「解決方案」那一部分的動畫是個挑戰。

## v3，Nuxt Content和一點氛圍編程

[第三版](https://www.bigfive.solutions/){target="_blank" rel="noopener"}就是今天bigfive.solutions上線的這一版，跑在Nuxt 4上，搭配[Nuxt Content](https://content.nuxt.com/){target="_blank" rel="noopener"}。沒有資料庫。文案放在Git倉庫裡的Markdown和YAML檔案中，在[Nuxt Studio](https://nuxt.studio/){target="_blank" rel="noopener"}裡編輯，它把每次修改作為一個提交儲存到GitHub，然後Vercel會自動重新部署網站。這一版，我也做了一點氛圍編程（vibe coding）。

三個版本現在都在[我的作品集](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}裡。

## 我最喜歡的

所以就這樣吧，在線上的是v3，但我最喜歡的是v2。

_截圖：Big Five網站的三個版本，截於2026年12月9日。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
