---
title: "我最鍾意嘅Omarchy外掛"
createdAt: "2026-12-09T12:00:00Z"
image: "/images/articles/omarchy-equal-tiling.webp"
description: "Equal Tiling、Lens、Fathom、omac同Theme Shelf，我最鍾意嘅幾個外掛，令Omarchy唔使Dock又唔使工作列，再加一個我自己冇用嘅Omacale。"
searchIntent: "邊啲Omarchy外掛可以幫你喺Hyprland用好平鋪視窗？Equal Tiling、Lens、Fathom、omac、Theme Shelf同Omacale係做咩嘅，又點安裝？"
tags: ["linux", "omarchy", "hyprland", "開源", "生產力"]
---

好啦，我部2017年嘅MacBook Pro行[Omarchy](/zh-hk/20261013-retournement-de-veste-omarchy-macbook-pro-2017)已經行咗兩個月，而Omarchy而家有埋[外掛目錄](https://plugins.omarchy.org/){target="_blank" rel="noopener"}。當中有五個成咗我嘅心水。Equal Tiling同Lens令平鋪視窗好用啲，Fathom唔使Dock都幫你搵到啲視窗，omac留返Mac嘅快捷鍵，Theme Shelf就執靚個主題清單。我再加埋Omacale，呢個我自己冇用，但係真係好掂。

## 點解我要同Dock講拜拜

喺macOS同Windows，視窗疊住視窗，你用滑鼠拖嚟拖去，再靠Dock或者工作列搵返佢哋。我就想跳出呢個模式，認真試吓Omarchy嗰種識自動調整嘅平鋪，每個新視窗會自己搵位，自己分割個畫面。

Omarchy手冊自己都係咁講，就喺寫畀[由Mac或者Windows過嚟嘅人](https://github.com/omacom/omarchy/blob/v4.6.0/manual/03-coming-from-mac-or-windows.md){target="_blank" rel="noopener"}嗰章：「你唔使拖住啲視窗周圍走，又唔使將佢哋黐去半邊畫面」。再落少少，「畀平鋪一個真正嘅機會先」。

我都唔係一次就做到，我啲dotfiles有晒紀錄。10月12號，裝好系統兩日之後，我已經裝咗個Dock，nwg-dock-hyprland。10月尾，我換咗另一個Dock，11月頭又熄埋佢。Omarchy而家有自己嘅Dock，佢「喺工作區冇嘢嗰陣會一直顯示，工作區一有視窗就會收埋，直到個游標掂到佢嗰條邊」（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.6.0/manual/04-navigation.md){target="_blank" rel="noopener"}）。喺我部機，佢淨係嗰陣先會出現，其他嘢全部用鍵盤搞掂，`Super + Space`開選單，一個工作區放一個應用程式。

## 預設佈局令我唔舒服嘅地方

Omarchy嘅預設佈局叫dwindle，佢用二元樹嚟排視窗（[Hyprland wiki](https://wiki.hypr.land/Configuring/Layouts/Dwindle-Layout/){target="_blank" rel="noopener"}），每個新視窗都會將focus緊嗰個一分為二。兩個視窗嘅話，一人一半。去到四個，第一個仲係佔住嗰一半，最尾兩個就各自得返八分之一。本手冊仲提醒你，dwindle會令所有視窗都見到，「就算要縮細佢哋都好」。

## Equal Tiling，一樣大細嘅格仔

![Equal Tiling嘅預覽圖，三欄分別係Git log、code同快捷鍵面板，右邊嗰欄分做三格](/images/articles/omarchy-equal-tiling.webp)

[Equal Tiling](https://plugins.omarchy.org/plugin.html?id=ralphsmith80.equal-tiling){target="_blank" rel="noopener"}係Ralph Smith整嘅外掛，將[Pop!_OS嘅桌面COSMIC](https://system76.com/cosmic){target="_blank" rel="noopener"}嗰種均等平鋪搬過嚟。每個新視窗都會喺自己嗰組分到一樣大細嘅一份，你人手調過嘅大細亦都會保留。呢個外掛會build一個打咗補丁嘅[hy3](https://github.com/outfoxxed/hy3){target="_blank" rel="noopener"}（一個Hyprland平鋪外掛），而且唔會掂你啲設定檔（[外掛儲存庫](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"}）。

| 快捷鍵 | 作用 |
| --- | --- |
| `Super + arrows` | 將focus由一個視窗移去另一個 |
| `Super + Shift + arrows` | 將個視窗由一組搬去另一組 |
| `Super + Alt + P` | 畀中間嗰欄佔一半畫面，或者令所有格仔變返一樣大 |
| `Super + L` | 轉去下一個佈局，先係均等平鋪，再到Omarchy自己嗰啲 |

喺README個例子度，有三欄，A、D，然後B同C疊喺右邊，你focus住D，撳兩次`Super + Shift + →`。D就會入咗右邊嗰欄，夾喺B同C中間，三個平分右半邊。

裝咗build工具先，再裝外掛：

```bash
omarchy pkg add base-devel cmake ninja python curl pixman libdrm pango libinput wayland libxkbcommon
omarchy plugin add https://github.com/r4lphio/omarchy-equal-tiling --enable --yes
```

第一次啟動會喺背景build hy3，所以畀幾分鐘佢。之後，`hyprctl plugin list`應該會見到`hy3`。而家嘅版本係0.4.1，用GPL-3.0授權。佢喺Hyprland 0.56.2測試過，至於Omarchy 4.6用緊嘅Hyprland 0.57.2，作者話個外掛喺真實桌面行到，不過檢查安裝、啟用同移除嗰個測試，仲未喺嗰度行過。

## Lens，同一格入面多啲位

![Lens嘅預覽圖，窄格仔入面同一個傾偈視窗，左邊冇Lens，右邊有Lens，個輸入框就出返嚟](/images/articles/omarchy-lens.webp)

第二個，[Lens](https://plugins.omarchy.org/plugin.html?id=io.github.dumpsteredition.omarchy-lens){target="_blank" rel="noopener"}，12月6號入咗目錄。佢搞掂嘅係平鋪先會有嘅問題，即係個應用程式迫喺一格太窄嘅位，窄到啲掣跌咗出邊界。作者Dumpster Edition喺[README](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"}第一行就解釋咗：「有冇試過淨係為咗撳到個掣而拖條分隔線，撳完，又即刻將條線拖返去？Lens就係因為咁而存在。」

Lens會縮細窄格仔入面嘅應用程式，唔會郁啲分隔線，亦都唔會改個mon嘅縮放比例。一格581 × 625像素嘅會縮到大約90%，最窄嗰啲去到75%，夠位嘅就留喺100%。當然，啲字同啲掣都會跟住細咗。浮動視窗唔受影響，全螢幕嘅應用程式就保持100%。

你可以由選單度裝，喺**Setup → Plugins → Add Plugin**貼個儲存庫網址，又或者喺終端機用呢條指令，佢會問你攞網址：

```bash
omarchy plugin add --enable
```

佢第一次啟動都一樣會build一個模組，需要支援C++23嘅編譯器、`make`、`pkg-config`同Hyprland嘅header檔。想將佢個圖示放上條bar，擺喺啲指示圖示隔籬：

```bash
omarchy bar put io.github.dumpsteredition.omarchy-lens --after omarchy.indicators
```

撳個圖示就可以開關Lens。而家嘅版本係0.2.0，用MIT授權，標明係社群預覽版。Lens啟動嗰陣會檢查Hyprland嘅版本同commit，淨係喺Omarchy 4.5.0或者4.6.0先會載入。

## Fathom，冇Dock都搵到啲視窗

![Fathom嘅預覽圖，視窗一層一層咁疊出深度，最近用過嗰個喺最前，下面係工作區地圖](/images/articles/omarchy-fathom.webp)

冇Dock又冇工作列，都要有個地方搵返啲視窗，呢樣就係[Fathom](https://plugins.omarchy.org/plugin.html?id=io.github.mtolhuys.fathom){target="_blank" rel="noopener"}嘅工作，佢係Maarten Tolhuijs整嘅Alt + Tab。佢按你上次用嘅時間，將啲視窗排出深度（[外掛儲存庫](https://github.com/mtolhuys/fathom){target="_blank" rel="noopener"}）。最近用過嗰個喺最前，愈耐冇用嘅就愈退入霧入面。

你撳住`Alt`，用`Tab`、方向鍵或者滾輪潛落去，放開`Alt`就會focus最前嗰個視窗。喺嗰疊視窗下面，有張地圖顯示晒所有工作區，啲視窗喺邊就畫喺邊，你仲可以打幾個字母，按應用程式、標題或者工作區嚟篩選。快手撳一下`Alt + Tab`，就會返去上一個視窗，Fathom連出都唔會出嚟。呢個外掛永遠唔會搬、改大細或者閂你啲視窗，亦都唔會寫任何檔案。

安裝分兩步。裝外掛先：

```bash
omarchy plugin add https://github.com/mtolhuys/fathom --enable
```

然後，要將`Alt + Tab`交畀佢，就喺`~/.config/hypr/bindings.lua`最尾加呢段：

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

你一儲存個檔案，Hyprland就會重新載入設定。你要有Omarchy 4.0或者更新嘅版本，加上用Lua設定嘅Hyprland 0.56，呢個亦都係Omarchy嘅預設。而家嘅版本係0.3.6，用MIT授權。

## omac，Mac嘅快捷鍵

[omac](https://plugins.omarchy.org/plugin.html?id=io.github.nchudleigh.omac){target="_blank" rel="noopener"}，作者係Neil Chudleigh，係畀啲仲改唔到Mac習慣嘅人用嘅。喺Mac鍵盤上面，Omarchy嘅Super鍵就係⌘鍵，啱啱喺空白鍵隔籬，而⌘C、⌘V同⌘X，Omarchy本身已經有。omac補埋其他（[外掛儲存庫](https://github.com/nchudleigh/omac){target="_blank" rel="noopener"}）：⌘A揀晒全部，⌘Z復原，⌘T開新分頁，⌘L去網址列，⌘←同⌘→跳去行頭同行尾，⌥←同⌥→逐個字咁移。

⌘W會閂分頁，冇晒分頁就閂視窗，⌘V仲可以喺終端機貼圖，例如畀Claude Code用。喺觸控板度，捲動會跟住你啲手指走，三隻手指掃就轉工作區。

```bash
omarchy plugin add https://github.com/nchudleigh/omac --enable
```

所有快捷鍵都喺同一個檔案入面，`hypr/omac.lua`。畀omac攞咗去用嘅Omarchy快捷鍵唔係冇咗，佢哋搬咗去`Ctrl + Alt`。例如切換浮動視窗，由`Super + T`變做`Ctrl + Alt + T`，轉佈局就由`Super + L`變做`Ctrl + Alt + L`。而家嘅版本係1.0.0，用MIT授權。想移除佢，你要行咗佢個解除安裝程式先，再移除外掛，如果唔係，下次shell啟動嗰陣omac又會放返啲快捷鍵入去：

```bash
~/.config/omarchy/plugins/io.github.nchudleigh.omac/uninstall.sh
omarchy plugin remove io.github.nchudleigh.omac
```

## Theme Shelf，將從來唔用嘅主題收埋

![Theme Shelf嘅預覽圖，Omarchy嘅主題輪播，White主題喺中間，下面有個Hide掣](/images/articles/omarchy-theme-shelf.webp)

[Theme Shelf](https://plugins.omarchy.org/plugin.html?id=allie.image-picker){target="_blank" rel="noopener"}，作者係allisonhere，12月9號入咗目錄。佢係Omarchy 4.6主題輪播嘅副本，喺中間嗰個主題嘅預覽下面多咗個**Hide**掣（[外掛儲存庫](https://github.com/allisonhere/omarchy-theme-shelf){target="_blank" rel="noopener"}）。收埋咗嘅主題依然裝住喺度，個輪播會記住你收埋咗邊啲。

```bash
omarchy plugin add https://github.com/allisonhere/omarchy-theme-shelf.git --enable
```

主題選單照舊咁開，又或者用`Super + Ctrl + T`。`Ctrl + H`收埋中間嗰個主題，`Ctrl + Shift + H`就開返收埋咗嘅主題清單，你可以喺嗰度攞返佢哋出嚟。你要有Omarchy 4.6。而家嘅版本係1.0.0，用MIT授權。

## 我用嘅主題，Monokai Gradient

我個主題[Monokai Gradient](https://github.com/jaapie/omarchy-monokai-gradient-theme){target="_blank" rel="noopener"}，作者係jaapie，係我喺[Omarchy嘅主題庫](https://omarchy.org/themes/){target="_blank" rel="noopener"}搵到嘅。佢係深色嘅Monokai，用緊嗰個視窗周圍有綠、青、粉紅嘅漸變邊框，仲有兩張桌布。Neovim、終端機同Omarchy其他部分都會用埋佢啲色。

```bash
omarchy theme install https://github.com/jaapie/omarchy-monokai-gradient-theme
```

然後用`Super + Ctrl + T`開主題選擇器揀佢。佢用MIT授權。至於開機畫面，我留返Omarchy 4.6自己嗰個，完美。

## Omacale，好掂，但係我冇用

![Omacale嘅預覽圖，左邊一條幼身嘅直bar，有天氣、日曆同音樂嘅儀表板，應用程式啟動器，仲有通知欄](/images/articles/omarchy-omacale.webp)

最後一個，[Omacale](https://plugins.omarchy.org/plugin.html?id=omacale.bar){target="_blank" rel="noopener"}，作者係AyushKr2003，唔喺我嘅配置入面，不過佢真係好掂。佢用一個[Caelestia](https://github.com/caelestia-dots/shell){target="_blank" rel="noopener"}風格嘅shell取代Omarchy條bar，畫面周圍有個框，有條幼身嘅直bar，仲有由邊位滑出嚟嘅櫃桶面板（[外掛儲存庫](https://github.com/AyushKr2003/omacale){target="_blank" rel="noopener"}）。你會有一個有天氣、日曆同音樂嘅儀表板、一個應用程式啟動器、一欄通知、快速開關、所有工作區嘅總覽，同埋一個設定應用程式。啲色跟Google嘅設計系統Material 3，由Omarchy主題產生出嚟，字型係Google Sans Flex同Rubik。

我鍾意Omarchy本身個樣多啲，不過我覺得，喺[Googlebook](https://blog.google/products-and-platforms/platforms/android/meet-googlebook/){target="_blank" rel="noopener"}同Omarchy之間，Omacale可能係最好嘅折衷。

```bash
git clone https://github.com/AyushKr2003/omacale.git
cd omacale
./install.sh
```

`scripts/omacale switch`可以喺Omacale條bar同Omarchy條bar之間轉嚟轉去，兩邊嘅設定都會留低。想移除佢，用`./uninstall.sh`，唔好用`omarchy plugin remove`。而家嘅版本係0.59.3，用GPL-3.0授權，有少數檔案用其他授權。

## 安裝之前

係，我知，喺一部2017年嘅MacBook裝啲行喺Hyprland同Omarchy shell入面嘅外掛，係要冒險嘅。個目錄都有提醒，啲外掛係冇沙盒咁行，而佢嘅自動檢查唔算係保安審計。Fathom同Theme Shelf而家嘅版本佢檢查過，但係Equal Tiling、Lens、omac同Omacale，佢淨係檢查過舊啲嘅版本。

Equal Tiling同Lens會build啲行喺Hyprland入面嘅code，個目錄將兩個都列做手動安裝，而Equal Tiling嘅README自己都叫你啟用之前讀吓啲code先。Hyprland更新之後，你要登出再登入，Equal Tiling先會重新build，而Lens喺有相容版本推出之前，直頭唔會載入。仲有，omac會將`Super + arrows`、`Super + Shift + arrows`同`Super + L`呢幾個快捷鍵搬去`Ctrl + Alt`，而Equal Tiling用嘅就正正係佢哋，所以如果你兩個都裝，記得check吓係邊啲有反應。

另一方面，佢哋大部分一條指令就熄到，而且Omarchy每次更新都會[幫系統影張快照](https://github.com/omacom/omarchy/blob/v4.6.0/manual/47-system-snapshots.md){target="_blank" rel="noopener"}。至於Fathom，熄咗之後要用`hyprctl reload`重新載入Hyprland，先攞得返Omarchy自己嘅`Alt + Tab`。

```bash
omarchy plugin disable ralphsmith80.equal-tiling
omarchy plugin disable io.github.dumpsteredition.omarchy-lens
omarchy plugin disable io.github.mtolhuys.fathom
omarchy plugin disable allie.image-picker
```

## 我自家製嘅外掛，用Claude vibe coding整出嚟

除咗目錄嗰啲，我仲有五六個外掛，係我跟自己需要，用Claude vibe coding整出嚟嘅，用嚟控制MacBook把風扇、駁[熱感打印機](/zh-hk/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude)同DisplayLink擴展座，又或者用iMac嗰條線。佢哋全部喺我GitHub上面嘅dotfiles度，同我啲主題同快捷鍵擺埋一齊，每日自己同步一次。

對我嚟講，呢樣係Omarchy其中一個強項。再加上AI，你部電腦要正常運作需要啲咩功能，你自己都搞得掂。所以裝咗佢啦，至於應唔應該裝[呢啲嘥氣嘅爭論](/zh-hk/20261204-to-omarchy-or-not-to-omarchy)，就留返畀嗰啲次次出新Mac都換嘅人，或者對電腦冇興趣嘅人。DHH唔係咩榜樣，但係佢個作業系統好掂。

## 唔會再返去用Dock

所以就係咁啦，Equal Tiling、Lens、Fathom、omac同Theme Shelf我全部留低，唔會再返去用Dock或者工作列。如果你係由macOS或者Windows過嚟，就跟Omarchy手冊叫做「Give it two weeks」（畀佢兩個星期）嗰節講嘅咁做，畀平鋪咁長時間先，之後先好諗再裝返個Dock。

_圖片：[Equal Tiling](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"}（GPL-3.0）、[Lens](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"}（MIT授權）、[Fathom](https://github.com/mtolhuys/fathom){target="_blank" rel="noopener"}（MIT授權）、[Theme Shelf](https://github.com/allisonhere/omarchy-theme-shelf){target="_blank" rel="noopener"}（MIT授權）同[Omacale](https://github.com/AyushKr2003/omacale){target="_blank" rel="noopener"}（GPL-3.0）嘅預覽圖，攞自各個外掛嘅儲存庫。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
