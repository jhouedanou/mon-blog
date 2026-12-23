---
title: "你的網站在iPhone Duo上是響應式的嗎？"
createdAt: "2026-09-11T20:01:00Z"
image: "/images/articles/pexels-imadclicks-19022728.webp"
description: "你的網站在iPhone Duo上顯示正常嗎？摺疊和展開時的螢幕尺寸、Iphone Duo Preview工具，還有那個讓我發現自己部落格安全漏洞的報錯。"
updatedAt: "2026-11-08"
searchIntent: "怎麼測試網站在iPhone Duo上是否響應式，摺疊和展開時的螢幕尺寸是多少，為什麼預覽工具會拒絕顯示一個其實允許被嵌入的網站。"
tags: ["開發", "響應式設計", "工具", "蘋果", "資安"]
---

蘋果這週發布了它的第一款摺疊iPhone，iPhone Duo。我完全沒打算買（[我的iPad mini](/zh-cn/20250615-ipados26)還能用），但跟所有做網站的人一樣，我很快就想到一個問題：我的網站在它上面是什麼樣子？

有個開發者剛發布了一個小工具，用來測試網站在iPhone Duo上是不是響應式的。我拿houedanou.com試了試，結果跟我想的不一樣。

## iPhone Duo摺疊和展開時的螢幕尺寸

這是第一款摺疊iPhone，走的是三星Galaxy Fold的路子（順帶一提，三星在整場發布會期間都在[嘲笑iPhone Duo](/zh-cn/20260911-samsung-tacle-iphone-duo-visibilite)）。摺疊時它跟護照一樣大，外屏5.4英寸（1398 × 2034像素）。展開後是一台橫向的小平板，內屏7.6英寸（1878 × 2670像素），機身6.48 × 4.64英寸。

對做網站的人來說，這意味著一台裝置上要應付兩種螢幕尺寸，訪客還可能看到一半就展開手機，從一種切到另一種。下面是[蘋果的技術規格](https://www.apple.com/iphone-duo/specs/){target="_blank" rel="noopener"}裡的數字，CSS像素是我自己換算的：

| | 外屏（摺疊） | 內屏（展開） |
|---|---|---|
| 對角線 | 5.4英寸 | 7.6英寸 |
| 解析度 | 1398 × 2034像素 | 1878 × 2670像素 |
| 像素密度 | 460 ppi | 430 ppi |
| CSS像素（我的估算，比率為3） | 約466 × 678 | 約890 × 626，橫向 |

![手裡拿著一台摺疊智慧手機，螢幕已展開](/images/articles/pexels-imadclicks-19022728.webp)

## 用Iphone Duo Preview工具測試你的網站

它叫Iphone Duo Preview，由Caleb Kalejaiye開發，他在X上的名字是[Rapto](https://x.com/heyrapto)。你把網站地址貼上進去，網站就會顯示在一個iPhone Duo外框裡。它有兩種模式，*Single*對應外屏，*Extended*對應內屏。然後你就可以像在真手機上一樣瀏覽網站。

它免費，不用註冊，一切都在你的瀏覽器裡進行。

你可以在這裡試試：[duo-responsive.vercel.app](https://duo-responsive.vercel.app/)

## houedanou.com在iPhone Duo上是響應式的嗎？

我貼上了這個部落格的地址，得到的是這個：

```
This website doesn't allow embedded previews.
```

![Iphone Duo Preview工具沒有顯示houedanou.com，而是顯示「This website doesn't allow embedded previews」](/images/articles/iphone-duo-preview-refus-embed.webp)

這條資訊說，網站拒絕顯示在第三方頁面裡。當時我還挺高興的。一個不讓自己被嵌進iframe的網站，是在防範點選劫持，也就是把你的網站載入到一個看不見的頁面裡，讓訪客點到他們看不見的按鈕。這種防護你設定一次就會忘掉。

可問題是，我不記得自己設定過。

## 檢查X-Frame-Options和CSP頭

為了心裡有數，我看了一下伺服器返回的頭資訊：

```bash
curl -sI https://houedanou.com/ | grep -iE 'x-frame-options|content-security-policy'
```

什麼都沒有，沒有 `X-Frame-Options`，也沒有 `Content-Security-Policy`。接著我從另一個域名用iframe載入houedanou.com，網站正常顯示。最後，我把example.com交給Rapto的工具，它正常顯示了，再給它houedanou.com，又被拒絕了一次。

所以是工具錯了，我的網站完全可以被嵌入，是工具的預先檢查在某個地方出了錯，原因我沒去深究。這個專案才上線一天，還有時間慢慢成熟。

但最重要的是，這次小調查讓我知道，我的網站對點選劫持毫無防護，而我差點就憑一條報錯資訊，以為情況正好相反，關掉標籤頁走人了。

所以在發布這篇文章之前，我加上了缺少的那個頭：

```
Content-Security-Policy: frame-ancestors 'self';
```

這條指令告訴瀏覽器，只有houedanou.com有權在iframe裡顯示houedanou.com的頁面。它不影響網站自己載入的指令碼、字型或iframe，所以Disqus評論照常能用。

讓我覺得好笑的是，下次部署之後，Rapto的工具會對我的網站顯示一模一樣的資訊，只不過這一次，它說的是真的 🙂

## 用Chrome開發者工具做響應式測試

既然工具不肯回答我，我就自己動手[在Chrome裡](/zh-cn/20260401-persistance-css-chrome-devtools)測試，模擬兩塊螢幕。蘋果只公佈了物理像素，所以我按近幾代iPhone的比率3來算，得出外屏大約466 × 678個CSS像素，內屏890 × 626。

兩種情況下佈局都沒問題：外屏單欄，內屏佔滿寬度，沒有橫向溢位。

想在你自己的網站上測試：

1. 開啟Chrome開發者工具，點選**Toggle device toolbar**（切換裝置工具欄）進入裝置模式。
2. 在**Dimensions**（尺寸）列表裡選擇**Edit**（修改），再選**Add custom device**（新增自定義裝置）（[Chrome文件](https://developer.chrome.com/docs/devtools/device-mode){target="_blank" rel="noopener"}）。
3. 建立兩個裝置，「iPhone Duo摺疊」為466 × 678，「iPhone Duo展開」為890 × 626，裝置像素比（DPR）為3。
4. 在兩者之間切換，每次重新載入頁面，看看有沒有橫向捲軸或被截斷的元素。

![一張線框草圖，旁邊放著一部智慧手機](/images/articles/pexels-picjumbo-com-196644.webp)

不過我注意到，展開後的內屏很寬，但相當矮，寬890像素，高只有626。我們都習慣按寬度測試斷點，但在這台裝置上，要盯著的是高度。固定的頁頭、Cookie橫幅、新聞通訊橫幅一擺，留給內容的地方就不多了。

iPhone Duo就說到這裡。如果你用Rapto的工具測試網站，它告訴你網站拒絕預覽，別光聽它的，自己去檢查一下頭資訊。你可能會有個驚喜，也可能是驚嚇。

*2026年11月8日更新：根據蘋果的技術規格添加了螢幕尺寸表（含像素密度），以及在Chrome開發者工具裡模擬兩塊螢幕的步驟。*

---

*圖片來源：Pexels上的[Imad Clicks](https://www.pexels.com/@imadclicks/)和[picjumbo.com](https://www.pexels.com/@picjumbo-com-55570/)。截圖：[Iphone Duo Preview](https://duo-responsive.vercel.app/)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
