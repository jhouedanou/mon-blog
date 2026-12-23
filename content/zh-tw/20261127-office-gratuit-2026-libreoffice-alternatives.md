---
title: "都2026年了，不用再買Office，也不用再盜版了"
createdAt: "2026-11-27T09:00:00Z"
image: "/images/articles/pexels-darlene-alderson-7970821.webp"
description: "LibreOffice、OpenOffice、WordCraft、DeckCraft、Elixir Office和網頁版Office：免費又合法的辦公軟體就夠用了，破解版的代價反而更大。"
searchIntent: "2026年該用哪些免費又合法的Microsoft Office替代品？為什麼別再盜版Office？"
tags: ["觀點", "自由軟體", "開源", "工具", "linux"]
---

好吧，都2026年了，還有人在下載Office啟用工具，或者從陌生人手裡買金鑰，就為了打一份簡歷、一張報價單，或者開會用的三頁幻燈片。可是免費又合法的辦公套件明明就有，而且不止一款。

## Office要花多少錢

對，我知道，Office很貴。Microsoft 365個人版在法國是[每年99歐元](https://www.microsoft.com/fr-fr/microsoft-365/buy/compare-all-microsoft-365-products){target="_blank" rel="noopener"}，大約65000非洲法郎，也就是我們在象牙海岸用的貨幣，家庭版129歐元，差不多84600非洲法郎。2025年1月，微軟[把Copilot加進了這兩個套餐](https://www.microsoft.com/en-us/microsoft-365/blog/2025/01/16/copilot-is-now-included-in-microsoft-365-personal-and-family/){target="_blank" rel="noopener"}，不管你有沒有要求，價格也[在續訂時每月漲了3歐元](https://www.it-connect.fr/microsoft-365-personnel-et-famille-augmentation-tarifs-2025-avec-copilot/){target="_blank" rel="noopener"}。對一個月只打開兩次Word的人來說，這封求職信可真夠貴的。

## 破解版，2026年款

只不過，破解版裝上的常常不是Office，而是別的東西。2024年，AhnLab的研究人員[拆解了一個假的Office破解版](https://asec.ahnlab.com/en/66017/){target="_blank" rel="noopener"}，它在種子網站上傳播。它一邊假裝啟用Office，一邊裝上Orcus，這個東西能讓別人遠端接管電腦、記錄你敲的每個字、開啟攝像頭，還附帶一個加密貨幣挖礦程式，讓你的處理器替別人幹活。而且就算你刪掉了一部分，還有一個模組會把所有東西重新裝回去，[BleepingComputer報道說](https://www.bleepingcomputer.com/news/security/pirated-microsoft-office-delivers-malware-cocktail-on-systems/){target="_blank" rel="noopener"}。

在那之前，還有[假的KMSPico](https://www.zscaler.com/blogs/cybersecurity-best-practices/kmspico-cryptbot){target="_blank" rel="noopener"}，專門偷帳號密碼。微軟也在[關於盜版軟體的頁面](https://support.microsoft.com/en-us/accounts-billing/stay-safe-with-a-genuine-office-license){target="_blank" rel="noopener"}上列出了風險：病毒、檔案損壞，還有收不到安全更新。

寫[Koala Sampler](/zh-cn/20260822-koala-sampler-gratuit-mac-boom-bap)的時候我就講過這件事，當時說的是Facebook群組裡賣5000非洲法郎的FL Studio「授權」。Office也一樣，免費又合法的版本明明只差一次下載。

## 穩妥的選擇

第一個是LibreOffice。它由The Document Foundation釋出，這是[一家依德國法律成立的非營利基金會](https://www.documentfoundation.org/foundation/){target="_blank" rel="noopener"}，誕生於[2010年9月](https://mail-archive.com/announce@documentfoundation.org/msg00000.html){target="_blank" rel="noopener"}，當時OpenOffice.org社群的一部分人離開了原專案，另起爐灶。你能用到處理文字的Writer、做表格的Calc、做演示的Impress，再加上Draw、Base和Math，採用MPL 2.0許可證，不用帳戶，也不用訂閱。它用ODF格式儲存，這是由ISO標準化的開放格式，同時它也能[讀寫.docx、.xlsx和.pptx檔案](https://blog.documentfoundation.org/blog/2026/08/26/libreoffice-26-8/){target="_blank" rel="noopener"}。最新版本[26.8.3](https://blog.documentfoundation.org/blog/2026/11/12/announcement-of-libreoffice-26-8-3/){target="_blank" rel="noopener"}於11月12日釋出，支援Windows、macOS和Linux，而從[24.2版](https://blog.documentfoundation.org/blog/2024/01/31/libreoffice-24-2/){target="_blank" rel="noopener"}起，版本號就按釋出的年份和月份來定。26.8版也完全沒有生成式AI功能，據基金會說，這是有意的選擇。

要是有人覺得這是給愛折騰的人用的軟體，那就看看德國北部的石勒蘇益格-荷爾斯泰因州，除稅務部門外，該州行政機構將近80%的工作電腦已經換成了LibreOffice，光是2026年，就[預計能在Windows和Office授權上省下1500多萬歐元](https://heise.de/-11105459){target="_blank" rel="noopener"}，雖然當地反對黨對遷移的做法有批評。

第二個是Apache OpenOffice，老祖宗。Sun在1999年收購了StarOffice的開發商StarDivision，[2000年開放了它的程式碼](https://www.openoffice.org/about_us/milestones.html){target="_blank" rel="noopener"}，取名OpenOffice.org，後來這個專案[在2011年交給了Apache基金會](https://openoffice.apache.org/){target="_blank" rel="noopener"}。它還活著，[4.1.17版](https://openoffice.apache.org/blog/announcing-apache-openoffice-4-1-17.html){target="_blank" rel="noopener"}在10月14日釋出，帶來了安全修復，團隊也[放棄了4.2版](https://openoffice.apache.org/blog/what-is-going-on-in-Apache-OpenOffice-development.html){target="_blank" rel="noopener"}，轉而開發第5版，從2025年1月以來有十五位貢獻者。在同一篇文章裡，團隊說AI程式設計智慧體幫了他們很大的忙，而LibreOffice則沒有在自己的軟體裡放任何AI。如果你已經在用OpenOffice，它夠用。如果你是從零開始，就選LibreOffice。

## 讓我好奇的幾款

ArtCraft的那幾款和Elixir Office引起了我的好奇。我都用過，但憑直覺，我又回到了LibreOffice。

WordCraft和DeckCraft出自ArtCraft團隊，這個團隊重做Adobe全家桶的時候，[我在10月寫過他們](/zh-cn/20261009-artcraft-vibe-code-suite-adobe-saaspocalypse)。它們是用Rust寫的Word和PowerPoint克隆版，採用MIT或Apache-2.0許可證開源，能直接開啟和儲存.docx和.pptx檔案，支援[Windows、Mac和Linux](https://getartcraft.com/apps){target="_blank" rel="noopener"}。它們還在alpha階段，頁面上也寫得很明白，[WordCraft](https://github.com/storytold/wordcraft){target="_blank" rel="noopener"}自稱對真正的工作來說完成了60%，[DeckCraft](https://github.com/storytold/deckcraft){target="_blank" rel="noopener"}則是55%。和這套軟體的其他成員一樣，它們是用Claude寫的，以至於The Register在10月8日用了這樣的標題：「[Rust新秀公佈微軟Office的‘重新實現’，由Claude負責寫程式碼](https://www.theregister.com/a/5301952){target="_blank" rel="noopener"}」。

Elixir Office是給那些不想重新學按鈕在哪裡的人用的。[它的倉庫](https://github.com/leag1234/elixiroffice){target="_blank" rel="noopener"}用一句話就說清楚了，「它的行為和Microsoft Office一樣」，有功能區、快捷鍵，還有KeyTips按鍵提示。它採用AGPL許可證，沒有遙測，也不用帳戶，[0.9.5版](https://github.com/leag1234/elixiroffice/releases){target="_blank" rel="noopener"}昨天，也就是11月26日釋出，支援Windows、Mac（僅限蘋果晶片）和Linux。這是個測試版，專案方也提醒你，「會有些毛糙的地方」。

話說回來，在這兩類之間，比起一味照抄Office的，我更喜歡有自己特色的，比如LibreOffice。講[Lemon Studio，那個FL Studio克隆版](/zh-cn/20261026-lemon-studio-clone-fl-studio)的時候我就說過，AI讓抄襲變得容易，但原創性它給不了。

## 用網頁版Office處理客戶的檔案

有一種情況，我還是會開啟微軟的東西。當客戶發來的.docx或.pptx在LibreOffice裡顯示得不對，我就用[免費的網頁版Office](https://www.microsoft.com/fr-fr/microsoft-365/free-office-online-for-the-web){target="_blank" rel="noopener"}開啟它。只要有微軟帳戶，Word、Excel和PowerPoint就能在瀏覽器裡免費使用，附帶5 GB的OneDrive空間，但[沒有桌面應用，也沒有新功能](https://support.microsoft.com/en-us/office/what-s-the-difference-between-a-microsoft-365-subscription-and-free-web-apps-36a2c67d-3488-4cad-ae9d-470d0086e2b9){target="_blank" rel="noopener"}。用來檢查一份文件再發回給客戶，綽綽有餘。

## 我用的是哪一款

所以就這樣吧，要是有人問我用哪一款，答案是LibreOffice，因為它穩定。它不要我開帳戶，也不要我訂閱，續訂時也不會漲價，因為根本沒有東西要續，而且每六個月就有一個新版本。說到底，文書處理軟體只是寫文件的方式之一，要寫東西的話，我更喜歡[Nuxt Studio](https://nuxt.studio/){target="_blank" rel="noopener"}或者[iA Writer](/zh-cn/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux)。至於破解版，就留給那些想把攝像頭借給陌生人的人吧。

_照片：[Darlene Alderson](https://www.pexels.com/@darlene-alderson/){target="_blank" rel="noopener"}，來自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
