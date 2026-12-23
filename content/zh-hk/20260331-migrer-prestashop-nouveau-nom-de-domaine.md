---
title: "PrestaShop轉域名又唔會冇咗SEO排名"
image: "/images/articles/prestashop-migration-domaine.webp"
createdAt: "2026-03-31"
description: "PrestaShop轉域名又唔會冇咗SEO排名：資料庫、SSL、快取、301重新導向同Search Console，一步一步嚟，全部喺正式環境試過。"
updatedAt: "2026-11-08T12:00:00Z"
searchIntent: "點樣幫PrestaShop網店轉域名又唔會冇咗SEO排名：SSL、301重新導向、快取同Search Console？"
tags: ["教學", "開發"]
---

幫PrestaShop網店轉域名係個要小心嘅操作，有經驗嘅開發者都唔例外。資料庫、快取、SSL、SEO重新導向，陷阱真係唔少。以下係一份一步一步嘅指南，教你轉PrestaShop域名又唔會冇咗SEO排名，喺正式環境試過。

## 轉域名之前要準備啲咩

未郁手之前，準備好：

- 伺服器嘅SSH權限（最少都要有phpMyAdmin + FTP）
- 一份完整備份：檔案 + 資料庫
- 新域名嘅DNS已經設定好（A記錄同CNAME記錄指住伺服器）。如果經Cloudflare，就用Cloudflare嘅名稱伺服器將個域名交畀佢管，同[我由Vercel搬去Cloudflare Pages](/zh-hk/20260402-vercel-cloudflare-pages-migration)嗰篇文章嘅方案A一樣
- 一張準備好部署去新域名嘅SSL證書

> **黃金法則**：千祈唔好喺繁忙時間做。揀一個流量低嘅時段。

## 第1步：更新資料庫入面嘅網址

呢個係成個遷移嘅主要步驟。PrestaShop將域名儲存喺幾張資料表入面。登入phpMyAdmin或者MySQL命令列，執行：

```sql
-- Main shop URL table
UPDATE ps_shop_url 
SET domain = 'nouveau-domaine.com', 
    domain_ssl = 'nouveau-domaine.com' 
WHERE id_shop = 1;

-- Global configuration
UPDATE ps_configuration 
SET value = 'nouveau-domaine.com' 
WHERE name = 'PS_SHOP_DOMAIN';

UPDATE ps_configuration 
SET value = 'nouveau-domaine.com' 
WHERE name = 'PS_SHOP_DOMAIN_SSL';
```

⚠️ 如果你安裝嗰陣改過`ps_`前綴，記得跟住改。

### 檢查舊域名仲有冇殘留

舊域名有時喺設定嘅其他地方都會出現：

```sql
-- Find every occurrence
SELECT name, value FROM ps_configuration 
WHERE value LIKE '%ancien-domaine.com%';
```

要更新嘅有：

- 呢句查詢搵到嘅所有其他鍵；
- 第三方模組嘅網址（支付、統計分析等等）。

## 第2步：設定檔同`.htaccess`

好消息，域名唔係儲存喺PrestaShop嘅設定檔度。喺1.7同8.x版本，`app/config/parameters.php`儲存嘅係資料庫登入資料、安全金鑰同少少技術設定，冇域名（睇[官方參數範本](https://github.com/PrestaShop/PrestaShop/blob/8.2.x/app/config/parameters.yml.dist)）。喺1.6版本，`config/settings.inc.php`嘅作用一樣。淨係當資料庫都要搬去新伺服器，或者轉咗登入資料，你先需要郁呢啲檔案。

所以域名係喺資料庫度設定嘅（第1步），如果後台仲入到去，亦都可以喺後台設定：**Shop Parameters > Traffic & SEO**，商店網址嗰部分，「Shop domain」同「SSL domain」兩個欄位（[PrestaShop 8文件](https://docs.prestashop-project.org/v.8-documentation/user-guide/configuring-shop/shop-parameters/traffic/seo-and-urls)）。

要檢查嘅檔案係網店根目錄嘅`.htaccess`。喺入面搵舊域名，見到就換咗佢。

```bash
grep -n "ancien-domaine.com" .htaccess
```

## 第3步：SSL證書

如果你用Let's Encrypt，幫新域名產生一張新證書：

```bash
# With Certbot (Apache)
sudo certbot --apache -d nouveau-domaine.com -d www.nouveau-domaine.com

# With Certbot (Nginx / OpenLiteSpeed)
sudo certbot certonly --webroot -w /var/www/nouveau-domaine -d nouveau-domaine.com
```

喺CyberPanel上面（[我點解由cPanel轉用CyberPanel](/zh-hk/20260327-cpanel-cyberpanel-migration)）仲簡單：**Websites > List Websites > SSL > Issue SSL**。

跟住喺PrestaShop後台啟用SSL：
**Shop Parameters > General > Enable SSL**，同埋**Enable SSL on all pages**。

## 第4步：清快取

PrestaShop嘅快取好霸道。你唔清佢，就會不停兜圈。

```bash
# Delete the application cache
rm -rf var/cache/prod/* var/cache/dev/*
```

喺LiteSpeed或者OpenLiteSpeed上面，唔好指望用`lswsctrl`清呢個快取，因為佢淨係識啟動、停止或者重新載入伺服器（[OpenLiteSpeed原始碼](https://github.com/litespeedtech/openlitespeed/blob/master/dist/bin/lswsctrl){target="_blank" rel="noopener"}）。如果網店用咗LiteSpeed Cache模組，就喺PrestaShop後台清佢嘅快取（[LiteSpeed Cache for PrestaShop文件](https://docs.litespeedtech.com/lscache/lscps/){target="_blank" rel="noopener"}）。

你亦都可以經後台做：**Advanced Parameters > Performance > Clear cache**。

## 第5步：做301重新導向，唔好冇咗SEO排名

對SEO嚟講，呢步最重要。冇301重新導向，你儲返嚟嘅排名會冇晒。呢個網誌都經歷過，啲舊地址冇重新導向令我付出咗啲咩代價，我寫咗喺[搬站之後冇咗嘅SEO排名，我點樣攞返嚟](/zh-hk/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)。

喺舊域名度，將呢個`.htaccess`擺喺根目錄：

```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^(www\.)?ancien-domaine\.com$ [NC]
RewriteRule ^(.*)$ https://nouveau-domaine.com/$1 [R=301,L]
```

如果你用Nginx：

```nginx
server {
    server_name ancien-domaine.com www.ancien-domaine.com;
    return 301 https://nouveau-domaine.com$request_uri;
}
```

如果你用OpenLiteSpeed，就喺vhost度或者經CyberPanel加一條重寫規則。

> **呢啲重新導向最少要留一年**。Google處理域名變更需要時間，佢建議重新導向「盡可能保留得耐啲，一般最少1年」（[Google Search Central](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes){target="_blank" rel="noopener"}）。

## 第6步：更新第三方服務

逐個檢查：

- **Google Search Console**：將新域名加做資源，等301重新導向搞掂之後，用*Change of Address*（變更網址）工具；新舊兩個資源都一定要係你擁有嘅（[Search Console說明](https://support.google.com/webmasters/answer/9370220?hl=en){target="_blank" rel="noopener"}）
- **Google Analytics / Matomo**：更新網站網址
- **Google Merchant Center**：如果你有做Shopping廣告
- **支付模組**：更新callback/webhook網址（PayPal、Stripe、CinetPay等等）。唔改嘅話，付款確認會靜靜雞失敗
- **網站地圖**：喺後台或者你嘅SEO模組重新產生，再去Search Console提交
- **社交網絡同目錄網站**：凡係有舊域名出現嘅地方，都更新啲連結

## 第7步：遷移後嘅檢查

未宣佈遷移完成之前，確認以下幾點：

- ✅ 首頁經HTTPS正常載入
- ✅ 用新域名入到後台
- ✅ 落單流程由頭到尾都行得通（加入購物車 → 付款 → 確認）
- ✅ 交易電郵顯示嘅係正確嘅域名
- ✅ 由舊域名過嚟嘅301重新導向有效
- ✅ sitemap.xml開到，入面啲網址係啱嘅
- ✅ 產品圖片正常顯示（CMS內容入面冇寫死指去舊域名嘅網址）

## 額外步驟：多商店

如果你嘅PrestaShop設定咗做多商店模式，檢查吓**Advanced Parameters > Multistore**，確認舊域名冇仲掛喺度做使用中嘅商店。呢個係經典陷阱，會搞到重新導向不停循環。

## 「不過2026年喇，仲有邊個用PrestaShop？」

**多過你想像好多**。

喺非洲法語區，PrestaShop仍然係部署量好大嘅方案，原因好實際，佢係免費嘅開源電商CMS，每年35,000非洲法郎嘅共享寄存，求其一個都行得到。你唔需要用美元畀Shopify嘅訂閱費，筆付款可能因為一個地緣政治決定，一夜之間就畀人截住，亦都唔需要一個可以單方面決定閂晒成個地區帳戶嘅美國SaaS平台。

係，我對呢幾年霸佔咗網絡嘅SaaS模式有怨氣。不過講遠咗……PrestaShop係**你嘅**伺服器，**你嘅**資料庫，**你嘅**檔案。冇人可以截斷你入自己間舖嘅路。

喺法國同歐洲，PrestaShop仍然撐起緊[幾萬間網店](https://www.blogdumoderateur.com/woocommerce-shopify-prestashop-cms-e-commerce-francais/){target="_blank" rel="noopener"}，有中小企、手工藝人，仲有小眾品牌，佢哋冇預算，亦都唔想搬去一個每賣一單都要抽佣嘅平台。

所以係，後台介面仲係2010年代嘅樣，啲文件好容易令人蕩失路，有啲模組我哋寧願佢免費，好過喺市集賣80歐元，仲有嗰個模板系統，上手一啲都唔容易。

但係喺2026年，數碼主權已經變成日日都要面對嘅需要，手上有一件由頭到尾都歸你控制嘅電商工具，呢個優勢係好多現代方案畀唔到嘅。

PrestaShop好低調，但係仲有人用緊。

*2026年10月8號更新：第2步已經更正。同第一版講嘅相反，域名唔係儲存喺`parameters.php`或者`settings.inc.php`度，第1步提過嘅`PS_COOKIE_DOMAIN`鍵喺PrestaShop入面亦都唔存在（[原始碼](https://github.com/PrestaShop/PrestaShop)）。*

*2026年11月8號更正：第4步，喺OpenLiteSpeed上面，`lswsctrl`冇`purgeall`指令；正確嘅做法寫咗喺指令下面。第5步，重新導向嘅保留時間而家跟Google嘅建議，最少一年（原本寫嘅係「最少6至12個月」），Search Console嘅變更網址工具亦都加返出處。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，電商老兵，仲好自豪*
