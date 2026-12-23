---
title: "ArtCraft：有人用氛围编程做出了整套Adobe"
createdAt: "2026-10-09T18:00:00Z"
image: "/images/articles/artcraft-photocraft.webp"
description: "ArtCraft是用Claude做出来的开源版Adobe套件，用Rust重写了Photoshop、Lightroom和Premiere，支持Windows、Mac和Linux。哪些能用，哪些还不行。"
searchIntent: "ArtCraft（PhotoCraft、LightCraft、FilmCraft）这套用AI做出来的开源Adobe克隆软件是什么？能代替Photoshop或Lightroom吗？"
tags: ["观点", "科技", "人工智能", "开源", "自由软件", "氛围编程", "linux"]
---

4月，我写过，氛围编程（vibe coding）就是代码界的Bronny James。六个月以后，有人用氛围编程做出了整套Adobe，而且开源，它叫ArtCraft。

而且这不是画图软件的克隆，也不是又一个待办清单，而是Photoshop、Lightroom、Premiere、Illustrator、After Effects、InDesign和Acrobat，七个全有。

我是在FUTC的一个视频里看到它的，他是摄影类YouTuber，同时也是开发者。标题一点也不含蓄：[“Somebody Vibe Coded EVERY SINGLE ADOBE App”](https://www.youtube.com/watch?v=eFB79TYI-Vw){target="_blank" rel="noopener"}（有人用氛围编程做出了Adobe的每一个应用）。这个周末，我就来试试ArtCraft。

## ArtCraft是什么？

ArtCraft是一系列免费、开源的Adobe软件替代品，用Rust从零写成，重现了Adobe的界面和工具。第一批仓库于2026年9月30日在GitHub上线，采用MIT或Apache-2.0许可证。七个应用都宣布支持macOS、Windows和Linux。

ArtCraft由亚特兰大的开发者Brandon Thomas创建。它最初是一个用AI生成图片和视频的开源工作室。做这些新应用时，Brandon Thomas用的是Anthropic的模型Claude Opus 5.5。这在GitHub的历史记录里就看得出来：提交里带着一行“Co-Authored-By: Claude Opus 5.5”。

| 应用 | 替代 | 2026年10月9日的状态 |
|---|---|---|
| PhotoCraft | Photoshop | 早期alpha |
| LightCraft | Lightroom | 开发中 |
| FilmCraft | Premiere Pro | 开发中 |
| VectorCraft | Illustrator | 开发中 |
| EffectCraft | After Effects | 开发中 |
| DesignCraft | InDesign | 开发中 |
| PdfCraft | Acrobat | 早期alpha |

最疯狂的是时间线。PhotoCraft、LightCraft、FilmCraft、VectorCraft和PdfCraft的仓库都是9月30日创建的。PhotoCraft的第一次提交标题就叫“one-shot”（一次成型）。截至2026年10月9日，这个应用已经到了0.5.0版本，在GitHub上有将近34 000颗星。

LightCraft的路线图给出了数字：四到六个AI智能体并行工作，用大约25个有效工时完成了应用的前十四个里程碑。同一份文件也说得很清楚，按工作量算，LightCraft离一个完整的Lightroom只走了20%到35%。

而且不止Adobe。10月7日，[同一个团队](https://github.com/storytold){target="_blank" rel="noopener"}又开了对应Word（WordCraft）、Excel（GridCraft）、PowerPoint（DeckCraft）、Pro Tools（SoundCraft）的仓库，还有一个AutoCAD风格的制图应用（CADCraft）。

## 这算氛围编程吗？

我得说实话，毕竟我用了整整一篇文章来[批评氛围编程者](/zh-cn/20260423-chers-vibe-codeurs-bienvenue-dans-la-realite)。

Brandon Thomas不是Bronny James。据Gizmodo报道，他在Reddit的公告里介绍自己是一个入行十五年的老手，不是随便玩玩的氛围编程者。他的GitHub资料写明了他的专长，Rust。他知道自己在让机器做什么，也看得懂机器交回来的东西。

我4月说的就是这个，AI会把本来就有能力的人的能力放大。对懂行的人来说，Claude等于给了他一支永远不会累的助手团队。

视频标题说的是“vibe coded”，可我更愿意说，这是一个有经验的开发者加上好几个AI智能体，而对Adobe来说，这要令人担心得多。

## FUTC的视频展示了什么

FUTC解释说，他们关注这些替代品，是因为Adobe的价格、使用条款和AI政策。视频测试了三个应用：

- **PhotoCraft**，相当于Photoshop：图层、蒙版、曲线、打开PSD文件、硬件加速。能用。
- **LightCraft**，相当于Lightroom：导入RAW文件和Lightroom预设。为了保持流畅，预览停留在低分辨率，但标准预设能正常导入。
- **FilmCraft**，相当于Premiere：5K 10-bit素材和H.265文件。有时会卡顿，拍视频的时候还缺少波纹删除之类的功能，但硬件加速编码能用。

总之，这是个alpha版，还很粗糙，但对一个几天内拼出来的项目来说，能力强得让人吃惊。VectorCraft、DesignCraft和EffectCraft还有待测试。

## Windows、Mac和Linux上都有

让我高兴的是，ArtCraft在三个系统上都能跑。

PhotoCraft在macOS上提供同时支持Apple芯片和Intel的通用版本，由苹果签名并公证，在Windows上有x64、ARM，甚至还有32位版本，在Linux上有AppImage、.deb、.rpm或Flatpak。还有一个FreeBSD版本，而且根据ArtCraft网站，七个应用里有六个能在浏览器里运行。

Adobe从来没有为Linux推出过Photoshop或Lightroom。而我很喜欢的Affinity，至今也没有官方Linux版，只能靠[基于Wine的变通办法](https://www.omgubuntu.co.uk/2026/01/run-affinity-linux-ubuntu-appimage){target="_blank" rel="noopener"}。

我[在Mac和Linux之间来回切换](/zh-cn/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)，毫无负担，最近还借用我侄女的ChromeOS电脑。这是第一次有一套模仿Adobe的软件，从Photoshop到Lightroom，能跟着我到处走。在ChromeOS上，我会用Linux环境和.deb包，因为网页版是一个要自己托管的压缩包。

在阿比让，有平面设计师因为Windows卡得要命，救回一台旧PC，装上了Ubuntu，他们本来就有GIMP、Krita或Darktable。很快他们也许就能用上在Photoshop里学会的工具和快捷键，而且是原生的，没有用外币扣费的订阅，也不用破解版。Brandon Thomas在Hacker News上也是这么说的：他受够了GIMP、Krita和Inkscape就是Linux和开源所能拿出的最好的东西。

## LightCraft和我的旧Ricoh Theta预设

我从Affinity的第一个版本就开始用它。第1版我付了钱，第2版也付了，[Affinity变成免费](/zh-cn/20251031-affinity-est-gratuit)的时候，我为它叫好。但我一直有一个遗憾，当时我也写了：我始终没找到一个相当于Lightroom的软件来处理我的Ricoh Theta照片，Darktable不行，Affinity Photo也不行。

所以我有一批旧的Lightroom预设躺在文件夹里用不上，是专门为Theta的360度照片调的。

好消息是，LightCraft可以导入它们，这写在[项目的文档](https://github.com/storytold/lightcraft/blob/main/docs/xmp-interop.md){target="_blank" rel="noopener"}里。它能读取XMP预设、Lightroom更早的.lrtemplate格式、整个文件夹，甚至.zip压缩包。它还能读取Theta Z1的RAW格式DNG，用的是文件里内嵌的颜色矩阵。

有两点要注意，项目自己也指出来了：

- 有些设置带不过来，比如相机配置文件或者“Looks”。应用会在导入时把它们列出来，而不是悄悄丢掉；
- 对Lightroom 4之前的预设（2010处理版本），设置会用今天的滑块来近似。

还有第三点，是Theta特有的，周末之前最好记住。Z1的DNG里并排放着两张鱼眼图像，还没有拼接。在Lightroom Classic里，是[Ricoh的THETA Stitcher插件](https://thetaz1.com/en/creativity/){target="_blank" rel="noopener"}来拼接它们，而LightCraft不支持插件。所以我得在LightCraft里冲洗，导出成TIFF，然后想办法在没有插件的情况下拼接。

我这个周末的计划：

1. 把我的预设文件夹导入LightCraft；
2. 应用到几张Theta的DNG上；
3. 和这些预设在Lightroom里的效果做比较；
4. 导出成TIFF，不用插件把照片拼接起来，然后检查它是否还能被识别为360度照片。

Affinity这边还有一个惊喜，PhotoCraft能以只读方式打开Affinity文件（.afphoto、.afdesign、.afpub）。它还渲染不了的效果和调整，会列在一条警告里。这个我也会测试，用副本来测。

## ArtCraft能代替Photoshop吗？

ArtCraft还不能代替Photoshop，项目自己也承认，我不打算[向你兜售美梦](/zh-cn/20260908-philippe-simo-vendeur-de-reves)。

- PhotoCraft在文档里就说了：对日常的专业工作来说，它还不能代替Photoshop。它缺少生成式AI、大约二十个工具、更深入的文字排版，以及插件兼容性。
- Brandon Thomas在Hacker News上承认：他的应用还远远没有准备好。他预计接近Adobe的水平需要“几个月，而不是几年”。
- LightCraft给自己打的分是，日常代替Lightroom所需的东西，它有60%到70%。在Hacker News上，一位摄影师觉得它的RAW渲染效果离Adobe还很远。
- Gizmodo测试了PhotoCraft：自由变换的表现很不稳定。
- ArtCraft把自己的工作称为“净室”（clean-room）重新实现：没有一行Adobe的代码，全部根据公开规范和观察到的软件行为写成。Adobe的法务部门会怎么看，我们走着瞧。

所以我们用文件的副本来测试，客户拍摄的唯一一份原片，要好好收着。

## SaaSpocalypse是真的

2026年2月初，Anthropic刚为办公工具Claude Cowork推出的职业专用插件，让市场陷入恐慌。投资者抛售软件股。[Fortune](https://fortune.com/2026/02/06/anthropic-claude-opus-4-6-stock-selloff-new-upgrade/){target="_blank" rel="noopener"}形容这是一场万亿美元的抛售，[Bloomberg](https://www.bloomberg.com/news/articles/2026-02-04/what-s-behind-the-saaspocalypse-plunge-in-software-stocks){target="_blank" rel="noopener"}则引用了交易大厅里流传的外号：“SaaSpocalypse”（SaaS末日）。

6月，私募股权公司Thoma Bravo告诉[CNBC](https://www.cnbc.com/2026/06/09/orlando-bravo-saaspocalypse-over-ai-software.html){target="_blank" rel="noopener"}，SaaSpocalypse已经结束了。我不同意。

2月，市场害怕的是AI会做员工的工作，所以Adobe和其他公司会卖出更少的席位。而10月的ArtCraft表明，AI可以把软件本身重新做出来。过去保护Adobe的，是一个观念，也就是没有人付得起重写Photoshop的代价，而这层保护正在迅速消失。

当然，Adobe还有它的筹码：文件格式、大家的习惯、插件、Firefly，还有那些整条流程都建在它上面的工作室。但是当一个免费的alpha版能在Linux上打开你的PSD，每月的订阅就更难说得过去了，特别是Adobe在3月刚同意支付[1.5亿美元和解](https://www.justice.gov/opa/pr/adobe-agrees-150-million-settlement-and-injunction-resolve-alleged-violations-restore-online){target="_blank" rel="noopener"}，了结美国司法部的起诉，司法部指控它隐瞒提前终止费用，还让订阅很难取消。[2024年我就写过这起起诉](/zh-cn/20241212-cher-gens-dadobe)。

就像Wu-Tang说的，[C.R.E.A.M.](/zh-cn/20260907-bill-gates-ia-hypocrisie-meta-cash-rules-everything)，*Cash Rules Everything Around Me*（钱主宰我身边的一切）。在Adobe，长期以来是*Cloud Rules Everything Around Me*（云主宰我身边的一切），我不知道还能持续多久。

## 周末以后见

这个周末，我会装上PhotoCraft和LightCraft，先在Mac上，再在Linux上。我会回来汇报。如果我的旧Theta预设能用，那就值得单独写一篇。

2月初，给Claude用的插件让软件股暴跌，10月初，Claude写出了ArtCraft。Anthropic不需要和Adobe竞争，它只要把工具卖给那些跟Adobe竞争的人就行。

## 资料来源

- FUTC, ["Somebody Vibe Coded EVERY SINGLE ADOBE App"](https://www.youtube.com/watch?v=eFB79TYI-Vw){target="_blank" rel="noopener"}, YouTube
- ArtCraft, [Crafting Apps](https://getartcraft.com/apps){target="_blank" rel="noopener"}, 应用列表和状态
- GitHub, [storytold组织](https://github.com/storytold){target="_blank" rel="noopener"}以及[PhotoCraft](https://github.com/storytold/photocraft){target="_blank" rel="noopener"}、[LightCraft](https://github.com/storytold/lightcraft){target="_blank" rel="noopener"}和[FilmCraft](https://github.com/storytold/filmcraft){target="_blank" rel="noopener"}的仓库，2026年10月9日访问
- LightCraft, [路线图](https://github.com/storytold/lightcraft/blob/main/ROADMAP.md){target="_blank" rel="noopener"}和[Lightroom预设导入](https://github.com/storytold/lightcraft/blob/main/docs/xmp-interop.md){target="_blank" rel="noopener"}
- Gizmodo, ["Someone Vibe Coded a Free Knockoff of Adobe Creative Suite"](https://gizmodo.com/someone-vibe-coded-a-free-knockoff-of-adobe-creative-suite-2000823322){target="_blank" rel="noopener"}, 2026年10月7日
- PetaPixel, ["Someone Rebuilt Free, Open-Source Versions of Photoshop, Premiere, and Lightroom Using AI"](https://petapixel.com/2026/10/07/someone-rebuilt-free-open-source-versions-of-photoshop-premiere-and-lightroom-using-ai/){target="_blank" rel="noopener"}, 2026年10月7日
- Hacker News, ["ArtCraft Apps – open-source Adobe compatible suite written in Rust"](https://news.ycombinator.com/item?id=49958850){target="_blank" rel="noopener"}, 2026年10月4日，内有Brandon Thomas的回复，以及["Adobe Creative Suite Cleanroom Port to Rust"](https://news.ycombinator.com/item?id=49981449){target="_blank" rel="noopener"}, 2026年10月6日
- Ricoh, [THETA Z1: RICOH THETA Stitcher for Lightroom Classic](https://thetaz1.com/en/creativity/){target="_blank" rel="noopener"}
- OMG! Ubuntu, [通过非官方AppImage在Linux上使用Affinity](https://www.omgubuntu.co.uk/2026/01/run-affinity-linux-ubuntu-appimage){target="_blank" rel="noopener"}, 2026年1月
- Fortune, ["Anthropic's Claude triggered a trillion-dollar selloff"](https://fortune.com/2026/02/06/anthropic-claude-opus-4-6-stock-selloff-new-upgrade/){target="_blank" rel="noopener"}, 2026年2月6日
- Bloomberg, ["What's Behind the 'SaaSpocalypse' Plunge in Software Stocks"](https://www.bloomberg.com/news/articles/2026-02-04/what-s-behind-the-saaspocalypse-plunge-in-software-stocks){target="_blank" rel="noopener"}, 2026年2月4日
- CNBC, ["The 'SaaSpocalypse' is over, says private equity giant Thoma Bravo"](https://www.cnbc.com/2026/06/09/orlando-bravo-saaspocalypse-over-ai-software.html){target="_blank" rel="noopener"}, 2026年6月9日
- 美国司法部，[与Adobe达成的1.5亿美元和解](https://www.justice.gov/opa/pr/adobe-agrees-150-million-settlement-and-injunction-resolve-alleged-violations-restore-online){target="_blank" rel="noopener"}，2026年3月

_封面截图：PhotoCraft（MIT或Apache-2.0许可证），画面中是葛饰北斋的[《神奈川冲浪里》](https://commons.wikimedia.org/wiki/File:Tsunami_by_hokusai_19th_century.jpg){target="_blank" rel="noopener"}，属于公有领域。_

---
*[Jean-Luc Houédanou](https://houedanou.com)，从第1版起就在用Affinity*
