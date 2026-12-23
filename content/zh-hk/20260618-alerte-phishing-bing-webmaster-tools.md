---
title: "假扮Bing網站管理員工具嘅釣魚頁排喺Google最頂"
image: "/images/hazars.jpg"
createdAt: "2026-06-18"
updatedAt: "2026-10-08T12:00:00Z"
description: "Google嘅贊助結果入面有假扮Bing Webmaster Tools嘅釣魚頁，專偷網站管理員嘅微軟同Google登入資料。教你點樣識穿，中咗招又點算。"
searchIntent: "交出Google或者微軟登入資料之前，點樣認得出假嘅Bing Webmaster Tools頁面？"
tags: []
---

平時喺呢個網誌，我鍾意講笑，但係今次唔講得笑，因為有個假扮Bing Webmaster Tools嘅釣魚頁就掛咗喺Google最頂。

今朝，我喺Google搵「bing webmaster tools」。為咗客戶嘅工作，呢個字我成日搵。第一個結果係贊助連結，排喺所有自然搜尋結果上面，佢唔係微軟嘅。

佢係個釣魚頁，而且整得好似樣。

## 假嘅Bing Webmaster Tools頁面露出咗啲咩馬腳

網址係`camp.recettee.com`，同微軟同Bing一啲關係都冇。但係呢個頁面原原本本咁抄足Bing Webmaster Tools嘅官方首頁：微軟Bing嘅標誌、「想你嘅網站有更多用戶？」嘅口號、免費SEO/GEO工具嘅承諾，仲有「500美元廣告優惠額」嘅橫額。

跟住就係個陷阱，一個「請登入，揀一個方便你用嘅帳戶」嘅視窗，有兩個登入選項：

- 微軟
- Google

真正嘅Bing Webmaster Tools都可以用Google帳戶登入，由2018年已經得㗎喇（[Search Engine Journal](https://www.searchenginejournal.com/bing-webmaster-tools-now-social-login-option/236569/)）。所以淨係睇呢兩個掣，乜都證明唔到，而呢樣嘢正正就係個冒牌頁面令人信以為真嘅原因。喺呢度，擺兩個掣係為咗呃多啲人。無論你撳邊個，你嘅登入資料都交咗畀攻擊者。

我本來好想擺條片上嚟，但係我以前個網誌就係出咗一條類似嘅片之後，冇咗個搜尋排名。你將就住睇張截圖啦。

![假嘅Bing Webmaster Tools頁面截圖](/images/hazars.jpg)

## 點解呢種攻擊特別危險

今次釣魚瞄準嘅係做網站嘅專業人士：網站管理員、SEO顧問、幫客戶管理網站嘅公司。

喺呢行，一個Google或者微軟帳戶控制住：

- Search Console同Bing Webmaster Tools，即係你管理嘅每個網站嘅收錄；
- Google Ads，連埋一個有效嘅付款方式；
- Analytics同Tag Manager；
- 好多時，仲有域名註冊商、寄存服務同相關郵箱嘅存取權限。

呢啲帳戶入面，只要有一個失守，就足以令一個網站喺搜尋結果消失、流量畀人騎劫、廣告預算畀人使晒，最壞嘅情況係成個機構喺網上嘅一切都畀人完全控制。對於管理幾個客戶網站嘅專業人士嚟講，所有客戶會同一時間暴露喺危險之中。

最令我擔心嘅係，攻擊者畀錢買Google Ads，排咗喺微軟官網前面。*惡意廣告*（malvertising）就係咁運作：買一個關鍵字，霸住第一位，賭大部分人唔睇網址就撳第一條連結。

## 點樣識穿假扮Bing Webmaster Tools嘅釣魚頁

- **每次都要檢查網址**。官方地址係`bing.com/webmasters`。如果個域名唔係`microsoft.com`又唔係`bing.com`，就閂咗個分頁佢。`camp.recettee.com`上面從來冇過任何微軟服務。
- **唔好信啲登入掣**。Bing Webmaster Tools接受微軟、Google同Facebook帳戶，所以釣魚頁可以顯示一模一樣嘅選項。淨係得網址列入面嘅域名信得過。
- **千祈唔好喺贊助結果度登入**。凡係要入密碼嘅服務（Search Console、Bing、你間銀行、你嘅寄存商），都自己手動打個網址，或者用你自己儲存嘅書籤。唔好理啲廣告。電郵都一樣：我拆解過一封[358.25美元嘅假Zoho續期電郵](/zh-hk/20260831-faux-mail-renouvellement-zoho-358-dollars)，用嘅係同一套手法。

## 已經輸入咗登入資料點算

如果你已經輸入咗登入資料，快啲行動：

- 即刻改你嘅微軟同/或Google密碼；
- 如果仲未開雙重認證（MFA），就開咗佢。就算密碼外洩咗，佢都保護到你；
- 撤銷仲生效嘅登入工作階段，檢查同帳戶連結咗嘅應用程式；
- 檢查Search Console、Bing Webmaster Tools同Google Ads，睇吓有冇你唔認得嘅存取權限、網站或者支出；
- 如果你管理嘅某個WordPress網站喺你唔知嘅情況下變咗樣，[查吓啲日誌，搵出黑客由邊度入嚟](/zh-hk/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)；
- 向Google舉報呢個廣告，同埋舉報呢個網站係釣魚網站。

## 撳之前

我哋成日都喺度加固伺服器、[幫PHP漏洞打補丁](/zh-hk/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)、保護啲設定，但係某日朝早，咖啡都未飲，喺贊助結果上面撳一下，就足以令所有嘢冧晒。

檢查吓你啲分頁，提醒你啲同事，養成睇咗網址先撳嘅習慣。

*2026年10月8號更新：更正我嘅一個錯誤。真正嘅Bing Webmaster Tools的確可以用Google帳戶登入（[Search Engine Journal](https://www.searchenginejournal.com/bing-webmaster-tools-now-social-login-option/236569/)），所以呢個掣本身唔係釣魚嘅跡象。唯一可靠嘅線索都係個域名。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
