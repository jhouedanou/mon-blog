---
title: "假冒Bing網站管理員工具的釣魚頁面排在Google最前面"
image: "/images/hazars.jpg"
createdAt: "2026-06-18"
updatedAt: "2026-10-08T12:00:00Z"
description: "Google的贊助結果裡有假冒Bing Webmaster Tools的釣魚頁面，專偷網站管理員的微軟和Google帳號密碼。教你怎麼識破，中招了怎麼辦。"
searchIntent: "在交出Google或微軟帳號密碼之前，怎麼認出假的Bing Webmaster Tools頁面？"
tags: []
---

平時在這個部落格上，我愛開玩笑，但這次不開，因為有個假冒Bing Webmaster Tools的釣魚頁面就掛在Google最上面。

今天早上，我在Google上搜「bing webmaster tools」。為了客戶的工作，這個詞我經常搜。第一條結果是贊助連結，排在所有自然搜尋結果上面，它不是微軟的。

它是個釣魚頁面，而且做得很像。

## 假的Bing Webmaster Tools頁面露出了什麼馬腳

網址是`camp.recettee.com`，跟微軟和Bing一點關係都沒有。可是這個頁面一五一十地照抄了Bing Webmaster Tools的官方首頁：微軟Bing的標誌，「想讓你的網站獲得更多使用者嗎？」的口號，免費SEO/GEO工具的承諾，還有「500美元廣告贈金」的橫幅。

接著就是陷阱，一個「請登入，選擇方便你使用的帳號」的視窗，有兩個登入選項：

- 微軟
- Google

真正的Bing Webmaster Tools也可以用Google帳號登入，從2018年就可以了（[Search Engine Journal](https://www.searchenginejournal.com/bing-webmaster-tools-now-social-login-option/236569/)）。所以光看這兩個按鈕，什麼也證明不了，這也正是這個仿冒頁面讓人信以為真的地方。在這裡，放兩個按鈕是為了多騙一些人。不管你點哪個，你的帳號密碼都交給了攻擊者。

我本來很想放一段影片，但我以前的部落格就是發了一段類似的影片以後，丟掉了搜尋排名。你就將就看截圖吧。

![假的Bing Webmaster Tools頁面截圖](/images/hazars.jpg)

## 為什麼這種攻擊特別危險

這次釣魚瞄準的是做網站的專業人士：網站管理員、SEO顧問、替客戶管理網站的公司。

在這一行，一個Google或微軟帳號控制著：

- Search Console和Bing Webmaster Tools，也就是你管理的每個網站的收錄；
- Google Ads，連帶著一個有效的付款方式；
- Analytics和Tag Manager；
- 很多時候，還有域名註冊商、主機和對應郵箱的訪問許可權。

這些帳號裡只要有一個被攻破，就足以讓一個網站從搜尋結果裡消失、流量被劫走、廣告預算被花光，最壞的情況下，一家機構在網上的一切都會被人完全控制。對於管理好幾個客戶網站的專業人士來說，所有客戶會同時暴露在危險裡。

最讓我擔心的是，攻擊者花錢買了Google Ads，排到了微軟官網前面。*惡意廣告*（malvertising）就是這麼運作的：買下一個關鍵詞，佔住第一的位置，賭大多數人不看網址就點第一個連結。

## 怎麼識破假冒Bing Webmaster Tools的釣魚頁面

- **每次都檢查網址**。官方地址是`bing.com/webmasters`。如果域名既不是`microsoft.com`也不是`bing.com`，就關掉標籤頁。`camp.recettee.com`上從來沒有過任何微軟服務。
- **別相信登入按鈕**。Bing Webmaster Tools支援微軟、Google和Facebook帳號，所以釣魚頁面可以顯示一模一樣的選項。只有位址列裡的域名靠得住。
- **永遠不要從贊助結果登入**。凡是要輸密碼的服務（Search Console、Bing、你的銀行、你的主機商），都自己手動輸入網址，或者用你自己儲存的書籤。別理廣告。郵件也一樣：我拆解過一封[358.25美元的假Zoho續費郵件](/zh-tw/20260831-faux-mail-renouvellement-zoho-358-dollars)，用的是同樣的套路。

## 已經輸入了帳號密碼怎麼辦

如果你已經輸入了帳號密碼，趕快行動：

- 馬上修改你的微軟和/或Google密碼；
- 如果還沒開雙重驗證（MFA），就把它開啟。就算密碼洩露了，它也能保護你；
- 撤銷正在進行的登入會話，檢查跟帳號關聯的應用；
- 檢查Search Console、Bing Webmaster Tools和Google Ads，看看有沒有你不認識的訪問許可權、網站或支出；
- 如果你管理的某個WordPress網站在你不知情的時候變了樣，[查日誌，找出駭客是從哪裡進來的](/zh-tw/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)；
- 向Google舉報這條廣告，並把這個網站舉報為釣魚網站。

## 點之前

我們整天都在加固伺服器、[給PHP漏洞打補丁](/zh-tw/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)、保護配置，可是某天早上，咖啡還沒喝，在贊助結果上點一下，就足以讓一切都完蛋。

檢查一下你的標籤頁，提醒你的同事，養成先看網址再點的習慣。

*2026年10月8日更新：更正我的一個錯誤。真正的Bing Webmaster Tools確實可以用Google帳號登入（[Search Engine Journal](https://www.searchenginejournal.com/bing-webmaster-tools-now-social-login-option/236569/)），所以這個按鈕本身不是釣魚的標誌。唯一可靠的線索還是域名。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
