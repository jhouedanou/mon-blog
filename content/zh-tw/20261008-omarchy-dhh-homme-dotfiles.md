---
title: "Omarchy和DHH：這個人和他的dotfiles"
createdAt: "2026-10-08T13:00:00Z"
updatedAt: "2026-10-13T21:00:00Z"
image: "/images/articles/pingui.webp"
description: "從阿必尚看Omarchy和DHH的爭議：DHH寫了哪些關於移民的話，為什麼不能把這個人和他的dotfiles分開，以及我為什麼變卦。"
searchIntent: "為什麼要抵制DHH的Linux發行版Omarchy？又為什麼還是把它裝到一台2017款的舊MacBook Pro上？"
tags: ["觀點", "linux", "開源", "社會"]
---

我要變卦了。

10月8日，我在這裡發了一篇文章，說我跟隨Korben抵制Omarchy，也就是DHH的Linux發行版。我保證不在這裡談它，也不推薦它。三天以後，Omarchy跑在我的2017款MacBook Pro上，而我就在這裡談它。

原因是，一個內建Claude、不用我折騰太多、而且好看的作業系統，我喜歡。

下面我會把一切講清楚，包括為了讓這台MacBook重新跑起來，我必須做的改動。不過先來看我10月8日寫的內容，關於DHH的話，我一句也不收回。

## 我10月8日寫的內容

我很少拿別的博主的文章來寫。這不是我的風格，我更喜歡寫自己的胡話。但今天這篇，來自Korben。

對，Korben。那位法國博主，十五年來一直有人說我抄他。

既然說到這裡，插一句。這件事我們一次說清楚：這是我的寫作風格，是我自己的聲音。我寫短句，我在阿必尚聊科技。這叫有個性。

好了，回到正題。

### Korben說了什麼

今天早上，Korben發表了[《Omarchy, non merci》](https://korben.info/omarchy-dhh-boycott.html){target="_blank" rel="noopener"}（「Omarchy，不了，謝謝」）。他宣佈以後不再使用、也不再推廣Omarchy，並且解釋了原因。

我先把話說明白：我同意他。不是因為他是Korben，而是因為在這件事上，他說得對。而且我來這裡也不是為了拍誰的馬屁，所以我要補上他沒法替我說的那部分：從阿必尚看，這場爭論的味道有點不一樣。

給沒跟進的人說一下：Omarchy是一個基於Arch的Linux發行版，用鍵盤操作的平鋪式桌面，主題能一次改變整個系統的樣子，兩分鐘就能裝好。它好看，它快，在開發者當中很流行。它的作者是DHH，David Heinemeier Hansson，Ruby on Rails和37signals背後的那個人。

而DHH有一個部落格。

### DHH寫了什麼

一年多以來，DHH在[他的部落格](https://world.hey.com/dhh){target="_blank" rel="noopener"}上不再只談程式碼。他談移民。Korben引用了四篇文章，簡短概括如下：

- **[《As I remember London》](https://world.hey.com/dhh/as-i-remember-london-e7d38e64){target="_blank" rel="noopener"}**（2025年9月）：他拒絕讓一個國家經歷「人口替代」，就像他所說的倫敦經歷過的那樣。
- **[《Europe is weak and delusional (but not doomed)》](https://world.hey.com/dhh/europe-is-weak-and-delusional-but-not-doomed-8b10e7cb){target="_blank" rel="noopener"}**（2025年12月9日）：他把美國式的、有選擇的移民，和來自某些地區的大規模移民對立起來，他形容那些地區平均智商低，來的人是「淨負貢獻者」。
- **[《Three sacred cows that must die so Europe can live》](https://world.hey.com/dhh/three-sacred-cows-that-must-die-so-europe-can-live-1afb203d){target="_blank" rel="noopener"}**（2026年7月16日）：按他的說法，移民解決不了出生率，解決不了養老金，也解決不了經濟問題，而已經生活在歐洲的幾百萬人應該離開。
- **[《Wolves, sheep, and gypsies》](https://world.hey.com/dhh/wolves-sheep-and-gypsies-ba44af6a){target="_blank" rel="noopener"}**（2026年7月21日）：他把羅姆人比作狼，並且寫道，當他們「佔據公共空間」時，就把他們驅逐出境。

我核實過，四篇文章都還在線上。同一個列表裡，還有一篇2026年6月的文章，標題是[《The Rape of Britain》](https://world.hey.com/dhh/the-rape-of-britain-610412f8){target="_blank" rel="noopener"}。措辭有多細膩，你自己想像吧。

### 那些「地區」，就是我生活的地方

我來告訴你，為什麼Korben的文章比平時更讓我觸動。

當DHH說「平均智商低的地區」送來「淨負貢獻者」時，他說的不是什麼抽象的東西。他說的是西非，還有別的地方。他說的是阿必尚、達喀爾、拉各斯、科托努。他說的是在巴黎、布魯塞爾或倫敦的僑民，是坐在Cocody自家客廳裡給歐洲公司寫程式碼的象牙海岸開發者。

他說的是我。

你知道好笑的是什麼嗎？整整一代開發者，包括我在內，讀了DHH很多年：讀他談Rails，談遠端工作，談離開雲服務。這傢伙教過我們東西。而那些年裡，在他的腦子裡，他的一部分讀者是來自問題地區的低智商的人。

這不是「政治」。有人認為移民應該受到管控，認為這可以討論，認為需要規則，我對這樣的人沒有意見。那是辯論，這種辯論我可以參加。但是按照假想的智商給整個民族排名，把一個少數群體比作狼，這不是辯論。這是給人分揀歸類。而歐洲上一次開始給人分揀歸類，最後變成什麼樣子，我們清楚得很。

對，我知道：戈德溫法則。這其實是這個部落格歷史上的第一次。我認了。當有人按照假想的智商給整個民族排名時，這樣的類比不是誇張，是提醒。

### 「要把人和作品分開」

肯定會有人搬出這句話，所以我馬上回答：不。

你沒辦法把一個人和他的想法、他的行為分開。一首歌、一本書、一個軟體：你每次使用它們，都會讓這個人的一部分走進你家。

而對Omarchy來說，這比一首歌或一本書還要更加名副其實。Omarchy把自己宣傳成一個*opinionated*（有主見的）發行版：DHH的選擇、他的快捷鍵、他的應用、他的dotfiles，原封不動地裝到你的機器上。作品就是這個人的品味。他的名字滿網站都是，演講是他做的，產品就是他。

Omarchy有主見，這是它的賣點。問題就出在這些主見上。

還有錢的問題。正如Korben指出的，1Password和37signals各自承諾，連續三年，每年給Omarchy背後的基金會10萬美元（[It's FOSS](https://itsfoss.com/news/1password-omarchy-pledge/){target="_blank" rel="noopener"}）。1Password的CEO告訴員工，公司並不認同DHH的觀點。好吧。可支票還是它簽的。你把自己的logo放到台上，就不能假裝沒聽見麥克風裡在說什麼。

當然，這不表示每個使用Omarchy或者為它做貢獻的人都跟他想法一樣。Korben說過，我再說一遍：大多數人不在乎，或者不知道。現在你知道了。

### 我打算怎麼做

我的抵制不會撼動任何人，我知道。但我不會在這裡談它，不會推薦它，如果你問我用哪個發行版入門，或者拿哪個來炫耀平鋪式桌面，我會讓你去看別的。

因為好訊息是，Omarchy提供的一切，沒有DHH也都有。底子可以用Arch Linux、CachyOS或EndeavourOS。平鋪式桌面用Hyprland。要好看，GitHub上有幾十套社群做的dotfiles。你也許要花一個小時，而不是兩分鐘。有個傢伙認為你或者你的鄰居不該待在他的大陸上，花一個小時，不把他的品味裝進來，這個價錢很公道。

自由軟體從根本上說是一個人文主義的專案。它的理念是，知識屬於所有人，任何人，在任何地方，都可以閱讀程式碼、修改程式碼、分享程式碼。一個Abobo的孩子對Linux核心擁有的權利，跟哥本哈根的一位工程師完全一樣。我們這邊很多人正是因此才入了坑。一個發行版推出來的門面，是一個想按出身給人分類的人，這本身就自相矛盾。

## 你們對我說的話

10月8日的文章發出去以後，我收到了一些反應。這裡選兩條（譯自法語）。

第一條，關於Omarchy：

> 它做到了讓Linux變得性感，別的商業發行版在這點上都失敗了。話雖如此，我不用它，因為我不喜歡Arch，也不喜歡Hyprland。

第二條：

> 我在用Omarchy，我很愛這個發行版，覺得它對我來說真的很完美。可是讀了你的文章，我現在很糾結：我愛這個發行版，但他寫的東西充滿仇恨。

我現在也是這樣。

## 為什麼我在抵制Omarchy這件事上變卦

我自相矛盾，這很明顯。我寫過不能把這個人和他的dotfiles分開，現在卻在裝他的dotfiles。我不會假裝這很一致，但下面是讓我做出決定的原因。

本來我想試的是[Ryoku](https://ryoku.dev){target="_blank" rel="noopener"}，一個同樣基於Arch Linux的Omarchy替代品。最後我裝了Omarchy，理由如下。

**內建Claude**。Omarchy自帶Anthropic的程式設計助手Claude Code，還有OpenCode（[Omarchy手冊](https://learn.omacom.io/2/the-omarchy-manual/107/ai){target="_blank" rel="noopener"}）。`cx`命令會以「危險模式」啟動Claude Code，也就是說它不會每一步都要你確認。Omarchy還附帶一個「skill」，也就是助手會讀取的一份說明，用來修改系統：頂欄、主題。手冊說這是實驗性的。而且我正是靠Claude解決了這台MacBook的問題，下面你會看到。

**少折騰**。我寫過，沒有DHH也能用Arch、Hyprland和一些dotfiles把一切重新搭起來：「你也許要花一個小時，而不是兩分鐘。」我太樂觀了，因為自己把這些全部拼起來，遠遠不止一個小時，而Omarchy一來就是現成的，桌面、快捷鍵、應用和主題都有。更新也只要一條命令，它在動任何東西之前會先給系統做一個快照。如果某次更新弄壞了什麼，重啟進入之前的快照就行（[Omarchy手冊](https://learn.omacom.io/2/the-omarchy-manual/68/updates){target="_blank" rel="noopener"}）。

**它好看**。一個Omarchy主題能一次改變整個系統的樣子：終端、頂欄、視窗、桌布。我自己就寫過，「它好看」，現在它依然好看。

**他不會因此賺到錢**。Omarchy是自由軟體，採用MIT許可證（[GitHub](https://github.com/basecamp/omarchy){target="_blank" rel="noopener"}）。我用它不花一分錢。Korben說的那些錢來自1Password這樣的贊助商，不是來自使用者。

**他的生活是他的生活**。我不會根據做工具的人的私生活來挑工具。Tim Cook或者Sam Altman的私生活是他們自己的事，本來就該這樣。

**沒有人是完美的**。Elon Musk，我還是不展開說了。我也不是什麼榜樣：一路走來，我掉了頭髮，還長了幾公斤。

## Omarchy讓我的舊MacBook重新跑了起來

macOS Ventura之後，蘋果就不再更新2017款MacBook Pro了，Sonoma已經不支援它（[蘋果](https://support.apple.com/en-us/105113){target="_blank" rel="noopener"}）。我那台早就不用了，今天它跑著Omarchy，Linux核心是7.2。

Omarchy沒有自己解決所有問題。下面是我必須做的三處改動。

### 在CanalBox上調整Wi-Fi設定

剛裝好的時候，Wi-Fi不能用。我得去改[我的CanalBox](/zh-tw/20260924-changer-mot-de-passe-wifi-canalbox-canal-plus-afrique)上的一些設定，那是我家的上網盒子。

### 用`omarchy update`更新，而不是`pacman -Syu`

在Arch上，條件反射就是`sudo pacman -Syu`。Omarchy用一句「Woah partner」（喂，夥計，慢著）當場把我攔住。你得用它自己的命令：

```bash
omarchy update
```

它會做一個快照，執行Omarchy的遷移（配置變更），然後更新軟體包。用`pacman -Syu`，你就可能漏掉這些遷移。

### 一個要編譯的聲音驅動

這些MacBook用的是Cirrus CS8409音訊晶片。要讓揚聲器在Linux上工作，需要一個由社群維護的驅動，[snd_hda_macbookpro](https://github.com/davidjo/snd_hda_macbookpro){target="_blank" rel="noopener"}。它要在本機上編譯。

1. 安裝編譯工具和Omarchy核心的標頭檔案。這一步不要跳過：驅動指令碼需要它們。

```bash
sudo pacman -S --needed base-devel git wget patch dkms linux-omarchy-headers
```

2. 下載並安裝驅動：

```bash
git clone https://github.com/davidjo/snd_hda_macbookpro.git
cd snd_hda_macbookpro
sudo ./install.cirrus.driver.sh -i
```

3. 重啟，然後把音量調低，測試一下：

```bash
speaker-test -c 2 -t wav -l 1
```

你應該會聽到「Front Left」，然後是「Front Right」。這個驅動走的是DKMS，所以每次用`omarchy update`更新核心，它都會自動重新構建。

## 結論

蘋果放棄了這台MacBook，Omarchy讓它重新跑了起來。

關於DHH，我沒有改變看法，他寫移民的那些文章就是那樣，在這一點上我仍然同意Korben。關於Omarchy，我改變了看法，這不怎麼光彩，但我寧願告訴你，也不想藏著。

三天以後，我在[2017款MacBook Pro上的Omarchy體驗總結](/zh-tw/20261013-retournement-de-veste-omarchy-macbook-pro-2017)裡盤點了哪些能用、哪些還不能用（藍牙、外接顯示器），還有等著我的[熱敏印表機](/zh-tw/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude)。

## 資料來源

- Korben, [« Omarchy, non merci »](https://korben.info/omarchy-dhh-boycott.html){target="_blank" rel="noopener"}, 2026年10月8日（法語）
- DHH的部落格：[world.hey.com/dhh](https://world.hey.com/dhh){target="_blank" rel="noopener"}
- It's FOSS, [« 1Password Just Pledged $300,000 to DHH's Omarchy, and its Own Employees Aren't Happy »](https://itsfoss.com/news/1password-omarchy-pledge/){target="_blank" rel="noopener"}, 2026年9月3日
- Ryoku, [ryoku.dev](https://ryoku.dev){target="_blank" rel="noopener"}
- Omarchy手冊：[« AI »](https://learn.omacom.io/2/the-omarchy-manual/107/ai){target="_blank" rel="noopener"}和[« Updates »](https://learn.omacom.io/2/the-omarchy-manual/68/updates){target="_blank" rel="noopener"}
- [GitHub](https://github.com/basecamp/omarchy){target="_blank" rel="noopener"}上的Omarchy（MIT許可證）
- Apple, [macOS Sonoma is compatible with these computers](https://support.apple.com/en-us/105113){target="_blank" rel="noopener"}
- davidjo, [snd_hda_macbookpro](https://github.com/davidjo/snd_hda_macbookpro){target="_blank" rel="noopener"}, 適用於Cirrus CS8409晶片的音訊驅動
