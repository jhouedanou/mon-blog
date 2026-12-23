---
title: "PrestaShop更換域名又不丟SEO排名"
image: "/images/articles/prestashop-migration-domaine.webp"
createdAt: "2026-03-31"
description: "PrestaShop更換域名又不丟SEO排名：資料庫、SSL、快取、301重定向和Search Console，一步一步來，全部在生產環境裡試過。"
updatedAt: "2026-11-08T12:00:00Z"
searchIntent: "怎麼給PrestaShop商店更換域名又不丟SEO排名：SSL、301重定向、快取和Search Console？"
tags: ["教學", "開發"]
---

給PrestaShop商店換域名是個要小心的操作，有經驗的開發者也不例外。資料庫、快取、SSL、SEO重定向，坑還真不少。下面是一份一步一步的指南，教你更換PrestaShop域名又不丟SEO排名，在生產環境裡試過。

## 換域名之前要準備什麼

動手之前，先準備好：

- 伺服器的SSH許可權（最起碼要有phpMyAdmin + FTP）
- 一份完整備份：檔案 + 資料庫
- 新域名的DNS已經配置好（A記錄和CNAME記錄指向伺服器）。如果走Cloudflare，就通過Cloudflare的域名伺服器把域名交給它管，跟[我從Vercel遷移到Cloudflare Pages](/zh-cn/20260402-vercel-cloudflare-pages-migration)那篇文章裡的方案A一樣
- 一張準備好部署到新域名上的SSL證書

> **黃金法則**：永遠不要在高峰時段做這件事。選一個流量低的時段。

## 第1步：更新資料庫裡的網址

這是整個遷移的主要步驟。PrestaShop把域名存在好幾張表裡。登入phpMyAdmin或MySQL命令列，執行：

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

⚠️ 如果你安裝時改過`ps_`字首，記得相應調整。

### 檢查舊域名還有沒有殘留

舊域名有時候也會出現在配置的其他地方：

```sql
-- Find every occurrence
SELECT name, value FROM ps_configuration 
WHERE value LIKE '%ancien-domaine.com%';
```

需要更新的有：

- 這條查詢找出來的所有其他鍵；
- 第三方模組的網址（支付、統計分析等）。

## 第2步：配置檔案和`.htaccess`

好訊息，域名不存在PrestaShop的配置檔案裡。在1.7和8.x版本裡，`app/config/parameters.php`儲存的是資料庫帳號密碼、安全金鑰和一些技術設定，沒有域名（見[官方引數模板](https://github.com/PrestaShop/PrestaShop/blob/8.2.x/app/config/parameters.yml.dist)）。在1.6版本裡，`config/settings.inc.php`起同樣的作用。只有當資料庫也要搬到新伺服器，或者換了帳號密碼，你才需要動這些檔案。

所以域名是在資料庫裡設定的（第1步），如果後台還進得去，也可以在後台設定：**Shop Parameters > Traffic & SEO**，商店網址那一塊，「Shop domain」和「SSL domain」兩個欄位（[PrestaShop 8文件](https://docs.prestashop-project.org/v.8-documentation/user-guide/configuring-shop/shop-parameters/traffic/seo-and-urls)）。

要檢查的檔案是商店根目錄下的`.htaccess`。在裡面找舊域名，找到了就替換掉。

```bash
grep -n "ancien-domaine.com" .htaccess
```

## 第3步：SSL證書

如果你用Let's Encrypt，給新域名生成一張新證書：

```bash
# With Certbot (Apache)
sudo certbot --apache -d nouveau-domaine.com -d www.nouveau-domaine.com

# With Certbot (Nginx / OpenLiteSpeed)
sudo certbot certonly --webroot -w /var/www/nouveau-domaine -d nouveau-domaine.com
```

在CyberPanel上（[我為什麼從cPanel換到CyberPanel](/zh-cn/20260327-cpanel-cyberpanel-migration)）更簡單：**Websites > List Websites > SSL > Issue SSL**。

然後在PrestaShop後台啟用SSL：
**Shop Parameters > General > Enable SSL**，還有**Enable SSL on all pages**。

## 第4步：清空快取

PrestaShop的快取非常霸道。不清掉，你就會一直原地打轉。

```bash
# Delete the application cache
rm -rf var/cache/prod/* var/cache/dev/*
```

在LiteSpeed或OpenLiteSpeed上，別指望用`lswsctrl`清這個快取，因為它只能啟動、停止或重新載入伺服器（[OpenLiteSpeed原始碼](https://github.com/litespeedtech/openlitespeed/blob/master/dist/bin/lswsctrl){target="_blank" rel="noopener"}）。如果商店用了LiteSpeed Cache模組，就在PrestaShop後台清它的快取（[LiteSpeed Cache for PrestaShop文件](https://docs.litespeedtech.com/lscache/lscps/){target="_blank" rel="noopener"}）。

你也可以走後台：**Advanced Parameters > Performance > Clear cache**。

## 第5步：做301重定向，別丟掉SEO排名

對SEO來說，這是最重要的一步。沒有301重定向，你積累的排名會全部丟掉。這個部落格就經歷過，沒有重定向的舊地址讓我付出了什麼代價，我寫在[遷移後丟掉的SEO排名，我是怎麼找回來的](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)裡。

在舊域名上，把這個`.htaccess`放到根目錄：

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

如果你用OpenLiteSpeed，就在vhost裡或者通過CyberPanel加一條重寫規則。

> **這些重定向至少保留一年**。Google處理域名變更需要時間，它建議重定向「儘可能長時間地保留，一般至少1年」（[Google Search Central](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes){target="_blank" rel="noopener"}）。

## 第6步：更新第三方服務

逐個檢查：

- **Google Search Console**：把新域名新增為資源，等301重定向做好以後，用*Change of Address*（地址更改）工具；新舊兩個資源都必須歸你所有（[Search Console幫助](https://support.google.com/webmasters/answer/9370220?hl=en){target="_blank" rel="noopener"}）
- **Google Analytics / Matomo**：更新網站網址
- **Google Merchant Center**：如果你做Shopping廣告
- **支付模組**：更新回撥/webhook網址（PayPal、Stripe、CinetPay等）。不改的話，付款確認會悄無聲息地失敗
- **站點地圖**：在後台或你的SEO模組裡重新生成，然後到Search Console提交
- **社交網路和目錄網站**：凡是出現舊域名的地方，都更新連結

## 第7步：遷移後的檢查

在宣佈遷移完成之前，確認以下幾點：

- ✅ 首頁能通過HTTPS正常開啟
- ✅ 用新域名能進後台
- ✅ 下單流程從頭到尾都能走通（加入購物車 → 付款 → 確認）
- ✅ 交易郵件裡顯示的是正確的域名
- ✅ 從舊域名過來的301重定向有效
- ✅ sitemap.xml能開啟，裡面的網址是對的
- ✅ 商品圖片顯示正常（CMS內容裡沒有寫死指向舊域名的網址）

## 附加步驟：多店鋪

如果你的PrestaShop配置成了多店鋪模式，檢查一下**Advanced Parameters > Multistore**，確認舊域名沒有還掛在那裡當活動店鋪。這是個經典的坑，會造成重定向迴圈。

## 「可是2026年了，誰還用PrestaShop？」

**比你想的多得多**。

在非洲法語區，PrestaShop依然是部署量非常大的方案，原因很務實，它是免費的開源電商CMS，每年35,000非洲法郎的隨便哪個共享主機都能跑。你既不需要用美元付Shopify的訂閱費，那筆付款可能因為一個地緣政治決定一夜之間就被卡住，也不需要一個可以單方面決定關掉整個地區帳戶的美國SaaS平台。

沒錯，我對這幾年佔領了網路的SaaS模式有怨氣。不過扯遠了……PrestaShop是**你的**伺服器，**你的**資料庫，**你的**檔案。沒人能切斷你進自己商店的路。

在法國和歐洲，PrestaShop仍然支撐著[幾萬家商店](https://www.blogdumoderateur.com/woocommerce-shopify-prestashop-cms-e-commerce-francais/){target="_blank" rel="noopener"}，有中小企業、手工藝人，還有小眾品牌，他們既沒有預算，也不想搬到一個每賣一單都要抽成的平台上去。

所以是的，後台介面還是2010年代的樣子，文件很容易讓人迷路，有些模組我們寧願它免費，而不是在市場裡賣80歐元，還有那個模板系統，上手一點都不容易。

但是在2026年，數字主權已經成了每天都要面對的需求，手裡有一個從頭到尾都歸你控制的電商工具，這個優勢是很多現代方案給不了的。

PrestaShop很低調，但它還在用。

*2026年10月8日更新：第2步已更正。跟第一版說的相反，域名並不存在`parameters.php`或`settings.inc.php`裡，第1步裡提到的`PS_COOKIE_DOMAIN`鍵在PrestaShop裡也不存在（[原始碼](https://github.com/PrestaShop/PrestaShop)）。*

*2026年11月8日更正：第4步，在OpenLiteSpeed上，`lswsctrl`沒有`purgeall`命令；正確的方法寫在命令下面。第5步，重定向的保留時間現在按Google的建議，至少一年（原來寫的是「至少6到12個月」），Search Console的地址更改工具也加上了出處。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，電商老兵，並以此為榮*
