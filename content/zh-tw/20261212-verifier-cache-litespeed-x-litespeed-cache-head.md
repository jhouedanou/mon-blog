---
title: "檢查LiteSpeed快取：curl -I的陷阱"
createdAt: "2026-12-12T15:00:00Z"
image: "/images/articles/pexels-serveur-disques-1148820.webp"
description: "用x-litespeed-cache頭檢查LiteSpeed快取：hit和miss是什麼意思，為什麼頁面已經快取了，curl -I卻可能顯示miss。"
searchIntent: "怎麼檢查WordPress網站的LiteSpeed快取是否生效，怎麼看x-litespeed-cache頭，為什麼HEAD請求（curl -I）會給出錯誤的miss？"
tags: ["教學", "系統管理", "wordpress", "開發", "linux"]
---

好吧，我是[阿必尚的接案網頁開發者](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}，我的WordPress網站跑在一台裝了[CyberPanel和OpenLiteSpeed](/zh-cn/20260327-cpanel-cyberpanel-migration)的VPS上，用LiteSpeed Cache外掛。為了檢查快取有沒有生效，我對一個頁面執行了 `curl -I`，得到的回答是 `miss`。我以為快取沒用，其實同一個頁面用GET請求時，明明好好地從快取裡出來。

要檢查LiteSpeed快取，就看真正的GET請求返回的 `x-litespeed-cache` 頭，連續兩次，而且不要登入網站。

![伺服器機架裡的一排硬碟，綠燈亮著](/images/articles/pexels-serveur-disques-1148820.webp)

## x-litespeed-cache頭說明什麼

LiteSpeed Cache啟用時，每個頁面都會返回 `x-litespeed-cache` 頭。[LiteSpeed文件](https://docs.litespeedtech.com/lscache/lscwp/installation/){target="_blank" rel="noopener"}列出了需要認識的幾個值：

- **`miss`**：頁面之前還沒快取，LiteSpeed剛把它存下來。第一次訪問或者剛清空快取時，這很正常。
- **`hit`**：頁面來自快取，PHP和資料庫什麼都沒幹。
- **`x-litespeed-cache-control: no-cache`**：因為某條排除規則，頁面是故意不用快取返回的。
- **完全沒有這個頭**：按文件的說法，快取配置有問題。

如果網站走QUIC.cloud的CDN，要看的頭叫 `x-qc-cache`，值同樣是 `hit` 和 `miss`。

## curl -I的陷阱

`curl -I` 傳送的是HEAD請求。按[MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/HEAD){target="_blank" rel="noopener"}的說法，HEAD請求索取的是伺服器對GET請求會返回的頭，不帶頁面內容。理論上，你看到的應該一樣。

在我的伺服器上，情況不是這樣。用HEAD時，`curl -I` 每次都回答 `miss`，而瀏覽器用GET時得到的是 `hit`。LiteSpeed文件裡完全沒提HEAD請求，而在同樣跑LiteSpeed的QUIC.cloud網站上，`curl -I` 確實會返回 `hit`。所以這取決於配置，也正因為這樣，不能靠 `curl -I` 來檢查快取。

## 用GET檢查LiteSpeed快取

這條命令傳送真正的GET請求，丟掉頁面內容，只顯示快取相關的頭：

```bash
curl -s -o /dev/null -D - https://example.com/ | grep -i x-litespeed
```

執行兩次。第一次的回答可能是 `miss`，因為頁面可能才剛被快取。第二次應該是 `hit`。如果一直是 `miss`，說明快取沒有留住這個頁面，就得去看外掛的排除規則。

兩點注意：

- **不要登入。** 按[外掛文件](https://docs.litespeedtech.com/lscache/lscwp/cache/){target="_blank" rel="noopener"}的說法，已登入使用者的頁面會進入私有快取，按IP地址和會話儲存。`curl` 不會發送你的Cookie，但登入了WordPress後台的瀏覽器會。請在無痕窗口裡測試。
- **測試對的地址。** 帶不帶 `www`，用 `http` 還是 `https`，對快取來說不是同一個頁面，而且重定向返回的是它自己的頭。

## 不用終端

在瀏覽器裡開啟開發者工具，進入「網路」標籤頁，重新載入頁面，點選第一行：`x-litespeed-cache` 頭就在響應頭裡。這是LiteSpeed文件給出的方法，同樣不要登入。

LiteSpeed還有一個線上工具，[check.lscache.io](https://check.lscache.io/){target="_blank" rel="noopener"}，它會告訴你頁面有沒有快取，並顯示各個頭。

## 查快取不再用curl -I

所以就這樣吧，`curl -I` 用來看狀態碼或重定向還是很方便，但查LiteSpeed快取，我不再用它了。我用GET檢查，查兩次，不登入，看 `x-litespeed-cache`。

_封面圖片：[Pexels](https://www.pexels.com/photo/1148820/){target="_blank" rel="noopener"}。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
