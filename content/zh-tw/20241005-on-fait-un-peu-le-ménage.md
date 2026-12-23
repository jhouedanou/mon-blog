---
title: "告別WordPress，改用Nuxt：該收拾屋子了"
image: "/images/articles/menage-image.webp"
createdAt: "2024-10-05"
id: 1
description: "告別WordPress，改用Nuxt：安全漏洞太多，外掛糾紛不斷，我又想用Markdown寫作。這裡介紹我在Vercel上的Nuxt Content新配置，以及接下來的計劃。"
searchIntent: "為什麼要放棄WordPress改用Nuxt：沒有修補的安全漏洞、外掛糾紛，還有用Markdown寫部落格的願望？"
tags: ["開發", "科技"]
summary: "我為什麼離開WordPress（安全漏洞、外掛、臃腫），改用基於Nuxt 3和Nuxt Content的部落格，以及當時還沒做完的事：設計和Open Graph預覽。"
---

我早就想找個好理由甩掉WordPress了，至少不再拿它當部落格引擎。這次我真動手了：我要告別WordPress，改用Nuxt。多年來我一直是這個CMS的狂熱擁護者，但我得承認，我用它越來越不自在。它簡單，又很容易改，給了我無窮的可能，可有些事情實在沒救：

- 漏洞實在太多了；
- 這個CMS的未來越來越取決於創始人的心情，他們會看自己跟作者的關係好不好，來[撤銷一些必備外掛的更新許可權](https://wptavern.com/impact-of-wpengines-ban-on-acf-plugin){target="_blank" rel="noopener"}；
- 我再說一遍：有些安全漏洞被發現快一年了，還是沒有修補。

## 用Nuxt Content的新配置

另外，用了一年VueJS和Nuxt之後，這些技術讓我下定了決心。所以上週初，我決定從頭來過，用了一套有點另類的配置：

1. 一個Feedburner上的RSS源，內容來自我的備用部落格jhouedanou.blogspot.com；
2. 一個Nuxt 3前端；
3. 全部託管在Vercel上。

後來我意識到，這個專案實在太實驗性，太像東拼西湊，我告訴自己可以做得更好。
所以新的配置是這樣的：全部用Nuxt（和Nuxt Content）。這個部落格的內容會從Markdown檔案生成，整個網站託管在Vercel上。

有些文章我以後再遷移過來。

接下來的步驟是：

- 加上Open Graph，還有一個分享功能，比如ShareIt；
- 找一個API來生成文章配圖：*DALL-E*要用的那種銀行卡，在象牙海岸根本辦不到，而Pexels的API不知為什麼總給我一些跟內容毫無關係的圖片，比如拿半裸的女人來給[Djamo那篇文章](/zh-cn/20240905-djamo-adieu-frais-de-rejet-bonjour-transferts-faciles-et-solde-discret)配圖。  
   *救星大概會是Unsplash*；
- 解決**設計**的問題：因為沒錯，houedanou.com從來沒有載入得這麼快過，但說實話，它很醜。

很快再見。

後來的故事：[新的純檔案部落格，用Markdown，沒有資料庫](/zh-cn/20241021-pendaison-de-cremaillere)，[從Vercel搬到Cloudflare Pages](/zh-cn/20260402-vercel-cloudflare-pages-migration)，然後是[遷移之後我丟掉的SEO，以及我怎麼把它找回來](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)。

---
*[Jean-Luc Houédanou](https://houedanou.com)，數字搬家工*
