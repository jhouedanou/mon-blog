---
title: "我最喜歡的Omarchy外掛"
createdAt: "2026-12-09T12:00:00Z"
image: "/images/articles/omarchy-equal-tiling.webp"
description: "Equal Tiling、Lens、Fathom、omac和Theme Shelf，我最喜歡的幾個外掛，讓Omarchy不用Dock也不用工作列，外加一個我自己不用的Omacale。"
searchIntent: "哪些Omarchy外掛能幫你在Hyprland上用好平鋪視窗？Equal Tiling、Lens、Fathom、omac、Theme Shelf和Omacale是做什麼的，怎麼安裝？"
tags: ["linux", "omarchy", "hyprland", "開源", "生產力"]
---

好吧，我的2017款MacBook Pro跑[Omarchy](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)已經兩個月了，而Omarchy現在有了[外掛目錄](https://plugins.omarchy.org/){target="_blank" rel="noopener"}。其中五個外掛成了我的最愛。Equal Tiling和Lens讓平鋪視窗用起來更順手，Fathom不用Dock也能找到視窗，omac保留了Mac的快捷鍵，Theme Shelf清理主題列表。我再加上Omacale，這個我自己不用，但做得非常好。

## 為什麼我要告別Dock

在macOS和Windows上，視窗互相重疊，你用滑鼠拖來拖去，再通過Dock或工作列把它們找回來。我更想跳出這個模式，認真試一試Omarchy的響應式平鋪，每個新視窗都會自己找到位置、自動分割螢幕。

Omarchy手冊自己也這麼說，就在寫給[從Mac或Windows過來的人](https://github.com/omacom/omarchy/blob/v4.6.0/manual/03-coming-from-mac-or-windows.md){target="_blank" rel="noopener"}的那一章裡：「你不用拖動視窗，也不用把它們吸附到半邊螢幕」。再往下一點，「先給平鋪一次真正的機會」。

我也不是一次就做到的，我的dotfiles留下了記錄。10月12日，裝好系統兩天後，我就已經有了一個Dock，nwg-dock-hyprland。10月底，我把它換成了另一個Dock，11月初又把那個關掉了。Omarchy現在有自己的Dock，它「在工作區空著的時候一直顯示，工作區裡一有視窗就隱藏，直到滑鼠指標碰到它所在的邊緣」（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.6.0/manual/04-navigation.md){target="_blank" rel="noopener"}）。在我的機器上，它只有這種時候才出現，其他的都靠鍵盤，用`Super + Space`開啟選單，一個工作區放一個應用。

## 預設佈局讓我不舒服的地方

Omarchy的預設佈局叫dwindle，它按二叉樹排列視窗（[Hyprland wiki](https://wiki.hypr.land/Configuring/Layouts/Dwindle-Layout/){target="_blank" rel="noopener"}），每個新視窗都會把當前聚焦的視窗一分為二。兩個視窗時，各佔半個螢幕。四個視窗時，第一個還佔著它的一半，最後兩個卻只剩各八分之一。手冊甚至提醒說，dwindle會讓所有視窗都保持可見，「哪怕不得不把它們縮小」。

## Equal Tiling，大小一樣的格子

![Equal Tiling的預覽圖，三列分別是Git日誌、程式碼和快捷鍵面板，右邊一列分成三格](/images/articles/omarchy-equal-tiling.webp)

[Equal Tiling](https://plugins.omarchy.org/plugin.html?id=ralphsmith80.equal-tiling){target="_blank" rel="noopener"}是Ralph Smith做的外掛，把[Pop!_OS的桌面COSMIC](https://system76.com/cosmic){target="_blank" rel="noopener"}的均等平鋪搬了過來。每個新視窗都會在所在的組裡分到同樣大小的一份，你手動調過的尺寸也會保留。這個外掛會編譯一個打過補丁的[hy3](https://github.com/outfoxxed/hy3){target="_blank" rel="noopener"}（一個Hyprland平鋪外掛），並且不碰你的配置檔案（[外掛倉庫](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"}）。

| 快捷鍵 | 作用 |
| --- | --- |
| `Super + arrows` | 把焦點從一個視窗移到另一個視窗 |
| `Super + Shift + arrows` | 把視窗從一個組移到另一個組 |
| `Super + Alt + P` | 讓中間一列佔半個螢幕，或者讓所有格子重新變得一樣大 |
| `Super + L` | 切換到下一個佈局，先是均等平鋪，再是Omarchy自帶的那些 |

在README的例子裡，一共三列，A、D，然後B和C疊在右邊，你把焦點放在D上，按兩次`Super + Shift + →`。D就會進入右邊那一列，排在B和C之間，三個視窗平分右半邊。

先安裝編譯工具，再裝外掛：

```bash
omarchy pkg add base-devel cmake ninja python curl pixman libdrm pango libinput wayland libxkbcommon
omarchy plugin add https://github.com/r4lphio/omarchy-equal-tiling --enable --yes
```

第一次啟動會在後台編譯hy3，所以給它幾分鐘。之後，`hyprctl plugin list`應該會顯示`hy3`。當前版本是0.4.1，採用GPL-3.0許可證。它在Hyprland 0.56.2上測試過，至於Omarchy 4.6裡的Hyprland 0.57.2，作者說外掛能在實際桌面上執行，但檢查安裝、啟用和移除的那套測試還沒在上面跑過。

## Lens，同一個格子裡多出空間

![Lens的預覽圖，狹窄格子裡的同一個聊天視窗，左邊沒有Lens，右邊有Lens，輸入框露了出來](/images/articles/omarchy-lens.webp)

第二個，[Lens](https://plugins.omarchy.org/plugin.html?id=io.github.dumpsteredition.omarchy-lens){target="_blank" rel="noopener"}，12月6日進入目錄。它解決的是平鋪才有的問題：應用被擠在太窄的格子裡，按鈕都掉到邊緣外面去了。作者Dumpster Edition在[README](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"}第一行就解釋了：「有沒有試過為了夠到一個按鈕而拖動分隔線，點一下，然後馬上又把分隔線拖回去？Lens就是為此而生的。」

Lens會縮小窄格子裡的應用，既不移動分隔線，也不改變顯示器的縮放比例。一個581 × 625畫素的格子會縮到大約90%，最窄的縮到75%，空間足夠的格子則保持100%。當然，文字和按鈕也會跟著變小。浮動視窗不受影響，全屏的應用保持100%。

你可以從選單安裝，在**Setup → Plugins → Add Plugin**裡貼上倉庫地址，也可以在終端裡用這條命令，它會問你地址：

```bash
omarchy plugin add --enable
```

它第一次啟動時同樣會編譯一個模組，需要支援C++23的編譯器、`make`、`pkg-config`和Hyprland的標頭檔案。想把它的圖示放到頂欄上，挨著那些指示圖示：

```bash
omarchy bar put io.github.dumpsteredition.omarchy-lens --after omarchy.indicators
```

點一下這個圖示就能開啟或關閉Lens。當前版本是0.2.0，採用MIT許可證，標註為社群預覽版。Lens啟動時會檢查Hyprland的版本和commit，只在Omarchy 4.5.0或4.6.0上載入。

## Fathom，沒有Dock也能找到視窗

![Fathom的預覽圖，視窗按縱深層疊，最近用過的在最前面，下方是工作區地圖](/images/articles/omarchy-fathom.webp)

沒有Dock也沒有工作列，總還得有個地方找視窗，這就是[Fathom](https://plugins.omarchy.org/plugin.html?id=io.github.mtolhuys.fathom){target="_blank" rel="noopener"}的活，它是Maarten Tolhuijs做的Alt + Tab。它按照你上次使用的時間，把視窗排出縱深（[外掛倉庫](https://github.com/mtolhuys/fathom){target="_blank" rel="noopener"}）。最近用過的視窗在最前面，越舊的越往霧裡退。

按住`Alt`，用`Tab`、方向鍵或滾輪往裡潛，鬆開`Alt`就聚焦到最前面的視窗。在這一疊視窗下面，有一張地圖顯示所有工作區，視窗都在它們真實的位置上，你還可以輸入幾個字母，按應用、標題或工作區來篩選。快速按一下`Alt + Tab`，就會回到上一個視窗，Fathom根本不會顯示出來。這個外掛從不移動、調整或關閉視窗，也不寫任何檔案。

安裝分兩步。先裝外掛：

```bash
omarchy plugin add https://github.com/mtolhuys/fathom --enable
```

然後，要把`Alt + Tab`交給它，就在`~/.config/hypr/bindings.lua`的末尾加上這一段：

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

你一儲存檔案，Hyprland就會重新載入配置。需要Omarchy 4.0或更新的版本，以及用Lua配置的Hyprland 0.56，這也是Omarchy的預設情況。當前版本是0.3.6，採用MIT許可證。

## omac，Mac的快捷鍵

[omac](https://plugins.omarchy.org/plugin.html?id=io.github.nchudleigh.omac){target="_blank" rel="noopener"}，作者Neil Chudleigh，是給那些還保留著Mac習慣的人用的。在Mac鍵盤上，Omarchy的Super鍵就是⌘鍵，緊挨著空格鍵，而⌘C、⌘V和⌘X是Omarchy本來就有的。omac補上了其餘的（[外掛倉庫](https://github.com/nchudleigh/omac){target="_blank" rel="noopener"}）：⌘A全選，⌘Z撤銷，⌘T新建標籤頁，⌘L跳到位址列，⌘←和⌘→跳到行首和行尾，⌥←和⌥→逐詞移動。

⌘W會關閉標籤頁，沒有標籤頁了就關閉視窗，⌘V還能把圖片貼上到終端裡，比如給Claude Code用。在觸控板上，滾動方向跟著手指走，三指滑動切換工作區。

```bash
omarchy plugin add https://github.com/nchudleigh/omac --enable
```

所有快捷鍵都放在一個檔案裡，`hypr/omac.lua`。被omac佔用的Omarchy快捷鍵並沒有消失，它們搬到了`Ctrl + Alt`。比如切換浮動視窗，從`Super + T`變成`Ctrl + Alt + T`，切換佈局從`Super + L`變成`Ctrl + Alt + L`。當前版本是1.0.0，採用MIT許可證。要移除它，得先執行它的解除安裝程式，再移除外掛，否則下次shell啟動時，omac又會把自己的快捷鍵放回去：

```bash
~/.config/omarchy/plugins/io.github.nchudleigh.omac/uninstall.sh
omarchy plugin remove io.github.nchudleigh.omac
```

## Theme Shelf，把從來不用的主題藏起來

![Theme Shelf的預覽圖，Omarchy的主題輪播，White主題在中間，下方有一個Hide按鈕](/images/articles/omarchy-theme-shelf.webp)

[Theme Shelf](https://plugins.omarchy.org/plugin.html?id=allie.image-picker){target="_blank" rel="noopener"}，作者allisonhere，12月9日進入目錄。它是Omarchy 4.6主題輪播的一個副本，在中間那個主題的預覽下面多了一個**Hide**按鈕（[外掛倉庫](https://github.com/allisonhere/omarchy-theme-shelf){target="_blank" rel="noopener"}）。隱藏的主題仍然保留安裝，輪播會記住你藏了哪些。

```bash
omarchy plugin add https://github.com/allisonhere/omarchy-theme-shelf.git --enable
```

主題選單的開啟方式照舊，或者用`Super + Ctrl + T`。`Ctrl + H`隱藏中間的主題，`Ctrl + Shift + H`開啟已隱藏主題的列表，你可以在那裡把它們找回來。需要Omarchy 4.6。當前版本是1.0.0，採用MIT許可證。

## 我的主題，Monokai Gradient

我的主題[Monokai Gradient](https://github.com/jaapie/omarchy-monokai-gradient-theme){target="_blank" rel="noopener"}，作者jaapie，是我在[Omarchy的主題庫](https://omarchy.org/themes/){target="_blank" rel="noopener"}裡找到的。它是深色的Monokai，活動視窗四周有一圈綠、青、粉的漸變邊框，還帶兩張桌布。Neovim、終端和Omarchy的其他部分都會沿用它的配色。

```bash
omarchy theme install https://github.com/jaapie/omarchy-monokai-gradient-theme
```

然後在主題選擇器裡選它，用`Super + Ctrl + T`開啟。它採用MIT許可證。至於啟動畫面，我保留了Omarchy 4.6自帶的，它很完美。

## Omacale，非常好，但我不用

![Omacale的預覽圖，左側一條細長的豎欄，帶天氣、日曆和音樂的儀表盤，應用啟動器，還有通知欄](/images/articles/omarchy-omacale.webp)

最後一個，[Omacale](https://plugins.omarchy.org/plugin.html?id=omacale.bar){target="_blank" rel="noopener"}，作者AyushKr2003，不在我的配置裡，但它非常好。它用[Caelestia](https://github.com/caelestia-dots/shell){target="_blank" rel="noopener"}風格的shell取代Omarchy的頂欄，螢幕四周有邊框，有一條細長的豎欄，還有從邊緣滑出來的抽屜面板（[外掛倉庫](https://github.com/AyushKr2003/omacale){target="_blank" rel="noopener"}）。你會得到一個帶天氣、日曆和音樂的儀表盤、一個應用啟動器、一列通知、快捷開關、所有工作區的總覽，以及一個設定應用。配色遵循Google的設計系統Material 3，由Omarchy主題生成，字型是Google Sans Flex和Rubik。

我更喜歡Omarchy本來的樣子，但我覺得Omacale可能是[Googlebook](https://blog.google/products-and-platforms/platforms/android/meet-googlebook/){target="_blank" rel="noopener"}和Omarchy之間最好的折中方案。

```bash
git clone https://github.com/AyushKr2003/omacale.git
cd omacale
./install.sh
```

`scripts/omacale switch`可以在Omacale欄和Omarchy欄之間切換，兩邊的設定都會保留。要移除它，用`./uninstall.sh`，不要用`omarchy plugin remove`。當前版本是0.59.3，採用GPL-3.0許可證，有少數檔案用的是其他許可證。

## 安裝之前

對，我知道，在一台2017年的MacBook上安裝跑在Hyprland和Omarchy shell內部的外掛，是要冒風險的。目錄裡提醒說，外掛執行時沒有沙盒，它的自動檢查也不算安全審計。Fathom和Theme Shelf的當前版本它檢查過，但Equal Tiling、Lens、omac和Omacale，它只檢查過較舊的版本。

Equal Tiling和Lens會編譯在Hyprland內部執行的程式碼，目錄把這兩個都標為手動安裝，Equal Tiling的README也親口叫你在啟用之前先讀一讀程式碼。Hyprland更新之後，你要登出再重新登入，Equal Tiling才會重新編譯，而Lens在相容版本釋出之前根本不會載入。另外，omac會把`Super + arrows`、`Super + Shift + arrows`和`Super + L`這幾個快捷鍵移到`Ctrl + Alt`，而Equal Tiling用的正是它們，所以如果你兩個都裝，要檢查一下到底是哪些在起作用。

另一方面，它們大多數一條命令就能關掉，而且Omarchy每次更新都會[給系統做一個快照](https://github.com/omacom/omarchy/blob/v4.6.0/manual/47-system-snapshots.md){target="_blank" rel="noopener"}。至於Fathom，關掉之後要用`hyprctl reload`重新載入Hyprland，才能找回Omarchy自己的`Alt + Tab`。

```bash
omarchy plugin disable ralphsmith80.equal-tiling
omarchy plugin disable io.github.dumpsteredition.omarchy-lens
omarchy plugin disable io.github.mtolhuys.fathom
omarchy plugin disable allie.image-picker
```

## 我自制的外掛，用Claude氛圍編程出來的

除了目錄裡的那些，我還有五六個外掛，是我按自己的需要，用Claude氛圍編程（vibe coding）做出來的，用來控制MacBook的風扇、連線[熱敏印表機](/zh-cn/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude)和DisplayLink擴充套件塢，或者使用iMac那根線。它們都在我GitHub上的dotfiles裡，和我的主題、快捷鍵放在一起，每天自動同步一次。

對我來說，這是Omarchy的強項之一。再加上AI，你的電腦要正常執行需要哪些功能，你都能自己搞定。所以裝上它吧，至於該不該裝[這種沒意義的爭論](/zh-cn/20261204-to-omarchy-or-not-to-omarchy)，就留給那些每出一款新Mac就換的人，或者對電腦沒興趣的人。DHH不是什麼榜樣，但他的系統很好。

## 不會再回到Dock了

所以就這樣吧，Equal Tiling、Lens、Fathom、omac和Theme Shelf我都留著，也不會再回去用Dock或工作列。如果你是從macOS或Windows過來的，就照Omarchy手冊里名為「Give it two weeks」（給它兩週時間）的那一節說的做，給平鋪這麼長的時間，再決定要不要重新裝個Dock。

_圖片：[Equal Tiling](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"}（GPL-3.0）、[Lens](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"}（MIT許可證）、[Fathom](https://github.com/mtolhuys/fathom){target="_blank" rel="noopener"}（MIT許可證）、[Theme Shelf](https://github.com/allisonhere/omarchy-theme-shelf){target="_blank" rel="noopener"}（MIT許可證）和[Omacale](https://github.com/AyushKr2003/omacale){target="_blank" rel="noopener"}（GPL-3.0）的預覽圖，取自各外掛的倉庫。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
