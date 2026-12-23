---
title: "Apple Pay同Visa漏洞：唔使Face ID就碌走1000英鎊"
image: "/images/articles/apple-pay-visa-hack.webp"
createdAt: "2026-04-17"
description: "Apple Pay同Visa漏洞：2021年，研究人員利用特快交通模式，喺一部鎖住咗嘅iPhone度碌走咗錢。點解Mastercard頂得住，同埋你可以點保護自己。"
searchIntent: "Apple Pay同Visa嘅漏洞點樣可以喺鎖住咗嘅iPhone度扣錢？又可以點保護自己？"
updatedAt: "2026-11-08T12:00:00Z"
tags: ["保安", "Apple Pay", "Visa", "NFC", "iPhone", "保安漏洞"]
---

Apple Pay同Visa呢個漏洞聽落好離譜，但係佢真係喺大學實驗室示範過，有記錄，亦都發表咗，而且好大機會影響緊你而家袋住嗰部手機。

伯明翰大學同薩里大學嘅研究人員證明咗，利用Apple Pay同Visa交易協定入面一連串嘅弱點，可以**喺一部鎖住咗嘅iPhone度碌走任何金額**（佢哋示範嘅係1000英鎊），機主完全唔使做任何嘢。

呢項研究唔係新嘢。佢喺2021年9月30號公開（[薩里大學新聞稿](https://www.surrey.ac.uk/news/visa-and-apple-pay-vulnerabilities-leaves-iphone-users-open-payment-fraud){target="_blank" rel="noopener"}），再喺2022年嘅IEEE安全與私隱研討會上面發表，題目係*Practical EMV Relay Protection*。但係特快交通模式同Visa卡仲喺我哋部手機入面，呢個教訓依然有用。

睇完整示範（英文）
:youtube{video="PPJ6NJkmDAo" title="VISA"}

---

## 特快交通模式，方便但係危險

想明白呢個攻擊，首先要明白Apple Pay嘅**特快交通**模式（Express Transit）。

呢個模式係為公共交通而設嘅：你將鎖住咗嘅iPhone拍落地鐵閘機，即刻畀到錢，唔使Face ID，唔使密碼。個諗法係好嘅，因為冇人想叫啲乘客每次過閘都要解鎖部手機。

問題係，呢個模式特登熄咗平時嘅保護，任何NFC終端機只要送出啱嘅訊號，就可以*令iPhone以為自己面前係地鐵閘機*。

---

## Apple Pay同Visa漏洞，一齣三幕劇

### 第一幕：攔截（NFC中間人攻擊）

研究人員用咗兩部喺市面買到嘅NFC裝置：一部Proxmark，對住iPhone扮支付終端機；一部有NFC嘅Android手機（連root都冇root），對住真正嘅終端機扮iPhone。

兩部裝置係連埋一齊嘅：喺佢哋嘅測試入面，Proxmark用USB插住部手提電腦，手提電腦再用Wi-Fi將訊息轉發去Android手機（[研究人員嘅網頁](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}）。咁手機同終端機就以為自己直接同對方傾緊，其實所有嘢都經過研究人員，佢哋可以睇到，仲可以喺傳送途中改啲數據。

### 第二幕：呃過iPhone

研究人員送出一個模仿公共交通終端機嘅訊號，手機就會自動轉去**特快交通模式**。個鎖冇咗用，Apple Pay隨時準備畀錢。

iPhone以為自己畀緊一程2美元嘅車費。

### 第三幕：呃過終端機

呢步技術啲。研究人員反轉交易數據入面幾個位元：其中一樣，就係將話畀終端機知「持卡人已經喺手機驗證咗身份」（Face ID或者密碼）嗰個標記開咗。咁終端機就會讀到一單零售消費，例如10,000美元，然後批准咗佢，好似已經收齊所有需要嘅驗證咁。

手機話得，因為佢以為自己畀緊巴士錢；終端機話得，因為佢以為用家驗證咗身份；啲錢就咁冇咗，冇人發覺到有咩唔妥。

---

## 點解係Visa，唔係Mastercard？

**Mastercard**喺聯機交易入面要求用**非對稱加密**（數碼簽署）。具體嚟講，經過加密簽署嘅數據，喺傳送途中畀人改過就一定會畀人發現。改一個位元，個簽署就失效，交易就會被拒絕。

**Visa**就**冇強制聯機零售交易用呢層保護**。啲數據照傳，但係冇用同樣方式由頭到尾「封好」。就係因為少咗呢層，上面講嘅改位元先做得到。

Visa喺呢度做咗個架構上嘅選擇，用一層安全換取簡單同兼容，佢啲程式碼入面冇bug。

---

## 點解Android手機冇事？

iPhone嗰邊嘅漏洞嚟自一個特定嘅行為：iPhone信晒終端機送嚟嘅「小額交通」標籤，**但係冇檢查實際嘅金額數字**。

Samsung手機（同埋一般嘅Android手機）會獨立**檢查交易金額**。如果終端機話係「交通」，但係金額係10,000美元，手機就會拒絕交易。

蘋果做咗唔同嘅選擇，大概係為咗兼容各種各樣嘅交通系統，而攻擊利用嘅就係呢個選擇。

---

## Visa同蘋果嘅立場

Visa回應話，呢類詐騙[**喺現實世界好難大規模咁做**](https://www.macrumors.com/2021/09/30/apple-pay-visa-express-transit-hack-iphone/){target="_blank" rel="noopener"}：你要喺現場埋到受害人身，要有專門嘅硬件，仲要即時配合到成個攻擊。Visa亦都提到佢嘅**零責任**政策：如果你中咗呢種詐騙，會退返錢畀你。

蘋果就將責任推咗畀Visa。喺蘋果眼中，呢個係「Visa系統」嘅問題（[BBC News](https://www.bbc.co.uk/news/technology-58719891)）。

不過研究人員堅持話，個漏洞係真嘅，亦都利用得到，就算要大規模做唔係咁易。

---

## 咁實際上可以點保護自己？

兩個簡單嘅方法：

1. **熄咗特快交通模式**：設定 → 銀包與Apple Pay → 特快交通卡，乜卡都唔好揀（睇[蘋果關於特快模式嘅支援頁面](https://support.apple.com/en-us/105123)：你加入合資格嘅交通卡或者其他兼容卡嘅時候，佢預設係開咗嘅）。
2. **唔好將Visa卡設做特快交通卡**。改用Mastercard，或者專用嘅交通卡。

如果你住嘅城市日日都要用手機搭公共交通，方法2大概係最好嘅折衷。方便照有，又唔會令張Visa卡有風險。

如果部iPhone唔見咗或者畀人偷咗，研究人員建議開遺失模式，再打去銀行停卡（[研究人員嘅網頁](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}）。喺Android，幫你搵部機喺邊嘅係Find Hub，佢幫過我[喺阿博博（Abobo）搵返部唔見咗嘅手機](/zh-hk/20260730-telephone-perdu-retrouve-abobo-findhub)。

無論點都好，見到可疑扣款，就睇你張銀行月結單，千祈唔好打電郵入面畀嘅電話號碼：[假扮Zoho續期嘅電郵](/zh-hk/20260831-faux-mail-renouvellement-zoho-358-dollars)，成個陷阱就喺呢度。

---

## 呢件事話我哋知我哋同安全嘅關係

呢件事最令我有感覺嘅，係方便同安全之間嗰種拉扯，手機廠商同支付網絡日日都要面對。

特快交通好方便，Visa通街用得都係優勢，但係就係呢啲好處令個漏洞有得存在。[話畀你老闆知你去過邊嘅iPhone同AirTag](/zh-hk/20250705-cherscommerciaux)都係一樣，令你生活輕鬆啲嘅嘢，同時亦都記住你嘅行蹤。

解決方法就喺你啲設定入面，但係大部分用家完全唔知有呢個攻擊面。

*2026年10月8號更正：呢篇文章嘅第一版將呢項研究講成係最近嘅事。其實係伯明翰大學同薩里大學喺2021年9月發表嘅；日期同來源已經加咗喺文章開頭。標題本來仲寫住「10,000美元」：示範嘅付款金額係1000英鎊（[薩里大學](https://www.surrey.ac.uk/news/visa-and-apple-pay-vulnerabilities-leaves-iphone-users-open-payment-fraud){target="_blank" rel="noopener"}）。*

*2026年11月8號更正：攻擊用嘅唔係兩部Proxmark，係一部對住iPhone嘅Proxmark，加一部對住終端機嘅Android手機，中間用一部手提電腦連住；第三幕入面改嘅，係表示持卡人已經喺手機驗證身份嘅標記，唔係「小額」或者「大額」標記；而且任何金額都得（[研究人員嘅網頁](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}）。新增內容：特快模式預設係開咗嘅（[蘋果支援](https://support.apple.com/en-us/105123){target="_blank" rel="noopener"}），同埋手機唔見咗或者畀人偷咗嗰陣研究人員嘅建議。*

---
_[Jean-Luc Houédanou](https://houedanou.com)，好慶幸自己用Android手機。_
