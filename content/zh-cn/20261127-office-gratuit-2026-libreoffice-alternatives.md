---
title: "都2026年了，不用再买Office，也不用再盗版了"
createdAt: "2026-11-27T09:00:00Z"
image: "/images/articles/pexels-darlene-alderson-7970821.webp"
description: "LibreOffice、OpenOffice、WordCraft、DeckCraft、Elixir Office和网页版Office：免费又合法的办公软件就够用了，破解版的代价反而更大。"
searchIntent: "2026年该用哪些免费又合法的Microsoft Office替代品？为什么别再盗版Office？"
tags: ["观点", "自由软件", "开源", "工具", "linux"]
---

好吧，都2026年了，还有人在下载Office激活工具，或者从陌生人手里买密钥，就为了打一份简历、一张报价单，或者开会用的三页幻灯片。可是免费又合法的办公套件明明就有，而且不止一款。

## Office要花多少钱

对，我知道，Office很贵。Microsoft 365个人版在法国是[每年99欧元](https://www.microsoft.com/fr-fr/microsoft-365/buy/compare-all-microsoft-365-products){target="_blank" rel="noopener"}，大约65000非洲法郎，也就是我们在科特迪瓦用的货币，家庭版129欧元，差不多84600非洲法郎。2025年1月，微软[把Copilot加进了这两个套餐](https://www.microsoft.com/en-us/microsoft-365/blog/2025/01/16/copilot-is-now-included-in-microsoft-365-personal-and-family/){target="_blank" rel="noopener"}，不管你有没有要求，价格也[在续订时每月涨了3欧元](https://www.it-connect.fr/microsoft-365-personnel-et-famille-augmentation-tarifs-2025-avec-copilot/){target="_blank" rel="noopener"}。对一个月只打开两次Word的人来说，这封求职信可真够贵的。

## 破解版，2026年款

只不过，破解版装上的常常不是Office，而是别的东西。2024年，AhnLab的研究人员[拆解了一个假的Office破解版](https://asec.ahnlab.com/en/66017/){target="_blank" rel="noopener"}，它在种子网站上传播。它一边假装激活Office，一边装上Orcus，这个东西能让别人远程接管电脑、记录你敲的每个字、打开摄像头，还附带一个加密货币挖矿程序，让你的处理器替别人干活。而且就算你删掉了一部分，还有一个模块会把所有东西重新装回去，[BleepingComputer报道说](https://www.bleepingcomputer.com/news/security/pirated-microsoft-office-delivers-malware-cocktail-on-systems/){target="_blank" rel="noopener"}。

在那之前，还有[假的KMSPico](https://www.zscaler.com/blogs/cybersecurity-best-practices/kmspico-cryptbot){target="_blank" rel="noopener"}，专门偷账号密码。微软也在[关于盗版软件的页面](https://support.microsoft.com/en-us/accounts-billing/stay-safe-with-a-genuine-office-license){target="_blank" rel="noopener"}上列出了风险：病毒、文件损坏，还有收不到安全更新。

写[Koala Sampler](/zh-cn/20260822-koala-sampler-gratuit-mac-boom-bap)的时候我就讲过这件事，当时说的是Facebook群组里卖5000非洲法郎的FL Studio“授权”。Office也一样，免费又合法的版本明明只差一次下载。

## 稳妥的选择

第一个是LibreOffice。它由The Document Foundation发布，这是[一家依德国法律成立的非营利基金会](https://www.documentfoundation.org/foundation/){target="_blank" rel="noopener"}，诞生于[2010年9月](https://mail-archive.com/announce@documentfoundation.org/msg00000.html){target="_blank" rel="noopener"}，当时OpenOffice.org社区的一部分人离开了原项目，另起炉灶。你能用到处理文字的Writer、做表格的Calc、做演示的Impress，再加上Draw、Base和Math，采用MPL 2.0许可证，不用账户，也不用订阅。它用ODF格式保存，这是由ISO标准化的开放格式，同时它也能[读写.docx、.xlsx和.pptx文件](https://blog.documentfoundation.org/blog/2026/08/26/libreoffice-26-8/){target="_blank" rel="noopener"}。最新版本[26.8.3](https://blog.documentfoundation.org/blog/2026/11/12/announcement-of-libreoffice-26-8-3/){target="_blank" rel="noopener"}于11月12日发布，支持Windows、macOS和Linux，而从[24.2版](https://blog.documentfoundation.org/blog/2024/01/31/libreoffice-24-2/){target="_blank" rel="noopener"}起，版本号就按发布的年份和月份来定。26.8版也完全没有生成式AI功能，据基金会说，这是有意的选择。

要是有人觉得这是给爱折腾的人用的软件，那就看看德国北部的石勒苏益格-荷尔斯泰因州，除税务部门外，该州行政机构将近80%的工作电脑已经换成了LibreOffice，光是2026年，就[预计能在Windows和Office授权上省下1500多万欧元](https://heise.de/-11105459){target="_blank" rel="noopener"}，虽然当地反对党对迁移的做法有批评。

第二个是Apache OpenOffice，老祖宗。Sun在1999年收购了StarOffice的开发商StarDivision，[2000年开放了它的代码](https://www.openoffice.org/about_us/milestones.html){target="_blank" rel="noopener"}，取名OpenOffice.org，后来这个项目[在2011年交给了Apache基金会](https://openoffice.apache.org/){target="_blank" rel="noopener"}。它还活着，[4.1.17版](https://openoffice.apache.org/blog/announcing-apache-openoffice-4-1-17.html){target="_blank" rel="noopener"}在10月14日发布，带来了安全修复，团队也[放弃了4.2版](https://openoffice.apache.org/blog/what-is-going-on-in-Apache-OpenOffice-development.html){target="_blank" rel="noopener"}，转而开发第5版，从2025年1月以来有十五位贡献者。在同一篇文章里，团队说AI编程智能体帮了他们很大的忙，而LibreOffice则没有在自己的软件里放任何AI。如果你已经在用OpenOffice，它够用。如果你是从零开始，就选LibreOffice。

## 让我好奇的几款

ArtCraft的那几款和Elixir Office引起了我的好奇。我都用过，但凭直觉，我又回到了LibreOffice。

WordCraft和DeckCraft出自ArtCraft团队，这个团队重做Adobe全家桶的时候，[我在10月写过他们](/zh-cn/20261009-artcraft-vibe-code-suite-adobe-saaspocalypse)。它们是用Rust写的Word和PowerPoint克隆版，采用MIT或Apache-2.0许可证开源，能直接打开和保存.docx和.pptx文件，支持[Windows、Mac和Linux](https://getartcraft.com/apps){target="_blank" rel="noopener"}。它们还在alpha阶段，页面上也写得很明白，[WordCraft](https://github.com/storytold/wordcraft){target="_blank" rel="noopener"}自称对真正的工作来说完成了60%，[DeckCraft](https://github.com/storytold/deckcraft){target="_blank" rel="noopener"}则是55%。和这套软件的其他成员一样，它们是用Claude写的，以至于The Register在10月8日用了这样的标题：“[Rust新秀公布微软Office的‘重新实现’，由Claude负责写代码](https://www.theregister.com/a/5301952){target="_blank" rel="noopener"}”。

Elixir Office是给那些不想重新学按钮在哪里的人用的。[它的仓库](https://github.com/leag1234/elixiroffice){target="_blank" rel="noopener"}用一句话就说清楚了，“它的行为和Microsoft Office一样”，有功能区、快捷键，还有KeyTips按键提示。它采用AGPL许可证，没有遥测，也不用账户，[0.9.5版](https://github.com/leag1234/elixiroffice/releases){target="_blank" rel="noopener"}昨天，也就是11月26日发布，支持Windows、Mac（仅限苹果芯片）和Linux。这是个测试版，项目方也提醒你，“会有些毛糙的地方”。

话说回来，在这两类之间，比起一味照抄Office的，我更喜欢有自己特色的，比如LibreOffice。讲[Lemon Studio，那个FL Studio克隆版](/zh-cn/20261026-lemon-studio-clone-fl-studio)的时候我就说过，AI让抄袭变得容易，但原创性它给不了。

## 用网页版Office处理客户的文件

有一种情况，我还是会打开微软的东西。当客户发来的.docx或.pptx在LibreOffice里显示得不对，我就用[免费的网页版Office](https://www.microsoft.com/fr-fr/microsoft-365/free-office-online-for-the-web){target="_blank" rel="noopener"}打开它。只要有微软账户，Word、Excel和PowerPoint就能在浏览器里免费使用，附带5 GB的OneDrive空间，但[没有桌面应用，也没有新功能](https://support.microsoft.com/en-us/office/what-s-the-difference-between-a-microsoft-365-subscription-and-free-web-apps-36a2c67d-3488-4cad-ae9d-470d0086e2b9){target="_blank" rel="noopener"}。用来检查一份文档再发回给客户，绰绰有余。

## 我用的是哪一款

所以就这样吧，要是有人问我用哪一款，答案是LibreOffice，因为它稳定。它不要我开账户，也不要我订阅，续订时也不会涨价，因为根本没有东西要续，而且每六个月就有一个新版本。说到底，文字处理软件只是写文档的方式之一，要写东西的话，我更喜欢[Nuxt Studio](https://nuxt.studio/){target="_blank" rel="noopener"}或者[iA Writer](/zh-cn/20241020-ghostwriter-une-alternative-gratuite-a-ia-writer-pour-linux)。至于破解版，就留给那些想把摄像头借给陌生人的人吧。

_照片：[Darlene Alderson](https://www.pexels.com/@darlene-alderson/){target="_blank" rel="noopener"}，来自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
