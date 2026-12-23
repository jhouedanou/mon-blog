---
title: "Zenitude，我做的防剧透Chrome扩展"
createdAt: "2026-12-19T22:00:00Z"
image: "/images/articles/zenitude-spoilers-masques.webp"
description: "在阿比让看Avengers: Doomsday的那一场被毁了，于是我做了Zenitude，一个隐藏复仇者联盟和Secret Wars剧透的Chrome扩展，它还会告诉你在非洲哪里能看漫威作品。"
searchIntent: "怎样在网上避开Avengers: Doomsday和Secret Wars的剧透？一个免费的Chrome扩展，按你的关键词模糊剧透，还显示在非洲各国哪里能点播漫威作品。"
tags: ["科技", "电影", "漫威", "非洲"]
---

好吧，我去电影院看了《Avengers: Doomsday》，[我对这部电影的看法](/zh-cn/20261219-avengers-doomsday-critique-pas-catastrophe)已经跟你说过了。我没跟你讲的是那一场放映，它让我想起来，为什么在《黑客帝国3：矩阵革命》和《黑豹2》之后，我决定再也不跟阿比让人一起去电影院。

## 可是我明明什么都计划好了

这一次，我把能做的都做了。我在网上买了票，为了躲开人群和买纸质票的长队，也躲开没素质的人和插队的人。我还挑好了座位，免得旁边有人。

可我没算到会有“我来这里是为了让女朋友刮目相看，所以我要提前把什么都剧透出来”的人。也没算到坐我后面那位踢椅子的女士。还有那个明明有四排空位，偏偏要坐到你旁边的姑娘。

## 一个应用能做什么

我知道，应用修不好一个人的教养，所以对踢椅子的和贴着我坐的姑娘，我没有办法。遇到这种情况，只能换座位，如果换得了的话。不过，剧透不会只留在电影院里。你在网上又会碰到它，在视频标题里，在评论里，而在这里，我可以为想要的人做点什么。

所以，作为[阿比让的自由网页开发者](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}，我做了一个Chrome扩展，给它取名叫Zenitude。

## Zenitude怎样隐藏剧透

Zenitude从一份关键词清单出发，在所有网站上，只要页面上哪一块包含了其中一个词，它就把那一块模糊掉，不管是段落、标题、视频卡片还是评论。清单一开始有Avengers、Doomsday、Secret Wars、Doctor Doom、Docteur Fatalis（毁灭博士的法语名）和Battleworld。我把Secret Wars放进去，是因为它是[Doomsday的直接续集](https://fr.wikipedia.org/wiki/Avengers:_Secret_Wars){target="_blank" rel="noopener"}，根据法语维基百科，定于2027年12月17日上映，而我不想一年以后再来一遍。

![一个新闻页面，关于Avengers: Doomsday和Secret Wars的两篇文章被模糊了，夹在三篇可以正常阅读的文章之间，内容分别是交通、一道菜谱和足球](/images/articles/zenitude-spoilers-masques.webp)

在这张截图里，讲Doomsday和Secret Wars的两篇文章被模糊了，页面其他部分照常可以读。如果你还是想看某一块，点一下它就显示出来。

既然一切都从清单出发，你就可以改它。打开设置，每行写一个关键词，这个扩展就也能用在一部剧或者一场比赛上。你可以在某个网站上暂停它，它不发送任何数据，你的设置都留在你的浏览器里。

没错，我知道，它有一个局限。它读的是页面上的文字，所以看不到写在图片里或者在视频里说出来的剧透。正因为这样，在YouTube这类视频网站上，它一发现剧透，就会弹出一个小窗口，问你要不要把整个页面模糊掉，你同意的话，它还会把视频暂停。

## 还有，在家看漫威

隐藏剧透解决不了电影院的问题。如果你跟我一样，到头来还是更喜欢在家看电影，那你还得知道去哪里合法地看，而这正是我在那篇讲Doomsday的文章里唯一的抱怨：这部电影离不开Disney+，而Disney+在我们这里用不了。

所以我给Zenitude加了一个“在哪里看”标签页。你从54个非洲国家里选自己的国家，扩展就会显示[JustWatch](https://www.justwatch.com/ci){target="_blank" rel="noopener"}列出的合法观看渠道，涵盖《洛基》、《复仇者联盟3：无限战争》、《复仇者联盟4：终局之战》、《尚气》、《Thunderbolts*》、《The Fantastic Four: First Steps》和《Doomsday》。

![Zenitude的“在哪里看”标签页，法语界面，国家选了科特迪瓦，七部漫威作品下面都写着“Aucune offre recensée”（没有收录任何渠道）](/images/articles/zenitude-ou-regarder-cote-divoire.webp)

结果证实了我写过的话。数据是我在2026年12月19日收集的，在科特迪瓦，JustWatch对这七部作品没有列出任何观看渠道，而在南非和埃及，《洛基》在Disney+上就有。有25个国家，包括贝宁和多哥，JustWatch连页面都没有。

不过，JustWatch也不是什么都看得到。Disney+[2022年6月就在摩洛哥上线了](https://press.disneyplus.com/news/disney-plus-sets-dates-for-summer-2022-launches){target="_blank" rel="noopener"}，可是数据显示摩洛哥没有任何渠道。所以你也要去你所在国家能用的平台上查一查。

## 怎么安装

如果你想试试，Zenitude不在Chrome应用商店里，所以要手动安装。代码[在GitHub上](https://github.com/jhouedanou/zenitude){target="_blank" rel="noopener"}。你下载文件夹，打开`chrome://extensions`，开启开发者模式，再点击[“加载已解压的扩展程序”](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked){target="_blank" rel="noopener"}。

所以就这样吧，对付剧透，现在有Zenitude了。至于坐我后面的那位女士和有四排空位的那个姑娘，我还在想办法。

---
*[Jean-Luc Houédanou](https://houedanou.com)*
