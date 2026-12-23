---
title: "畀人黑完之後：鎖好wp-admin嘅檢查清單"
createdAt: "2026-11-29T09:00:00Z"
image: "/images/articles/pexels-5380664.webp"
description: "網站畀人黑完之後點保護WordPress後台：雙重認證、Duplicator剩低嘅檔案、刪走WP File Manager。連埋指令。"
searchIntent: "網站畀人黑完之後，點樣保護WordPress後台（wp-admin）？清乾淨個網站之後，仲要檢查邊啲門？"
tags: ["教學", "wordpress", "保安", "開發"]
---

10月，我講過點樣[搵出攻擊者係由邊度入到WordPress網站嘅](/zh-hk/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)，仲應承咗會寫續集，因為搵到道門仲未夠，你仲要睇清楚冇第二道。好多時有三道門係開住嘅：冇雙重認證嘅wp-admin、留喺伺服器度嘅Duplicator剩餘檔案，同埋仲裝住嘅WP File Manager外掛。

以下就係檢查清單，連埋指令。

## 檢查清單

1. 為每個管理員開啟雙重認證，同埋check清楚佢哋真係設定咗。
2. 刪走多餘嘅管理員帳戶，再關閉所有session。
3. 刪走Duplicator嘅安裝檔案同封存檔。
4. 解除安裝WP File Manager，或者任何其他檔案管理員。
5. 做得到嘅話，淨係畀你自己嘅IP位址入`wp-login.php`，再封咗`xmlrpc.php`。
6. 熄咗後台嘅檔案編輯器同外掛安裝功能。

同上一篇一樣，喺你肯定個網站乾淨之前，啲`wp`指令行嗰陣都唔載入外掛同佈景主題：

```bash
wp() { command wp --path=/var/www/mysite --skip-plugins --skip-themes "$@"; }
```

## 1. 雙重認證，要嚟真嘅

喺上一篇講嗰個網站，係一個畀人估中嘅密碼開咗道門，而雙重認證就算密碼漏咗出去，都可以令道門繼續閂住。WordPress冇內置呢個功能，要裝外掛。最簡單嘅係[Two Factor](https://wordpress.org/plugins/two-factor/){target="_blank" rel="noopener"}，由WordPress嘅貢獻者開發，[WordPress.org自己啲帳戶都用緊](https://make.wordpress.org/meta/2022/12/22/two-factor-auth-progress-for-wordpress-org/){target="_blank" rel="noopener"}。

```bash
wp plugin install two-factor --activate
```

但係淨係裝個外掛，保護唔到任何人。每個用戶都要喺自己嘅個人檔案度開啟雙重認證（驗證器應用程式、電郵驗證碼或者後備碼），而個外掛[冇設定可以強制人開](https://github.com/WordPress/two-factor/issues/255){target="_blank" rel="noopener"}。所以你要逐個帳戶check，睇吓邊個真係做咗：

```bash
for id in $(wp user list --role=administrator --field=ID); do
  login=$(wp user get "$id" --field=user_login)
  methods=$(wp user meta get "$id" _two_factor_enabled_providers --format=json 2>/dev/null)
  case "$methods" in ''|'""'|'[]'|'null') echo "$login : NO 2FA" ;; *) echo "$login : $methods" ;; esac
done
```

有一個管理員顯示「NO 2FA」，道門就對所有人開住。一係佢今日就設定好，一係佢就冇咗管理員角色。仲要諗埋後備碼，因為有個編輯換咗手機又冇留低啲後備碼嘅話，就再登入唔到㗎喇。

## 2. 少啲管理員，一個session都唔留

呢啲係基本執屋，不過我次次都做。列出啲管理員同佢哋嘅建立日期：

```bash
wp user list --role=administrator --fields=ID,user_login,user_email,user_registered
```

如果有個帳戶係喺攻擊嗰日開嘅，或者冇人認得，就刪咗佢（佢啲內容轉返畀一個真帳戶）。有個編輯攞住管理員角色，淨係「因為咁樣方便啲」，就改返佢做編輯：

```bash
wp user delete <suspect-ID> --reassign=<real-admin-ID>
wp user set-role <username> editor
```

之後改咗`wp-config.php`入面啲密鑰，將所有人登出，連攻擊者都係：

```bash
wp config shuffle-salts
```

## 3. Duplicator剩低嘅檔案

[Duplicator](https://wordpress.org/plugins/duplicator/){target="_blank" rel="noopener"}係用嚟複製或者搬網站嘅。佢會整一個封存檔，入面有齊成個網站，包括資料庫，仲有一個`installer.php`檔案，喺新伺服器度將佢解開。問題係之後嗰步。如果搬完之後冇人撳「Remove Installation Files」，呢啲檔案就會留喺網站嘅根目錄，邊個知個檔案名都入到。而且[刪咗個外掛都唔會刪走佢哋](https://duplicator.com/knowledge-base/do-i-need-to-do-anything-after-step-4-is-completed/){target="_blank" rel="noopener"}。

呢個唔係理論上嘅擔心。舊版Duplicator冇好好清理`installer.php`，結果[唔使登入都執行到程式碼](https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/duplicator/duplicator-130-unauthenticated-remote-code-execution){target="_blank" rel="noopener"}。2022年，另一個漏洞[將完整封存檔嘅地址畀咗匿名訪客](https://nvd.nist.gov/vuln/detail/CVE-2022-2551){target="_blank" rel="noopener"}（喺1.4.7版修復）。2020年2月，Wordfence擋咗[超過60,000次下載`wp-config.php`嘅嘗試](https://www.wordfence.com/blog/2020/02/active-attack-on-recently-patched-duplicator-plugin-vulnerability-affects-over-1-million-sites/){target="_blank" rel="noopener"}，利用嘅係Duplicator嘅一個漏洞，而呢個外掛裝咗喺超過一百萬個網站度。有咗`wp-config.php`，攻擊者就有埋資料庫密碼。

喺根目錄同外掛嘅備份資料夾度，搵吓有冇剩低嘅檔案：

```bash
cd /var/www/mysite
find . -maxdepth 3 \( -name 'installer.php' -o -name 'installer-backup.php' \
  -o -name 'installer-bootlog_*' -o -name '*_archive.zip' -o -name '*_archive.daf' \
  -o -name 'dup-installer' \) -print
ls -la wp-content/backups-dup-lite wp-content/backups-dup-pro wp-snapshots 2>/dev/null
```

刪之前，睇吓啲log，check吓有冇人已經嚟搵過：

```bash
zgrep -h -E 'installer(-backup)?\.php|_archive\.(zip|daf)|dup-installer|action=duplicator_download' ~/investigation/logs/*
```

如果有一行係封存檔嘅`200`回應，嚟自一個你唔識嘅IP，即係有人下載咗成個網站嘅完整副本。咁嘅話，資料庫密碼都要改埋（再更新`wp-config.php`），連同資料庫入面或者外掛設定入面嘅所有密碼同API key。

之後就刪，再check清楚`https://yoursite.com/installer.php`真係回傳`404`：

```bash
rm -rf installer.php installer-backup.php installer-bootlog_* *_archive.zip *_archive.daf dup-installer
curl -s -o /dev/null -w '%{http_code}\n' https://yoursite.com/installer.php
```

如果冇計劃搬網站，將Duplicator都解除安裝埋佢。`backups-dup-lite`入面啲封存檔，你想留嘅話，就放喺你部電腦或者外置儲存度，唔好放喺網站嘅資料夾入面。

## 4. WP File Manager，要解除安裝

[WP File Manager](https://wordpress.org/plugins/wp-file-manager/){target="_blank" rel="noopener"}會喺後台加一個檔案瀏覽器。冇FTP嗰陣好方便，但係即係話任何一個管理員帳戶，包括攻擊者嗰個，都可以讀取、修改同上載伺服器上面嘅PHP檔案，完全唔使經過WordPress任何設定。

而且呢個外掛試過做入口，連帳戶都唔使有。2020年9月，Wordfence報告咗一個漏洞，[有人利用緊，而個外掛裝咗喺超過700,000個網站度](https://www.wordfence.com/blog/2020/09/700000-wordpress-users-affected-by-zero-day-vulnerability-in-file-manager-plugin/){target="_blank" rel="noopener"}。有個示範檔案`connector.minimal.php`，令任何人唔使登入都上載到PHP檔案，啲攻擊者就喺外掛嘅`lib/files`資料夾度擺咗後門。呢個就係[CVE-2020-25213](https://nvd.nist.gov/vuln/detail/CVE-2020-25213){target="_blank" rel="noopener"}，喺6.9版修復咗。

如果個網站有裝呢個外掛，首先睇吓佢有冇畀人利用過：

```bash
zgrep -h -E 'wp-file-manager/lib/php/connector|wp-file-manager/lib/files/' ~/investigation/logs/*
find wp-content/plugins/wp-file-manager/lib/files -type f 2>/dev/null
```

之後就解除安裝佢。好少有先要郁一個檔案嘅時候，SFTP或者SSH都做到同一樣嘢，而且用嘅登入帳戶同WordPress完全冇關係。

```bash
wp plugin deactivate wp-file-manager && wp plugin delete wp-file-manager
```

其他檔案管理員，同埋可以喺後台改程式碼嘅外掛，都照樣處理。

## 5. 限制登入頁面

如果啲管理員次次都係用同一批IP位址登入（辦公室、固定IP、VPN），最有效嗰招，就係將`wp-login.php`對其他所有人閂咗佢。冇登入，就冇管理員cookie，wp-admin亦都冇用武之地。用Nginx嘅話，喺網站嘅`server`區塊度寫：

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

唔好用同一個方法閂咗成個`/wp-admin/`資料夾，因為擺喺入面嘅`admin-ajax.php`都要服務訪客（表格、購物車、載入內容）。重新載入之前，用`sudo nginx -t`檢查個設定，再用另一個網絡連線測試，睇吓個頁面係咪真係回傳`403`。

如果你個IP成日變，例如用4G上網，就跳過呢步。咁雙重認證先係真正嗰把鎖，再加個限制登入次數嘅外掛，起碼唔會浸死啲log。

至於`xmlrpc.php`，冇任何服務用緊佢先好封，例如WordPress手機應用程式或者Jetpack就會用到。

## 6. 後台唔再改程式碼

呢樣係上一篇嘅結尾，我將佢擺返入清單，因為喺上一篇講嗰個網站，攻擊者喺後台裝咗佢自己嘅外掛。喺`wp-config.php`度，最少都要寫：

```php
define( 'DISALLOW_FILE_EDIT', true );
```

咁會熄咗外掛同佈景主題嘅檔案編輯器。想再進一步，`DISALLOW_FILE_MODS`仲會禁止喺後台安裝同更新外掛，代價係之後啲更新就要經SSH做。小心，呢啲設定淨係管到WordPress自己嘅工具，管唔到已經裝咗嘅檔案管理員，所以先有第4步。

## 我記住咗啲咩

呢三道門，冇一道需要未知漏洞或者天才黑客。一次搬完冇執手尾嘅遷移，一個裝過一次就唔記得咗嘅外掛，幾個淨係靠密碼保護嘅管理員，剩低嘅就交畀嗰啲掃勻晒所有WordPress網站嘅bot去做。

所以就係咁啦，而家每個交到我手嘅WordPress網站，有冇畀人黑過都好，我都會行一次呢份清單。

---

*相片：[Pexels](https://www.pexels.com/photo/5380664/){target="_blank" rel="noopener"}。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，專刪人哋嘅`installer.php`檔案*
