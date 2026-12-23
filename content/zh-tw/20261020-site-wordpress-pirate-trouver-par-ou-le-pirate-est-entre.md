---
title: "WordPress網站被黑：他們是怎麼進來的？"
createdAt: "2026-10-20T09:00:00Z"
image: "/images/articles/pexels-pixabay-276452.webp"
description: "WordPress網站被黑了？清理之前，先從伺服器日誌裡找出入口：被猜中的管理員密碼、透過wp-admin上傳的外掛。附全部命令。"
updatedAt: "2026-11-08"
searchIntent: "我的WordPress網站被黑了：首先該做什麼，又怎麼從伺服器日誌裡查出攻擊者是怎麼進來的（管理員密碼、外掛、FTP）？"
tags: ["教學", "wordpress", "資安", "開發"]
---

WordPress網站被黑以後，在清理任何東西之前，先把伺服器日誌複製下來。然後找入口：一連串`POST /wp-login.php`後面跟著一次成功登入，說明密碼被猜中了；緊接著出現`upload-plugin`，說明攻擊者從後台裝了他自己的外掛。只要你還不知道他們是怎麼進來的，他們就會走同一條路回來，哪怕你恢復了一份乾淨的備份。

我在一個必須救回來的網站上，發現的正是這種情況。下面是方法，命令都附上了。

## WordPress網站被黑，首先該做什麼

第一反應是全部刪掉，恢復備份，但這恰恰是抹掉證據、把門敞著的最好辦法。按順序來：

1. **複製日誌**，馬上就做。訪問日誌會輪轉，根據主機商不同，幾天前的檔案會被壓縮，然後刪除。沒有日誌，就沒有什麼可調查的。
2. **把被黑的網站存檔**（檔案和資料庫），帶著感染原樣儲存。它留著攻擊的痕跡。
3. **修改每個管理員的密碼**，並讓所有開啟的會話失效。
4. **找到入口**，這篇文章剩下的部分講的就是這個。
5. 做完這些，才清理或者恢復，然後把門關上。

在敲任何`wp`命令之前，有一點要小心。[WP-CLI](https://wp-cli.org/){target="_blank" rel="noopener"}會載入WordPress，也就是說它也會載入外掛，包括攻擊者的外掛。它的程式碼可能會執行，或者把它的管理員帳號從結果裡藏起來。在被黑的網站上，執行WP-CLI一定要不載入外掛和主題。最簡單的辦法是為整個會話設定一次：

```bash
wp() { command wp --path=/var/www/mysite --skip-plugins --skip-themes "$@"; }
```

然後，第1步到第3步，透過SSH執行：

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

`wp config shuffle-salts`會更換`wp-config.php`裡的金鑰，讓所有登入cookie失效，包括攻擊者的。`--prompt=user_pass`會詢問新密碼，不會把它留在你的shell歷史裡。每個管理員帳號都重複一遍。

## 去哪裡找伺服器日誌

WordPress不記錄登入嘗試。它只在資料庫裡保留開啟的會話，帶有日期、IP地址和瀏覽器（下面會細講）。其餘的證據都在網頁伺服器的訪問日誌裡，它記錄每一個請求：IP地址、日期、請求的頁面、響應碼。

| 伺服器或面板 | 訪問日誌的常見位置 |
|---|---|
| Nginx | `/var/log/nginx/access.log` |
| Apache（Debian、Ubuntu） | `/var/log/apache2/access.log` |
| Apache（AlmaLinux、Rocky） | `/var/log/httpd/access_log` |
| cPanel | `/usr/local/apache/domlogs/<domain>`和`<domain>-ssl_log`；沒有root許可權時，`~/access-logs/`和`~/logs/` |
| CyberPanel（OpenLiteSpeed） | `/home/<domain>/logs/<domain>.access_log` |

在沒有SSH的共享主機上，控制面板通常可以下載原始日誌。把能拿到的全都拿下來，包括`.gz`檔案，放到`~/investigation/logs/`裡。下面的命令裡，`zgrep`讀壓縮檔案跟讀普通檔案一樣，不管檔案叫什麼名字。

一行日誌長這樣（常見的「combined」格式）：

```
203.0.113.45 - - [12/Aug/2026:03:14:07 +0000] "POST /wp-login.php HTTP/1.1" 200 4521 "-" "Mozilla/5.0"
```

依次是：IP、日期、請求，然後是**響應碼**（這裡是`200`）。我們要找的就是這個響應碼。

## 線索1：被猜中的管理員密碼

密碼錯誤時，`wp-login.php`會返回`200`，重新顯示錶單和一條錯誤資訊。密碼正確時，它返回`302`，也就是重定向到`/wp-admin/`。所以暴力破解會留下非常容易辨認的特徵，幾百個返回`200`的`POST`請求，然後是一個`302`。

統計每個IP地址的嘗試次數：

```bash
zgrep -h 'POST /wp-login.php HTTP' ~/investigation/logs/* \
  | awk '{print $1}' | sort | uniq -c | sort -rn | head -20
```

找出成功的登入：

```bash
zgrep -h 'POST /wp-login.php HTTP' ~/investigation/logs/* | awk '$9 == 302'
```

`wp-login.php HTTP`這個模式會排除「忘記密碼」頁面（`wp-login.php?action=lostpassword`），因為它們也返回`302`。如果網站用了雙因素認證，正確的密碼會先返回`200`（要求輸入驗證碼的頁面），這時就要靠下一條線索和會話記錄。

別隻看`wp-login.php`。機器人也會走`xmlrpc.php`，這是舊的遠端發布介面。它也接受使用者名稱和密碼，但總是返回`200`，不管嘗試成不成功。`POST /xmlrpc.php`的數量不正常，就是一個警告訊號，哪怕看不到任何`302`：

```bash
zgrep -h 'POST /xmlrpc.php' ~/investigation/logs/* \
  | awk '{print $1}' | sort | uniq -c | sort -rn | head
```

攻擊者知道使用者名稱，是因為WordPress自己把它交了出去：`/?author=1`會重定向到`/author/<name>/`，那往往就是使用者名稱本身，而`/wp-json/wp/v2/users`（或`?rest_route=/wp/v2/users`）會列出發表過文章的作者。在那一連串嘗試之前，找找這些請求。

最後，看看WordPress為每個管理員保留的會話：登入時間、IP和瀏覽器。

```bash
wp user session list <username> --fields=login_time,ip,ua
```

**怎麼讀結果：**

- **同一個IP多次失敗，然後成功一次**：密碼被猜中了。它太短，或者太常見。
- **`xmlrpc.php`上一連串請求，然後`wp-login.php`上只有一個`302`**：同樣的情況。密碼是透過`xmlrpc.php`找到的，然後用在登入頁上，所以登入頁沒有失敗記錄。
- **一次成功的登入，哪裡都沒有失敗記錄，來自陌生的IP**：攻擊者本來就有密碼，可能是在別處重複使用的密碼、釣魚郵件，或者編輯電腦上的間諜軟體。這就是[假冒Zoho續費郵件](/zh-cn/20260831-faux-mail-renouvellement-zoho-358-dollars)的套路，攻擊者直接向你要密碼，根本不用猜。

## 線索2：透過wp-admin上傳的惡意外掛

一旦成了管理員，攻擊者就不需要漏洞了，因為WordPress給了他一個按鈕，**外掛 > 安裝新外掛 > 上傳外掛**。他傳一個ZIP檔案，WordPress裝上它，攻擊者的程式碼就在伺服器上執行了。這次上傳會經過一個特定的地址，而隨後的啟用會暴露外掛資料夾的名字：

```bash
zgrep -h -E 'update\.php\?action=upload-(plugin|theme)' ~/investigation/logs/*
zgrep -h 'plugins.php?action=activate' ~/investigation/logs/*
```

一行`POST /wp-admin/update.php?action=upload-plugin`，如果團隊裡沒有人做過，那就是攻擊的第二步。還要找找內建的檔案編輯器，攻擊者會用它把程式碼塞進已有的外掛或主題裡。儲存會經過`admin-ajax.php`，在日誌裡不顯眼，但開啟編輯器會留下痕跡：

```bash
zgrep -h -E 'plugin-editor\.php|theme-editor\.php' ~/investigation/logs/*
```

然後找到那些檔案本身。攻擊者可以偽造檔案的修改日期，但偽造不了它的狀態變更時間（`ctime`）。把`wp-content`裡的PHP檔案從新到舊列出來：

```bash
cd /var/www/mysite
find wp-content -name '*.php' -printf '%C+ %p\n' | sort -r | head -30
find wp-content/uploads -name '*.php'
```

第二條命令應該什麼都不返回，因為媒體資料夾沒有理由存放PHP。要小心，`chmod`、`chown`或者恢復備份也會更新`ctime`，所以要在動這些檔案之前做這個搜尋。

在日誌裡，對外掛的某個PHP檔案的請求，會顯示它是什麼時候、從哪裡被使用的：

```bash
zgrep -h '/wp-content/plugins/PLUGIN-NAME/' ~/investigation/logs/*
```

別相信名字。惡意外掛常常取一個讓人放心的名字，跟某個有名的快取、安全或者SEO外掛很像。一個沒有人裝過的外掛就是可疑的，哪怕它的名字叫「security」。

## 還原時間線

現在你手裡有一兩個IP地址了。把它們做過的一切按順序提取出來：

```bash
cd ~/investigation/logs
zgrep -h '^203\.0\.113\.45 ' $(ls -tr) > ~/investigation/timeline.txt
```

`ls -tr`會把檔案從舊到新排序，這樣你就能從上往下讀事件。`^`和結尾的空格可以避免抓到另一個開頭相同的IP。如果是密碼被猜中、接著上傳外掛，時間線是這樣的：查使用者名稱、嘗試密碼、登入、上傳外掛，然後是對它的PHP檔案的呼叫。記下每一步的時間，因為它能告訴你哪份備份早於攻擊。

有兩個陷阱。攻擊者經常在不同步驟之間換IP地址，如果線索斷了，就按行為來搜，比如同一個瀏覽器（`User-Agent`），或者對惡意外掛的請求。另外，如果網站在Cloudflare或者別的代理後面，第一列可能是代理的IP，不是攻擊者的，除非伺服器配置成記錄真實地址。

也要檢查資料庫。有管理員許可權的攻擊者，經常會再建一個管理員帳號，好在第一個密碼被改掉以後還能進來：

```bash
wp user list --role=administrator --fields=ID,user_login,user_email,user_registered
```

如果有個帳號是在攻擊當天建立的，郵箱地址誰都不認識，先記下來，再刪掉它。

## 如果日誌裡兩樣都沒有

如果沒有可疑的`302`，也沒有上傳，那攻擊者就是從別的地方進來的。下面是最常見的特徵：

| 入口 | 去哪裡看 | 找什麼 |
|---|---|---|
| 外掛漏洞 | 訪問日誌 | 對`admin-ajax.php`或某個外掛檔案的`POST`請求，之前沒有登入 |
| 被盜的FTP或SSH許可權 | `/var/log/secure`（AlmaLinux），`/var/log/auth.log`或`journalctl -u ssh`（Debian、Ubuntu），面板的FTP日誌 | 來自陌生IP的成功登入 |
| 主機帳號被攻破 | 面板的登入歷史 | 不是你開啟的會話 |
| 被感染的鄰居網站 | 同一帳號下的其他網站 | 同一個惡意檔案，時間更早，在別的地方 |
| PHP本身的漏洞，比如2026年10月的PHP2Shell | 已安裝的PHP-FPM或mod_php版本 | 沒有打補丁的版本：看[怎麼給PHP打補丁防PHP2Shell](/zh-cn/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge) |

對第一條線索，WP-CLI可以把WordPress核心和官方目錄裡的外掛跟原版對比。任何被修改或新增的檔案都會顯示出來：

```bash
wp core verify-checksums
wp plugin verify-checksums --all
```

如果WP-CLI找不到某個外掛的校驗和，說明它不在官方目錄裡。如果是付費外掛或者定製外掛，就跟開發商的全新副本手動對比。如果誰都不知道它從哪兒來的，那你可能已經找到元兇了。

## 把門關上

找到入口，卻讓它繼續敞著，那就白找了。針對密碼被猜中和透過wp-admin上傳外掛的情況，最低限度要做到：

- **每個管理員帳號都用又長又唯一的密碼**，再加上雙因素認證。
- **減少管理員。** 編輯發文章不需要管理員角色。
- **不再從後台安裝外掛**，在`wp-config.php`里加上這一行，它會停用檔案編輯器、上傳，以及外掛和主題的安裝與更新。

```php
define( 'DISALLOW_FILE_MODS', true );
```

代價是自動更新也會停掉，包括安全更新。以後更新就要透過SSH（`wp core update`、`wp plugin update --all`）或者你的部署流程來做。只有真的有人會去做，才選這個辦法。

- **限制登入嘗試次數**，如果沒有東西在用`xmlrpc.php`（手機應用、Jetpack），就把它封掉。

這些設定要有用，前提是你先確認沒有東西殘留：一個被遺忘的外掛、第二個管理員帳號，或者一個會重新生成後門的指令碼。這會是以後一篇文章的主題。

## 我從中記住的

在那個網站上，沒有未知的漏洞，也沒有天才駭客。管理員密碼被猜中了，剩下的事WordPress代勞了，因為它讓任何管理員點三下就能在伺服器上安裝程式碼。一切都在日誌裡，只要你在全部清空之前去讀它們。

這些機器人並不針對哪個人。它們在每個網站上試同樣的地址，包括已經不用WordPress的網站。這個部落格[兩年前](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)就離開了它，機器人還在找它的`wp-login.php`，這也是[我的部落格老是撞上Cloudflare Workers CPU上限的原因](/zh-cn/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)。所以沒有哪個網站小到不會被黑。

*2026年11月8日更新：入口的表格現在多了一行，PHP本身的漏洞，比如2026年10月21日修復的PHP2Shell（[PHP專案公告](https://www.php.net/archive/2026.php){target="_blank" rel="noopener"}）。*

---

*照片：[Pixabay](https://www.pexels.com/photo/276452/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，日誌讀者，最好是在大掃除之前*
