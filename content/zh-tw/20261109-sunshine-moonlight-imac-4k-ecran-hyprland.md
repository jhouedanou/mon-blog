---
title: "Sunshine + Moonlight：把4K iMac當顯示器用"
createdAt: "2026-11-09T12:00:00Z"
draft: true
image: "/images/articles/imac-2017-macos-ssd-externe.webp"
description: "2017款4K iMac沒有目標顯示器模式？有了Sunshine和Moonlight，一根雷靂線就能把它變成Hyprland電腦的顯示器。一步一步來。"
summary: "2017款Retina 4K iMac沒有目標顯示器模式。在執行Omarchy的電腦上裝Sunshine，在iMac上裝Moonlight，再加一根雷靂線，它照樣能變成第二塊螢幕。它還能播放聲音，它的鍵盤和滑鼠也能控制那台電腦。"
searchIntent: "2017款Retina 4K iMac沒有目標顯示器模式，怎樣用Sunshine、Moonlight和一根雷靂線，把它當作Linux電腦（Hyprland、Omarchy）的顯示器？"
tags: ["教學", "蘋果", "macos", "mac", "linux", "omarchy", "開源", "硬體"]
---

是的，我知道，我又繞回這個話題了，但我覺得這台電腦太漂亮，不該讓它落灰。

下面就講怎麼把我那台2017款21.5英寸Retina 4K iMac，變成我那台執行[Omarchy](/zh-tw/20261013-retournement-de-veste-omarchy-macbook-pro-2017)的2017款MacBook Pro的顯示器。你需要兩個免費應用，MacBook上裝**Sunshine**，iMac上裝**Moonlight**，兩台機器之間再連一根雷靂線。不用拆開iMac。

這是我寫這台iMac的第四篇文章，前三篇分別講了[Sharp](/zh-tw/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)、[外接SSD](/zh-tw/20261014-installer-macos-ssd-externe-imac-2017)和[OpenDisplay](/zh-tw/20261030-opendisplay-vieil-imac-ecran-mac-linux)。

## 為什麼不直接用一根影片線

這台iMac沒有**目標顯示器模式**（Target Display Mode）。蘋果只在2009年到2014年中的部分iMac上提供它，而且系統得是macOS High Sierra或更早的版本（[蘋果頁面](https://support.apple.com/en-us/105126){target="_blank" rel="noopener"}）。名單上沒有任何一台Retina iMac。

iMac的雷靂3介面可以把畫面輸出到外接顯示器（[蘋果技術規格](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}），但不能接收畫面，沒有哪根線、哪個設定能改變這一點。

那就剩下兩個辦法：

- **軟體**：也就是本文的方法。線纜在這裡是一條高速網路連線；
- **硬體**：拆掉iMac的主機板，換上一塊適配它面板的驅動板。這款機型的面板是LG LM215UH1-SDB1，依據是[iFixit的拆解](https://www.ifixit.com/Guide/iMac+Intel+21.5-Inch+Retina+4K+Display+%282017%29+Teardown/92170){target="_blank" rel="noopener"}。不過下單之前，還是先看看你那塊面板背面的標籤。這樣iMac就成了一台直接插線的真正4K顯示器，但它不再是電腦了。

我先從軟體開始，因為它免費，而且可以還原。

## Sunshine和Moonlight簡介

- **Sunshine**是一個開源的串流伺服器。它捕獲一塊螢幕，以影片的形式透過網路傳送出去。它是為遊戲做的，但也能串流整個桌面。
- **Moonlight**是客戶端。在iMac上，它接收影片並全屏顯示。
- **Hyprland**是Omarchy的視窗管理器，它會建立一塊**虛擬螢幕**。MacBook把它當成一塊真正的外接顯示器。Sunshine捕獲這塊虛擬螢幕，iMac負責顯示。
- **雷靂線**把兩台機器直接連起來，不經過路由器，也不用Wi-Fi。
- **聲音**跟著影片一起到iMac上。反過來，iMac的鍵盤和滑鼠可以控制MacBook。聲音、鍵盤和滑鼠預設都是開啟的（[Sunshine配置](https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html){target="_blank" rel="noopener"}）。

![示意圖：Hyprland在MacBook上建立一塊虛擬螢幕，Sunshine把它壓縮後透過雷靂線傳送（10.0.0.1到10.0.0.2），Moonlight在iMac上顯示畫面並播放聲音。iMac的鍵盤和滑鼠控制MacBook。虛擬螢幕必須在Sunshine啟動之前就存在。](/images/articles/sunshine-moonlight-schema-en.svg)

## 你需要什麼

| 專案 | 說明 |
| --- | --- |
| iMac | 這裡是2017款21.5英寸Retina 4K iMac，執行macOS Ventura |
| 傳送畫面的電腦 | 這裡是2017款MacBook Pro，執行Omarchy 4（Hyprland） |
| 線纜 | 一根雷靂3線，兩頭都插在機器的雷靂介面上 |
| 軟體 | 電腦上裝Sunshine，iMac上裝Moonlight，都免費 |

本文的命令是為**Omarchy 4**寫的。這個版本用Lua檔案（`~/.config/hypr/*.lua`）配置Hyprland，用NetworkManager管理網路（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/35-networking.md){target="_blank" rel="noopener"}）。換成別的發行版，思路一樣，但檔案不同。

## 第1步：把雷靂線當網路用

把線插到兩台機器上。

**在iMac上**：**系統設定 → 網路 → 雷靂網橋 → 詳細資訊 → TCP/IP**。在**配置IPv4**裡選**手動**，然後填：

- IP地址：`10.0.0.2`
- 子網掩碼：`255.255.255.0`

**在MacBook上（Omarchy）**，用NetworkManager給這根線建一個固定連線：

```bash
nmcli connection add type ethernet ifname thunderbolt0 con-name imac ipv4.method manual ipv4.addresses 10.0.0.1/24
nmcli connection up imac
ping 10.0.0.2
```

NetworkManager會保留這個連線：以後每次插上線，它都會自動恢復。

如果另一台機器是Mac，插上線時`thunderbolt-net`驅動會自動載入（[Linux核心文件](https://docs.kernel.org/admin-guide/thunderbolt.html){target="_blank" rel="noopener"}）。如果`nmcli`找不到`thunderbolt0`，就用`sudo modprobe thunderbolt-net`手動載入，然後再試一次。

## 第2步：Hyprland裡的虛擬螢幕

在`~/.config/hypr/monitors.lua`裡，為虛擬螢幕加一行，我把它叫做`imac`：

```lua
hl.monitor({ output = "imac", mode = "3840x2160@60", position = "auto", scale = 2 })
```

語法和這個檔案裡已有的例子一樣（[Omarchy手冊，顯示器](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}）。只要`imac`這塊螢幕還不存在，這一行就什麼都不做。

然後建立虛擬螢幕：

```bash
hyprctl output create headless imac
```

iMac的面板是4096 × 2304，為什麼用3840 × 2160？

- **3840 × 2160**是標準4K。縮放為`2`時，桌面是1920 × 1080點，文字依然清晰。iMac會把畫面放大約7%來填滿面板：文字比原生解析度稍微差一點點。
- **4096 × 2304**正好對上面板，但這個尺寸超出了HEVC的常規限制（5.x級別：每幀最多8,912,896像素，這裡是9,437,184）。看你用的是什麼晶片，壓縮或播放可能會失敗（[HEVC級別](https://en.wikipedia.org/wiki/High_Efficiency_Video_Coding_tiers_and_levels){target="_blank" rel="noopener"}）。想試就試，記得在Moonlight裡用同樣的解析度。
- **如果畫面卡頓**，就改成`mode = "1920x1080@60"`和`scale = 1`。這樣更輕，但沒那麼清晰。

## 第3步：MacBook上的Sunshine

Omarchy有現成的命令（[Omarchy手冊，遊戲](https://github.com/omacom/omarchy/blob/v4.0.4/manual/26-gaming.md){target="_blank" rel="noopener"}）：

```bash
omarchy install service sunshine
```

根據[它的指令碼](https://github.com/omacom/omarchy/blob/v4.0.4/bin/omarchy-install-service-sunshine){target="_blank" rel="noopener"}，這條命令會：

- 安裝Sunshine，並在你每次登入時啟動它；
- 在防火牆裡為私有網路開啟Moonlight的埠，包括`10.0.0.0/8`。所以我們這根線也包括在內。沒有這一步，Omarchy的防火牆會攔住所有入站流量；
- 新增一個**Sunshine Admin**應用，也就是Sunshine的設定頁面，地址是`https://localhost:47990`。

開啟**Sunshine Admin**，建立一個登入帳戶。如果你用瀏覽器開啟，它會警告證書不受信任：這很正常，Sunshine的證書是它自己簽的。

然後，在`~/.config/sunshine/sunshine.conf`裡，告訴Sunshine要捕獲哪塊螢幕：

```ini
capture = wlr
output_name = imac
```

- `capture = wlr`透過wlr-screencopy協議捕獲螢幕（[Sunshine配置](https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html){target="_blank" rel="noopener"}）。[sunshine-hyprland-virtual-display](https://github.com/jhonsnake/sunshine-hyprland-virtual-display){target="_blank" rel="noopener"}這個專案就是用這種方法配合Hyprland的。
- `output_name`填的是螢幕的名稱。Sunshine的文件甚至建議用名稱代替編號，因為名稱更穩定。
- 聲音預設發到iMac。如果你更想在MacBook上聽，就加上`stream_audio = disabled`。

最後，重啟Sunshine，讓它讀取這些設定：

```bash
systemctl --user restart sunshine
```

⚠️ **虛擬螢幕必須在Sunshine啟動之前就存在。** 根據sunshine-hyprland-virtual-display專案的說明，Sunshine只在啟動時讀取`output_name`。如果`imac`螢幕還不存在，iMac就會顯示MacBook的螢幕，或者一片黑。

## 第4步：iMac上的Moonlight

1. 安裝Moonlight，從[moonlight-stream.org](https://moonlight-stream.org/){target="_blank" rel="noopener"}下載，或者用Homebrew：

   ```bash
   brew install --cask moonlight
   ```

2. 開啟Moonlight。點**加號 +**，新增主機`10.0.0.1`。
3. 會出現一個PIN碼。在MacBook上，把它輸入Sunshine Admin的**PIN**標籤頁。
4. 在Moonlight的設定裡，選擇：
   - 解析度：**4K**（3840 × 2160），和虛擬螢幕一樣。如果你在第2步選了別的解析度，這裡也用同一個；
   - 每秒幀數：60；
   - 影片編解碼器：HEVC；
   - 位元速率：靠近滑塊的最大值。雷靂3線最高可達40 Gb/s（[蘋果技術規格](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}），遠遠超過Moonlight傳送的資料量。
5. 啟動**Desktop**。

## 第5步：使用這塊螢幕

`imac`螢幕用起來就像一台外接顯示器。把MacBook的滑鼠移過去，或者把一個工作區發過去：

```bash
hyprctl dispatch moveworkspacetomonitor 5 imac
```

把`5`換成你想移動的工作區編號。

**下一次**，MacBook重啟之後，虛擬螢幕就沒了，但Sunshine會自己啟動。重新建立螢幕，然後重啟Sunshine：

```bash
hyprctl output create headless imac
systemctl --user restart sunshine
```

**用完以後**，刪掉虛擬螢幕。不然視窗可能會在它上面開啟，而你看不到：

```bash
hyprctl output remove imac
```

## 如果不管用

- **Moonlight找不到MacBook**：先確認`ping 10.0.0.2`有回應。然後執行`sudo ufw status`：Sunshine的規則帶有`omarchy-sunshine`標記。如果你是用別的方式安裝的Sunshine，就手動放行這根線：`sudo ufw allow in on thunderbolt0`。
- **iMac顯示MacBook的螢幕，或者一片黑**：Sunshine比虛擬螢幕先啟動了。確認`imac`出現在`hyprctl monitors`裡，然後執行`systemctl --user restart sunshine`。
- **畫面模糊**：Moonlight的解析度和虛擬螢幕的不一致。兩邊用同一個。
- **4096 × 2304時什麼都不顯示**：兩邊都改回3840 × 2160。

## Sunshine加Moonlight，還是OpenDisplay？

我已經[在這台執行Omarchy的MacBook上測試過OpenDisplay](/zh-tw/20261030-opendisplay-vieil-imac-ecran-mac-linux)，它能用：iMac確實顯示了擴充套件桌面。但在Linux上，OpenDisplay只靠處理器壓縮畫面。在我的MacBook上，它的日誌顯示，壓縮一幀大約要24毫秒，從捕獲到傳送要60到100毫秒。每秒60幀的話，每16.7毫秒就需要一幀新畫面，處理器跟不上這個節奏。

Sunshine則可以用圖形晶片來壓縮，在英特爾和AMD晶片上透過VA-API實現（[Sunshine README](https://github.com/LizardByte/Sunshine){target="_blank" rel="noopener"}）。要跑4K，Sunshine建議至少用Intel HD Graphics 510。2017款MacBook Pro用的是第7代英特爾晶片（Kaby Lake），比它更新。想確認它能不能壓縮HEVC，就執行`vainfo`（軟體包`libva-utils`），找一行`VAProfileHEVCMain`，後面跟著`VAEntrypointEncSlice`。

兩種方法做的是同一件事：捕獲一塊虛擬螢幕，壓縮成影片，在iMac上顯示。區別如下：

| | OpenDisplay | Sunshine和Moonlight |
| --- | --- | --- |
| 安裝 | 兩個應用；在Linux上，傳送端是測試版，得自己編譯 | 一條Omarchy命令，再加上網路和虛擬螢幕 |
| Linux上的影片壓縮 | 只靠處理器，用H.264 | 靠圖形晶片（VA-API），驅動支援的話用HEVC |
| iMac上有聲音 | 沒有 | 有 |
| iMac的鍵盤和滑鼠 | 不能控制電腦 | 能控制電腦 |
| 原本的用途 | 一塊額外的螢幕 | 遠端遊戲，這裡改作螢幕用 |

如果OpenDisplay對你來說夠用，就繼續用它。如果MacBook的處理器吃力，或者你想用上iMac的聲音和鍵盤，那就試試Sunshine和Moonlight。

**資料來源：**

- [Use your iMac as a display (Target Display Mode)](https://support.apple.com/en-us/105126){target="_blank" rel="noopener"}，Apple Support
- [iMac (Retina 4K, 21.5-inch, 2017) - Technical Specifications](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}，Apple Support
- [iMac Intel 21.5-Inch Retina 4K Display (2017) Teardown](https://www.ifixit.com/Guide/iMac+Intel+21.5-Inch+Retina+4K+Display+%282017%29+Teardown/92170){target="_blank" rel="noopener"}，iFixit：面板型號
- [Thunderbolt, "Networking over Thunderbolt cable" section](https://docs.kernel.org/admin-guide/thunderbolt.html){target="_blank" rel="noopener"}，Linux核心文件
- Omarchy 4.0.4手冊：[網路](https://github.com/omacom/omarchy/blob/v4.0.4/manual/35-networking.md){target="_blank" rel="noopener"}、[顯示器](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}和[遊戲](https://github.com/omacom/omarchy/blob/v4.0.4/manual/26-gaming.md){target="_blank" rel="noopener"}
- [omarchy-install-service-sunshine指令碼](https://github.com/omacom/omarchy/blob/v4.0.4/bin/omarchy-install-service-sunshine){target="_blank" rel="noopener"}，Omarchy 4.0.4
- [Sunshine配置](https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html){target="_blank" rel="noopener"}：`capture`、`output_name`、`stream_audio`、鍵盤和滑鼠
- [Sunshine README](https://github.com/LizardByte/Sunshine){target="_blank" rel="noopener"}：用圖形晶片壓縮（VA-API）
- [sunshine-hyprland-virtual-display](https://github.com/jhonsnake/sunshine-hyprland-virtual-display){target="_blank" rel="noopener"}：Sunshine配合Hyprland虛擬螢幕
- [Using hyprctl](https://wiki.hypr.land/0.49.0/Configuring/Using-hyprctl/){target="_blank" rel="noopener"}，Hyprland wiki：`hyprctl output create`
- [HEVC tiers and levels](https://en.wikipedia.org/wiki/High_Efficiency_Video_Coding_tiers_and_levels){target="_blank" rel="noopener"}，維基百科
- [Moonlight](https://moonlight-stream.org/){target="_blank" rel="noopener"}，官方網站

---
*[Jean-Luc Houédanou](https://houedanou.com)*
