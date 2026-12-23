---
title: "Zenitude，我做的防劇透Chrome擴充套件"
createdAt: "2026-12-19T22:00:00Z"
image: "/images/articles/zenitude-spoilers-masques.webp"
description: "在阿必尚看Avengers: Doomsday的那一場被毀了，於是我做了Zenitude，一個隱藏復仇者聯盟和Secret Wars劇透的Chrome擴充套件，它還會告訴你在非洲哪裡能看漫威作品。"
searchIntent: "怎樣在網上避開Avengers: Doomsday和Secret Wars的劇透？一個免費的Chrome擴充套件，按你的關鍵詞模糊劇透，還顯示在非洲各國哪裡能點播漫威作品。"
tags: ["科技", "電影", "漫威", "非洲"]
---

好吧，我去電影院看了《Avengers: Doomsday》，[我對這部電影的看法](/zh-cn/20261219-avengers-doomsday-critique-pas-catastrophe)已經跟你說過了。我沒跟你講的是那一場放映，它讓我想起來，為什麼在《駭客帝國3：矩陣革命》和《黑豹2》之後，我決定再也不跟阿必尚人一起去電影院。

## 可是我明明什麼都計劃好了

這一次，我把能做的都做了。我在網上買了票，為了躲開人群和買紙質票的長隊，也躲開沒素質的人和插隊的人。我還挑好了座位，免得旁邊有人。

可我沒算到會有「我來這裡是為了讓女朋友刮目相看，所以我要提前把什麼都劇透出來」的人。也沒算到坐我後面那位踢椅子的女士。還有那個明明有四排空位，偏偏要坐到你旁邊的姑娘。

## 一個應用能做什麼

我知道，應用修不好一個人的教養，所以對踢椅子的和貼著我坐的姑娘，我沒有辦法。遇到這種情況，只能換座位，如果換得了的話。不過，劇透不會只留在電影院裡。你在網上又會碰到它，在影片標題裡，在評論裡，而在這裡，我可以為想要的人做點什麼。

所以，作為[阿必尚的接案網頁開發者](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}，我做了一個Chrome擴充套件，給它取名叫Zenitude。

## Zenitude怎樣隱藏劇透

Zenitude從一份關鍵詞清單出發，在所有網站上，只要頁面上哪一塊包含了其中一個詞，它就把那一塊模糊掉，不管是段落、標題、影片卡片還是評論。清單一開始有Avengers、Doomsday、Secret Wars、Doctor Doom、Docteur Fatalis（毀滅博士的法語名）和Battleworld。我把Secret Wars放進去，是因為它是[Doomsday的直接續集](https://fr.wikipedia.org/wiki/Avengers:_Secret_Wars){target="_blank" rel="noopener"}，根據法語維基百科，定於2027年12月17日上映，而我不想一年以後再來一遍。

![一個新聞頁面，關於Avengers: Doomsday和Secret Wars的兩篇文章被模糊了，夾在三篇可以正常閱讀的文章之間，內容分別是交通、一道菜譜和足球](/images/articles/zenitude-spoilers-masques.webp)

在這張截圖裡，講Doomsday和Secret Wars的兩篇文章被模糊了，頁面其他部分照常可以讀。如果你還是想看某一塊，點一下它就顯示出來。

既然一切都從清單出發，你就可以改它。開啟設定，每行寫一個關鍵詞，這個擴充套件就也能用在一部劇或者一場比賽上。你可以在某個網站上暫停它，它不傳送任何資料，你的設定都留在你的瀏覽器裡。

沒錯，我知道，它有一個局限。它讀的是頁面上的文字，所以看不到寫在圖片裡或者在影片裡說出來的劇透。正因為這樣，在YouTube這類影片網站上，它一發現劇透，就會彈出一個小視窗，問你要不要把整個頁面模糊掉，你同意的話，它還會把影片暫停。

## 還有，在家看漫威

隱藏劇透解決不了電影院的問題。如果你跟我一樣，到頭來還是更喜歡在家看電影，那你還得知道去哪裡合法地看，而這正是我在那篇講Doomsday的文章裡唯一的抱怨：這部電影離不開Disney+，而Disney+在我們這裡用不了。

所以我給Zenitude加了一個「在哪裡看」標籤頁。你從54個非洲國家裡選自己的國家，擴充套件就會顯示[JustWatch](https://www.justwatch.com/ci){target="_blank" rel="noopener"}列出的合法觀看渠道，涵蓋《洛基》、《復仇者聯盟3：無限戰爭》、《復仇者聯盟4：終局之戰》、《尚氣》、《Thunderbolts*》、《The Fantastic Four: First Steps》和《Doomsday》。

![Zenitude的「在哪裡看」標籤頁，法語介面，國家選了象牙海岸，七部漫威作品下面都寫著「Aucune offre recensée」（沒有收錄任何渠道）](/images/articles/zenitude-ou-regarder-cote-divoire.webp)

結果證實了我寫過的話。資料是我在2026年12月19日收集的，在象牙海岸，JustWatch對這七部作品沒有列出任何觀看渠道，而在南非和埃及，《洛基》在Disney+上就有。有25個國家，包括貝南和多哥，JustWatch連頁面都沒有。

不過，JustWatch也不是什麼都看得到。Disney+[2022年6月就在摩洛哥上線了](https://press.disneyplus.com/news/disney-plus-sets-dates-for-summer-2022-launches){target="_blank" rel="noopener"}，可是資料顯示摩洛哥沒有任何渠道。所以你也要去你所在國家能用的平台上查一查。

## 怎麼安裝

如果你想試試，Zenitude不在Chrome應用商店裡，所以要手動安裝。程式碼[在GitHub上](https://github.com/jhouedanou/zenitude){target="_blank" rel="noopener"}。你下載資料夾，開啟`chrome://extensions`，開啟開發者模式，再點選[「載入已解壓的擴充套件程式」](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked){target="_blank" rel="noopener"}。

所以就這樣吧，對付劇透，現在有Zenitude了。至於坐我後面的那位女士和有四排空位的那個姑娘，我還在想辦法。

---
*[Jean-Luc Houédanou](https://houedanou.com)*
