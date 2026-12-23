---
title: "銀行卡俾唔到錢，我由cPanel搬咗去CyberPanel"
image: "/images/articles/cpanel-cyberpanel-migration.webp"
createdAt: "2026-03-27"
description: "加價，再加上西非經貨聯盟（UEMOA）嘅銀行卡俾人攔住：我點樣由cPanel搬去CyberPanel同OpenLiteSpeed，中咗啲咩伏，同埋TTFB點樣減到五分之一。"
updatedAt: "2026-10-08T12:00:00Z"
searchIntent: "喺西非，點樣將伺服器基建由cPanel搬去CyberPanel同OpenLiteSpeed。"
tags: ["教學", "開發", "非洲"]
---

我從來冇諗過會寫呢篇文章。將成套伺服器基建由cPanel搬去CyberPanel唔係小事，而且呢個決定係喺壓力之下急急腳做嘅，當時嘅地緣政治環境，做網站寄存嘅人冇一個估到。

## 用咗cPanel十幾年，價錢一路加

我同cPanel/WHM相處咗十幾年。同西非好多系統管理員一樣，我係用住呢個介面喺行內大嘅。開帳戶、設定域名、管理數據庫，咩都經WHM做。佢舒服、熟悉，而且好長時間價錢都仲合理。

跟住喺2019年，cPanel放棄咗固定價錢嘅授權模式，改為按帳戶數目收費，自此價錢年年加。照合作夥伴價（cPanel收寄存公司同授權經銷商嘅價錢）計，Solo授權2025年係每月16美元，2026年係18美元。Pro授權（最多30個帳戶）由27.25美元跳到32美元，一年加咗17%（[2025-2026年合作夥伴價目表，VPSBG有詳細介紹](https://www.vpsbg.eu/blog/cpanel-price-increase-2026){target="_blank" rel="noopener"}）。公開價仲衰，Solo係29.99美元，Pro係53.99美元（[cPanel官方價錢](https://cpanel.net/pricing/){target="_blank" rel="noopener"}），2025年就分別係26.99美元同46.99美元。當你管理緊幾十個網站，呢張單就好難講得過去。

不過講真，淨係cPanel加價，大概都未必令我搬。你會適應，會調整報價，呻幾句，然後繼續做。真正令我郁嘅，係2026年初發生嘅事。

## 西非經貨聯盟嘅銀行卡俾人攔住

2026年1月初，用UEMOA區（西非經濟貨幣聯盟）發行嘅銀行卡喺網上俾錢，開始失敗。由1月2號起，科特迪瓦航空同區內其他航空公司話畀客戶知，網上用卡買飛「暫時中止」（[Barid TV，2026年1月16號](https://barid.tv/2026/01/16/uemoa-le-bras-de-fer-des-paiements-en-ligne-gim-switch-defie-visa-et-mastercard/){target="_blank" rel="noopener"}）。原因唔係我最初寫嘅特朗普政府措施，而係區域銀行同業組織GIM-UEMOA嘅第31號決定，由BCEAO（西非國家中央銀行）批准。佢要求用區內發行嘅卡做嘅每一單交易，就算係行Visa或者Mastercard，都要經區域平台GIM-Switch轉接同結算。Visa同Mastercard冇準時跟住做。1月29號，佢哋收到最後通牒，要喺90日內合規（[Financial Afrik，2026年1月29號](https://www.financialafrik.com/2026/01/29/uemoa-les-cartes-visa-et-mastercard-ont-90-jours-pour-se-conformer/){target="_blank" rel="noopener"}）。所以呢件事係一場支付主權嘅爭端，捱打嘅就係我哋啲銀行卡。

具體落到我身上，就係差唔多成個月冇辦法俾cPanel授權嘅錢。張卡碌唔到。其他選擇（PayPal、Stripe）喺UEMOA區一係唔穩定，一係用唔到。而cPanel授權到期嗰陣，WHM會提你，初初好客氣，之後就越嚟越唔客氣。

當你管住幾個客戶嘅網站，呢件事帶嚟幾大壓力……你自己諗吓啦。每朝早，你檢查啲網站係咪仲在線。每晚，你擔心聽日個授權會唔會俾人停咗，啲網站會唔會開始出錯。

呢個決定就係喺咁嘅情況下急急腳做嘅。

## 由WHM/cPanel搬去CyberPanel + OpenLiteSpeed

部VPS本身就喺Hostinger，一部好夠力嘅伺服器，8個vCPU、32 GB RAM、400 GB NVMe，行AlmaLinux 9。所以硬件夠用，剩低要揀嘅就係控制台。

**CyberPanel贏出，有三個原因：**

**第一，佢免費。** 佢係開源嘅，由社群推動，冇授權費。當俾錢畀一間美國供應商變到咁麻煩，呢個係好大嘅賣點，因為以後都唔使再為續授權煩，永遠都唔使。

**第二，佢原生就帶住OpenLiteSpeed。** 唔使好似喺cPanel咁將Apache + Nginx + Engintron疊埋一齊。OpenLiteSpeed由安裝開始就已經整合好，效能嘅分別就係喺呢度。

**第三，介面夠現代又輕巧。** 用咗10年cPanel，你會預咗要受啲衝擊，但係CyberPanel比你想像中直觀。管理網站、數據庫、SSL證書，樣樣齊。（簽發證書㩒幾下就得，路徑我寫咗喺[幫PrestaShop網店轉域名嘅指南](/zh-hk/20260331-migrer-prestashop-nouveau-nom-de-domaine)度。）

## 用數字睇速度提升

喺一個用Newspaper主題（tagDiv）嘅WordPress網站上面，我哋量到嘅結果係咁：

### 之前（cPanel + Apache + Engintron/Nginx）

| 指標 | 數值 |
|---|---|
| TTFB（首位元組時間） | ~820 ms |
| 總載入時間 | 2-3秒 |
| WordPress後台 | 慢到極，有時一頁要15秒 |

### 之後（CyberPanel + OpenLiteSpeed + 優化）

| 指標 | 數值 |
|---|---|
| TTFB | ~170 ms |
| 總載入時間 | < 1秒 |
| WordPress後台 | 順暢，~600 ms |

即係TTFB減少咗差唔多80%。唔係全部都係OpenLiteSpeed嘅功勞，個提升嚟自幾個因素加埋：

- **OpenLiteSpeed**用LSAPI處理PHP，比Apache後面嘅PHP-FPM高效好多
- **LiteSpeed Cache**（WordPress外掛）原生用到伺服器嘅能力，同啲通用嘅快取外掛唔同
- **OPcache**設定得啱（512 MB記憶體，20,000個加速檔案）
- **Redis**用嚟做WordPress物件快取，每次載入慳返幾百個MySQL查詢（前提係要幫佢設上限，唔係嘅話[Redis最後會塞爆WordPress VPS嘅RAM](/zh-hk/20261031-redis-plein-vps-wordpress-vider-limiter)）
- **DNS**：我哋發現Hostinger嘅主域名伺服器已經死咗，每次解析都搞到延遲15秒。換咗做Cloudflare/Google，再用 `chattr +i` 鎖住

### 最終嘅技術組合

```
Client → Cloudflare CDN → OpenLiteSpeed → PHP 8.2 + OPcache → WordPress + Redis + LiteSpeed Cache → tuned MariaDB
```

同舊嗰套比：

```
Client → Cloudflare CDN → Nginx (Engintron) → Apache → PHP-FPM + OPcache → WordPress + W3 Total Cache → MariaDB
```

**層數少咗，延遲自然少咗。**

## 遇到嘅困難

過程唔係樣樣順利。以下係搞到我好煩嘅嘢：

### 1. 啟動嗰陣嘅503錯誤

第一次接觸CyberPanel，個網站就出503錯誤。診斷之後發現，vhost設定入面嘅LSAPI socket路徑壞咗。佢應該指去 `/tmp/lshttpd/example.sock`，但係設定入面有段斷咗嘅字元（`'d`）。我惟有打開OpenLiteSpeed嘅設定檔，人手執返好。

### 2. ionCube + PHP 8.4嘅伏

CyberPanel會好爽快咁裝 `lsphp84`（PHP 8.4），但係ionCube Loader同呢個版本唔兼容。結果PHP完全死鎖，冇一頁載入到，日誌出咗句睇唔明嘅 *"No request delivery notification has been received from LSAPI application, possible dead lock"*。解決方法係退返去 `lsphp82`。（喺CyberPanel更新呢啲 `lsphp` 套件嘅步驟，喺[我嗰篇更新PHP防範PHP2Shell嘅文章](/zh-hk/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)度。）

### 3. 冇同WHM對等嘅多帳戶管理

如果話cPanel/WHM有咩特別勁，就係管理經銷商帳戶同分隔權限。CyberPanel有套計劃同用戶嘅系統，但係冇咁仔細。對管理幾十個客戶網站嘅人嚟講，要重新諗過點安排。

### 4. 電郵搬遷

呢樣係最痛苦嘅。cPanel自帶成套電郵生態（Dovecot、Exim、SpamAssassin、各種網頁郵箱）。CyberPanel用Postfix + Dovecot，但係帳戶、過濾器同規則唔會自動搬。**要預留時間做呢件事。**

### 5. 冇法文文件

CyberPanel嘅社群講英文。當你夜晚9點幾仲喺阿比讓debug一個死都唔肯啟動嘅socket，你會發夢都想有份法文文件，但係冇呢樣嘢，呢個都係我寫呢篇文章嘅原因之一。

### 6. 一鍵備份

CyberPanel嘅自動備份功能用一句好可愛嘅錯誤訊息歡迎我：*"Invalid SSH key: SSH public key must start with a valid key type"*。生成嘅SSH金鑰格式唔啱。小事嚟嘅，但係當你已經好大壓力，呢種小事會用咗你一個鐘。

## 我學到啲咩

呢次被迫搬遷令我明白，喺西非做我哋呢行，**我哋對美國專有工具嘅依賴係一種系統性風險。**

當一個區域監管機構同兩個美國卡網絡之間嘅爭端，可以令你成個月俾唔到伺服器授權嘅錢，當UEMOA區暫停Visa/Mastercard支付，可以一夜之間卡死你盤生意，你就需要一個B計劃。而呢個B計劃就係開源。

CyberPanel同OpenLiteSpeed唔完美，但係佢哋免費、快，而且**冇人可以因為你張銀行卡碌唔到就截斷你嘅使用權。**

## 畀仲猶豫緊嘅人嘅建議

如果你喺非洲法語區管理伺服器，又諗緊搬遷，我有以下建議：

**先喺測試伺服器度做。** 開一部每月10美元嘅VPS，裝CyberPanel，搬一個唔緊要嘅網站。掂正式環境之前，先搞清楚啲分別。

**識用指令行。** CyberPanel有網頁介面，但係出事嗰陣（一定會出事），要靠SSH搞掂。如果你唔熟 `systemctl`、`vim` 同日誌，先去練吓。啲日誌已經唔喺cPanel以前放嘅地方，兩邊嘅位置我都寫咗喺[我嗰篇講WordPress網站俾人黑嘅文章](/zh-hk/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)度。

**前面留住Cloudflare。** 免費嘅Cloudflare CDN擺喺OpenLiteSpeed前面，係啱嘅組合，快取、SSL同DDoS防護全部免費。（如果係靜態網站或者Nuxt項目，Cloudflare甚至可以代替寄存商，我[將呢個網誌由Vercel搬去Cloudflare Pages](/zh-hk/20260402-vercel-cloudflare-pages-migration)嗰陣就係咁做。）

**至少預兩個星期。** 搬網站、設定DNS、測試、搬電郵，再加上走唔甩嘅bug，呢個係現實嘅最低限度。

**咩都要記低。** 每條指令、每次改設定檔、每個修正。下次星期四夜晚9點有個socket唔肯啟動，你就會多謝我。

## 結論

由cPanel搬去CyberPanel本來唔喺我計劃之內，啲壓力係真嘅，瞓唔着嘅夜晚都係真嘅。

但係今日，TTFB減到五分之一，授權費係零，仲重新擺脫咗對國際支付系統嘅依賴，我一啲都唔後悔。

原來件事同「唐納德叔叔」冇關係，但係呢場危機教識我，**喺非洲，數碼主權由揀自己嘅工具開始。**

*2026年10月8號更新：ionCube而家已經出咗PHP 8.4同8.5嘅載入器（[官方載入器頁面](https://www.ioncube.com/loaders.php)）。降級去 `lsphp82` 之前，先檢查裝咗嘅載入器版本同你嘅PHP版本夾唔夾。唔好喺PHP 8.2停留太耐仲有一個原因：2026年12月31號之後，佢就唔再收到安全修正（[PHP官方時間表](https://www.php.net/supported-versions.php)）。同日更正：呢篇文章嘅第一版將支付受阻歸咎於特朗普政府2026年1月嘅一項措施。其實係因為GIM-UEMOA嘅第31號決定（見上文）。2025年同2026年嘅價錢而家標明係cPanel合作夥伴價，旁邊附上公開價；原本寫2024年15.99美元嗰個數字，同cPanel任何價目表都對唔上，已經刪除。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，又一次皈依開源*
