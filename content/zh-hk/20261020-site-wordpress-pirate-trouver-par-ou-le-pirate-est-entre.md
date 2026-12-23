---
title: "WordPress網站畀人黑咗：佢哋點樣入嚟？"
createdAt: "2026-10-20T09:00:00Z"
image: "/images/articles/pexels-pixabay-276452.webp"
description: "WordPress網站畀人黑咗？清理之前，先由伺服器日誌搵出入口：畀人估中嘅管理員密碼、經wp-admin上載嘅外掛。附埋全部指令。"
updatedAt: "2026-11-08"
searchIntent: "我個WordPress網站畀人黑咗：第一步應該做咩，又點樣由伺服器日誌查出攻擊者點樣入嚟（管理員密碼、外掛、FTP）？"
tags: ["教學", "wordpress", "保安", "開發"]
---

WordPress網站畀人黑咗之後，喺清理任何嘢之前，先將伺服器日誌複製低。跟住搵入口：一連串`POST /wp-login.php`後面跟住一次成功登入，即係密碼畀人估中咗；緊接住出現`upload-plugin`，即係攻擊者由控制台裝咗佢自己嘅外掛。只要你仲未知佢哋點樣入嚟，佢哋就會行返同一條路返嚟，就算你還原咗一份乾淨嘅備份都係。

我喺一個要救返嘅網站上面，發現嘅正正就係咁。以下係方法，指令都附埋。

## WordPress網站畀人黑咗，第一步做咩

第一個反應係刪晒所有嘢，還原備份，但係呢個正正係消滅證據、打開住度門嘅最佳方法。跟次序嚟：

1. **複製日誌**，即刻做。存取日誌會輪替，睇你用邊間寄存商，幾日前嘅檔案會畀佢壓縮，跟住刪除。冇咗日誌，就冇嘢可以查。
2. **將畀人黑咗嘅網站存檔**（檔案同資料庫），連埋感染原封不動咁保存。佢留住咗攻擊嘅痕跡。
3. **改晒每個管理員嘅密碼**，並且令所有開住嘅工作階段失效。
4. **搵出入口**，呢篇文餘下嘅部分就係講呢樣嘢。
5. 做完呢啲，先至清理或者還原，再閂返度門。

喺打任何`wp`指令之前，有一樣嘢要小心。[WP-CLI](https://wp-cli.org/){target="_blank" rel="noopener"}會載入WordPress，即係話佢都會載入外掛，包括攻擊者嗰個。佢啲程式碼可能會運行，或者將佢嘅管理員帳戶喺結果入面收埋。喺畀人黑咗嘅網站，行WP-CLI一定要唔載入外掛同佈景主題。最簡單嘅方法係為成個工作階段設定一次：

```bash
wp() { command wp --path=/var/www/mysite --skip-plugins --skip-themes "$@"; }
```

跟住，第1步到第3步，經SSH做：

```bash
# 1. Copy the logs (adjust the path, see below)
mkdir -p ~/investigation/logs
sudo cp -a /var/log/nginx/. ~/investigation/logs/
sudo chown -R "$USER" ~/investigation

# 2. Archive the site and the database, as they are
tar czf ~/investigation/hacked-site.tar.gz -C /var/www mysite
wp db export ~/investigation/hacked-db.sql

# 3. Invalidate logins and change passwords
wp config shuffle-salts
wp user update <username> --prompt=user_pass
```

`wp config shuffle-salts`會換咗`wp-config.php`入面嘅密鑰，令所有登入cookie失效，包括攻擊者嘅。`--prompt=user_pass`會問你新密碼，唔會將佢留喺你嘅shell歷史入面。每個管理員帳戶都要重複做一次。

## 去邊度搵伺服器日誌

WordPress唔會記錄登入嘗試。佢淨係喺資料庫保留開住嘅工作階段，有日期、IP地址同瀏覽器（下面會再講）。其餘嘅證據都喺網頁伺服器嘅存取日誌入面，佢記錄每一個請求：IP地址、日期、請求嘅頁面、回應碼。

| 伺服器或者面板 | 存取日誌嘅常見位置 |
|---|---|
| Nginx | `/var/log/nginx/access.log` |
| Apache（Debian、Ubuntu） | `/var/log/apache2/access.log` |
| Apache（AlmaLinux、Rocky） | `/var/log/httpd/access_log` |
| cPanel | `/usr/local/apache/domlogs/<domain>`同`<domain>-ssl_log`；冇root權限嘅話，`~/access-logs/`同`~/logs/` |
| CyberPanel（OpenLiteSpeed） | `/home/<domain>/logs/<domain>.access_log` |

喺冇SSH嘅共享寄存，控制面板通常可以下載原始日誌。攞到嘅全部攞晒，包括`.gz`檔案，擺入`~/investigation/logs/`。下面啲指令入面，`zgrep`睇壓縮檔同睇普通檔案一樣，唔理個檔案叫咩名。

一行日誌係咁樣嘅（常見嘅「combined」格式）：

```
203.0.113.45 - - [12/Aug/2026:03:14:07 +0000] "POST /wp-login.php HTTP/1.1" 200 4521 "-" "Mozilla/5.0"
```

順次序係：IP、日期、請求，跟住係**回應碼**（呢度係`200`）。我哋要搵嘅就係呢個碼。

## 線索1：畀人估中嘅管理員密碼

密碼錯嘅時候，`wp-login.php`會回覆`200`，再顯示一次表格同一段錯誤訊息。密碼啱嘅時候，佢會回覆`302`，即係重新導向去`/wp-admin/`。所以暴力破解會留低一個好易認嘅特徵，幾百個回覆`200`嘅`POST`請求，跟住一個`302`。

計吓每個IP地址試咗幾多次：

```bash
zgrep -h 'POST /wp-login.php HTTP' ~/investigation/logs/* \
  | awk '{print $1}' | sort | uniq -c | sort -rn | head -20
```

搵出成功嘅登入：

```bash
zgrep -h 'POST /wp-login.php HTTP' ~/investigation/logs/* | awk '$9 == 302'
```

`wp-login.php HTTP`呢個模式會撇除「忘記密碼」頁面（`wp-login.php?action=lostpassword`），因為佢哋都係回覆`302`。如果網站用咗雙重認證，啱嘅密碼會先回覆`200`（叫你輸入驗證碼嘅頁面），咁就要靠下一條線索同工作階段記錄。

唔好淨係睇`wp-login.php`。機械人都會行`xmlrpc.php`，即係舊嘅遙距發佈介面。佢都接受用戶名同密碼，但係永遠回覆`200`，唔理試得成唔成功。`POST /xmlrpc.php`嘅數量唔正常，就係一個警號，就算見唔到任何`302`：

```bash
zgrep -h 'POST /xmlrpc.php' ~/investigation/logs/* \
  | awk '{print $1}' | sort | uniq -c | sort -rn | head
```

攻擊者知道用戶名，係因為WordPress自己交出嚟：`/?author=1`會重新導向去`/author/<name>/`，嗰個好多時就係用戶名本身，而`/wp-json/wp/v2/users`（或者`?rest_route=/wp/v2/users`）會列出發表過文章嘅作者。喺嗰一連串嘗試之前，搵吓有冇呢啲請求。

最後，睇吓WordPress為每個管理員保留嘅工作階段：登入時間、IP同瀏覽器。

```bash
wp user session list <username> --fields=login_time,ip,ua
```

**點樣解讀結果：**

- **同一個IP失敗好多次，跟住成功一次**：密碼畀人估中咗。佢太短，或者太常見。
- **`xmlrpc.php`上面一連串請求，跟住`wp-login.php`上面得一個`302`**：同樣嘅情況。密碼係經`xmlrpc.php`搵到，然後用喺登入頁，所以登入頁冇失敗記錄。
- **一次成功嘅登入，邊度都冇失敗記錄，由一個唔識嘅IP嚟**：攻擊者一早就有密碼，可能係喺其他地方重複用過嘅密碼、釣魚電郵，或者編輯部電腦上面嘅間諜軟件。呢個就係[假扮Zoho續費電郵](/zh-hk/20260831-faux-mail-renouvellement-zoho-358-dollars)嘅套路，攻擊者直接問你攞密碼，唔使估。

## 線索2：經wp-admin上載嘅惡意外掛

一做咗管理員，攻擊者就唔需要漏洞，因為WordPress畀咗個掣佢，**外掛 > 安裝外掛 > 上傳外掛**。佢send個ZIP檔案，WordPress裝咗佢，攻擊者嘅程式碼就喺伺服器上面運行。呢次上載會經過一個特定嘅網址，而跟住嘅啟用會暴露外掛資料夾嘅名：

```bash
zgrep -h -E 'update\.php\?action=upload-(plugin|theme)' ~/investigation/logs/*
zgrep -h 'plugins.php?action=activate' ~/investigation/logs/*
```

一行`POST /wp-admin/update.php?action=upload-plugin`，如果團隊入面冇人做過，就係攻擊嘅第二步。仲要搵吓內置嘅檔案編輯器，攻擊者會用佢將程式碼塞入現有嘅外掛或者佈景主題。儲存會經`admin-ajax.php`，喺日誌入面唔顯眼，不過打開編輯器就會留低痕跡：

```bash
zgrep -h -E 'plugin-editor\.php|theme-editor\.php' ~/investigation/logs/*
```

跟住搵出啲檔案本身。攻擊者可以偽造檔案嘅修改日期，但係偽造唔到佢嘅狀態變更時間（`ctime`）。將`wp-content`入面嘅PHP檔案由新到舊列出嚟：

```bash
cd /var/www/mysite
find wp-content -name '*.php' -printf '%C+ %p\n' | sort -r | head -30
find wp-content/uploads -name '*.php'
```

第二條指令應該乜都唔會出，因為媒體資料夾冇理由有PHP。小心，`chmod`、`chown`或者還原備份都會更新`ctime`，所以要喺掂啲檔案之前做呢個搜尋。

喺日誌入面，對外掛某個PHP檔案嘅請求，會顯示佢幾時、由邊度畀人用過：

```bash
zgrep -h '/wp-content/plugins/PLUGIN-NAME/' ~/investigation/logs/*
```

唔好信個名。惡意外掛成日改個令人放心嘅名，同某個出名嘅快取、保安或者SEO外掛好似。一個冇人裝過嘅外掛就係可疑，就算佢叫做「security」都係。

## 重組時間線

而家你手上有一兩個IP地址。將佢哋做過嘅所有嘢順次序抽出嚟：

```bash
cd ~/investigation/logs
zgrep -h '^203\.0\.113\.45 ' $(ls -tr) > ~/investigation/timeline.txt
```

`ls -tr`會將檔案由舊到新排序，等你可以由上到下睇啲事件。`^`同尾嗰個空格可以避免捉到另一個開頭一樣嘅IP。如果係密碼畀人估中、跟住上載外掛，條時間線係咁樣：查用戶名、試密碼、登入、上載外掛，然後係對佢嗰個PHP檔案嘅調用。寫低每一步嘅時間，因為佢會話你知邊份備份係早過攻擊。

有兩個陷阱。攻擊者成日喺步驟之間轉IP地址，如果條線索斷咗，就用行為去搵，例如同一個瀏覽器（`User-Agent`），或者對惡意外掛嘅請求。另外，如果網站喺Cloudflare或者另一個代理後面，第一欄可能係代理嘅IP，唔係攻擊者嘅，除非伺服器設定咗記錄真實地址。

資料庫都要檢查。有管理員權限嘅攻擊者，成日會開多個管理員帳戶，等第一個密碼改咗之後仲入得到嚟：

```bash
wp user list --role=administrator --fields=ID,user_login,user_email,user_registered
```

如果有個帳戶喺攻擊嗰日建立，個電郵地址又冇人認得，先寫低佢，然後刪除。

## 如果日誌兩樣都冇

如果冇可疑嘅`302`，又冇上載，咁攻擊者就係由其他地方入嚟。以下係最常見嘅特徵：

| 入口 | 去邊度睇 | 搵啲咩 |
|---|---|---|
| 外掛漏洞 | 存取日誌 | 對`admin-ajax.php`或者某個外掛檔案嘅`POST`請求，之前冇登入 |
| 畀人偷咗嘅FTP或者SSH權限 | `/var/log/secure`（AlmaLinux），`/var/log/auth.log`或者`journalctl -u ssh`（Debian、Ubuntu），面板嘅FTP日誌 | 由唔識嘅IP成功登入 |
| 寄存帳戶畀人攻破 | 面板嘅登入記錄 | 唔係你開嘅工作階段 |
| 受感染嘅隔籬網站 | 同一個帳戶下面嘅其他網站 | 同一個惡意檔案，時間更早，喺其他地方 |
| PHP本身嘅漏洞，例如2026年10月嘅PHP2Shell | 已安裝嘅PHP-FPM或者mod_php版本 | 冇修補嘅版本：睇[點樣幫PHP打補丁防PHP2Shell](/zh-hk/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge) |

對第一條線索，WP-CLI可以將WordPress核心同官方目錄入面嘅外掛同原版比較。任何改過或者加入咗嘅檔案都會顯示出嚟：

```bash
wp core verify-checksums
wp plugin verify-checksums --all
```

如果WP-CLI搵唔到某個外掛嘅校驗碼，即係佢唔喺官方目錄入面。如果係付費或者訂製嘅外掛，就同開發商嘅全新副本人手比較。如果冇人知佢由邊度嚟，你可能已經搵到元兇。

## 閂返度門

搵到入口但係繼續打開佢，就等於白做。針對密碼畀人估中同經wp-admin上載外掛嘅情況，最少要做到：

- **每個管理員帳戶都用又長又獨一無二嘅密碼**，再加雙重認證。
- **減少管理員。** 編輯出文唔需要管理員角色。
- **唔再由控制台安裝外掛**，喺`wp-config.php`加呢一行，佢會停用檔案編輯器、上載，同埋外掛同佈景主題嘅安裝同更新。

```php
define( 'DISALLOW_FILE_MODS', true );
```

代價係自動更新都會停埋，包括保安更新。之後就要經SSH（`wp core update`、`wp plugin update --all`）或者你嘅部署流程嚟更新。真係有人會去做，先好揀呢個方法。

- **限制登入嘗試次數**，如果冇嘢用緊`xmlrpc.php`（手機應用程式、Jetpack），就封咗佢。

呢啲設定要有用，前提係你檢查過冇嘢留低先：一個畀人遺忘嘅外掛、第二個管理員帳戶，或者一個會重新整返個後門出嚟嘅腳本。呢個會係之後一篇文章嘅主題。

## 我記住咗啲咩

喺嗰個網站，冇未知嘅漏洞，亦都冇天才黑客。管理員密碼畀人估中，其餘嘅嘢WordPress幫佢做埋，因為佢畀任何管理員㩒三下就可以喺伺服器安裝程式碼。所有嘢都喺日誌入面，只要你喺清晒所有嘢之前睇咗佢哋。

呢啲機械人唔係針對邊個。佢哋喺每個網站試同樣嘅網址，包括已經唔用WordPress嘅網站。呢個網誌[兩年前](/zh-hk/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)就離開咗佢，啲機械人仲喺度搵佢嘅`wp-login.php`，呢個亦都係[我個網誌成日撞到Cloudflare Workers CPU上限嘅原因](/zh-hk/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)。所以冇一個網站會細到唔會畀人黑。

*2026年11月8號更新：入口嘅表格而家多咗一行，PHP本身嘅漏洞，例如2026年10月21號修復咗嘅PHP2Shell（[PHP項目公告](https://www.php.net/archive/2026.php){target="_blank" rel="noopener"}）。*

---

*相片：[Pixabay](https://www.pexels.com/photo/276452/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，日誌讀者，最好喺大掃除之前*
