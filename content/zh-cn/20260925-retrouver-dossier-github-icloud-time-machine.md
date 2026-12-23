---
title: "Git仓库卡在iCloud云盘里：解决办法"
createdAt: "2026-09-25T19:30:00Z"
image: "/images/articles/pexels-jibarofoto-2148222.webp"
description: "自从打开“桌面与文稿文件夹”，Git仓库就卡在iCloud云盘里？讲讲Git为什么受不了这种同步，以及怎么用时间机器把一切找回来。"
searchIntent: "Mac上的GitHub文件夹被iCloud云盘的“桌面与文稿文件夹”同步卡住了，怎么用时间机器恢复？"
tags: ["教程", "苹果", "macos", "icloud", "git", "开发"]
---

> **开始之前。** 有人问我最近怎么这么高产，我来回答：对，我用AI。几个月来，它一直在**修改**我的文章，更重要的是，它会去Pexels找配图，比如这篇文章里的这些。问题出在滥用AI。就我而言，它帮我避免错别字，也帮我改进front matter，也就是每篇文章开头的信息块（标题、日期、图片、描述、标签），因为[这个博客完全靠Markdown文件运行](/zh-cn/20241021-pendaison-de-cremaillere)。更不用说，它还让我更容易做出新功能，比如[Koala Sampler那篇文章](/zh-cn/20260822-koala-sampler-gratuit-mac-boom-bap)里的轮播图和音频播放器。

好吧，我不太相信一个称职的开发者会让Git仓库卡在iCloud云盘里，但这种错误，再有经验的人也可能犯。

我最近订阅了[iCloud的付费方案](/zh-cn/20261006-icloud-plus-099-apple-tv-apple-arcade-murderbot-pluribus)，很大程度上是因为价格：每月700非洲法郎，就有50 GB云存储，还能看Apple TV（以前叫Apple TV+）和玩Apple Arcade，[从9月起，这些在科特迪瓦都包含在iCloud+里](https://www.apple.com/ci/newsroom/2026/09/icloud-plus-expands-to-include-apple-tv-and-apple-arcade/)。

然后我打开了iCloud云盘的“桌面与文稿文件夹”选项，它会在你的各台Mac之间同步桌面和“文稿”文件夹里的文件和文件夹。一切都很好，直到我想从一个GitHub仓库拉取代码。小圈转啊转，转个没完，就是不更新。

问题在于，被iCloud云盘同步的文件夹跟Git不兼容。

下面就是我怎么用时间机器（Time Machine）把代码文件夹找回来的。

## 为什么iCloud云盘会卡住Git

如果你用GitHub Desktop，你的仓库默认存放在`Documents/GitHub`里。所以一打开“桌面与文稿文件夹”，你所有的仓库就都被送到iCloud：代码、存着全部历史的隐藏文件夹`.git`，还有依赖。在一个JavaScript项目里，光是`node_modules`文件夹往往就有几万个文件。

Git的设计，不适合在一个同时被另一个程序改动的文件夹里工作。每执行一个命令（`pull`、`commit`、`checkout`），它都会在不到一秒的时间里，在`.git`中创建、修改和重命名很多小文件。而iCloud会监视文件夹里的每个文件，好把它上传到自己的服务器。这样就可能出几种问题：

- **一切都变慢。** Git创建或修改的每个文件都得跟着同步一遍，有时iCloud连仓库里的几千个文件都还没传完。
- **有些文件已经不在硬盘上了。** 如果打开了“优化Mac储存空间”，而硬盘空间又快不够了，macOS就会让一些文件只留在iCloud里。Git要读取它们的时候，就得等它们下载。网速慢的话，可能要等很久，小圈就转个没完。
- **仓库可能会损坏。** 同一个文件的两个版本发生冲突时，iCloud不会合并它们：它两个都留着，给其中一个改名，例如`index 2`或`HEAD 2`。Git不知道这些文件是什么，仓库就可能变得无法读取。

你的代码在网上已经有一份副本，就是你推送到GitHub的那份，它不需要在iCloud里再有第二份。

![一台MacBook Air，编辑器里显示着代码](/images/articles/pexels-duncanoluwaseun-226232.webp)

## 开始之前

- **一份在打开“桌面与文稿文件夹”之前做的时间机器备份。** 里面有你的GitHub文件夹在进iCloud之前的样子。
- **备份硬盘，已经连接到Mac。**
- **心里大概知道哪些东西从来没有推送过。** 备份日期之后你推送到GitHub的东西，用`git pull`就能拿回来（第5步）。从来没有推送过的提交和修改，只存在于留在iCloud里的那份副本中：你在第6步用Git把它们找回来。

如果你没有时间机器备份，你推送到GitHub的东西也都还在。关闭“桌面与文稿文件夹”（第1步），然后把仓库重新克隆到iCloud之外的文件夹里（见下面的“避免再次发生”）。

## 用时间机器恢复GitHub文件夹的6个步骤

### 1. 关闭“桌面与文稿文件夹”

打开苹果菜单，然后打开**系统设置**。点按你的姓名，再点按**iCloud**。点按**云盘**（或**iCloud云盘**，看你的macOS版本），关闭**桌面与文稿文件夹**，然后点按**完成**（[Apple](https://support.apple.com/en-us/126628){target="_blank" rel="noopener"}）。

你的文件不会消失，它们留在iCloud云盘里，macOS会在你的Mac上新建“桌面”和“文稿”文件夹。你的“文稿”文件夹又变回了本地文件夹，iCloud不再同步它。时间机器会把GitHub文件夹放回这里。

### 2. 在“文稿”文件夹上打开时间机器

连接备份硬盘。在访达里打开新的**文稿**文件夹窗口，然后用聚焦搜索打开**时间机器**（Cmd + 空格，然后输入“Time Machine”）。

![一只手拿着连接到笔记本电脑的外接硬盘](/images/articles/pexels-arina-krasnikova-5951748.webp)

### 3. 回到进iCloud之前的备份

用窗口旁边的箭头，或屏幕右侧边缘的时间线，回到过去。选择在打开“桌面与文稿文件夹”**之前**做的最近一次备份：越新，你要补的工作就越少。**GitHub**文件夹会重新出现在“文稿”里。

### 4. 恢复GitHub文件夹

选中**GitHub**文件夹，然后点按**恢复**。时间机器会把它放回原来的位置`Documents/GitHub`，这里又是本地文件夹了（[Apple](https://support.apple.com/guide/mac-help/restore-files-mh11422/mac){target="_blank" rel="noopener"}）。

因为路径没有变，GitHub Desktop又能找到你的仓库。如果其中某个显示“Can't find”，点按**Locate…**，再指定那个仓库的文件夹。

### 5. 更新仓库

备份是在出事之前做的，所以缺了从那以后推送到GitHub的提交。对每个仓库，打开“终端”，执行：

```bash
cd ~/Documents/GitHub/project-name
git status
```

`git status`会检查仓库能不能读取，并显示修改过的文件。如果没有，一个简单的`git pull`就能从GitHub取回备份日期之后推送的所有东西。在GitHub Desktop里，先点**Fetch origin**再点**Pull origin**，效果一样。

如果有修改过的文件，先把它们搁到一边，否则只要其中有一个文件在GitHub上也改过，Git就会拒绝`git pull`。

```bash
git stash push --include-untracked
git pull
git stash pop
```

`git stash pop`会把你的修改放回去，如果同一个文件的同一部分两边都改过，它会报告冲突。要完整检查历史，可以用`git fsck`验证仓库的完整性。

### 6. 找回没有推送的工作，然后删除iCloud副本

仓库的旧副本还在iCloud云盘里，在**文稿 > GitHub**下面。如果你有从来没有推送到GitHub的工作，就在那里。不要把那里的文件复制过来盖住恢复好的仓库，因为你会覆盖`git pull`刚刚取回来的较新版本，还会丢掉提交历史。

**对于从来没有推送过的提交**，让Git把它们找回来。在恢复好的仓库里，把`main`换成你的分支名，然后执行：

```bash
git fetch ~/Library/Mobile\ Documents/com~apple~CloudDocs/Documents/GitHub/project-name main:recup-icloud
git merge recup-icloud
git push
```

第一行把iCloud副本里的提交复制到一个新分支`recup-icloud`。第二行把它们合并到你的分支，如果有冲突，Git会报告。第三行把它们发送到GitHub。要让路径不出错，先输入`git fetch `，再把项目文件夹从iCloud云盘拖进“终端”窗口。

**对于从来没有提交过的修改**，把相关文件复制到仓库之外的一个单独文件夹，先跟恢复好的仓库里的文件对比，再把你的修改搬过去。如果Git读不了iCloud副本，也这样做。

一切正常之后，删除iCloud副本。你不再需要它了，而且它占用了你50 GB里的一部分。万一删错了，iCloud会在iCloud.com的**最近删除**里再保留30天。

## 避免再次发生

- **不要把代码放在“桌面”和“文稿”里。** iCloud云盘只同步它自己的文件夹，选项打开时再加上“桌面”和“文稿”。在你的个人文件夹里建一个专用文件夹，例如`~/Developer`，就不会被同步：

  ```bash
  mkdir -p ~/Developer
  mv ~/Documents/GitHub ~/Developer/
  ```

  然后在GitHub Desktop里，对每个仓库点按**Locate…**，或者用**File > Add Local Repository**添加它们。

- **更改GitHub Desktop的克隆文件夹。** 克隆的时候，在**Local path**字段里把`Documents/GitHub`换成`~/Developer`。GitHub Desktop会记住你上次用的文件夹。
- **想用的话，可以重新打开“桌面与文稿文件夹”**，前提是代码已经搬出“文稿”。
- **继续用时间机器**，我就是靠它把仓库找回来的。在一台[靠外接SSD上的macOS复活的iMac](/zh-cn/20261014-installer-macos-ssd-externe-imac-2017)上，旧的内置硬盘甚至可以当时间机器的硬盘：总比没有好，但代替不了真正的外部备份。还有，要经常推送到GitHub，因为提交一旦推送出去，就不再依赖你的Mac了。

---

_照片：[Luis Quintero](https://www.pexels.com/@jibarofoto/)、[Oluwaseun Duncan](https://www.pexels.com/@duncanoluwaseun/)和[Arina Krasnikova](https://www.pexels.com/@arina-krasnikova/)，来自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
