---
title: "Apple Pay和Visa漏洞：不用Face ID刷走1000英鎊"
image: "/images/articles/apple-pay-visa-hack.webp"
createdAt: "2026-04-17"
description: "Apple Pay和Visa漏洞：2021年，研究人員利用快捷交通模式，從鎖屏的iPhone上刷走了錢。為什麼Mastercard擋得住，以及你該怎麼保護自己。"
searchIntent: "Apple Pay和Visa的漏洞怎麼能從鎖屏的iPhone上扣款？該怎麼保護自己？"
updatedAt: "2026-11-08T12:00:00Z"
tags: ["資安", "Apple Pay", "Visa", "NFC", "iPhone", "安全漏洞"]
---

Apple Pay和Visa的這個漏洞聽起來很離譜，但它確實在大學實驗室裡演示過，有記錄，也發表了，而且很可能就影響著你現在口袋裡的那部手機。

伯明翰大學和薩里大學的研究人員證明，利用Apple Pay和Visa交易協議裡的一系列弱點，可以**從一部鎖屏的iPhone上刷走任意金額**（他們演示的是1000英鎊），機主完全不需要做任何操作。

這項研究並不新。它在2021年9月30日公開（[薩里大學新聞稿](https://www.surrey.ac.uk/news/visa-and-apple-pay-vulnerabilities-leaves-iphone-users-open-payment-fraud){target="_blank" rel="noopener"}），並在2022年的IEEE安全與隱私研討會上發表，題目是*Practical EMV Relay Protection*。但快捷交通模式和Visa卡還在我們的手機裡，這個教訓也依然有效。

觀看完整演示（英文）
:youtube{video="PPJ6NJkmDAo" title="VISA"}

---

## 快捷交通模式，方便但危險

要理解這個攻擊，先得理解Apple Pay的**快捷交通**模式（Express Transit）。

這個模式是為公共交通設計的：你把鎖屏的iPhone靠近地鐵閘機，付款馬上完成，不用Face ID，也不用密碼。想法是好的，因為沒人願意每過一次閘機就要乘客解鎖一次手機。

問題在於，這個模式故意關掉了平時的保護，任何NFC終端只要發出正確的訊號，就能*讓iPhone以為自己面前是地鐵閘機*。

---

## Apple Pay和Visa漏洞，三幕劇

### 第一幕：攔截（NFC中間人攻擊）

研究人員用了兩台市面上買得到的NFC裝置：一台Proxmark，對著iPhone假裝成支付終端；一部帶NFC的安卓手機（甚至沒有root），對著真正的終端假裝成iPhone。

兩台裝置是連在一起的：在他們的測試裡，Proxmark透過USB插在筆記型電腦上，筆記本再透過Wi-Fi把訊息轉發給安卓手機（[研究人員的頁面](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}）。於是手機和終端都以為在直接和對方說話，其實所有資料都經過研究人員，他們可以讀取，也可以在傳輸途中修改。

### 第二幕：騙過iPhone

研究人員發出一個模仿公共交通終端的訊號，手機就自動切換到**快捷交通模式**。鎖屏不再起作用，Apple Pay隨時準備付款。

iPhone以為自己在付一趟2美元的車費。

### 第三幕：騙過終端

這一步更技術性。研究人員翻轉交易資料裡的幾個位元：其中一項，是把告訴終端「持卡人已在手機上完成驗證」（Face ID或密碼）的那個標誌位開啟。於是終端讀到的是一筆零售消費，比如說10,000美元，然後就批准了，就好像它收到了所有必需的驗證一樣。

手機說可以，因為它以為自己在付公交車費；終端說可以，因為它以為使用者已經驗證過了；錢就這麼沒了，誰也沒察覺到什麼。

---

## 為什麼是Visa，不是Mastercard？

**Mastercard**在聯機交易中要求使用**非對稱加密**（數字簽名）。具體來說，經過加密簽名的資料，在傳輸途中一旦被修改就會被發現。改動一個位元，簽名就失效，交易就被拒絕。

**Visa**則**沒有強制要求聯機零售交易使用這一層保護**。資料照樣傳輸，但沒有以同樣的方式從頭到尾「封好」。正是因為缺了這一層，上面說的位元篡改才成為可能。

Visa在這裡做了一個架構上的選擇，用一層安全換來簡單和相容，它的程式碼裡並沒有bug。

---

## 為什麼安卓手機不受影響？

iPhone這邊的漏洞來自一個特定的行為：iPhone信任終端發來的「小額交通」標籤，**卻不檢查實際的金額數字**。

三星手機（以及一般的安卓手機）會獨立**檢查交易金額**。如果終端說是「交通」，金額卻是10,000美元，手機就會拒絕這筆交易。

蘋果做了不同的選擇，大概是為了相容各種各樣的交通系統，而攻擊利用的正是這個選擇。

---

## Visa和蘋果的立場

Visa回應說，這類欺詐[**在現實世界中很難大規模實施**](https://www.macrumors.com/2021/09/30/apple-pay-visa-express-transit-hack-iphone/){target="_blank" rel="noopener"}：你得在物理上靠近受害者，得有專門的硬體，還得即時配合完成攻擊。Visa也提到了它的**零責任**政策：如果你遇上這種欺詐，錢會退給你。

蘋果則把責任推給了Visa。在蘋果看來，這是「Visa系統」的問題（[BBC News](https://www.bbc.co.uk/news/technology-58719891)）。

不過研究人員堅持認為，這個漏洞是真實存在的，也能被利用，哪怕大規模實施並不容易。

---

## 具體該怎麼保護自己？

兩個簡單的辦法：

1. **關掉快捷交通模式**：設定 → 錢包與Apple Pay → 快捷交通卡，不選任何卡（見[蘋果關於快捷模式的支援頁面](https://support.apple.com/en-us/105123)：當你新增符合條件的交通卡或其他相容卡時，它預設是開啟的）。
2. **不要把Visa卡設為快捷交通卡**。改用Mastercard，或者專用的交通卡。

如果你住的城市每天都要用手機坐公共交通，第2個辦法大概是最好的折中。方便還在，又不會讓Visa卡暴露在風險裡。

如果iPhone丟了或者被偷了，研究人員建議開啟丟失模式，並打電話給銀行凍結卡片（[研究人員的頁面](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}）。在安卓上，用來定位裝置的是Find Hub，它幫我[在阿博博（Abobo）找回了丟失的手機](/zh-tw/20260730-telephone-perdu-retrouve-abobo-findhub)。

無論如何，遇到可疑扣款，去查你的銀行帳單，絕不要打郵件裡給的電話號碼：[假冒Zoho續費的郵件](/zh-tw/20260831-faux-mail-renouvellement-zoho-358-dollars)，整個陷阱就在這裡。

---

## 這件事說明了我們和安全的關係

這件事讓我印象最深的，是手機廠商和支付網路一直要面對的那種拉扯，一頭是方便，一頭是安全。

快捷交通很方便，Visa到處都能用也是優勢，但正是這些優點讓漏洞成為可能。[告訴老闆你去過哪裡的iPhone和AirTag](/zh-tw/20250705-cherscommerciaux)也是一樣，讓你生活更輕鬆的東西，也記錄著你的行蹤。

解決辦法就在你的設定裡，但大多數使用者根本不知道有這個攻擊面存在。

*2026年10月8日更正：這篇文章的第一版把這項研究說成是最近的。它其實是伯明翰大學和薩里大學在2021年9月發表的；日期和來源已加在文章開頭。標題原本還寫著「10,000美元」：演示的付款金額是1000英鎊（[薩里大學](https://www.surrey.ac.uk/news/visa-and-apple-pay-vulnerabilities-leaves-iphone-users-open-payment-fraud){target="_blank" rel="noopener"}）。*

*2026年11月8日更正：攻擊用的不是兩台Proxmark，而是一台面對iPhone的Proxmark和一部面對終端的安卓手機，兩者透過一台筆記型電腦連線；第三幕裡篡改的，是表示持卡人已在手機上驗證的標誌位，不是「小額」或「大額」標記；而且對任意金額都有效（[研究人員的頁面](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}）。新增內容：快捷模式預設開啟（[蘋果支援](https://support.apple.com/en-us/105123){target="_blank" rel="noopener"}），以及手機丟失或被盜時研究人員給出的建議。*

---
_[Jean-Luc Houédanou](https://houedanou.com)，慶幸自己用的是安卓手機。_
