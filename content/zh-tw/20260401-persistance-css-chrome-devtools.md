---
title: "Chrome DevTools：重新整理後保留CSS修改"
createdAt: "2026-04-01"
image: "/images/articles/dev/01.webp"
description: "一重新整理，你改的CSS就沒了？用Chrome DevTools的Local Overrides和Workspaces，重新整理後也能保留CSS修改。一步一步的設定教程。"
updatedAt: "2026-10-08T12:00:00Z"
searchIntent: "如何用Local Overrides和Workspaces讓Chrome DevTools裡的CSS修改持久保留。"
tags: ["教學", "開發"]
---

預設情況下，你在Chrome DevTools裡改的所有東西，下次重新整理就會消失。有兩個功能可以在重新整理後保留CSS修改：**Local Overrides**，它儲存網站檔案的本地副本，每次載入時再注入回去；還有**Workspaces**，它直接寫入你專案的檔案。

**前提條件**：一個更新到最新版的Google Chrome，另外第二階段還需要一個在本地執行的專案（例如在`http://localhost:3000`上）。

## 第一階段：用Local Overrides在重新整理後保留CSS修改

要保留你「現場」做的修改，這個方法最簡單，重新整理頁面也不怕。

### 第1步：準備環境

首先，給DevTools一個本地資料夾，用來存放你要修改的檔案。

操作：開啟檢查器（F12），進入**Sources**標籤頁，然後找到**Overrides**子標籤頁。目前這個標籤頁是空的。在桌面上準備一個空資料夾（這裡命名為`devtools_overrides`）。

![Chrome DevTools開啟在Sources > Overrides標籤頁，內容還是空的，桌面上有一個devtools_overrides資料夾](/images/articles/dev/01.webp)

### 第2步：啟用Overrides並通過安全提示

Chrome需要你明確授權，才能寫入你的硬碟。

操作：點選 **+ Select folder for overrides**按鈕。選擇第1步建立的`devtools_overrides`資料夾。Chrome頂部會出現一條黃色的提示欄：點選**Allow**。

![DevTools裡的Select folder for overrides按鈕，以及請求訪問資料夾的黃色提示欄，帶有Allow和Deny按鈕](/images/articles/dev/02.webp)

### 第3步：確認重新整理後修改還在

授權之後，你的CSS修改會自動儲存到本地。

操作：例如，在**Elements**標籤頁裡修改`body { background-color: lightblue; }`規則。頁面變成淺藍色。注意DevTools導航欄裡的小紫點：它說明Chrome正在使用一份啟用中的本地副本。

![在Elements標籤頁編輯body規則後，頁面變成淺藍色，並有表示override已啟用的紫點](/images/articles/dev/03.webp)

重新整理頁面（F5）：背景仍然是淺藍色，因為Chrome注入了你的本地檔案，沒有用遠端的那份。

有一個限制要知道：如果CSS規則來自HTML檔案裡的`<style>`標籤，DevTools不會儲存在Styles面板裡做的修改（[Chrome文件](https://developer.chrome.com/docs/devtools/overrides)）。這種情況下，請在**Sources**標籤頁裡編輯HTML。

## 第二階段：Workspaces，把DevTools和VS Code結合起來（進階）

Workspaces讓你在Chrome裡實時地直接編輯本地專案。不過用現代框架（Vue、Nuxt）的話，就需要更進階的工作流（Vite、Webpack）。這個部落格就是這種情況，它[從WordPress搬到了Nuxt](/zh-cn/20241005-on-fait-un-peu-le-menage)，變成了[一個沒有資料庫的純檔案部落格](/zh-cn/20241021-pendaison-de-cremaillere)。

### 第1步：連線專案資料夾

Local Overrides是替換一個檔案，而Workspaces是把網路檔案的資料夾（localhost:3000）和你本地檔案的資料夾（`my-project`）合併起來。

操作：在Chrome裡開啟你的本地專案（例如`http://localhost:3000`）。在DevTools → **Sources**裡，進入**Workspace**標籤頁（在舊版Chrome裡叫**Filesystem**，截圖裡就是這樣）。點選**Add folder manually**，選擇你的`my-project`專案資料夾，然後允許訪問。Chrome會自動把網路檔案對映（關聯）到本地檔案。`style.css`檔案上的小綠點說明對映成功。

![DevTools的Filesystem標籤頁把my-project資料夾對映到localhost:3000網站，style.css上有一個綠點](/images/articles/dev/04.webp)

### 第2步：不破壞檔案的工作流，Chrome ↔ VS Code

現在你可以用「即時編輯」模式工作，不用離開瀏覽器，同時由你控制哪些內容寫入專案。

操作：專案在Chrome裡執行（左邊），同時在VS Code裡開啟（右邊）。在Chrome的**Sources**標籤頁裡，修改`style.css`檔案中`h1`的顏色。修改立刻應用到頁面上，DevTools裡的星號表示檔案還沒有儲存。

![Chrome和VS Code並排：在已對映的style.css檔案裡，h1的顏色變成了珊瑚色](/images/articles/dev/05.webp)

只要你沒有在Chrome DevTools裡按`CTRL+S`（儲存），就不會有任何內容寫入硬碟，所以你的實驗不會弄壞東西。你一儲存，DevTools就會寫入原始檔，VS Code會顯示新版本（[Chrome文件](https://developer.chrome.com/docs/devtools/workspaces)）。

---

## 技術說明和限制

- **Source Maps**：在現代工作流（Nuxt、Vite）裡，能不能保留修改往往取決於有沒有Source Maps。確認你的打包工具會生成`.map`檔案，這樣原始碼和實際執行的程式碼之間才能保持對應。
- **HMR / CSS-in-JS**：有些轉換（CSS-in-JS、動態計算的樣式）可能對映得不乾淨。測試修改能否保留時，儘量用普通的CSS/SCSS。

## 結論

快速除錯用Local Overrides，正式開發用Workspaces。DevTools還可以模擬其他螢幕尺寸，例如用來[在iPhone Duo上測試網站](/zh-cn/20260911-site-responsive-iphone-duo)。

*2026年10月8日更新：在新版Chrome裡，**Filesystem**標籤頁改叫**Workspace**，連線資料夾要用**Add folder manually**。如果你的開發伺服器提供`.well-known/appspecific/com.chrome.devtools.json`檔案，Chrome也可以自動連線資料夾（[Chrome關於Workspaces的文件](https://developer.chrome.com/docs/devtools/workspaces)）。第二階段現在也說清楚了，只有按`Ctrl+S`才會把修改寫入硬碟；第一階段則指出，在HTML裡宣告的樣式，從Styles面板修改是不會儲存的。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，Ctrl+S官方經銷商 · #CtrlSLeRetour*
