---
title: "Sunshine + Moonlight：將4K iMac當顯示器用"
createdAt: "2026-11-09T12:00:00Z"
draft: true
image: "/images/articles/imac-2017-macos-ssd-externe.webp"
description: "2017年嘅4K iMac冇目標顯示器模式？有Sunshine同Moonlight，一條Thunderbolt線就可以將佢變成Hyprland電腦嘅顯示器。一步一步嚟。"
summary: "2017年嘅Retina 4K iMac冇目標顯示器模式。喺行Omarchy嘅電腦度裝Sunshine，喺iMac度裝Moonlight，再加一條Thunderbolt線，佢照樣可以變成第二個芒。佢仲播到聲，佢嘅鍵盤同滑鼠亦都控制到部電腦。"
searchIntent: "2017年嘅Retina 4K iMac冇目標顯示器模式，點樣用Sunshine、Moonlight同一條Thunderbolt線，將佢當做Linux電腦（Hyprland、Omarchy）嘅顯示器？"
tags: ["教學", "蘋果", "macos", "mac", "linux", "omarchy", "開源", "硬件"]
---

係，我知，我又返嚟講呢個話題，但係我覺得呢部電腦靚得滯，唔應該擺喺度封塵。

以下就講點樣將我部2017年21.5吋Retina 4K iMac，變做我部行[Omarchy](/zh-hk/20261013-retournement-de-veste-omarchy-macbook-pro-2017)嘅2017年MacBook Pro嘅顯示器。你需要兩個免費應用程式，MacBook裝**Sunshine**，iMac裝**Moonlight**，兩部機中間再駁條Thunderbolt線。唔使拆開部iMac。

呢篇係我講呢部iMac嘅第四篇文章，之前三篇講過[Sharp](/zh-hk/20260929-sharp-vieil-imac-ecran-secondaire-ethernet)、[外置SSD](/zh-hk/20261014-installer-macos-ssd-externe-imac-2017)同[OpenDisplay](/zh-hk/20261030-opendisplay-vieil-imac-ecran-mac-linux)。

## 點解唔直接用條視像線

呢部iMac冇**目標顯示器模式**（Target Display Mode）。蘋果淨係畀2009年到2014年中嘅部分iMac用，而且要行macOS High Sierra或者更舊嘅版本（[蘋果頁面](https://support.apple.com/en-us/105126){target="_blank" rel="noopener"}）。名單上面一部Retina iMac都冇。

iMac嘅Thunderbolt 3埠可以輸出畫面去外置顯示器（[蘋果技術規格](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}），但係收唔到畫面，冇邊條線、邊個設定改變到呢樣嘢。

咁就剩返兩個方法：

- **軟件**：即係呢篇文章嘅方法。條線喺度係一條高速網絡連線；
- **硬件**：拆走iMac塊底板，換一塊夾佢面板嘅驅動板。呢款機嘅面板係LG LM215UH1-SDB1，根據係[iFixit嘅拆解](https://www.ifixit.com/Guide/iMac+Intel+21.5-Inch+Retina+4K+Display+%282017%29+Teardown/92170){target="_blank" rel="noopener"}。不過落單之前，都係睇吓你嗰塊背面嘅標籤先。咁iMac就變成一部直接插線嘅真正4K顯示器，但係佢唔再係電腦。

我由軟件開始，因為唔使錢，又可以還原。

## Sunshine同Moonlight簡介

- **Sunshine**係一個開源嘅串流伺服器。佢擷取一個芒，用影片形式經網絡傳出去。佢本身係為打機而設，但係成個桌面都串流到。
- **Moonlight**係客戶端。喺iMac度，佢接收影片，再全螢幕顯示。
- **Hyprland**係Omarchy嘅視窗管理員，佢會整一個**虛擬芒**出嚟。MacBook當佢係一部真嘅外置顯示器。Sunshine擷取呢個虛擬芒，iMac就負責顯示。
- **Thunderbolt線**將兩部機直接駁埋一齊，唔使router，亦都唔使Wi-Fi。
- **聲音**跟住影片去iMac。反過嚟，iMac嘅鍵盤同滑鼠可以控制MacBook。聲音、鍵盤同滑鼠預設全部都開咗（[Sunshine設定](https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html){target="_blank" rel="noopener"}）。

![示意圖：Hyprland喺MacBook度整一個虛擬芒，Sunshine將佢壓縮，再經Thunderbolt線傳出去（10.0.0.1去10.0.0.2），Moonlight喺iMac度顯示畫面同播聲。iMac嘅鍵盤同滑鼠控制MacBook。虛擬芒一定要喺Sunshine啟動之前就存在。](/images/articles/sunshine-moonlight-schema-en.svg)

## 你需要啲咩

| 項目 | 詳情 |
| --- | --- |
| iMac | 呢度係2017年21.5吋Retina 4K iMac，行macOS Ventura |
| 傳送畫面嘅電腦 | 呢度係2017年MacBook Pro，行Omarchy 4（Hyprland） |
| 線 | 一條Thunderbolt 3線，兩頭都插落機身嘅Thunderbolt埠 |
| 軟件 | 電腦裝Sunshine，iMac裝Moonlight，兩個都免費 |

呢篇文章嘅指令係為**Omarchy 4**而寫嘅。呢個版本用Lua檔案（`~/.config/hypr/*.lua`）設定Hyprland，用NetworkManager管理網絡（[Omarchy手冊](https://github.com/omacom/omarchy/blob/v4.0.4/manual/35-networking.md){target="_blank" rel="noopener"}）。用第個發行版嘅話，諗法一樣，不過啲檔案唔同。

## 第1步：將Thunderbolt線當網絡用

將條線插落兩部機。

**喺iMac度**：**系統設定 → 網絡 → Thunderbolt橋接器 → 詳細資料 → TCP/IP**。喺**設定IPv4**揀**手動**，然後填：

- IP位址：`10.0.0.2`
- 子網路遮罩：`255.255.255.0`

**喺MacBook度（Omarchy）**，用NetworkManager為條線開一個固定連線：

```bash
nmcli connection add type ethernet ifname thunderbolt0 con-name imac ipv4.method manual ipv4.addresses 10.0.0.1/24
nmcli connection up imac
ping 10.0.0.2
```

NetworkManager會留住呢個連線：你每次插返條線，佢都會自己返嚟。

如果另一部機係Mac，插線嗰陣`thunderbolt-net`驅動程式會自己載入（[Linux核心文件](https://docs.kernel.org/admin-guide/thunderbolt.html){target="_blank" rel="noopener"}）。如果`nmcli`搵唔到`thunderbolt0`，就用`sudo modprobe thunderbolt-net`人手載入，然後再試過。

## 第2步：Hyprland入面嘅虛擬芒

喺`~/.config/hypr/monitors.lua`度，為虛擬芒加一行，我叫佢做`imac`：

```lua
hl.monitor({ output = "imac", mode = "3840x2160@60", position = "auto", scale = 2 })
```

語法同個檔案入面已經有嘅例子一樣（[Omarchy手冊，顯示器](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}）。只要`imac`呢個芒未存在，呢行就乜都唔會做。

然後整個虛擬芒出嚟：

```bash
hyprctl output create headless imac
```

iMac塊面板係4096 × 2304，咁點解用3840 × 2160？

- **3840 × 2160**係標準4K。縮放係`2`嘅時候，桌面係1920 × 1080點，啲字依然清晰。iMac會將畫面放大大約7%嚟填滿塊面板：啲字比原生解像度略為冇咁利。
- **4096 × 2304**啱晒塊面板，但係呢個尺寸超出咗HEVC嘅一般限制（5.x級別：每格最多8,912,896像素，而呢度係9,437,184）。睇你用咩晶片，壓縮或者播放可能會失敗（[HEVC級別](https://en.wikipedia.org/wiki/High_Efficiency_Video_Coding_tiers_and_levels){target="_blank" rel="noopener"}）。想試就試，記得Moonlight都要用同一個解像度。
- **如果畫面窒**，就改做`mode = "1920x1080@60"`同`scale = 1`。咁會輕啲，不過冇咁清。

## 第3步：MacBook上面嘅Sunshine

Omarchy有現成指令（[Omarchy手冊，打機](https://github.com/omacom/omarchy/blob/v4.0.4/manual/26-gaming.md){target="_blank" rel="noopener"}）：

```bash
omarchy install service sunshine
```

根據[佢個script](https://github.com/omacom/omarchy/blob/v4.0.4/bin/omarchy-install-service-sunshine){target="_blank" rel="noopener"}，呢條指令會：

- 裝Sunshine，你每次登入都會自動啟動佢；
- 喺防火牆度為私人網絡開放Moonlight啲埠，包括`10.0.0.0/8`。所以我哋條線都計埋。冇呢步嘅話，Omarchy嘅防火牆會擋晒所有入站流量；
- 加一個**Sunshine Admin**應用程式，即係Sunshine嘅設定頁面，地址係`https://localhost:47990`。

打開**Sunshine Admin**，開個登入帳戶。如果你用瀏覽器開，佢會警告你張憑證唔受信任：呢個係正常嘅，Sunshine張證係自己簽嘅。

跟住，喺`~/.config/sunshine/sunshine.conf`度，話畀Sunshine知要擷取邊個芒：

```ini
capture = wlr
output_name = imac
```

- `capture = wlr`用wlr-screencopy協定擷取個芒（[Sunshine設定](https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html){target="_blank" rel="noopener"}）。[sunshine-hyprland-virtual-display](https://github.com/jhonsnake/sunshine-hyprland-virtual-display){target="_blank" rel="noopener"}呢個項目就係用呢個方法配合Hyprland。
- `output_name`填嘅係個芒嘅名。Sunshine嘅文件甚至建議用名，好過用編號，因為穩定啲。
- 聲音預設去iMac。如果你想喺MacBook度聽，就加`stream_audio = disabled`。

最後，重新啟動Sunshine，等佢讀返呢啲設定：

```bash
systemctl --user restart sunshine
```

⚠️ **虛擬芒一定要喺Sunshine啟動之前就存在。** 根據sunshine-hyprland-virtual-display項目，Sunshine淨係喺啟動嗰陣先讀`output_name`。如果`imac`呢個芒仲未有，iMac就會顯示MacBook個芒，或者黑晒。

## 第4步：iMac上面嘅Moonlight

1. 裝Moonlight，去[moonlight-stream.org](https://moonlight-stream.org/){target="_blank" rel="noopener"}下載，或者用Homebrew：

   ```bash
   brew install --cask moonlight
   ```

2. 打開Moonlight。撳**加號 +**，加入主機`10.0.0.1`。
3. 會出個PIN碼。喺MacBook度，將佢打入Sunshine Admin嘅**PIN**分頁。
4. 喺Moonlight嘅設定度，揀：
   - 解像度：**4K**（3840 × 2160），同虛擬芒一樣。如果你喺第2步揀咗第個解像度，呢度都用返同一個；
   - 每秒格數：60；
   - 影片編解碼器：HEVC；
   - 位元率：靠近滑桿嘅最高位。Thunderbolt 3線最高去到40 Gb/s（[蘋果技術規格](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}），遠遠多過Moonlight傳送嘅數據。
5. 啟動**Desktop**。

## 第5步：用呢個芒

`imac`呢個芒用落就似一部外置顯示器。將MacBook嘅滑鼠移過去，或者將一個工作區送過去：

```bash
hyprctl dispatch moveworkspacetomonitor 5 imac
```

將`5`換成你想搬嗰個工作區嘅編號。

**下次**，MacBook重新開機之後，虛擬芒就冇咗，但係Sunshine會自己啟動。整返個芒出嚟，然後重新啟動Sunshine：

```bash
hyprctl output create headless imac
systemctl --user restart sunshine
```

**用完之後**，刪咗個虛擬芒佢。如果唔係，啲視窗可能會喺嗰度打開，而你見唔到：

```bash
hyprctl output remove imac
```

## 如果唔work

- **Moonlight搵唔到MacBook**：首先睇吓`ping 10.0.0.2`有冇回應。然後行`sudo ufw status`：Sunshine啲規則有`omarchy-sunshine`標記。如果你係用第種方法裝Sunshine，就人手開放條線：`sudo ufw allow in on thunderbolt0`。
- **iMac顯示MacBook個芒或者黑晒**：Sunshine早過虛擬芒啟動。睇吓`hyprctl monitors`入面有冇`imac`，然後行`systemctl --user restart sunshine`。
- **畫面矇**：Moonlight嘅解像度同虛擬芒唔夾。兩邊用返同一個。
- **4096 × 2304乜都唔顯示**：兩邊都用返3840 × 2160。

## Sunshine加Moonlight，定係OpenDisplay？

我已經[喺呢部行Omarchy嘅MacBook度試過OpenDisplay](/zh-hk/20261030-opendisplay-vieil-imac-ecran-mac-linux)，佢係用得嘅：iMac真係顯示到延伸桌面。但係喺Linux度，OpenDisplay淨係靠處理器壓縮畫面。喺我部MacBook度，佢啲log顯示，壓縮一格大約要24毫秒，由擷取到傳送要60到100毫秒。每秒60格嘅話，每16.7毫秒就要一格新畫面，處理器跟唔上呢個速度。

Sunshine就可以改用圖像晶片嚟壓縮，喺Intel同AMD晶片上面透過VA-API做（[Sunshine README](https://github.com/LizardByte/Sunshine){target="_blank" rel="noopener"}）。要行4K，Sunshine建議至少要Intel HD Graphics 510。2017年嘅MacBook Pro用第7代Intel晶片（Kaby Lake），比嗰隻新。想知佢壓唔壓縮到HEVC，就行`vainfo`（套件`libva-utils`），搵一行`VAProfileHEVCMain`，後面跟住`VAEntrypointEncSlice`。

兩個方法做緊同一樣嘢：擷取一個虛擬芒，壓縮成影片，喺iMac度顯示。分別如下：

| | OpenDisplay | Sunshine同Moonlight |
| --- | --- | --- |
| 安裝 | 兩個應用程式；喺Linux度，傳送端係測試版，要自己編譯 | 一條Omarchy指令，再加網絡同虛擬芒 |
| Linux上面嘅影片壓縮 | 淨係靠處理器，用H.264 | 靠圖像晶片（VA-API），驅動程式支援嘅話用HEVC |
| iMac有冇聲 | 冇 | 有 |
| iMac嘅鍵盤同滑鼠 | 控制唔到電腦 | 控制到電腦 |
| 原本用途 | 一個額外嘅芒 | 遙距打機，喺度改做芒用 |

如果OpenDisplay已經夠你用，就繼續用佢。如果MacBook嘅處理器好吃力，或者你想用埋iMac嘅聲音同鍵盤，就試吓Sunshine同Moonlight。

**資料來源：**

- [Use your iMac as a display (Target Display Mode)](https://support.apple.com/en-us/105126){target="_blank" rel="noopener"}，Apple Support
- [iMac (Retina 4K, 21.5-inch, 2017) - Technical Specifications](https://support.apple.com/en-us/112026){target="_blank" rel="noopener"}，Apple Support
- [iMac Intel 21.5-Inch Retina 4K Display (2017) Teardown](https://www.ifixit.com/Guide/iMac+Intel+21.5-Inch+Retina+4K+Display+%282017%29+Teardown/92170){target="_blank" rel="noopener"}，iFixit：面板型號
- [Thunderbolt, "Networking over Thunderbolt cable" section](https://docs.kernel.org/admin-guide/thunderbolt.html){target="_blank" rel="noopener"}，Linux核心文件
- Omarchy 4.0.4手冊：[網絡](https://github.com/omacom/omarchy/blob/v4.0.4/manual/35-networking.md){target="_blank" rel="noopener"}、[顯示器](https://github.com/omacom/omarchy/blob/v4.0.4/manual/33-monitors.md){target="_blank" rel="noopener"}同[打機](https://github.com/omacom/omarchy/blob/v4.0.4/manual/26-gaming.md){target="_blank" rel="noopener"}
- [omarchy-install-service-sunshine script](https://github.com/omacom/omarchy/blob/v4.0.4/bin/omarchy-install-service-sunshine){target="_blank" rel="noopener"}，Omarchy 4.0.4
- [Sunshine設定](https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2configuration.html){target="_blank" rel="noopener"}：`capture`、`output_name`、`stream_audio`、鍵盤同滑鼠
- [Sunshine README](https://github.com/LizardByte/Sunshine){target="_blank" rel="noopener"}：用圖像晶片壓縮（VA-API）
- [sunshine-hyprland-virtual-display](https://github.com/jhonsnake/sunshine-hyprland-virtual-display){target="_blank" rel="noopener"}：Sunshine配合Hyprland虛擬芒
- [Using hyprctl](https://wiki.hypr.land/0.49.0/Configuring/Using-hyprctl/){target="_blank" rel="noopener"}，Hyprland wiki：`hyprctl output create`
- [HEVC tiers and levels](https://en.wikipedia.org/wiki/High_Efficiency_Video_Coding_tiers_and_levels){target="_blank" rel="noopener"}，維基百科
- [Moonlight](https://moonlight-stream.org/){target="_blank" rel="noopener"}，官方網站

---
*[Jean-Luc Houédanou](https://houedanou.com)*
