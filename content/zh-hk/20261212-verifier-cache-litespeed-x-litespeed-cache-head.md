---
title: "檢查LiteSpeed快取：curl -I嘅陷阱"
createdAt: "2026-12-12T15:00:00Z"
image: "/images/articles/pexels-serveur-disques-1148820.webp"
description: "用x-litespeed-cache標頭檢查LiteSpeed快取：hit同miss係咩意思，點解頁面明明快取咗，curl -I都可能顯示miss。"
searchIntent: "點樣檢查WordPress網站嘅LiteSpeed快取有冇用，點睇x-litespeed-cache標頭，點解HEAD請求（curl -I）會畀錯嘅miss？"
tags: ["教學", "系統管理", "wordpress", "開發", "linux"]
---

好啦，我係[阿比讓嘅自由身網頁開發者](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}，我啲WordPress網站行喺一部裝咗[CyberPanel同OpenLiteSpeed](/zh-hk/20260327-cpanel-cyberpanel-migration)嘅VPS上面，用LiteSpeed Cache外掛。為咗檢查快取有冇用，我對一個頁面行咗 `curl -I`，答案係 `miss`。我以為個快取冇用，其實同一個頁面用GET嗰陣，明明好哋哋由快取出嚟。

要檢查LiteSpeed快取，就睇真正GET請求嘅 `x-litespeed-cache` 標頭，連續兩次，而且唔好登入個網站。

![伺服器機架入面一排硬碟，着住綠燈](/images/articles/pexels-serveur-disques-1148820.webp)

## x-litespeed-cache標頭講啲咩

LiteSpeed Cache開咗嗰陣，每個頁面都會傳返 `x-litespeed-cache` 標頭。[LiteSpeed文件](https://docs.litespeedtech.com/lscache/lscwp/installation/){target="_blank" rel="noopener"}列咗要識嘅數值：

- **`miss`**：頁面之前未快取，LiteSpeed啱啱先儲存咗佢。第一次去或者啱啱清完快取，呢個好正常。
- **`hit`**：頁面嚟自快取，PHP同數據庫咩都冇做過。
- **`x-litespeed-cache-control: no-cache`**：因為某條排除規則，頁面係特登唔用快取傳返嚟嘅。
- **完全冇呢個標頭**：照文件講，快取設定有問題。

如果網站行QUIC.cloud嘅CDN，要睇嘅標頭叫 `x-qc-cache`，數值一樣係 `hit` 同 `miss`。

## curl -I嘅陷阱

`curl -I` 傳嘅係HEAD請求。照[MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/HEAD){target="_blank" rel="noopener"}講，HEAD請求要嘅係伺服器對GET會傳返嘅標頭，冇頁面內容。理論上，你見到嘅應該一樣。

喺我部伺服器上面，就唔係咁。用HEAD嗰陣，`curl -I` 次次都答 `miss`，而瀏覽器用GET就攞到 `hit`。LiteSpeed文件完全冇提過HEAD請求，而喺同樣行LiteSpeed嘅QUIC.cloud網站，`curl -I` 真係會傳返 `hit`。所以要睇設定，亦都正因為咁，唔可以靠 `curl -I` 嚟檢查快取。

## 用GET檢查LiteSpeed快取

呢條指令傳真正嘅GET請求，掉咗頁面內容，淨係顯示快取嘅標頭：

```bash
curl -s -o /dev/null -D - https://example.com/ | grep -i x-litespeed
```

行兩次。第一次嘅答案可以係 `miss`，因為頁面可能啱啱先快取。第二次應該係 `hit`。如果一直都係 `miss`，即係快取留唔住呢個頁面，就要去睇外掛嘅排除規則。

兩樣要小心：

- **唔好登入。** 照[外掛文件](https://docs.litespeedtech.com/lscache/lscwp/cache/){target="_blank" rel="noopener"}講，登入咗嘅用戶嘅頁面會入私人快取，按IP地址同工作階段儲存。`curl` 唔會傳你啲Cookie，但係登入咗WordPress後台嘅瀏覽器會。喺無痕視窗度測試啦。
- **測試啱嘅地址。** 有冇 `www`，用 `http` 定 `https`，對快取嚟講唔係同一個頁面，而且重新導向傳返嘅係佢自己嘅標頭。

## 唔用終端機

喺瀏覽器打開開發人員工具，去「網絡」分頁，重新載入頁面，㩒第一行：`x-litespeed-cache` 標頭就喺回應標頭入面。呢個係LiteSpeed文件講嘅方法，一樣唔好登入。

LiteSpeed仲有個網上工具，[check.lscache.io](https://check.lscache.io/){target="_blank" rel="noopener"}，佢會話你知頁面有冇快取，仲會顯示啲標頭。

## 查快取唔再用curl -I

所以就係咁啦，`curl -I` 用嚟睇狀態碼或者重新導向仲係好方便，但係查LiteSpeed快取，我冇再用佢。我用GET查，查兩次，唔登入，睇 `x-litespeed-cache`。

_封面相片：[Pexels](https://www.pexels.com/photo/1148820/){target="_blank" rel="noopener"}。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
