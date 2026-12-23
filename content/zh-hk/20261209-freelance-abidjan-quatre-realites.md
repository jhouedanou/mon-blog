---
title: "喺阿比讓做freelance，要預咗嘅四個現實"
createdAt: "2026-12-09T19:00:00Z"
image: "/images/articles/pexels-abidjan-tour-16940721.webp"
description: "喺阿比讓做自由身網頁開發者：停電斷網、收錢冇譜、WhatsApp，仲有喺人人都vibe coding嘅時候令你突圍而出嘅skill。"
searchIntent: "喺阿比讓做自由身網頁開發者，要預咗啲咩問題，又點樣保護自己？"
tags: ["非洲", "開發", "vibe coding", "觀點"]
---

好啦，我係[阿比讓嘅自由身網頁開發者](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}，如果你想喺呢度入行，有四個現實要預咗。

![陰天之下嘅一棟阿比讓高樓，前面有棕櫚樹同一棟矮樓嘅屋頂](/images/articles/pexels-abidjan-tour-16940721.webp)

## 電力公司同個網絡都同你作對

[CIE](https://www.cie.ci/){target="_blank" rel="noopener"}係科特迪瓦嘅電力公司，佢係都要同你過唔去，你個上網供應商又係。電會停，網會斷，個客照樣等住你交貨。你要預咗佢，器材要準備好，畀客嘅死線都要預鬆啲。

## 收錢冇譜

收錢呢樣嘢好冇譜。留返晒啲電郵，因為佢哋證明到人哋要求過啲咩、大家傾掂咗啲咩，仲有，收到錢先好交貨。

## 避開WhatsApp，定好界線

你要避開WhatsApp，定好界線。呢樣嘢我係喺一個客身上學返嚟，就叫佢做Marc啦，佢想重新整過公司網站嘅首頁。

所有嘢都喺WhatsApp度講。我同佢解釋，最好就係由一份設計稿開始，大家都跟住嗰份嚟做。

幾個星期之後，我將新嘅設計稿send畀佢。佢答我：有啲嘢要改，而且全部要喺十日之後搞掂。我叫佢畀張要改嘅清單我，等我可以話佢知個日期現唔現實。

冇覆。

三個星期之後，啲要求又開始嚟，逐樣逐樣咁嚟。我再問佢攞張清單，得到個好含糊嘅答覆。

最後，一個首頁搞咗好幾個月，好幾個人有份，嚟嚟回回好多次，而始終都冇一張寫明要改咩嘅清單。喺WhatsApp上面，啲要求係一個個短訊咁嚟，夜晚11點有，朝早8點又有，而邊樣嘢確認咗，就冇任何紀錄。

## 人人都喺度vibe coding

人人都喺度vibe coding。你啲對手出貨好快，但係唔一定出得好。所以你要同佢哋唔同。一係用返舊方法寫code：咁就靠你嘅創意分高下。一係就醒目啲咁用AI，加埋下面呢啲skill，裝落Claude Code度。skill即係一個裝住指示嘅資料夾，個agent開工之前會讀咗佢先，咁佢就會跟某種方式寫code或者寫文。

所有指令都有`-a claude-code -y`。`-a`係用嚟揀agent，`-y`就跳過啲確認。

```bash
npx skills add pbakaus/impeccable --skill impeccable -a claude-code -y
npx skills add miqdadbadjuber/anti-slop -a claude-code -y
npx skills add aislon/uizze-mcp --skill uizze-ui-research -a claude-code -y
npx skills add emilkowalski/skills --skill emil-design-eng -a claude-code -y
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a claude-code -y
npx skills add adewale/anti-slop-writing -a claude-code -y
npx skills add blader/humanizer -a claude-code -y
npx skills add hardikpandya/stop-slop --skill stop-slop -a claude-code -y
```

- [Impeccable](https://github.com/pbakaus/impeccable){target="_blank" rel="noopener"}，作者係Paul Bakaus，會清走介面入面嘅AI味，改善現有嘅嘢，再用`critique`同`audit`指令檢查結果。
- [anti-slop](https://github.com/miqdadbadjuber/anti-slop){target="_blank" rel="noopener"}會裝好幾個skill，包括`antislop`、`antislop-ui`同`antislop-copywriting`，仲有針對手機版面、無障礙同code嘅版本。
- [uizze-ui-research](https://www.skills.sh/aislon/uizze-mcp/uizze-ui-research){target="_blank" rel="noopener"}會叫個agent郁手之前，去搵吓真實嘅介面例子先。手動模式免費；完整嘅Uizze服務要收費，仲要有帳戶。
- [emil-design-eng](https://github.com/emilkowalski/skills){target="_blank" rel="noopener"}，作者係Emil Kowalski，主要講動畫，都有啲設計建議。
- [web-design-guidelines](https://github.com/vercel-labs/agent-skills){target="_blank" rel="noopener"}，Vercel出品，用100幾條關於無障礙、效能同易用性嘅規則去檢查你嘅介面code。
- [anti-slop-writing](https://github.com/adewale/anti-slop-writing){target="_blank" rel="noopener"}、[humanizer](https://github.com/blader/humanizer){target="_blank" rel="noopener"}同[stop-slop](https://github.com/hardikpandya/stop-slop){target="_blank" rel="noopener"}負責文字，等佢讀落唔似AI嘅答案。

所以就係咁啦，如果你想搵個阿比讓嘅自由身網頁開發者，而呢啲嘢佢全部都已經捱過，[我嘅作品集喺呢度](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}。

_封面相片：[Pexels](https://www.pexels.com/photo/16940721/){target="_blank" rel="noopener"}。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
