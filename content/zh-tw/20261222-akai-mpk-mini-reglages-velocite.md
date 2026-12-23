---
title: "Akai MPK Mini力度：我彈得更響的設定"
createdAt: "2026-12-22T11:50:00Z"
image: "/images/articles/akai-mpk-mini-mk3-bureau.webp"
description: "Akai MPK Mini MK3的力度：隱藏的Full Level模式，我推薦的v1到v4數值，以及它們會讓你損失哪些細膩變化。"
searchIntent: "怎麼調整Akai MPK Mini MK3的琴鍵力度，做電子音樂該選哪些數值？"
tags: ["教學", "音樂", "工具"]
---

事情是從我休假時開始的，我想上[Vue Mastery](https://www.vuemastery.com/){target="_blank" rel="noopener"}繼續學我的Vue.js課程。什麼都打不開。每個頁面都顯示「Site Not Found」，[我上個月還在推薦](/zh-cn/20261126-black-friday-vue-mastery-2026-claude-co-auteur)的網站沒了。

好吧，課上不了，我就轉去做音樂，結果從一個免費外掛一路折騰到了我那台Akai MPK Mini MK3的隱藏模式。如果你只是為了力度設定來的，[在這裡](#我推薦的數值)。

## Blink，12月25日前免費

這個外掛叫[Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}，由Mercurial Tones製作，能把音訊轉成MIDI，也就是你的軟體或鍵盤可以重新彈奏的音符。你可以用**Single**模式給它一段合成器樂句或一段鋼琴錄音，也可以用**Multi**模式給它一首完整的歌，這時它會把人聲、音樂和貝斯分到三條軌道上。[這個影片](https://www.youtube.com/watch?v=KnhimCCFM_c){target="_blank" rel="noopener"}演示了它怎麼用。

12月25日前免費，之後是49歐元，製作方說優惠期間拿到的那份永遠歸你。它支援macOS 11及更高版本，以及64位的Windows 10及更高版本，格式有VST3、AAX和獨立應用，Mac上還有AU。

有了一首歌的音符，你就想自己彈出來，而MPK Mini就在這時候拖後腿了。

## 鍵盤彈出來太輕

每個琴鍵都會給你的軟體發一個1到127的數字，也就是力度，告訴它你按得多重，從而決定聲音放多大。出廠狀態下，MPK Mini MK3發出的數字偏低。[一位記錄了自己音符資料的使用者](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"}說，大多數按鍵都低於64，有時低到8，用力按也很少超過100。

**Full Level**按鈕會把力度強制設為127，但只對打擊墊有效。琴鍵的話，得進入一個Akai在文件裡沒提到的模式，我是在[一位日本作者的頁面](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}上找到的。作者說改這些數值風險自負，不過你隨時可以手動改回出廠數值。

## 隱藏的Full Level模式

用USB接上鍵盤，開啟一個能發聲的軟體，這樣能聽到自己在改什麼。然後分三步。

1. 按住**Full Level**大約五秒。K1到K5旋鈕會換成新的功能。
2. 轉動**K1到K4**來改 `v1` 到 `v4`，範圍從1.0到40.0。數值越高，按鍵產生的力度越大。**K5**改的是 `Black bal`，從0.5x到2.0x，也就是黑鍵相對白鍵的靈敏度。
3. 再按住**Full Level**大約五秒來儲存。

四個數值從 `v1` 到 `v4` 必須一直遞減。一邊轉一邊彈，你馬上就能聽出變化。

## 我推薦的數值

設定A和B來自YouTube上的一條評論，評論裡說它們出自[第一個影片](https://www.youtube.com/watch?v=WFDqQWKLc-U){target="_blank" rel="noopener"}和[第二個影片](https://www.youtube.com/watch?v=nhXld7YFEEw){target="_blank" rel="noopener"}。出廠數值也記下來，因為鍵盤上沒有恢復它們的按鈕。

| 數值 | 出廠 | 設定A（我用的） | 設定B |
|---|---|---|---|
| `v1` | 24.0 | 20.6 | 24.0 |
| `v2` | 06.0 | 20.4 | 15.2 |
| `v3` | 04.0 | 11.4 | 08.2 |
| `v4` | 02.4 | 07.0 | 02.4 |
| `Black bal` | 0.7x | 0.9x | 0.7x |

用設定A，中等力道按下去，出來幾乎跟用力按一樣響，輕按也還聽得見，黑鍵只比白鍵多用一點點力。設定B只抬高曲線中段，適合想讓鍵盤沒那麼軟綿綿、又不想把力度全部壓平的人。

## 代價是什麼

對，我知道，用設定A，鍵盤幾乎分不出輕輕拂過的鍵和重重敲下的鍵。鋼琴、Rhodes電鋼琴或絃樂需要這種差別，這樣彈一首抒情曲會很平。這類音樂，就保留出廠數值，或者用設定B。

但在電子音樂裡，底鼓、貝斯或合成器和絃需要響亮，而且音量穩定，強弱差別留到混音時處理。錄進去的音符太輕，也不用再拿滑鼠一個個改了。

## 我又用回硬體了

所以就這樣吧，我本想學Vue.js，結果調了一台鍵盤。我那台就留在設定A，配上[MPC Beats，Akai的免費軟體](https://jeanluchouedanou.blogspot.com/2021/09/mpc-beats-un-logiciel-de-creation.html){target="_blank" rel="noopener"}（法語文章），還有[Mac上的Koala Sampler](/zh-cn/20260822-koala-sampler-gratuit-mac-boom-bap)。我用回硬體，是因為*手感*更好，而且我寧願偶爾修一個音符，也不想使出全身力氣才聽得見自己的和絃。

至於FL Studio的山寨版，比如[這個影片裡的那個](https://www.youtube.com/watch?v=ZWYMtii1AdE){target="_blank" rel="noopener"}，別指望我去試，放假也不試。想要FL Studio，就用FL Studio。

_封面圖片：我桌上的Akai MPK Mini MK3。_

**資料來源：**

- [Workarounds for velocity issues on a AKAI MPK mini3](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"}, incenp.org, 2022
- [Hardware: MPK mini MK3 (Velocity Curve Settings)](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}, ツキシロ, note.com
- [Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, Mercurial Tones

---
*[Jean-Luc Houédanou](https://houedanou.com)*
