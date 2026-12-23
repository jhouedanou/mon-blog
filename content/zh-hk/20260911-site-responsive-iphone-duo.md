---
title: "你個網站喺iPhone Duo上面係咪響應式？"
createdAt: "2026-09-11T20:01:00Z"
image: "/images/articles/pexels-imadclicks-19022728.webp"
description: "你個網站喺iPhone Duo上面睇得正唔正常？摺埋同打開嘅螢幕尺寸、Iphone Duo Preview工具，仲有嗰個令我發現自己網誌有保安漏洞嘅錯誤訊息。"
updatedAt: "2026-11-08"
searchIntent: "點樣測試網站喺iPhone Duo上面係咪響應式，摺埋同打開嘅螢幕尺寸係幾多，點解預覽工具會拒絕顯示一個其實容許嵌入嘅網站。"
tags: ["開發", "響應式設計", "工具", "蘋果", "保安"]
---

蘋果今個星期發佈咗佢第一部摺疊iPhone，iPhone Duo。我完全冇諗住買（[我部iPad mini](/zh-hk/20250615-ipados26)仲用得），但係同所有整網站嘅人一樣，我好快就諗到一個問題：我個網站喺佢上面係咩樣？

有個開發者啱啱出咗個小工具，用嚟測試網站喺iPhone Duo上面係咪響應式。我攞houedanou.com試咗，結果同我預期嘅唔同。

## iPhone Duo摺埋同打開嘅螢幕尺寸

呢部係第一部摺疊iPhone，行三星Galaxy Fold嘅路線（順帶一提，三星成場發佈會都喺度[串iPhone Duo](/zh-hk/20260911-samsung-tacle-iphone-duo-visibilite)）。摺埋嗰陣佢同本護照一樣大，外螢幕5.4吋（1398 × 2034像素）。打開之後係一部橫向嘅細平板，內螢幕7.6吋（1878 × 2670像素），機身6.48 × 4.64吋。

對整網站嘅人嚟講，即係一部機要應付兩種螢幕尺寸，訪客仲可能睇到一半打開部手機，由一種轉去另一種。以下係[蘋果技術規格](https://www.apple.com/iphone-duo/specs/){target="_blank" rel="noopener"}嘅數字，CSS像素係我自己換算嘅：

| | 外螢幕（摺埋） | 內螢幕（打開） |
|---|---|---|
| 對角線 | 5.4吋 | 7.6吋 |
| 解像度 | 1398 × 2034像素 | 1878 × 2670像素 |
| 像素密度 | 460 ppi | 430 ppi |
| CSS像素（我嘅估算，比率係3） | 大約466 × 678 | 大約890 × 626，橫向 |

![手上攞住一部摺疊智能手機，螢幕已經打開](/images/articles/pexels-imadclicks-19022728.webp)

## 用Iphone Duo Preview工具測試你個網站

佢叫Iphone Duo Preview，由Caleb Kalejaiye開發，佢喺X上面叫[Rapto](https://x.com/heyrapto)。你貼上網站地址，個網站就會喺一個iPhone Duo外框入面顯示。佢有兩種模式，*Single*係外螢幕，*Extended*係內螢幕。之後你就可以好似喺真手機上面咁瀏覽個網站。

佢免費，唔使登記，全部嘢都喺你個瀏覽器入面做。

你可以喺呢度試：[duo-responsive.vercel.app](https://duo-responsive.vercel.app/)

## houedanou.com喺iPhone Duo上面係咪響應式？

我貼咗呢個網誌嘅地址，得到嘅係咁：

```
This website doesn't allow embedded previews.
```

![Iphone Duo Preview工具冇顯示houedanou.com，出咗「This website doesn't allow embedded previews」](/images/articles/iphone-duo-preview-refus-embed.webp)

呢句訊息話個網站拒絕喺第三方頁面入面顯示。當刻我仲幾開心。一個唔畀人嵌入iframe嘅網站，係防範緊點擊劫持，即係將你個網站載入一個睇唔見嘅頁面，引訪客㩒到佢哋睇唔到嘅掣。呢種保護你設定一次就會唔記得咗。

問題係，我唔記得自己設定過喎。

## 檢查X-Frame-Options同CSP標頭

為咗穩陣，我睇咗伺服器傳返嚟嘅標頭：

```bash
curl -sI https://houedanou.com/ | grep -iE 'x-frame-options|content-security-policy'
```

咩都冇，冇 `X-Frame-Options`，亦都冇 `Content-Security-Policy`。跟住我喺另一個域名用iframe載入houedanou.com，個網站正常顯示。最後，我將example.com畀Rapto個工具，佢正常顯示，再畀houedanou.com佢，又俾佢拒絕多次。

所以係個工具錯咗，我個網站完全可以畀人嵌入，係個工具嘅預先檢查喺某個位出錯，原因我冇去深究。呢個項目先一日大，仲有時間慢慢成熟。

但係最緊要嘅係，呢次小調查令我知道，我個網站對點擊劫持完全冇保護，而我差啲就憑一句錯誤訊息，以為情況啱啱相反，閂咗個分頁就算。

所以喺發佈呢篇文章之前，我加返缺少嗰個標頭：

```
Content-Security-Policy: frame-ancestors 'self';
```

呢條指令話畀瀏覽器知，只有houedanou.com可以喺iframe入面顯示houedanou.com嘅頁面。佢唔影響網站自己載入嘅script、字型或者iframe，所以Disqus留言照用得。

令我覺得好笑嘅係，下次部署之後，Rapto個工具會對我個網站顯示一模一樣嘅訊息，不過今次，佢講嘅係真嘅 🙂

## 用Chrome DevTools做響應式測試

既然個工具唔肯答我，我就自己郁手[喺Chrome](/zh-hk/20260401-persistance-css-chrome-devtools)測試，模擬兩個螢幕。蘋果淨係公佈咗實體像素，所以我照近幾代iPhone嘅比率3嚟計，得出外螢幕大約466 × 678個CSS像素，內螢幕890 × 626。

兩種情況下個版面都企得穩：外螢幕單欄，內螢幕佔滿闊度，冇橫向溢出。

想喺你自己個網站測試：

1. 打開Chrome DevTools，㩒**Toggle device toolbar**（切換裝置工具列）轉去裝置模式。
2. 喺**Dimensions**（尺寸）清單揀**Edit**（編輯），再揀**Add custom device**（新增自訂裝置）（[Chrome文件](https://developer.chrome.com/docs/devtools/device-mode){target="_blank" rel="noopener"}）。
3. 整兩部裝置，「iPhone Duo摺埋」係466 × 678，「iPhone Duo打開」係890 × 626，裝置像素比（DPR）係3。
4. 喺兩者之間切換，每次重新載入頁面，睇吓有冇橫向捲軸或者俾人切咗嘅元素。

![一張線框草圖，隔籬擺住部智能手機](/images/articles/pexels-picjumbo-com-196644.webp)

不過我留意到，打開之後嘅內螢幕好闊，但係幾矮，闊890像素，高得626。我哋都習慣跟闊度測試斷點，但係喺呢部機上面，要睇實嘅係高度。固定嘅頁首、Cookie橫幅、電子報橫幅一擺，留返畀內容嘅位就唔多。

iPhone Duo就講到呢度。如果你用Rapto個工具測試網站，佢話你個網站拒絕預覽，唔好就咁信佢，自己去檢查吓啲標頭。你可能有驚喜，亦都可能係驚嚇。

*2026年11月8號更新：根據蘋果技術規格加咗螢幕尺寸表（連像素密度），同埋喺Chrome DevTools模擬兩個螢幕嘅步驟。*

---

*相片來源：Pexels上面嘅[Imad Clicks](https://www.pexels.com/@imadclicks/)同[picjumbo.com](https://www.pexels.com/@picjumbo-com-55570/)。截圖：[Iphone Duo Preview](https://duo-responsive.vercel.app/)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
