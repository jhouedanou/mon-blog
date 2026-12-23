---
title: "Chrome DevTools：刷新后保留CSS修改"
createdAt: "2026-04-01"
image: "/images/articles/dev/01.webp"
description: "一刷新，你改的CSS就没了？用Chrome DevTools的Local Overrides和Workspaces，刷新后也能保留CSS修改。一步一步的设置教程。"
updatedAt: "2026-10-08T12:00:00Z"
searchIntent: "如何用Local Overrides和Workspaces让Chrome DevTools里的CSS修改持久保留。"
tags: ["教程", "开发"]
---

默认情况下，你在Chrome DevTools里改的所有东西，下次刷新就会消失。有两个功能可以在刷新后保留CSS修改：**Local Overrides**，它保存网站文件的本地副本，每次加载时再注入回去；还有**Workspaces**，它直接写入你项目的文件。

**前提条件**：一个更新到最新版的Google Chrome，另外第二阶段还需要一个在本地运行的项目（例如在`http://localhost:3000`上）。

## 第一阶段：用Local Overrides在刷新后保留CSS修改

要保留你“现场”做的修改，这个方法最简单，刷新页面也不怕。

### 第1步：准备环境

首先，给DevTools一个本地文件夹，用来存放你要修改的文件。

操作：打开检查器（F12），进入**Sources**标签页，然后找到**Overrides**子标签页。目前这个标签页是空的。在桌面上准备一个空文件夹（这里命名为`devtools_overrides`）。

![Chrome DevTools打开在Sources > Overrides标签页，内容还是空的，桌面上有一个devtools_overrides文件夹](/images/articles/dev/01.webp)

### 第2步：启用Overrides并通过安全提示

Chrome需要你明确授权，才能写入你的硬盘。

操作：点击 **+ Select folder for overrides**按钮。选择第1步创建的`devtools_overrides`文件夹。Chrome顶部会出现一条黄色的提示栏：点击**Allow**。

![DevTools里的Select folder for overrides按钮，以及请求访问文件夹的黄色提示栏，带有Allow和Deny按钮](/images/articles/dev/02.webp)

### 第3步：确认刷新后修改还在

授权之后，你的CSS修改会自动保存到本地。

操作：例如，在**Elements**标签页里修改`body { background-color: lightblue; }`规则。页面变成浅蓝色。注意DevTools导航栏里的小紫点：它说明Chrome正在使用一份启用中的本地副本。

![在Elements标签页编辑body规则后，页面变成浅蓝色，并有表示override已启用的紫点](/images/articles/dev/03.webp)

刷新页面（F5）：背景仍然是浅蓝色，因为Chrome注入了你的本地文件，没有用远程的那份。

有一个限制要知道：如果CSS规则来自HTML文件里的`<style>`标签，DevTools不会保存在Styles面板里做的修改（[Chrome文档](https://developer.chrome.com/docs/devtools/overrides)）。这种情况下，请在**Sources**标签页里编辑HTML。

## 第二阶段：Workspaces，把DevTools和VS Code结合起来（进阶）

Workspaces让你在Chrome里实时地直接编辑本地项目。不过用现代框架（Vue、Nuxt）的话，就需要更进阶的工作流（Vite、Webpack）。这个博客就是这种情况，它[从WordPress搬到了Nuxt](/zh-cn/20241005-on-fait-un-peu-le-menage)，变成了[一个没有数据库的纯文件博客](/zh-cn/20241021-pendaison-de-cremaillere)。

### 第1步：连接项目文件夹

Local Overrides是替换一个文件，而Workspaces是把网络文件的文件夹（localhost:3000）和你本地文件的文件夹（`my-project`）合并起来。

操作：在Chrome里打开你的本地项目（例如`http://localhost:3000`）。在DevTools → **Sources**里，进入**Workspace**标签页（在旧版Chrome里叫**Filesystem**，截图里就是这样）。点击**Add folder manually**，选择你的`my-project`项目文件夹，然后允许访问。Chrome会自动把网络文件映射（关联）到本地文件。`style.css`文件上的小绿点说明映射成功。

![DevTools的Filesystem标签页把my-project文件夹映射到localhost:3000网站，style.css上有一个绿点](/images/articles/dev/04.webp)

### 第2步：不破坏文件的工作流，Chrome ↔ VS Code

现在你可以用“实时编辑”模式工作，不用离开浏览器，同时由你控制哪些内容写入项目。

操作：项目在Chrome里运行（左边），同时在VS Code里打开（右边）。在Chrome的**Sources**标签页里，修改`style.css`文件中`h1`的颜色。修改立刻应用到页面上，DevTools里的星号表示文件还没有保存。

![Chrome和VS Code并排：在已映射的style.css文件里，h1的颜色变成了珊瑚色](/images/articles/dev/05.webp)

只要你没有在Chrome DevTools里按`CTRL+S`（保存），就不会有任何内容写入硬盘，所以你的实验不会弄坏东西。你一保存，DevTools就会写入源文件，VS Code会显示新版本（[Chrome文档](https://developer.chrome.com/docs/devtools/workspaces)）。

---

## 技术说明和限制

- **Source Maps**：在现代工作流（Nuxt、Vite）里，能不能保留修改往往取决于有没有Source Maps。确认你的打包工具会生成`.map`文件，这样源代码和实际执行的代码之间才能保持对应。
- **HMR / CSS-in-JS**：有些转换（CSS-in-JS、动态计算的样式）可能映射得不干净。测试修改能否保留时，尽量用普通的CSS/SCSS。

## 结论

快速调试用Local Overrides，正式开发用Workspaces。DevTools还可以模拟其他屏幕尺寸，例如用来[在iPhone Duo上测试网站](/zh-cn/20260911-site-responsive-iphone-duo)。

*2026年10月8日更新：在新版Chrome里，**Filesystem**标签页改叫**Workspace**，连接文件夹要用**Add folder manually**。如果你的开发服务器提供`.well-known/appspecific/com.chrome.devtools.json`文件，Chrome也可以自动连接文件夹（[Chrome关于Workspaces的文档](https://developer.chrome.com/docs/devtools/workspaces)）。第二阶段现在也说清楚了，只有按`Ctrl+S`才会把修改写入硬盘；第一阶段则指出，在HTML里声明的样式，从Styles面板修改是不会保存的。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，Ctrl+S官方经销商 · #CtrlSLeRetour*
