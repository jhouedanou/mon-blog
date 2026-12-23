---
title: "我最喜欢的Omarchy插件"
createdAt: "2026-12-09T12:00:00Z"
image: "/images/articles/omarchy-equal-tiling.webp"
description: "Equal Tiling、Lens、Fathom、omac和Theme Shelf，我最喜欢的几个插件，让Omarchy不用Dock也不用任务栏，外加一个我自己不用的Omacale。"
searchIntent: "哪些Omarchy插件能帮你在Hyprland上用好平铺窗口？Equal Tiling、Lens、Fathom、omac、Theme Shelf和Omacale是做什么的，怎么安装？"
tags: ["linux", "omarchy", "hyprland", "开源", "效率"]
---

好吧，我的2017款MacBook Pro跑[Omarchy](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)已经两个月了，而Omarchy现在有了[插件目录](https://plugins.omarchy.org/){target="_blank" rel="noopener"}。其中五个插件成了我的最爱。Equal Tiling和Lens让平铺窗口用起来更顺手，Fathom不用Dock也能找到窗口，omac保留了Mac的快捷键，Theme Shelf清理主题列表。我再加上Omacale，这个我自己不用，但做得非常好。

## 为什么我要告别Dock

在macOS和Windows上，窗口互相重叠，你用鼠标拖来拖去，再通过Dock或任务栏把它们找回来。我更想跳出这个模式，认真试一试Omarchy的响应式平铺，每个新窗口都会自己找到位置、自动分割屏幕。

Omarchy手册自己也这么说，就在写给[从Mac或Windows过来的人](https://github.com/omacom/omarchy/blob/v4.6.0/manual/03-coming-from-mac-or-windows.md){target="_blank" rel="noopener"}的那一章里：“你不用拖动窗口，也不用把它们吸附到半边屏幕”。再往下一点，“先给平铺一次真正的机会”。

我也不是一次就做到的，我的dotfiles留下了记录。10月12日，装好系统两天后，我就已经有了一个Dock，nwg-dock-hyprland。10月底，我把它换成了另一个Dock，11月初又把那个关掉了。Omarchy现在有自己的Dock，它“在工作区空着的时候一直显示，工作区里一有窗口就隐藏，直到鼠标指针碰到它所在的边缘”（[Omarchy手册](https://github.com/omacom/omarchy/blob/v4.6.0/manual/04-navigation.md){target="_blank" rel="noopener"}）。在我的机器上，它只有这种时候才出现，其他的都靠键盘，用`Super + Space`打开菜单，一个工作区放一个应用。

## 默认布局让我不舒服的地方

Omarchy的默认布局叫dwindle，它按二叉树排列窗口（[Hyprland wiki](https://wiki.hypr.land/Configuring/Layouts/Dwindle-Layout/){target="_blank" rel="noopener"}），每个新窗口都会把当前聚焦的窗口一分为二。两个窗口时，各占半个屏幕。四个窗口时，第一个还占着它的一半，最后两个却只剩各八分之一。手册甚至提醒说，dwindle会让所有窗口都保持可见，“哪怕不得不把它们缩小”。

## Equal Tiling，大小一样的格子

![Equal Tiling的预览图，三列分别是Git日志、代码和快捷键面板，右边一列分成三格](/images/articles/omarchy-equal-tiling.webp)

[Equal Tiling](https://plugins.omarchy.org/plugin.html?id=ralphsmith80.equal-tiling){target="_blank" rel="noopener"}是Ralph Smith做的插件，把[Pop!_OS的桌面COSMIC](https://system76.com/cosmic){target="_blank" rel="noopener"}的均等平铺搬了过来。每个新窗口都会在所在的组里分到同样大小的一份，你手动调过的尺寸也会保留。这个插件会编译一个打过补丁的[hy3](https://github.com/outfoxxed/hy3){target="_blank" rel="noopener"}（一个Hyprland平铺插件），并且不碰你的配置文件（[插件仓库](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"}）。

| 快捷键 | 作用 |
| --- | --- |
| `Super + arrows` | 把焦点从一个窗口移到另一个窗口 |
| `Super + Shift + arrows` | 把窗口从一个组移到另一个组 |
| `Super + Alt + P` | 让中间一列占半个屏幕，或者让所有格子重新变得一样大 |
| `Super + L` | 切换到下一个布局，先是均等平铺，再是Omarchy自带的那些 |

在README的例子里，一共三列，A、D，然后B和C叠在右边，你把焦点放在D上，按两次`Super + Shift + →`。D就会进入右边那一列，排在B和C之间，三个窗口平分右半边。

先安装编译工具，再装插件：

```bash
omarchy pkg add base-devel cmake ninja python curl pixman libdrm pango libinput wayland libxkbcommon
omarchy plugin add https://github.com/r4lphio/omarchy-equal-tiling --enable --yes
```

第一次启动会在后台编译hy3，所以给它几分钟。之后，`hyprctl plugin list`应该会显示`hy3`。当前版本是0.4.1，采用GPL-3.0许可证。它在Hyprland 0.56.2上测试过，至于Omarchy 4.6里的Hyprland 0.57.2，作者说插件能在实际桌面上运行，但检查安装、启用和移除的那套测试还没在上面跑过。

## Lens，同一个格子里多出空间

![Lens的预览图，狭窄格子里的同一个聊天窗口，左边没有Lens，右边有Lens，输入框露了出来](/images/articles/omarchy-lens.webp)

第二个，[Lens](https://plugins.omarchy.org/plugin.html?id=io.github.dumpsteredition.omarchy-lens){target="_blank" rel="noopener"}，12月6日进入目录。它解决的是平铺才有的问题：应用被挤在太窄的格子里，按钮都掉到边缘外面去了。作者Dumpster Edition在[README](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"}第一行就解释了：“有没有试过为了够到一个按钮而拖动分隔线，点一下，然后马上又把分隔线拖回去？Lens就是为此而生的。”

Lens会缩小窄格子里的应用，既不移动分隔线，也不改变显示器的缩放比例。一个581 × 625像素的格子会缩到大约90%，最窄的缩到75%，空间足够的格子则保持100%。当然，文字和按钮也会跟着变小。浮动窗口不受影响，全屏的应用保持100%。

你可以从菜单安装，在**Setup → Plugins → Add Plugin**里粘贴仓库地址，也可以在终端里用这条命令，它会问你地址：

```bash
omarchy plugin add --enable
```

它第一次启动时同样会编译一个模块，需要支持C++23的编译器、`make`、`pkg-config`和Hyprland的头文件。想把它的图标放到顶栏上，挨着那些指示图标：

```bash
omarchy bar put io.github.dumpsteredition.omarchy-lens --after omarchy.indicators
```

点一下这个图标就能开启或关闭Lens。当前版本是0.2.0，采用MIT许可证，标注为社区预览版。Lens启动时会检查Hyprland的版本和commit，只在Omarchy 4.5.0或4.6.0上加载。

## Fathom，没有Dock也能找到窗口

![Fathom的预览图，窗口按纵深层叠，最近用过的在最前面，下方是工作区地图](/images/articles/omarchy-fathom.webp)

没有Dock也没有任务栏，总还得有个地方找窗口，这就是[Fathom](https://plugins.omarchy.org/plugin.html?id=io.github.mtolhuys.fathom){target="_blank" rel="noopener"}的活，它是Maarten Tolhuijs做的Alt + Tab。它按照你上次使用的时间，把窗口排出纵深（[插件仓库](https://github.com/mtolhuys/fathom){target="_blank" rel="noopener"}）。最近用过的窗口在最前面，越旧的越往雾里退。

按住`Alt`，用`Tab`、方向键或滚轮往里潜，松开`Alt`就聚焦到最前面的窗口。在这一叠窗口下面，有一张地图显示所有工作区，窗口都在它们真实的位置上，你还可以输入几个字母，按应用、标题或工作区来筛选。快速按一下`Alt + Tab`，就会回到上一个窗口，Fathom根本不会显示出来。这个插件从不移动、调整或关闭窗口，也不写任何文件。

安装分两步。先装插件：

```bash
omarchy plugin add https://github.com/mtolhuys/fathom --enable
```

然后，要把`Alt + Tab`交给它，就在`~/.config/hypr/bindings.lua`的末尾加上这一段：

```lua
-- fathom: begin
do
  local fathom = os.getenv("HOME") .. "/.config/omarchy/plugins/io.github.mtolhuys.fathom/hypr/fathom.lua"
  local file = io.open(fathom, "r")
  if file then
    file:close()
    pcall(dofile, fathom)
  end
end
-- fathom: end
```

你一保存文件，Hyprland就会重新加载配置。需要Omarchy 4.0或更新的版本，以及用Lua配置的Hyprland 0.56，这也是Omarchy的默认情况。当前版本是0.3.6，采用MIT许可证。

## omac，Mac的快捷键

[omac](https://plugins.omarchy.org/plugin.html?id=io.github.nchudleigh.omac){target="_blank" rel="noopener"}，作者Neil Chudleigh，是给那些还保留着Mac习惯的人用的。在Mac键盘上，Omarchy的Super键就是⌘键，紧挨着空格键，而⌘C、⌘V和⌘X是Omarchy本来就有的。omac补上了其余的（[插件仓库](https://github.com/nchudleigh/omac){target="_blank" rel="noopener"}）：⌘A全选，⌘Z撤销，⌘T新建标签页，⌘L跳到地址栏，⌘←和⌘→跳到行首和行尾，⌥←和⌥→逐词移动。

⌘W会关闭标签页，没有标签页了就关闭窗口，⌘V还能把图片粘贴到终端里，比如给Claude Code用。在触控板上，滚动方向跟着手指走，三指滑动切换工作区。

```bash
omarchy plugin add https://github.com/nchudleigh/omac --enable
```

所有快捷键都放在一个文件里，`hypr/omac.lua`。被omac占用的Omarchy快捷键并没有消失，它们搬到了`Ctrl + Alt`。比如切换浮动窗口，从`Super + T`变成`Ctrl + Alt + T`，切换布局从`Super + L`变成`Ctrl + Alt + L`。当前版本是1.0.0，采用MIT许可证。要移除它，得先运行它的卸载程序，再移除插件，否则下次shell启动时，omac又会把自己的快捷键放回去：

```bash
~/.config/omarchy/plugins/io.github.nchudleigh.omac/uninstall.sh
omarchy plugin remove io.github.nchudleigh.omac
```

## Theme Shelf，把从来不用的主题藏起来

![Theme Shelf的预览图，Omarchy的主题轮播，White主题在中间，下方有一个Hide按钮](/images/articles/omarchy-theme-shelf.webp)

[Theme Shelf](https://plugins.omarchy.org/plugin.html?id=allie.image-picker){target="_blank" rel="noopener"}，作者allisonhere，12月9日进入目录。它是Omarchy 4.6主题轮播的一个副本，在中间那个主题的预览下面多了一个**Hide**按钮（[插件仓库](https://github.com/allisonhere/omarchy-theme-shelf){target="_blank" rel="noopener"}）。隐藏的主题仍然保留安装，轮播会记住你藏了哪些。

```bash
omarchy plugin add https://github.com/allisonhere/omarchy-theme-shelf.git --enable
```

主题菜单的打开方式照旧，或者用`Super + Ctrl + T`。`Ctrl + H`隐藏中间的主题，`Ctrl + Shift + H`打开已隐藏主题的列表，你可以在那里把它们找回来。需要Omarchy 4.6。当前版本是1.0.0，采用MIT许可证。

## 我的主题，Monokai Gradient

我的主题[Monokai Gradient](https://github.com/jaapie/omarchy-monokai-gradient-theme){target="_blank" rel="noopener"}，作者jaapie，是我在[Omarchy的主题库](https://omarchy.org/themes/){target="_blank" rel="noopener"}里找到的。它是深色的Monokai，活动窗口四周有一圈绿、青、粉的渐变边框，还带两张壁纸。Neovim、终端和Omarchy的其他部分都会沿用它的配色。

```bash
omarchy theme install https://github.com/jaapie/omarchy-monokai-gradient-theme
```

然后在主题选择器里选它，用`Super + Ctrl + T`打开。它采用MIT许可证。至于启动画面，我保留了Omarchy 4.6自带的，它很完美。

## Omacale，非常好，但我不用

![Omacale的预览图，左侧一条细长的竖栏，带天气、日历和音乐的仪表盘，应用启动器，还有通知栏](/images/articles/omarchy-omacale.webp)

最后一个，[Omacale](https://plugins.omarchy.org/plugin.html?id=omacale.bar){target="_blank" rel="noopener"}，作者AyushKr2003，不在我的配置里，但它非常好。它用[Caelestia](https://github.com/caelestia-dots/shell){target="_blank" rel="noopener"}风格的shell取代Omarchy的顶栏，屏幕四周有边框，有一条细长的竖栏，还有从边缘滑出来的抽屉面板（[插件仓库](https://github.com/AyushKr2003/omacale){target="_blank" rel="noopener"}）。你会得到一个带天气、日历和音乐的仪表盘、一个应用启动器、一列通知、快捷开关、所有工作区的总览，以及一个设置应用。配色遵循谷歌的设计系统Material 3，由Omarchy主题生成，字体是Google Sans Flex和Rubik。

我更喜欢Omarchy本来的样子，但我觉得Omacale可能是[Googlebook](https://blog.google/products-and-platforms/platforms/android/meet-googlebook/){target="_blank" rel="noopener"}和Omarchy之间最好的折中方案。

```bash
git clone https://github.com/AyushKr2003/omacale.git
cd omacale
./install.sh
```

`scripts/omacale switch`可以在Omacale栏和Omarchy栏之间切换，两边的设置都会保留。要移除它，用`./uninstall.sh`，不要用`omarchy plugin remove`。当前版本是0.59.3，采用GPL-3.0许可证，有少数文件用的是其他许可证。

## 安装之前

对，我知道，在一台2017年的MacBook上安装跑在Hyprland和Omarchy shell内部的插件，是要冒风险的。目录里提醒说，插件运行时没有沙盒，它的自动检查也不算安全审计。Fathom和Theme Shelf的当前版本它检查过，但Equal Tiling、Lens、omac和Omacale，它只检查过较旧的版本。

Equal Tiling和Lens会编译在Hyprland内部运行的代码，目录把这两个都标为手动安装，Equal Tiling的README也亲口叫你在启用之前先读一读代码。Hyprland更新之后，你要注销再重新登录，Equal Tiling才会重新编译，而Lens在兼容版本发布之前根本不会加载。另外，omac会把`Super + arrows`、`Super + Shift + arrows`和`Super + L`这几个快捷键移到`Ctrl + Alt`，而Equal Tiling用的正是它们，所以如果你两个都装，要检查一下到底是哪些在起作用。

另一方面，它们大多数一条命令就能关掉，而且Omarchy每次更新都会[给系统做一个快照](https://github.com/omacom/omarchy/blob/v4.6.0/manual/47-system-snapshots.md){target="_blank" rel="noopener"}。至于Fathom，关掉之后要用`hyprctl reload`重新加载Hyprland，才能找回Omarchy自己的`Alt + Tab`。

```bash
omarchy plugin disable ralphsmith80.equal-tiling
omarchy plugin disable io.github.dumpsteredition.omarchy-lens
omarchy plugin disable io.github.mtolhuys.fathom
omarchy plugin disable allie.image-picker
```

## 我自制的插件，用Claude氛围编程出来的

除了目录里的那些，我还有五六个插件，是我按自己的需要，用Claude氛围编程（vibe coding）做出来的，用来控制MacBook的风扇、连接[热敏打印机](/zh-cn/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude)和DisplayLink扩展坞，或者使用iMac那根线。它们都在我GitHub上的dotfiles里，和我的主题、快捷键放在一起，每天自动同步一次。

对我来说，这是Omarchy的强项之一。再加上AI，你的电脑要正常运行需要哪些功能，你都能自己搞定。所以装上它吧，至于该不该装[这种没意义的争论](/zh-cn/20261204-to-omarchy-or-not-to-omarchy)，就留给那些每出一款新Mac就换的人，或者对电脑没兴趣的人。DHH不是什么榜样，但他的系统很好。

## 不会再回到Dock了

所以就这样吧，Equal Tiling、Lens、Fathom、omac和Theme Shelf我都留着，也不会再回去用Dock或任务栏。如果你是从macOS或Windows过来的，就照Omarchy手册里名为“Give it two weeks”（给它两周时间）的那一节说的做，给平铺这么长的时间，再决定要不要重新装个Dock。

_图片：[Equal Tiling](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"}（GPL-3.0）、[Lens](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"}（MIT许可证）、[Fathom](https://github.com/mtolhuys/fathom){target="_blank" rel="noopener"}（MIT许可证）、[Theme Shelf](https://github.com/allisonhere/omarchy-theme-shelf){target="_blank" rel="noopener"}（MIT许可证）和[Omacale](https://github.com/AyushKr2003/omacale){target="_blank" rel="noopener"}（GPL-3.0）的预览图，取自各插件的仓库。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
