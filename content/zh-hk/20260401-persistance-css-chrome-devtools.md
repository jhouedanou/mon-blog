---
title: "Chrome DevTools：重新整理之後保留CSS改動"
createdAt: "2026-04-01"
image: "/images/articles/dev/01.webp"
description: "一重新整理，你改嘅CSS就冇晒？用Chrome DevTools嘅Local Overrides同Workspaces，重新整理之後都keep得返CSS改動。一步一步教你設定。"
updatedAt: "2026-10-08T12:00:00Z"
searchIntent: "點樣用Local Overrides同Workspaces令Chrome DevTools入面嘅CSS改動可以長期保留。"
tags: ["教學", "開發"]
---

預設情況下，你喺Chrome DevTools改嘅所有嘢，下次重新整理就會消失。有兩個功能可以喺重新整理之後保留CSS改動：**Local Overrides**，佢會儲起網站檔案嘅本機副本，每次載入嗰陣再注入返去；同埋**Workspaces**，佢會直接寫入你項目嘅檔案。

**事前準備**：一個更新到最新版嘅Google Chrome，另外第二階段仲需要一個喺本機行緊嘅項目（例如喺`http://localhost:3000`）。

## 第一階段：用Local Overrides喺重新整理之後保留CSS改動

想保留你「現場」改嘅嘢，呢個方法最簡單，重新整理個頁面都唔怕。

### 第1步：準備環境

首先，畀DevTools一個本機資料夾，用嚟放你要改嘅檔案。

操作：打開檢查器（F12），去**Sources**分頁，跟住搵**Overrides**子分頁。而家呢個分頁係空嘅。喺桌面準備一個空資料夾（呢度叫做`devtools_overrides`）。

![Chrome DevTools開咗喺Sources > Overrides分頁，仲係空嘅，桌面有個devtools_overrides資料夾](/images/articles/dev/01.webp)

### 第2步：啟用Overrides同通過安全提示

Chrome要你明確畀權限，先可以寫入你個硬碟。

操作：撳 **+ Select folder for overrides**掣。揀第1步整嘅`devtools_overrides`資料夾。Chrome頂部會彈出一條黃色嘅列：撳**Allow**。

![DevTools入面嘅Select folder for overrides掣，同埋要求存取資料夾嘅黃色列，有Allow同Deny兩個掣](/images/articles/dev/02.webp)

### 第3步：確認重新整理之後仲喺度

畀咗權限之後，你啲CSS改動會自動儲存喺本機。

操作：例如喺**Elements**分頁改`body { background-color: lightblue; }`呢條規則。個頁面變咗淺藍色。留意DevTools導覽列入面粒細細粒嘅紫色點：佢表示Chrome用緊一份生效中嘅本機副本。

![喺Elements分頁改咗body規則之後，頁面變咗淺藍色，仲有表示override生效中嘅紫色點](/images/articles/dev/03.webp)

重新整理個頁面（F5）：背景仲係淺藍色，因為Chrome注入咗你本機嗰個檔案，冇用遙距嗰個。

有個限制要知：如果條CSS規則係嚟自HTML檔案入面嘅`<style>`標籤，DevTools唔會儲存你喺Styles面板做嘅改動（[Chrome文件](https://developer.chrome.com/docs/devtools/overrides)）。咁嘅話，就喺**Sources**分頁改HTML。

## 第二階段：Workspaces，將DevTools同VS Code夾埋一齊用（進階）

Workspaces畀你喺Chrome入面即時直接改你嘅本機項目。不過用現代框架（Vue、Nuxt）嘅話，就需要進階啲嘅工作流程（Vite、Webpack）。呢個網誌就係咁，佢[由WordPress搬咗去Nuxt](/zh-hk/20241005-on-fait-un-peu-le-menage)，變成[一個冇資料庫嘅純檔案網誌](/zh-hk/20241021-pendaison-de-cremaillere)。

### 第1步：連接項目資料夾

Local Overrides係換走一個檔案，而Workspaces就係將網絡檔案嘅資料夾（localhost:3000）同你本機檔案嘅資料夾（`my-project`）合併埋一齊。

操作：喺Chrome打開你嘅本機項目（例如`http://localhost:3000`）。喺DevTools → **Sources**入面，去**Workspace**分頁（舊版Chrome叫做**Filesystem**，截圖入面就係咁）。撳**Add folder manually**，揀你嘅`my-project`項目資料夾，跟住允許存取。Chrome會自動將網絡檔案對應（關聯）到本機檔案。`style.css`檔案上面粒細細粒嘅綠色點，表示對應成功。

![DevTools嘅Filesystem分頁將my-project資料夾對應到localhost:3000網站，style.css有粒綠色點](/images/articles/dev/04.webp)

### 第2步：唔會整壞嘢嘅工作流程，Chrome ↔ VS Code

而家你可以用「即時編輯」模式做嘢，唔使離開瀏覽器，同時由你話事，邊啲嘢先寫入你個項目。

操作：個項目喺Chrome行緊（左邊），同時喺VS Code打開咗（右邊）。喺Chrome嘅**Sources**分頁，改`style.css`檔案入面`h1`嘅顏色。改動即刻喺頁面見到，DevTools入面嘅星號表示個檔案仲未儲存。

![Chrome同VS Code並排：喺已對應嘅style.css檔案入面，h1嘅顏色變咗珊瑚色](/images/articles/dev/05.webp)

只要你冇喺Chrome DevTools撳`CTRL+S`（儲存），就冇嘢會寫入硬碟，所以你點試都唔會整壞嘢。你一儲存，DevTools就會寫入原始檔案，VS Code就會顯示新版本（[Chrome文件](https://developer.chrome.com/docs/devtools/workspaces)）。

---

## 技術備註同限制

- **Source Maps**：喺現代工作流程（Nuxt、Vite）入面，保唔保留到改動好多時要睇有冇Source Maps。確認你嘅打包工具會產生`.map`檔案，咁原始碼同實際執行嘅程式碼先對得返。
- **HMR / CSS-in-JS**：有啲轉換（CSS-in-JS、動態計算嘅樣式）未必對應得乾淨。測試保唔保留到改動嗰陣，盡量用普通嘅CSS/SCSS。

## 結論

快速除錯用Local Overrides，正式開發用Workspaces。DevTools仲可以模擬其他螢幕尺寸，例如用嚟[喺iPhone Duo上面測試網站](/zh-hk/20260911-site-responsive-iphone-duo)。

*2026年10月8日更新：喺新版Chrome入面，**Filesystem**分頁改咗叫**Workspace**，連接資料夾要用**Add folder manually**。如果你嘅開發伺服器提供`.well-known/appspecific/com.chrome.devtools.json`檔案，Chrome亦可以自動連接個資料夾（[Chrome關於Workspaces嘅文件](https://developer.chrome.com/docs/devtools/workspaces)）。第二階段而家亦講清楚咗，撳`Ctrl+S`先會將改動寫入硬碟；第一階段就指出，喺HTML入面宣告嘅樣式，由Styles面板改係唔會儲存嘅。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，Ctrl+S官方代理 · #CtrlSLeRetour*
