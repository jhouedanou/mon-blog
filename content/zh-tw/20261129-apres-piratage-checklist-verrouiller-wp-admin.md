---
title: "被黑之後：鎖好wp-admin的檢查清單"
createdAt: "2026-11-29T09:00:00Z"
image: "/images/articles/pexels-5380664.webp"
description: "網站被黑後怎樣保護WordPress後台：雙重驗證、Duplicator殘留檔案、刪除WP File Manager。附上命令。"
searchIntent: "網站被黑後，怎樣保護WordPress後台（wp-admin）？網站清理乾淨後，還要檢查哪些門？"
tags: ["教學", "wordpress", "資安", "開發"]
---

10月，我講過怎樣[找出攻擊者是從哪裡進入WordPress網站的](/zh-cn/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)，並答應寫個後續，因為找到那扇門還不夠，你還得確認沒有另外一扇。常常有三扇門是開著的：沒有雙重驗證的wp-admin、留在伺服器上的Duplicator殘留檔案，以及還裝著的WP File Manager外掛。

下面是檢查清單，附帶命令。

## 檢查清單

1. 為每個管理員開啟雙重驗證，並確認他們真的設定好了。
2. 刪除多餘的管理員帳戶，並關閉所有會話。
3. 刪除Duplicator的安裝檔案和歸檔。
4. 解除安裝WP File Manager，或者任何其他檔案管理器。
5. 只要做得到，就把`wp-login.php`限制給你自己的IP地址，並封鎖`xmlrpc.php`。
6. 關閉後台的檔案編輯器和外掛安裝功能。

和上一篇一樣，在你確定網站乾淨之前，`wp`命令都在不載入外掛和主題的情況下執行：

```bash
wp() { command wp --path=/var/www/mysite --skip-plugins --skip-themes "$@"; }
```

## 1. 雙重驗證，要來真的

在上一篇講的那個網站上，是一個被猜中的密碼打開了門，而雙重驗證能讓這扇門一直關著，哪怕密碼已經洩露。WordPress沒有自帶這個功能，需要裝外掛。最簡單的是[Two Factor](https://wordpress.org/plugins/two-factor/){target="_blank" rel="noopener"}，由WordPress的貢獻者開發，[WordPress.org自己的帳戶也在用](https://make.wordpress.org/meta/2022/12/22/two-factor-auth-progress-for-wordpress-org/){target="_blank" rel="noopener"}。

```bash
wp plugin install two-factor --activate
```

但光裝外掛，誰也保護不了。每個使用者都得在自己的個人資料裡開啟雙重驗證（身份驗證器應用、郵件驗證碼或備用碼），而且這個外掛[沒有強制開啟的設定](https://github.com/WordPress/two-factor/issues/255){target="_blank" rel="noopener"}。所以你得一個帳戶一個帳戶地檢查，看誰真的開了：

```bash
for id in $(wp user list --role=administrator --field=ID); do
  login=$(wp user get "$id" --field=user_login)
  methods=$(wp user meta get "$id" _two_factor_enabled_providers --format=json 2>/dev/null)
  case "$methods" in ''|'""'|'[]'|'null') echo "$login : NO 2FA" ;; *) echo "$login : $methods" ;; esac
done
```

只要有一個管理員顯示「NO 2FA」，門就對所有人開著。要麼他今天就設定好，要麼他就失去管理員角色。還要想到備用碼，因為一個編輯換了手機，又沒儲存備用碼，就再也登入不了了。

## 2. 少一點管理員，一個會話都不留

這是最基本的整理工作，但我每次都做。列出管理員和他們的建立日期：

```bash
wp user list --role=administrator --fields=ID,user_login,user_email,user_registered
```

如果某個帳戶是在攻擊當天建立的，或者沒人認得，就刪掉（它的內容轉給一個真實帳戶）。如果某個編輯拿著管理員角色，只是「因為這樣省事」，就把他改回編輯：

```bash
wp user delete <suspect-ID> --reassign=<real-admin-ID>
wp user set-role <username> editor
```

然後更換`wp-config.php`裡的金鑰，讓所有人都退出登入，包括攻擊者：

```bash
wp config shuffle-salts
```

## 3. Duplicator的殘留檔案

[Duplicator](https://wordpress.org/plugins/duplicator/){target="_blank" rel="noopener"}用來復制或搬遷網站。它會生成一個歸檔，裡面是整個網站，包括資料庫，還有一個`installer.php`檔案，負責在新伺服器上把它解包。問題出在之後。如果遷移結束時沒人點「Remove Installation Files」，這些檔案就會留在網站根目錄，誰知道檔名誰就能訪問。而且[刪掉外掛並不會刪掉它們](https://duplicator.com/knowledge-base/do-i-need-to-do-anything-after-step-4-is-completed/){target="_blank" rel="noopener"}。

這不是紙上談兵。舊版本的Duplicator沒有好好清理`installer.php`，結果[不用登入就能執行程式碼](https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/duplicator/duplicator-130-unauthenticated-remote-code-execution){target="_blank" rel="noopener"}。2022年，另一個漏洞[把完整歸檔的地址給了匿名訪客](https://nvd.nist.gov/vuln/detail/CVE-2022-2551){target="_blank" rel="noopener"}（在1.4.7版中修復）。2020年2月，Wordfence攔下了[60,000多次下載`wp-config.php`的嘗試](https://www.wordfence.com/blog/2020/02/active-attack-on-recently-patched-duplicator-plugin-vulnerability-affects-over-1-million-sites/){target="_blank" rel="noopener"}，利用的是Duplicator的一個漏洞，而這個外掛裝在一百多萬個網站上。有了`wp-config.php`，攻擊者就有了資料庫密碼。

在網站根目錄和外掛的備份資料夾裡找殘留檔案：

```bash
cd /var/www/mysite
find . -maxdepth 3 \( -name 'installer.php' -o -name 'installer-backup.php' \
  -o -name 'installer-bootlog_*' -o -name '*_archive.zip' -o -name '*_archive.daf' \
  -o -name 'dup-installer' \) -print
ls -la wp-content/backups-dup-lite wp-content/backups-dup-pro wp-snapshots 2>/dev/null
```

刪除之前，先看看日誌，查查有沒有人已經來找過：

```bash
zgrep -h -E 'installer(-backup)?\.php|_archive\.(zip|daf)|dup-installer|action=duplicator_download' ~/investigation/logs/*
```

如果某一行是對歸檔的`200`響應，來自一個你不認識的IP，就說明有人下載了網站的完整副本。這種情況下，資料庫密碼也要改（並更新`wp-config.php`），還有資料庫裡或外掛設定裡的所有密碼和API金鑰。

然後刪除，並確認`https://yoursite.com/installer.php`真的返回`404`：

```bash
rm -rf installer.php installer-backup.php installer-bootlog_* *_archive.zip *_archive.daf dup-installer
curl -s -o /dev/null -w '%{http_code}\n' https://yoursite.com/installer.php
```

如果沒有遷移計劃，就把Duplicator也解除安裝掉。`backups-dup-lite`裡的歸檔，如果你想留著，就放到你的電腦或外部儲存上，不要放在網站的資料夾裡。

## 4. WP File Manager，要解除安裝

[WP File Manager](https://wordpress.org/plugins/wp-file-manager/){target="_blank" rel="noopener"}會給後台加一個檔案瀏覽器。沒有FTP的時候很方便，但這也意味著，任何一個管理員帳戶，包括攻擊者的，都能讀取、修改和上傳伺服器上的PHP檔案，完全不經過WordPress的任何設定。

而且這個外掛曾經就是一個入口，連帳戶都不需要。2020年9月，Wordfence報告了一個漏洞，[正在被利用，而這個外掛裝在700,000多個網站上](https://www.wordfence.com/blog/2020/09/700000-wordpress-users-affected-by-zero-day-vulnerability-in-file-manager-plugin/){target="_blank" rel="noopener"}。一個示例檔案`connector.minimal.php`，讓任何人不用登入就能上傳PHP檔案，攻擊者就在外掛的`lib/files`資料夾裡放了後門。這就是[CVE-2020-25213](https://nvd.nist.gov/vuln/detail/CVE-2020-25213){target="_blank" rel="noopener"}，在6.9版中修復。

如果網站上裝了這個外掛，先看看它有沒有被利用過：

```bash
zgrep -h -E 'wp-file-manager/lib/php/connector|wp-file-manager/lib/files/' ~/investigation/logs/*
find wp-content/plugins/wp-file-manager/lib/files -type f 2>/dev/null
```

然後解除安裝它。偶爾需要動一下檔案的時候，SFTP或SSH也能做同樣的事，而且用的登入帳戶和WordPress完全無關。

```bash
wp plugin deactivate wp-file-manager && wp plugin delete wp-file-manager
```

其他檔案管理器，以及可以在後台修改程式碼的外掛，也照此處理。

## 5. 限制登入頁面

如果管理員總是從同樣的IP地址登入（辦公室、固定IP、VPN），最有效的一招，就是把`wp-login.php`對其他所有人關上。沒有登入，就沒有管理員cookie，wp-admin也就沒用了。用Nginx的話，在網站的`server`塊裡寫：

```nginx
location = /wp-login.php {
    allow 203.0.113.10;   # office IP
    allow 198.51.100.24;  # VPN IP
    deny all;
    # copy here the two lines from your "location ~ \.php$" block
    include snippets/fastcgi-php.conf;
    fastcgi_pass unix:/run/php/php8.3-fpm.sock;
}

location = /xmlrpc.php {
    deny all;
}
```

不要用同樣的方法關掉整個`/wp-admin/`資料夾，因為裡面的`admin-ajax.php`也要為訪客服務（表單、購物車、內容載入）。重新載入之前，用`sudo nginx -t`檢查配置，再從另一個網路連線測試，確認頁面真的返回`403`。

如果你的IP老是變，比如用4G上網，就跳過這一步。這時雙重驗證才是真正的鎖，再加一個限制登入嘗試次數的外掛，至少能讓日誌不被淹沒。

至於`xmlrpc.php`，只有在沒有任何服務用它的時候才封鎖，比如WordPress手機應用或Jetpack就會用到它。

## 6. 後台不再寫程式碼

這是上一篇的結尾，我把它重新放進清單，因為在上一篇講的那個網站上，攻擊者從後台安裝了他自己的外掛。在`wp-config.php`裡，至少要寫上：

```php
define( 'DISALLOW_FILE_EDIT', true );
```

這會關閉外掛和主題的檔案編輯器。想更進一步的話，`DISALLOW_FILE_MODS`還會禁止從後台安裝和更新外掛，代價是以後更新都得透過SSH來做。注意，這些設定只管WordPress自己的工具，管不了已經裝上的檔案管理器，所以才有第4步。

## 我從中記住了什麼

這三扇門，沒有一扇需要未知漏洞或者天才駭客。一次做完卻沒清理的遷移，一個裝過一次就忘了的外掛，幾個只靠密碼保護的管理員，剩下的就交給那些掃遍所有WordPress網站的機器人了。

所以就這樣吧，現在交到我手裡的每個WordPress網站，不管有沒有被黑過，我都會走一遍這份清單。

---

*照片：[Pexels](https://www.pexels.com/photo/5380664/){target="_blank" rel="noopener"}。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，專門刪別人的`installer.php`檔案*
