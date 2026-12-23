---
title: "用Mac還是Linux？不必是大鬍子程式設計師"
createdAt: "2026-10-08T21:00:00Z"
image: "/images/articles/pexels-mikhail-nilov-7681016.webp"
description: "不是開發者，也能用Mac或Linux：哪些地方好用（開機、更新、安全、Zorin OS），哪些地方讓人頭疼（價格、Wi-Fi、支援）。"
searchIntent: "每天用Mac或Linux，一定得是開發者嗎？macOS和Zorin OS真正的優點和局限是什麼？"
tags: ["觀點", "蘋果", "macos", "linux", "開源"]
---

有個老觀念怎麼都不肯消失，就是Mac和Linux是給專業人士用的。據說Mac是給設計師和開發者的，Linux是給穿連帽衫的大鬍子的，他們在黑屏上敲一行行綠色的字。

我是開發者，沒錯，我也留著鬍子。但我喜歡這兩個系統，原因簡單得多，它們讓我能好好幹活。

下面說說哪些地方好用，哪些地方讓人頭疼。

## 用Mac，開機就能幹活

### 開啟就能用

在搭載Apple晶片的Mac上，你掀開蓋子就能幹活。蘋果早在2020年M1晶片釋出時就承諾過：Mac能瞬間從睡眠中喚醒，「就像iPhone一樣」（[蘋果](https://www.apple.com/newsroom/2020/11/introducing-the-next-generation-of-mac/){target="_blank" rel="noopener"}）。我沒有秒錶可以給你看，但我每天的體驗就是這樣。

### 沒有突然襲擊的更新

在Mac上，你說了算。在**系統設定 > 通用 > 軟體更新**裡，你可以分別選擇要不要下載更新、要不要安裝新的macOS版本，或者只安裝安全響應（[蘋果](https://support.apple.com/guide/mac-help/keep-your-mac-up-to-date-mchlpx1065/mac){target="_blank" rel="noopener"}）。

緊急的安全修復會在後台安裝，蘋果寫明它們不會讓你的Mac重新啟動（[蘋果](https://support.apple.com/en-us/101591){target="_blank" rel="noopener"}）。所以，你正在做演示的時候，不會冒出一句「你的電腦將在15分鐘後重新啟動」。

Windows 11也努力了：從2026年7月起，微軟把更新打包在一起，每個月只強制重啟一次，而且避開使用時段。但更新最多只能暫停35天，期限一到，Windows就會安裝並重啟（[微軟](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/07/kb5121772-one-restart-a-month-for-windows-updates){target="_blank" rel="noopener"}）。比以前好，但理念不一樣。

### 不用設定防毒軟體

macOS出廠就自帶保護，什麼都不用你管：

- **XProtect**，內建的防毒工具，每天檢查新的特徵庫，並自己安裝，不依賴系統更新（[蘋果](https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web){target="_blank" rel="noopener"}）；
- **Gatekeeper**會先檢查下載的應用是否來自已認證的開發者，以及蘋果是否掃描過它，然後才讓你開啟（[蘋果](https://support.apple.com/en-us/102445){target="_blank" rel="noopener"}）；
- **系統完整性保護**（System Integrity Protection）連管理員也攔著，不讓他改動macOS的關鍵檔案（[蘋果](https://support.apple.com/en-us/102149){target="_blank" rel="noopener"}）。

沒有要續費的許可證，也沒有閃個不停的橙色視窗，想賣給你高階版。

不過要提醒一句：「不用設定防毒軟體」並不等於「沒有病毒」。2026年8月，微軟剖析了一場針對Mac的攻擊，用的是假的下載頁面，要你往終端裡貼上一條命令，而這條命令會安裝一個竊取密碼的程式（[微軟](https://www.microsoft.com/en-us/security/blog/2026/08/05/macos-clickfix-campaign-learned-hide/){target="_blank" rel="noopener"}）。如果是使用者自己執行了命令，什麼保護都擋不住。所以，絕對不要因為某個網頁叫你貼上命令，你就去貼上。面對[假的Bing Webmaster Tools頁面](/zh-cn/20260618-alerte-phishing-bing-webmaster-tools)或[假冒Zoho續費的郵件](/zh-cn/20260831-faux-mail-renouvellement-zoho-358-dollars)，也要有同樣的警覺。

### 安裝應用，小孩都會

從App Store安裝，點一下就行。在App Store之外，你開啟下載的檔案，把應用拖進**應用程式**資料夾。要解除安裝的話，蘋果真的就是叫你把它拖進廢紙簍（[蘋果](https://support.apple.com/en-us/102610){target="_blank" rel="noopener"}）。沒有十二個頁面的安裝嚮導，也沒有預設勾選、偷偷給你裝工具欄的選項。

但是，廢紙簍清不乾淨所有東西，因為有些應用會留下檔案。這時候可以用一些免費工具，比如[PureMac](/zh-cn/20260718-puremac-nettoyeur-mac-gratuit-open-source)，或者[MacSai和Mole](/zh-cn/20260901-macsai-mole-alternatives-gratuites-cleanmymac)。

## Linux，不是專家也能用

### Zorin OS，長得像你熟悉的系統的Linux

如果要給從來沒碰過Linux的人只推薦一個發行版，那就是[Zorin OS](https://zorin.com/os/){target="_blank" rel="noopener"}。18版在2025年10月14日釋出，正好是Windows 10停止支援的那一天，六個月裡下載量超過330萬次（[Zorin](https://blog.zorin.com/2026/04/15/zorin-os-18.1-is-released/){target="_blank" rel="noopener"}）。

具體來說：

- Core版**免費**，安全更新保證至少到2029年6月；
- 裝好以後，介面就很像Windows，還有好幾種佈局可選（模仿macOS的那種只有付費的Pro版才有）；
- **Zorin Connect**，把你的安卓手機和電腦連起來，同步通知、簡訊和檔案；
- 大多數Windows軟體雙擊.exe檔案就能安裝，Zorin還能識別240多個Windows應用的安裝程式，需要時向你推薦替代品（[Zorin](https://help.zorin.com/docs/apps-games/windows-app-support/){target="_blank" rel="noopener"}，[Zorin OS 18.1](https://blog.zorin.com/2026/04/15/zorin-os-18.1-is-released/){target="_blank" rel="noopener"}）。並不是所有應用都能用，Zorin自己也承認；
- **2 GB記憶體**就能安裝（[Zorin](https://help.zorin.com/docs/getting-started/system-requirements/){target="_blank" rel="noopener"}）。那台因為「跑Windows太卡」而被收進櫃子裡的舊電腦，也許還能再用幾年。

而且我們並不孤單，2026年9月，Linux佔非洲電腦的5.07%，全球是4.54%（[StatCounter](https://gs.statcounter.com/os-market-share/desktop/africa){target="_blank" rel="noopener"}）。

### 靈活，只要你想要

在這一點上，Linux無敵。什麼都能改：外觀、桌面、視窗的行為、預設應用。沒人逼你改，但哪天你想改了，也沒人攔著你。2024年，我的主力電腦是一台裝著Zorin OS的HP Pro x2平板，我就是在那上面發現了[Ghostwriter](/zh-cn/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux)，這個Markdown編輯器替代了我的iA Writer。

### 如果有一天你想寫程式碼……

……那Linux就是為這個而生的。在作業系統已知的網站裡，62.7%跑在Linux上（[W3Techs](https://w3techs.com/technologies/details/os-linux){target="_blank" rel="noopener"}），而且從2017年起，全球最強的500台超級電腦全都用Linux（[TOP500](https://www.top500.org/statistics/details/osfam/1/){target="_blank" rel="noopener"}）。連微軟最後都通過WSL把一個真正的Linux裝進了Windows，並在2025年把它開源（[微軟](https://blogs.windows.com/windowsdeveloper/2025/05/19/the-windows-subsystem-for-linux-is-now-open-source/){target="_blank" rel="noopener"}），昨天的敵人都來用了，說明這個工具一定不錯。

在日常用的電腦上學Linux，就等於在學網際網路很大一部分所執行的環境。如果你想把個性化玩得更深，還有[Omarchy，我抵制過它](/zh-cn/20261008-omarchy-dhh-homme-dotfiles)，最後卻把它裝到了我的舊MacBook上。

## 讓人頭疼的地方

我不騙你，這兩個系統都有缺點。

### Mac很貴

這是頭號抱怨，也是它應得的。最便宜的Mac是MacBook Neo，2026年3月上市，售價599美元（[蘋果](https://www.apple.com/newsroom/2026/03/say-hello-to-macbook-neo/){target="_blank" rel="noopener"}）。三個月後，蘋果漲價100美元，理由是記憶體價格上漲（[MacRumors](https://www.macrumors.com/2026/06/25/apple-just-raised-macbook-neo-prices/){target="_blank" rel="noopener"}）。在法國，它現在799歐元起（[Consomac](https://consomac.fr/bonplan-24426-le-macbook-neo-a-partir-de-699-100.html){target="_blank" rel="noopener"}），大約524,000非洲法郎，還沒算關稅和經銷商的利潤。在阿必尚，蘋果連價格都不標，你得通過經銷商買。

### 支援有限，有時是人為的

Mac很耐用，用得比蘋果願意支援它的時間還長。

我那台2017款、16 GB記憶體的MacBook Pro就是個好例子，蘋果在macOS Ventura之後就放棄它了。硬體還扛得住，但再也收不到更新。而且這並不總是效能問題，因為在2023年，macOS Sonoma放棄了2017款的MacBook Pro和iMac，卻保留了iMac Pro……也是2017年的（[蘋果](https://support.apple.com/en-us/105113){target="_blank" rel="noopener"}）。

OpenCore Legacy Patcher背後的志願者證明了，這些Mac可以執行更新的版本：他們的工具讓人們能在83款被蘋果拋下的機型上安裝Sonoma（[GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases/tag/1.0.0){target="_blank" rel="noopener"}）。第3版還在測試階段，面向macOS Tahoe，開發者自己也提醒說會有崩潰（[GitHub](https://github.com/dortania/OpenCore-Legacy-Patcher/releases){target="_blank" rel="noopener"}）。我正在我的2017款上測試它，風險我清楚。

說句公道話，技術上的限制也是真的有。macOS 27在2026年9月14日釋出，只能在搭載Apple晶片的Mac上執行（[蘋果](https://support.apple.com/en-us/127255){target="_blank" rel="noopener"}），什麼破解手段都繞不過去。Tahoe是Intel Mac的最後一個大版本。

### 更新也可能帶來問題

還在支援範圍內，也不保證一切順利。我家裡有一台M1的MacBook，自從裝了macOS 27「Golden Gate」，我總覺得它變慢了。還有些小麻煩：軌跡球我得重新設定，顯示器的音量控制現在也變成灰色，用不了了。

沒什麼大不了的，但這提醒我們，在Mac上，大更新也需要做點準備。既然什麼時候安裝由你決定，就沒有什麼逼你在釋出當天就裝。

### Linux的硬體支援，馬馬虎虎

Linux幾乎到處都能跑，但也有例外。

我在一台MacBook上裝過Zorin OS。一切順利……直到要連Wi-Fi的時候，連不上，因為很多MacBook用的是Broadcom的Wi-Fi晶片，它的驅動不是自由軟體（[Debian](https://wiki.debian.org/wl){target="_blank" rel="noopener"}）。所以它預設沒有啟用，而要安裝它……你得有網路。

辦法是有的，你插一根網線，或者用USB共享手機的網路，然後開啟**附加驅動**工具（Additional Drivers）。Zorin論壇上全是遇到這種情況的MacBook（[Zorin論壇](https://forum.zorin.com/t/wi-fi-not-working-on-macbook-no-wi-fi-adapter-found/60470){target="_blank" rel="noopener"}）。但對新手來說，正是這種卡殼會讓人放棄。

Wi-Fi並不是唯一的坑。輝達顯示卡常常需要單獨裝驅動（[Ubuntu](https://ubuntu.com/server/docs/how-to/graphics/install-nvidia-drivers/){target="_blank" rel="noopener"}），很多指紋識別器也認不出來（[fprint](https://fprint.freedesktop.org/supported-devices.html){target="_blank" rel="noopener"}）。在一台機器上裝Linux之前，先搜一下「電腦型號 + Linux」，能幫你避開一些意外。

## 所以，Mac還是Linux？

如果你想要一台開機就能用、更新不打擾你、什麼都不用你管的電腦，而且你買得起，那就買Mac。

如果你想要一個免費的系統，能讓舊機器再派上用場，什麼都能改，而且你不介意一開始稍微折騰一下，那就試試Linux。從Zorin OS開始，用隨身碟啟動，什麼都不用刪。

如果你還在猶豫，我最近還花了不少時間用ChromeOS，在我外甥女的電腦上，這說明換系統並不會換掉你這個人。大鬍子從來都不是必需的。

## 資料來源

- Apple，["Keep your Mac up to date"](https://support.apple.com/guide/mac-help/keep-your-mac-up-to-date-mchlpx1065/mac){target="_blank" rel="noopener"}和[Background Security Improvements](https://support.apple.com/en-us/101591){target="_blank" rel="noopener"}
- Apple Platform Security，["Protecting against malware in macOS"](https://support.apple.com/guide/security/protecting-against-malware-sec469d47bd8/web){target="_blank" rel="noopener"}
- Microsoft，[KB5121772: one restart a month for Windows updates](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/07/kb5121772-one-restart-a-month-for-windows-updates){target="_blank" rel="noopener"}
- Microsoft Threat Intelligence，[macOS ClickFix campaign](https://www.microsoft.com/en-us/security/blog/2026/08/05/macos-clickfix-campaign-learned-hide/){target="_blank" rel="noopener"}，2026年8月5日
- Zorin，[Zorin OS 18.1](https://blog.zorin.com/2026/04/15/zorin-os-18.1-is-released/){target="_blank" rel="noopener"}，2026年4月15日
- StatCounter，[desktop OS market share in Africa](https://gs.statcounter.com/os-market-share/desktop/africa){target="_blank" rel="noopener"}，2026年9月
- W3Techs，[Linux on the web](https://w3techs.com/technologies/details/os-linux){target="_blank" rel="noopener"}
- Apple，[MacBook Neo](https://www.apple.com/newsroom/2026/03/say-hello-to-macbook-neo/){target="_blank" rel="noopener"}；MacRumors，[price increase](https://www.macrumors.com/2026/06/25/apple-just-raised-macbook-neo-prices/){target="_blank" rel="noopener"}
- Apple，[Macs compatible with macOS 27](https://support.apple.com/en-us/127255){target="_blank" rel="noopener"}
- Dortania，[OpenCore Legacy Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher/releases){target="_blank" rel="noopener"}
- Debian Wiki，[Broadcom wl driver](https://wiki.debian.org/wl){target="_blank" rel="noopener"}

*封面照片：[Mikhail Nilov](https://www.pexels.com/@mikhail-nilov/){target="_blank" rel="noopener"}，來自Pexels。*

*2026年10月：後來，我那台2017款的舊MacBook Pro裝上了Linux，又成了我的主力電腦。用了三天，結論在這裡：[在我的2017款MacBook Pro上用Omarchy](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，鬍子可留可不留*
