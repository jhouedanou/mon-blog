---
title: "同WordPress講拜拜，轉用Nuxt：係時候執屋喇"
image: "/images/articles/menage-image.webp"
createdAt: "2024-10-05"
id: 1
description: "同WordPress講拜拜，轉用Nuxt：保安漏洞太多，外掛紛爭不斷，我又想用Markdown寫嘢。呢度介紹我喺Vercel上面嘅Nuxt Content新配置，同埋之後嘅計劃。"
searchIntent: "點解要放棄WordPress轉用Nuxt：冇人修補嘅保安漏洞、外掛紛爭，仲有想用Markdown寫網誌？"
tags: ["開發", "科技"]
summary: "我點解離開WordPress（保安漏洞、外掛、臃腫），轉用以Nuxt 3同Nuxt Content整嘅網誌，同埋當時仲未做嘅嘢：設計同Open Graph預覽。"
---

我好耐之前就想搵個好藉口甩咗WordPress佢，至少唔再攞佢嚟做網誌引擎。今次我真係郁手喇：我要離開WordPress，轉用Nuxt。咁多年嚟我都係呢個CMS嘅死忠擁躉，但係我要認，我用佢用得越嚟越唔自在。佢夠簡單，又好易改，畀咗我無限可能，不過有啲嘢真係冇得救：

- 漏洞實在太多；
- 呢個CMS嘅前途越嚟越睇創辦人嘅心情，佢哋會睇吓自己同個作者夾唔夾，嚟[收返一啲必備外掛嘅更新權限](https://wptavern.com/impact-of-wpengines-ban-on-acf-plugin){target="_blank" rel="noopener"}；
- 我再講多次：有啲保安漏洞畀人發現咗成年咁滯，到而家都仲未修補。

## 用Nuxt Content嘅新配置

另外，用咗一年VueJS同Nuxt之後，呢啲技術令我落定決心。所以上個禮拜頭，我決定由頭嚟過，用咗一套有啲另類嘅配置：

1. 一個Feedburner上面嘅RSS feed，內容嚟自我嘅後備網誌jhouedanou.blogspot.com；
2. 一個Nuxt 3前端；
3. 全部寄存喺Vercel。

之後我先發覺，呢個項目實在太實驗性，太似東拼西湊，我同自己講可以做得好啲。
所以新嘅配置係咁：全部用Nuxt（同Nuxt Content）。呢個網誌嘅內容會由Markdown檔案生成，成個網站寄存喺Vercel。

有啲文章我遲啲先搬過嚟。

跟住落嚟要做嘅係：

- 加Open Graph，同埋一個分享功能，例如ShareIt；
- 搵個API嚟生成文章配圖：*DALL-E*要用嗰種銀行卡，喺科特迪瓦根本攞唔到，而Pexels嘅API唔知點解成日畀啲同內容完全冇關係嘅圖我，例如用半裸嘅女人嚟襯[Djamo嗰篇文章](/zh-hk/20240905-djamo-adieu-frais-de-rejet-bonjour-transferts-faciles-et-solde-discret)。  
   *救星應該會係Unsplash*；
- 搞掂**設計**嘅問題：因為冇錯，houedanou.com從來未試過載入得咁快，但係老實講，佢好樣衰。

好快再見。

之後嘅故事：[新嘅純檔案網誌，用Markdown，冇資料庫](/zh-hk/20241021-pendaison-de-cremaillere)，[由Vercel搬去Cloudflare Pages](/zh-hk/20260402-vercel-cloudflare-pages-migration)，跟住係[搬完之後我冇咗嘅SEO，同埋我點樣攞返佢](/zh-hk/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)。

---
*[Jean-Luc Houédanou](https://houedanou.com)，數碼搬屋佬*
