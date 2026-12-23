---
title: "Akai MPK Mini力度：我彈得更響嘅設定"
createdAt: "2026-12-22T11:50:00Z"
image: "/images/articles/akai-mpk-mini-mk3-bureau.webp"
description: "Akai MPK Mini MK3嘅力度：隱藏嘅Full Level模式，我推介嘅v1到v4數值，同埋佢哋會令你冇咗啲咩細膩變化。"
searchIntent: "點樣校Akai MPK Mini MK3嘅琴鍵力度，做電子音樂應該揀邊啲數值？"
tags: ["教學", "音樂", "工具"]
---

件事係由我放假嗰陣開始嘅，我想上[Vue Mastery](https://www.vuemastery.com/){target="_blank" rel="noopener"}繼續學我嘅Vue.js課程。咩都開唔到。頁頁都寫住「Site Not Found」，[我上個月仲推介緊](/zh-hk/20261126-black-friday-vue-mastery-2026-claude-co-auteur)嘅網站冇咗。

好啦，冇堂上，我就轉去玩音樂，結果由一個免費外掛一路玩到我部Akai MPK Mini MK3嘅隱藏模式。如果你淨係為咗力度設定嚟，[喺呢度](#我推介嘅數值)。

## Blink，12月25號前免費

個外掛叫[Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}，由Mercurial Tones整，可以將音訊變做MIDI，即係你嘅軟件或者鍵盤可以彈返出嚟嘅音符。你可以用**Single**模式畀一段合成器riff或者一段鋼琴錄音佢，亦都可以用**Multi**模式畀成首歌佢，咁佢就會將人聲、音樂同bass分做三條軌。[呢條片](https://www.youtube.com/watch?v=KnhimCCFM_c){target="_blank" rel="noopener"}示範咗佢點用。

12月25號前免費，之後就要49歐元，整佢嗰間公司話優惠期間攞嗰份永遠都係你嘅。佢支援macOS 11同之後嘅版本，同埋64位元嘅Windows 10同之後嘅版本，有VST3、AAX同獨立App，Mac上面仲有AU。

有咗首歌嘅音符，你就會想自己彈，而MPK Mini就係喺呢個時候阻住你。

## 個鍵盤彈出嚟太細聲

每粒琴鍵都會傳一個1到127嘅數字畀你個軟件，即係力度，話佢知你㩒得幾大力，亦即係把聲要播幾大。出廠嗰陣，MPK Mini MK3傳嘅數字偏低。[有個用戶記錄咗自己啲音符](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"}，佢話大部分㩒落去都低過64，有時低到8，大力㩒都好少過100。

**Full Level**掣會將力度夾硬設做127，但係淨係對打擊墊有效。琴鍵嘅話，要入一個Akai喺文件冇提過嘅模式，我係喺[一位日本作者嘅頁面](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}搵到嘅。作者話改呢啲數值風險自負，不過你隨時可以人手改返出廠數值。

## 隱藏嘅Full Level模式

用USB駁好個鍵盤，開一個出到聲嘅軟件，咁就聽到自己改緊咩。跟住有三步。

1. 㩒住**Full Level**大約五秒。K1到K5旋鈕會變咗做第二啲功能。
2. 扭**K1到K4**去改 `v1` 到 `v4`，由1.0到40.0。數值越高，㩒落去嘅力度越大。**K5**改嘅係 `Black bal`，由0.5x到2.0x，即係黑鍵相對白鍵嘅敏感度。
3. 再㩒住**Full Level**大約五秒嚟儲存。

四個數值由 `v1` 到 `v4` 一定要一路細落去。一邊扭一邊彈，你即刻就聽到分別。

## 我推介嘅數值

設定A同B嚟自YouTube一個留言，個留言話佢哋出自[第一條片](https://www.youtube.com/watch?v=WFDqQWKLc-U){target="_blank" rel="noopener"}同[第二條片](https://www.youtube.com/watch?v=nhXld7YFEEw){target="_blank" rel="noopener"}。出廠數值都要抄低，因為個鍵盤冇掣還原佢哋。

| 數值 | 出廠 | 設定A（我用嘅） | 設定B |
|---|---|---|---|
| `v1` | 24.0 | 20.6 | 24.0 |
| `v2` | 06.0 | 20.4 | 15.2 |
| `v3` | 04.0 | 11.4 | 08.2 |
| `v4` | 02.4 | 07.0 | 02.4 |
| `Black bal` | 0.7x | 0.9x | 0.7x |

用設定A，中等力度㩒落去，出嚟差唔多同大力㩒一樣響，輕輕㩒都仲聽到，黑鍵只係比白鍵要多少少力。設定B淨係抬高條曲線中間嗰段，啱啲想鍵盤冇咁腍、又唔想將力度全部壓平嘅人。

## 代價係咩

係，我知，用設定A，個鍵盤差唔多分唔出輕輕掃過嘅鍵同大力敲落去嘅鍵。鋼琴、Rhodes電鋼琴或者弦樂需要呢種分別，咁樣彈一首慢歌會好平。呢類音樂，就保留出廠數值，或者用設定B。

不過喺電子音樂入面，kick、bass或者合成器和弦要夠響，而且音量要穩定，大細聲嘅分別留返混音嗰陣處理。錄咗太細聲嘅音符，都唔使再用滑鼠逐粒執。

## 我又用返硬件

所以就係咁啦，我本來想學Vue.js，結果校咗部鍵盤。我嗰部就留喺設定A，配埋[MPC Beats，Akai嘅免費軟件](https://jeanluchouedanou.blogspot.com/2021/09/mpc-beats-un-logiciel-de-creation.html){target="_blank" rel="noopener"}（法文文章），同埋[Mac上面嘅Koala Sampler](/zh-hk/20260822-koala-sampler-gratuit-mac-boom-bap)。我用返硬件，係因為個*feeling*好啲，而且我寧願間中執一粒音符，都唔想出盡力㩒先聽到自己啲和弦。

至於FL Studio嘅翻版，好似[呢條片入面嗰個](https://www.youtube.com/watch?v=ZWYMtii1AdE){target="_blank" rel="noopener"}咁，唔好指望我會試，放假都唔試。想要FL Studio，就用FL Studio。

_封面相片：我枱面上嘅Akai MPK Mini MK3。_

**資料來源：**

- [Workarounds for velocity issues on a AKAI MPK mini3](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"}, incenp.org, 2022
- [Hardware: MPK mini MK3 (Velocity Curve Settings)](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}, ツキシロ, note.com
- [Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, Mercurial Tones

---
*[Jean-Luc Houédanou](https://houedanou.com)*
