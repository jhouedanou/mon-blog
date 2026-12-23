---
title: "銀行卡付不了款，我從cPanel遷到了CyberPanel"
image: "/images/articles/cpanel-cyberpanel-migration.webp"
createdAt: "2026-03-27"
description: "漲價，加上西非經貨聯盟（UEMOA）的銀行卡被攔：我怎麼從cPanel遷移到CyberPanel和OpenLiteSpeed，路上踩了哪些坑，以及TTFB怎麼降到了五分之一。"
updatedAt: "2026-10-08T12:00:00Z"
searchIntent: "在西非，怎麼把伺服器基礎設施從cPanel遷移到CyberPanel和OpenLiteSpeed。"
tags: ["教學", "開發", "非洲"]
---

我從沒想過會寫這篇文章。把整套伺服器基礎設施從cPanel遷移到CyberPanel可不是小事，而且這個決定是在壓力下匆忙做出來的，當時的地緣政治背景，做網站託管的人誰都沒料到。

## 用了十多年cPanel，價格一路上漲

我跟cPanel/WHM打交道已經十多年了。跟西非的很多系統管理員一樣，我是用著這個介面在職業上成長起來的。開帳戶、配置域名、管理資料庫，什麼都透過WHM。它舒服、熟悉，而且很長時間裡價格都還合理。

然後在2019年，cPanel放棄了固定價格的許可證模式，改成按帳戶數收費，從那以後價格年年漲。按合作伙伴價（cPanel賣給託管公司和許可證經銷商的價格），Solo許可證2025年是每月16美元，2026年是18美元。Pro許可證（最多30個帳戶）從27.25美元跳到32美元，一年漲了17%（[2025-2026年合作伙伴價目表，VPSBG有詳細介紹](https://www.vpsbg.eu/blog/cpanel-price-increase-2026){target="_blank" rel="noopener"}）。公開價更糟，Solo是29.99美元，Pro是53.99美元（[cPanel官方價格](https://cpanel.net/pricing/){target="_blank" rel="noopener"}），而2025年分別是26.99美元和46.99美元。當你管理著幾十個網站時，這筆帳單就很難說得過去了。

不過說實話，光是cPanel漲價，大概還不足以讓我搬家。你會適應，會調整報價，抱怨幾句，然後接著幹。真正讓我動起來的，是2026年初發生的事。

## 西非經貨聯盟的銀行卡被攔

2026年1月初，用UEMOA區域（西非經濟貨幣聯盟）發行的銀行卡在網上付款，開始失敗。從1月2日起，象牙海岸航空和該地區的其他航空公司告訴客戶，線上刷卡購票「暫時中止」（[Barid TV，2026年1月16日](https://barid.tv/2026/01/16/uemoa-le-bras-de-fer-des-paiements-en-ligne-gim-switch-defie-visa-et-mastercard/){target="_blank" rel="noopener"}）。原因不是我最初寫的川普政府的某項措施，而是區域銀行間組織GIM-UEMOA的第31號決定，由BCEAO（西非國家中央銀行）批准。它要求用該區域發行的卡做的每一筆交易，即使走的是Visa或Mastercard，也必須經過區域平台GIM-Switch路由和清算。Visa和Mastercard沒有按時照辦。1月29日，它們收到了90天內合規的最後通牒（[Financial Afrik，2026年1月29日](https://www.financialafrik.com/2026/01/29/uemoa-les-cartes-visa-et-mastercard-ont-90-jours-pour-se-conformer/){target="_blank" rel="noopener"}）。所以這是一場關於支付主權的爭端，捱打的卻是我們的銀行卡。

具體到我身上，就是差不多一個月沒法支付cPanel許可證的費用。卡刷不過去了。替代方案（PayPal、Stripe）在UEMOA區域要麼不穩定，要麼用不了。而cPanel許可證到期時，WHM會提醒你，一開始挺客氣，後來就越來越不客氣。

當你管著好幾個客戶的網站時，這會帶來多大的壓力……你自己想像吧。每天早上，你檢查網站是不是還線上。每天晚上，你擔心許可證明天會不會被停用，網站會不會開始報錯。

這個決定就是在這樣的情況下匆忙做出來的。

## 從WHM/cPanel遷移到CyberPanel + OpenLiteSpeed

VPS本來就在Hostinger上，一台很強的伺服器，8個vCPU、32 GB記憶體、400 GB NVMe，系統是AlmaLinux 9。所以硬體夠用，剩下要選的就是控制面板。

**CyberPanel勝出，有三個理由：**

**第一，它免費。** 它是開源的，由社群推動，沒有許可證費用。當給一家美國供應商付款變得這麼麻煩時，這是個巨大的優勢，因為再也不用為續許可證發愁了，永遠不用。

**第二，它原生自帶OpenLiteSpeed。** 不用像在cPanel上那樣把Apache + Nginx + Engintron疊在一起。OpenLiteSpeed從安裝起就整合好了，效能上的差別就在這裡。

**第三，介面現代又輕便。** 用了10年cPanel，你會以為要受點衝擊，但CyberPanel比想像中直觀。管理網站、資料庫、SSL證書，都有。（簽發證書只要點幾下，具體路徑我寫在了[給PrestaShop商店更換域名的指南](/zh-cn/20260331-migrer-prestashop-nouveau-nom-de-domaine)裡。）

## 用數字看速度提升

在一個使用Newspaper主題（tagDiv）的WordPress網站上，我們測到的結果是這樣的：

### 之前（cPanel + Apache + Engintron/Nginx）

| 指標 | 數值 |
|---|---|
| TTFB（首位元組時間） | ~820 ms |
| 總載入時間 | 2-3秒 |
| WordPress後台 | 極慢，有時一個頁面要15秒 |

### 之後（CyberPanel + OpenLiteSpeed + 最佳化）

| 指標 | 數值 |
|---|---|
| TTFB | ~170 ms |
| 總載入時間 | < 1秒 |
| WordPress後台 | 流暢，~600 ms |

也就是說TTFB減少了將近80%。這不全是OpenLiteSpeed的功勞，提升來自幾個因素的組合：

- **OpenLiteSpeed**透過LSAPI處理PHP，比Apache後面的PHP-FPM高效得多
- **LiteSpeed Cache**（WordPress外掛）原生利用伺服器的能力，這跟通用的快取外掛不一樣
- **OPcache**配置得當（512 MB記憶體，20,000個加速檔案）
- **Redis**用於WordPress物件快取，每次載入省掉幾百個MySQL查詢（前提是給它設上限，不然[Redis最後會佔滿WordPress VPS的記憶體](/zh-cn/20261031-redis-plein-vps-wordpress-vider-limiter)）
- **DNS**：我們發現Hostinger的主域名伺服器已經掛了，每次解析都造成15秒延遲。換成Cloudflare/Google，再用 `chattr +i` 鎖定

### 最終的技術棧

```
Client → Cloudflare CDN → OpenLiteSpeed → PHP 8.2 + OPcache → WordPress + Redis + LiteSpeed Cache → tuned MariaDB
```

跟舊的比一下：

```
Client → Cloudflare CDN → Nginx (Engintron) → Apache → PHP-FPM + OPcache → WordPress + W3 Total Cache → MariaDB
```

**層數少了，延遲也就少了。**

## 遇到的困難

過程並不是一帆風順。下面是讓我頭疼的幾件事：

### 1. 啟動時的503錯誤

第一次接觸CyberPanel，網站就顯示503錯誤。診斷髮現，vhost配置裡的LSAPI套接字路徑壞了。它本該指向 `/tmp/lshttpd/example.sock`，配置裡卻有一段被截斷的字元（`'d`）。我只好開啟OpenLiteSpeed的配置檔案，手動改好。

### 2. ionCube + PHP 8.4的坑

CyberPanel會很痛快地裝上 `lsphp84`（PHP 8.4），但ionCube Loader跟這個版本不相容。結果PHP徹底死鎖，沒有一個頁面能載入，日誌裡是一條看不懂的 *"No request delivery notification has been received from LSAPI application, possible dead lock"*。解決辦法是退回 `lsphp82`。（在CyberPanel上更新這些 `lsphp` 包的步驟，寫在[我那篇更新PHP防範PHP2Shell的文章](/zh-cn/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)裡。）

### 3. 沒有相當於WHM的多帳戶管理

如果說cPanel/WHM有什麼特別強的地方，那就是管理經銷商帳戶和許可權分離。CyberPanel有套餐和使用者系統，但沒那麼細。對管理幾十個客戶網站的人來說，組織方式得重新想一遍。

### 4. 郵件遷移

這是最痛苦的一點。cPanel自帶一整套郵件生態（Dovecot、Exim、SpamAssassin、各種網頁郵箱）。CyberPanel用的是Postfix + Dovecot，但帳戶、過濾器和規則的遷移不是自動的。**要給它留出時間。**

### 5. 缺少法語文件

CyberPanel的社群說英語。當你晚上9點多還在阿必尚除錯一個死活不肯啟動的套接字時，你會夢想有份法語文件，可它不存在，這也是我寫這篇文章的原因之一。

### 6. 一鍵備份

CyberPanel的自動備份功能用一條可愛的錯誤資訊迎接了我：*"Invalid SSH key: SSH public key must start with a valid key type"*。生成的SSH金鑰格式不對。只是個細節，但當你已經壓力很大時，這種細節會讓你搭進去一個小時。

## 我學到了什麼

這次被迫的遷移讓我明白，在西非幹我們這一行，**我們對美國專有工具的依賴是一種系統性風險。**

當一個區域監管機構和兩家美國銀行卡網路之間的爭端，能讓你一個月付不了伺服器許可證的錢，當UEMOA區域暫停Visa/Mastercard支付，能讓你的生意一夜之間卡住，你就需要一個B計劃。而這個B計劃就是開源。

CyberPanel和OpenLiteSpeed並不完美，但它們免費、快，而且**沒有人能因為你的銀行卡刷不過去就切斷你的訪問。**

## 給還在猶豫的人的建議

如果你在非洲法語區管理伺服器，正在考慮遷移，我的建議是這些：

**先在測試伺服器上做。** 開一台每月10美元的VPS，裝上CyberPanel，遷移一個不重要的網站。動生產環境之前，先弄清楚兩者的差別。

**掌握命令列。** CyberPanel有網頁介面，但出問題的時候（一定會出問題），得靠SSH來解決。如果你對 `systemctl`、`vim` 和日誌不熟，先去練練。日誌已經不在cPanel原來放的地方了，兩邊的位置我都寫在了[我那篇講WordPress網站被黑的文章](/zh-cn/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)裡。

**前面留著Cloudflare。** 免費的Cloudflare CDN放在OpenLiteSpeed前面，是很好的組合，快取、SSL和DDoS防護全都免費。（如果是靜態網站或Nuxt專案，Cloudflare甚至可以代替託管商，我[把這個部落格從Vercel遷到Cloudflare Pages](/zh-cn/20260402-vercel-cloudflare-pages-migration)時就是這麼做的。）

**至少預留兩週。** 遷移網站、配置DNS、測試、遷移郵件，再加上躲不掉的bug，這是比較現實的最低限度。

**什麼都記下來。** 每條命令、每次改配置檔案、每個修復。下次星期四晚上9點有個套接字不肯啟動時，你會感謝我的。

## 結論

從cPanel遷移到CyberPanel本來不在我的計劃裡，壓力是真的，失眠的夜晚也是真的。

但是今天，TTFB降到了五分之一，許可證費用為零，還重新擺脫了對國際支付系統的依賴，我一點都不後悔。

結果這事跟「唐納德大叔」沒有關係，但這場危機讓我明白，**在非洲，數位主權從選擇自己的工具開始。**

*2026年10月8日更新：ionCube現在已經發布了PHP 8.4和8.5的載入器（[官方載入器頁面](https://www.ioncube.com/loaders.php)）。在降級到 `lsphp82` 之前，先檢查裝好的載入器版本是否跟你的PHP版本一致。不要在PHP 8.2上久留還有一個原因：2026年12月31日之後，它就不再收到安全修復了（[PHP官方時間表](https://www.php.net/supported-versions.php)）。同日更正：這篇文章的第一版把支付受阻歸咎於川普政府2026年1月的一項措施。實際上它來自GIM-UEMOA的第31號決定（見上文）。2025年和2026年的價格現在標明為cPanel合作伙伴價，並附上公開價；原來寫的2024年15.99美元這個數字，跟cPanel的任何價目表都對不上，已經刪掉。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，又一次皈依開源*
