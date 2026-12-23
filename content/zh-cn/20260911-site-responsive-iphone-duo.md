---
title: "你的网站在iPhone Duo上是响应式的吗？"
createdAt: "2026-09-11T20:01:00Z"
image: "/images/articles/pexels-imadclicks-19022728.webp"
description: "你的网站在iPhone Duo上显示正常吗？折叠和展开时的屏幕尺寸、Iphone Duo Preview工具，还有那个让我发现自己博客安全漏洞的报错。"
updatedAt: "2026-11-08"
searchIntent: "怎么测试网站在iPhone Duo上是否响应式，折叠和展开时的屏幕尺寸是多少，为什么预览工具会拒绝显示一个其实允许被嵌入的网站。"
tags: ["开发", "响应式设计", "工具", "苹果", "安全"]
---

苹果这周发布了它的第一款折叠iPhone，iPhone Duo。我完全没打算买（[我的iPad mini](/zh-cn/20250615-ipados26)还能用），但跟所有做网站的人一样，我很快就想到一个问题：我的网站在它上面是什么样子？

有个开发者刚发布了一个小工具，用来测试网站在iPhone Duo上是不是响应式的。我拿houedanou.com试了试，结果跟我想的不一样。

## iPhone Duo折叠和展开时的屏幕尺寸

这是第一款折叠iPhone，走的是三星Galaxy Fold的路子（顺带一提，三星在整场发布会期间都在[嘲笑iPhone Duo](/zh-cn/20260911-samsung-tacle-iphone-duo-visibilite)）。折叠时它跟护照一样大，外屏5.4英寸（1398 × 2034像素）。展开后是一台横向的小平板，内屏7.6英寸（1878 × 2670像素），机身6.48 × 4.64英寸。

对做网站的人来说，这意味着一台设备上要应付两种屏幕尺寸，访客还可能看到一半就展开手机，从一种切到另一种。下面是[苹果的技术规格](https://www.apple.com/iphone-duo/specs/){target="_blank" rel="noopener"}里的数字，CSS像素是我自己换算的：

| | 外屏（折叠） | 内屏（展开） |
|---|---|---|
| 对角线 | 5.4英寸 | 7.6英寸 |
| 分辨率 | 1398 × 2034像素 | 1878 × 2670像素 |
| 像素密度 | 460 ppi | 430 ppi |
| CSS像素（我的估算，比率为3） | 约466 × 678 | 约890 × 626，横向 |

![手里拿着一台折叠智能手机，屏幕已展开](/images/articles/pexels-imadclicks-19022728.webp)

## 用Iphone Duo Preview工具测试你的网站

它叫Iphone Duo Preview，由Caleb Kalejaiye开发，他在X上的名字是[Rapto](https://x.com/heyrapto)。你把网站地址粘贴进去，网站就会显示在一个iPhone Duo外框里。它有两种模式，*Single*对应外屏，*Extended*对应内屏。然后你就可以像在真手机上一样浏览网站。

它免费，不用注册，一切都在你的浏览器里进行。

你可以在这里试试：[duo-responsive.vercel.app](https://duo-responsive.vercel.app/)

## houedanou.com在iPhone Duo上是响应式的吗？

我粘贴了这个博客的地址，得到的是这个：

```
This website doesn't allow embedded previews.
```

![Iphone Duo Preview工具没有显示houedanou.com，而是显示“This website doesn't allow embedded previews”](/images/articles/iphone-duo-preview-refus-embed.webp)

这条信息说，网站拒绝显示在第三方页面里。当时我还挺高兴的。一个不让自己被嵌进iframe的网站，是在防范点击劫持，也就是把你的网站加载到一个看不见的页面里，让访客点到他们看不见的按钮。这种防护你设置一次就会忘掉。

可问题是，我不记得自己设置过。

## 检查X-Frame-Options和CSP头

为了心里有数，我看了一下服务器返回的头信息：

```bash
curl -sI https://houedanou.com/ | grep -iE 'x-frame-options|content-security-policy'
```

什么都没有，没有 `X-Frame-Options`，也没有 `Content-Security-Policy`。接着我从另一个域名用iframe加载houedanou.com，网站正常显示。最后，我把example.com交给Rapto的工具，它正常显示了，再给它houedanou.com，又被拒绝了一次。

所以是工具错了，我的网站完全可以被嵌入，是工具的预先检查在某个地方出了错，原因我没去深究。这个项目才上线一天，还有时间慢慢成熟。

但最重要的是，这次小调查让我知道，我的网站对点击劫持毫无防护，而我差点就凭一条报错信息，以为情况正好相反，关掉标签页走人了。

所以在发布这篇文章之前，我加上了缺少的那个头：

```
Content-Security-Policy: frame-ancestors 'self';
```

这条指令告诉浏览器，只有houedanou.com有权在iframe里显示houedanou.com的页面。它不影响网站自己加载的脚本、字体或iframe，所以Disqus评论照常能用。

让我觉得好笑的是，下次部署之后，Rapto的工具会对我的网站显示一模一样的信息，只不过这一次，它说的是真的 🙂

## 用Chrome开发者工具做响应式测试

既然工具不肯回答我，我就自己动手[在Chrome里](/zh-cn/20260401-persistance-css-chrome-devtools)测试，模拟两块屏幕。苹果只公布了物理像素，所以我按近几代iPhone的比率3来算，得出外屏大约466 × 678个CSS像素，内屏890 × 626。

两种情况下布局都没问题：外屏单栏，内屏占满宽度，没有横向溢出。

想在你自己的网站上测试：

1. 打开Chrome开发者工具，点击**Toggle device toolbar**（切换设备工具栏）进入设备模式。
2. 在**Dimensions**（尺寸）列表里选择**Edit**（修改），再选**Add custom device**（添加自定义设备）（[Chrome文档](https://developer.chrome.com/docs/devtools/device-mode){target="_blank" rel="noopener"}）。
3. 创建两个设备，“iPhone Duo折叠”为466 × 678，“iPhone Duo展开”为890 × 626，设备像素比（DPR）为3。
4. 在两者之间切换，每次重新加载页面，看看有没有横向滚动条或被截断的元素。

![一张线框草图，旁边放着一部智能手机](/images/articles/pexels-picjumbo-com-196644.webp)

不过我注意到，展开后的内屏很宽，但相当矮，宽890像素，高只有626。我们都习惯按宽度测试断点，但在这台设备上，要盯着的是高度。固定的页头、Cookie横幅、新闻通讯横幅一摆，留给内容的地方就不多了。

iPhone Duo就说到这里。如果你用Rapto的工具测试网站，它告诉你网站拒绝预览，别光听它的，自己去检查一下头信息。你可能会有个惊喜，也可能是惊吓。

*2026年11月8日更新：根据苹果的技术规格添加了屏幕尺寸表（含像素密度），以及在Chrome开发者工具里模拟两块屏幕的步骤。*

---

*图片来源：Pexels上的[Imad Clicks](https://www.pexels.com/@imadclicks/)和[picjumbo.com](https://www.pexels.com/@picjumbo-com-55570/)。截图：[Iphone Duo Preview](https://duo-responsive.vercel.app/)。*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
