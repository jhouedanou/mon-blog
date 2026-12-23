---
title: "PHP漏洞和nginx2root：給你的Ubuntu伺服器打補丁"
createdAt: "2026-11-20T18:00:00Z"
image: "/images/articles/pexels-brett-sayles-2881229.webp"
description: "PHP會話的兩個嚴重漏洞，nginx裡的nginx2root：給執行Ubuntu 22.04或更新版本的伺服器打補丁，要透過SSH貼上的命令都在這裡。"
searchIntent: "怎麼透過SSH在Ubuntu伺服器上修復PHP會話漏洞（CVE-2026-115560、CVE-2026-126714）和nginx2root（CVE-2026-123007）？"
tags: ["教學", "資安", "php", "nginx", "linux"]
---

7月我寫過，[開發者真正的工作就是撞牆](/zh-cn/20260707-je-suis-encore-vivant)。我現在還是這麼想，不過這牆是越來越多了。

一個月前，我花了一個晚上給[PHP2Shell](/zh-cn/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)打補丁。我以為能清靜到聖誕節，結果只撐了三十天。幸好我有信仰，還有喀麥隆的網路喜劇人（Takam、Les Baos、Eric le Retour、Neil Cruz……），讓這些孤獨的時刻好過一點。這期間，我在2017款iMac上裝了Omarchy，之前已經裝過[同一年的MacBook Pro](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)。

這個星期，PHP又有兩個新的嚴重漏洞，nginx有一個，還有一個Linux核心要保持更新。你需要把nginx升到1.31.9（或者安裝Ubuntu修補過的軟體包），把PHP升到8.2.36、8.3.37、8.4.28或8.5.13，關閉`session.upload_progress`，然後重啟伺服器。一共三段命令，透過SSH貼上進去，每台伺服器十分鐘。

**長話短說：**

- **PHP**：會話裡有兩個漏洞，評分9.2分（滿分10分），2026年11月19日在PHP 8.5.13、8.4.28、8.3.37和8.2.36中修復。
- **nginx**：HTTP/2裡的一個記憶體破壞漏洞，是nginx2root攻擊鏈的第一環，11月18日在nginx 1.31.9和1.30.7中修復。
- **目前沒有已知的攻擊**，兩邊都沒有。現在正是打補丁的好時候。
- **本文的命令**適用於Ubuntu 22.04或更新版本。

## 這次壞的是什麼

### PHP的兩個漏洞

兩個都影響會話，也就是用來記住訪客已經登入的機制。兩個的評分都是9.2分（滿分10分），在某些條件下，攻擊者可以在伺服器上執行程式碼。

- **[CVE-2026-115560](https://github.com/php/php-src/security/advisories/GHSA-658j-r8rw-q6mx){target="_blank" rel="noopener"}**：PHP可以用三種格式寫入會話。如果會話用一種格式寫入、用另一種格式讀回，攻擊者就能往裡面塞進精心構造的資料。入口是`session.upload_progress`，也就是跟蹤檔案上傳進度的選項。有問題的程式碼可以追溯到2012年釋出的PHP 5.4。
- **[CVE-2026-126714](https://github.com/php/php-src/security/advisories/GHSA-fm2m-fjf5-v3cp){target="_blank" rel="noopener"}**：如果會話檔案的寫入在不湊巧的時刻被打斷，檔案裡就混著兩個會話的內容，而PHP讀回來時會當它是有效的。這段程式碼可以追溯到2001年釋出的PHP 4.1。

這些漏洞比PHP2Shell更難利用。[PHP專案](https://www.php.net/archive/2026.php#2026-11-18-1){target="_blank" rel="noopener"}說，這次釋出中的嚴重漏洞需要特定或不常見的配置，而且應用裡還得有攻擊者能夠重用的程式碼。目前沒有人報告攻擊。

「兩個漏洞」也是一種客氣的數法，因為根據[PHP更新日誌](https://www.php.net/ChangeLog-8.php){target="_blank" rel="noopener"}，11月19日的版本一共修復了18個漏洞。我給你看的是最嚴重的兩個，其餘十六個跟著同一次更新一起來，所以你不用去認識它們。

### nginx2root攻擊鏈裡的nginx漏洞

**CVE-2026-123007**是nginx的HTTP/2模組裡的一個記憶體破壞漏洞。[nginx](https://nginx.org/en/security_advisories.html){target="_blank" rel="noopener"}把它評為「major」，從1.9.5到1.31.8的所有版本都受影響。1.9.5版是2015年的，所以受影響的是十一年的nginx。前提是啟用了HTTP/2，這在HTTPS網站上很常見。

[Xint](https://xint.io/blog/nginx2root-remote-code-execution){target="_blank" rel="noopener"}的研究人員把五個nginx漏洞串在一起，這個也在內，起名叫nginx2root。為了變成root，也就是機器的管理員，他們的攻擊鏈最後用到了Linux核心裡的一個漏洞，所以本文才有第三段命令。

這裡同樣沒有已知的攻擊。根據[StepSecurity](https://www.stepsecurity.io/blog/cve-2026-123007-nginx-http2-rce){target="_blank" rel="noopener"}的說法，要發動攻擊，得在不到一小時內向一台負載很低的伺服器傳送大約119 GiB的資料。隨便來個機器人可做不到。

而且跟PHP一樣，「一個漏洞」是簡化的說法，因為nginx 1.31.9修復了十個。

| 軟體 | 主要漏洞 | 已修復版本 | 日期 |
|---|---|---|---|
| PHP | CVE-2026-115560和CVE-2026-126714（會話） | 8.5.13, 8.4.28, 8.3.37, 8.2.36 | 2026年11月19日 |
| nginx | CVE-2026-123007（HTTP/2，nginx2root） | 1.31.9（主線版），1.30.7（穩定版） | 2026年11月18日 |

根據[Netcraft 2026年9月的調查](https://www.netcraft.com/blog/september-2026-web-server-survey){target="_blank" rel="noopener"}，面向網際網路的電腦有44%在執行nginx，所以受影響的人很多。

## 開始之前

這三段命令適用於**Ubuntu 22.04或更新版本**。先檢查一下：

```bash
lsb_release -ds
```

然後切換到root，並重新整理軟體包列表：

```bash
sudo -i
```

```bash
apt-get update
```

最後，查一下你的nginx是從哪裡來的。答案決定你是執行第1段，還是跳過它。這條命令來自[Laravel Forge的操作步驟](https://laravel.com/forge/docs/knowledge-base/nginx-to-root){target="_blank" rel="noopener"}：

```bash
dpkg-query -W -f='${Version}  ${Maintainer}\n' nginx
```

| 這一行包含 | 你的nginx來自 | 該怎麼做 |
|---|---|---|
| `sury.org` | Ondřej Surý的倉庫 | 第1段 |
| `nginx-packaging@f5.com` | nginx.org官方倉庫 | 第1段（它只會做更新） |
| `Ubuntu` | Ubuntu的軟體包 | 跳過第1段 |

如果你管理好幾台伺服器，PHP2Shell那篇文章裡[在整批伺服器上執行同一條命令](/zh-cn/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)的方法，這裡也能用。

## 第1段：更新nginx

這一段適用於nginx來自Ondřej Surý的倉庫（`ondrej/nginx`）或nginx.org官方倉庫的伺服器。如果你的nginx來自Ubuntu的軟體包，就跳過它：第3段會更新它，因為Ubuntu已經發布了修復（[USN-9159-1](https://ubuntu.com/security/notices/USN-9159-1){target="_blank" rel="noopener"}和[USN-9182-1](https://ubuntu.com/security/notices/USN-9182-1){target="_blank" rel="noopener"}）。

### 在DigitalOcean還是別處，有什麼不同

我找過專門針對DigitalOcean的操作步驟，沒有找到任何相關文件。關鍵在於nginx是誰裝的，跟哪家主機商無關。有三種情況：

- **2026年4月底以前由Laravel Forge建立的伺服器**，在DigitalOcean或任何別的地方都一樣：nginx來自Ondřej Surý的倉庫。你得移除這個源，因為這個倉庫已經被刪掉，永遠不會提供修復後的版本。注意，只移除源就行，不需要解除安裝nginx軟體包，[Forge的操作步驟](https://laravel.com/forge/docs/knowledge-base/nginx-to-root){target="_blank" rel="noopener"}也沒有這樣要求。另外，平時用的命令`add-apt-repository --remove`會失敗，因為倉庫已經不存在了，所以第1段是手動刪除那個檔案。較新的Forge伺服器已經在用nginx.org了。
- **沒有用Forge配置的DigitalOcean Droplet**：nginx來自Ubuntu的軟體包，DigitalOcean通過[自己的映象](https://docs.digitalocean.com/products/droplets/details/mirrors/){target="_blank" rel="noopener"}提供。`apt-get update`的時候看到`mirrors.digitalocean.com`而不是`archive.ubuntu.com`，別驚訝。跳過第1段。
- **別處，沒有用Forge**：nginx通常來自Ubuntu的軟體包。跳過第1段。

拿不準的時候，上一節的`dpkg-query`命令會給你答案。

```bash
cp -a /etc/nginx /root/nginx-backup-$(date +%F)
rm -f /etc/apt/sources.list.d/ondrej-ubuntu-nginx-*
grep -rqs "nginx.org/packages" /etc/apt/sources.list /etc/apt/sources.list.d/ || {
  curl -fsSL https://nginx.org/keys/nginx_signing.key | gpg --dearmor > /usr/share/keyrings/nginx-archive-keyring.gpg
  echo "deb [signed-by=/usr/share/keyrings/nginx-archive-keyring.gpg] https://nginx.org/packages/mainline/ubuntu $(lsb_release -cs) nginx" > /etc/apt/sources.list.d/nginx.list
}
printf "Package: *\nPin: origin nginx.org\nPin: release o=nginx\nPin-Priority: 900\n" > /etc/apt/preferences.d/99nginx
apt-get update
apt-get install -y --only-upgrade -o Dpkg::Options::=--force-confold nginx
grep -qs "server_name  *localhost" /etc/nginx/conf.d/default.conf && mv /etc/nginx/conf.d/default.conf /etc/nginx/conf.d/default.conf.disabled
nginx -t && systemctl restart nginx
nginx -v; systemctl is-active nginx
```

應該看到：`test is successful`、`nginx/1.31.9`、`active`。

找個訪問量小的時段執行這一段：換倉庫會替換nginx軟體包，如果配置測試失敗，在你修好之前，你的網站都打不開。

這一段依次做了這些事：

1. **它備份**`/etc/nginx`，存到`/root`。如果有東西壞了，之前的配置就在那裡。
2. **它移除`ondrej/nginx`這個源。** 這個倉庫已經不存在了。Ondřej Surý在1月宣佈[他將不再提供nginx](https://codeberg.org/oerdnj/deb.sury.org/issues/67){target="_blank" rel="noopener"}，因為他在裡面再也找不到「快樂或滿足」，4月他就把這件事了結了。這才叫轉行轉得正是時候。
3. **它新增nginx官方倉庫**的主線分支，連同簽名金鑰，並讓它優先於Ubuntu的軟體包。這是[nginx文件](https://nginx.org/en/linux_packages.html){target="_blank" rel="noopener"}裡描述的方法。
4. **它更新nginx**，同時保留你的配置檔案（`--force-confold`）。
5. **它停用示例網站**，也就是官方軟體包裝上的那個（`default.conf`，裡面是`server_name localhost`），免得它搶在你的某個網站前面應答。
6. **它測試配置，然後重啟nginx。** 是完整重啟，因為重新載入會讓舊程式繼續留在記憶體裡。

**如果`nginx -t`失敗**，並且指向某一行`load_module`，這很正常：舊倉庫附帶的模組（brotli、geoip、image-filter、xslt）在官方軟體包裡不存在。開啟它指出的檔案，用`#`把那一行註釋掉（或者刪除`/etc/nginx/modules-enabled/`裡失效的連結），然後再執行一次`nginx -t && systemctl restart nginx`。如果你的配置用到了brotli，把`brotli`指令也註釋掉。

## 第2段：更新PHP

```bash
apt-get install -y --only-upgrade -o Dpkg::Options::=--force-confold $(dpkg -l | awk '/^ii/ && $2 ~ /^php8\.[0-9]/ {print $2}')
sed -i 's/^;\?\s*session.upload_progress.enabled.*/session.upload_progress.enabled = Off/' /etc/php/*/fpm/php.ini
for s in $(systemctl list-units --type=service --no-legend 'php*-fpm*' | awk '{print $1}'); do systemctl restart $s; done
for v in /usr/bin/php8.*; do $v -v | head -1; done
grep -H "upload_progress.enabled" /etc/php/*/fpm/php.ini
```

應該看到：8.2.36、8.3.37、8.4.28或8.5.13，而且處處都是`= Off`。

這一段做了這些事：

1. **它更新所有已安裝的PHP 8軟體包**，不管什麼版本，也不會裝新的。
2. **它關閉`session.upload_progress`**，改的是每個PHP-FPM的`php.ini`。第一個漏洞走的就是這個選項，而關閉它也是針對第二個漏洞的推薦防護。PHP的修復已經預設關閉了它，但如果你的伺服器上已經有明確的設定，還是以那個設定為準，所以不如自己寫上。
3. **它重啟每個PHP-FPM**，然後顯示版本和這項設定。

兩點說明。

**8.x.y這些版本號是`ondrej/php`倉庫的版本號**，這個倉庫對Ubuntu 22.04和24.04仍在維護。如果你的PHP來自Ubuntu的軟體包，版本號幾乎不會變（例如Ubuntu 24.04上的`8.3.6-0ubuntu0.24.04.14`）：Ubuntu只修復，不改版本號。截至今天，[Ubuntu已經修復了CVE-2026-126714](https://ubuntu.com/security/CVE-2026-126714){target="_blank" rel="noopener"}，但[還沒有修復CVE-2026-115560](https://ubuntu.com/security/CVE-2026-115560){target="_blank" rel="noopener"}。這種情況下，保護你的就是`sed`那一行。不要跳過它。

**檢查一下有沒有哪個網站在自己的配置裡又把這個選項打開了**：

```bash
grep -rn "upload_progress.enabled" /etc/php/*/fpm/pool.d/ /etc/php/*/fpm/conf.d/
find /home /var/www -name .user.ini -exec grep -Hn upload_progress {} + 2>/dev/null
```

沒有輸出：什麼都不用做。否則，在它指出的檔案裡把值設為`Off`，然後重啟PHP-FPM。這一段只改PHP-FPM：如果用的是Apache和mod_php，就在`/etc/php/*/apache2/php.ini`裡做同樣的修改，然後重啟Apache。唯一會有損失的，是那些用PHP來顯示檔案上傳進度條的網站。大多數網站在瀏覽器裡處理，不會察覺任何區別。

## 第3段：更新Ubuntu和核心

```bash
uname -r
apt-get upgrade -y --with-new-pkgs -o Dpkg::Options::=--force-confold
[ -f /var/run/reboot-required ] && echo "REDEMARRAGE NECESSAIRE"
```

如果出現「Newer kernel available」介面，按回車確認。

然後，找個訪問量小的時段（停機1到2分鐘）：

```bash
reboot
```

重新登入以後：

```bash
uname -r; nginx -v; systemctl is-active nginx
systemctl list-units --type=service 'php*-fpm*' --no-legend
```

應該看到：更新的核心、1.31.9版的nginx、`active`和`running`。如果你跳過了第1段，nginx會保持它平時的Ubuntu版本號，因為Ubuntu打補丁不改版本號。再執行一次開頭的`dpkg-query`命令：打過補丁的軟體包，在Ubuntu 24.04上是`1.24.0-2ubuntu7.21`，在Ubuntu 22.04上是`1.18.0-6ubuntu14.24`。如果版本號更舊，說明軟體包還沒有到：過一陣子再執行一次第3段。

核心之所以重要，是因為nginx2root攻擊鏈最後是靠一個Linux核心漏洞變成root的。根據Xint的說法，他們的文章發表時，這個核心漏洞還沒有修復。今天的重啟會裝上所有已經發布的修復。等那個修復出來，你還得再執行一次這一段。

對伺服器來說，「訪問量小的時段」就是夜裡。

## 大家問我的問題

### 這些漏洞已經有人在利用了嗎？

沒有，截至2026年11月20日，據我所知沒有。無論是PHP專案的公告、nginx，還是研究人員，都沒有報告任何真實攻擊。上個月的PHP2Shell，修復還沒出來就已經有人在利用了。這一次，你有一點點領先時間，拿它來打補丁吧。

### 我還在用PHP 8.1或更舊的版本，該怎麼辦？

PHP專案不再為這些分支釋出新版本。Ubuntu仍然會修復Ubuntu 22.04上自帶的PHP 8.1，但真正的解決辦法是換到受支援的版本。在此之前，關閉`session.upload_progress`：第2段的`sed`那一行在所有版本上都有效。

### 不更新nginx，能防住nginx2root嗎？

能防一部分。停用HTTP/2（`http2 off;`，如果nginx早於1.25.1，就把`http2`從`listen`那幾行裡去掉）可以切斷通往主要漏洞的路，但擋不住同一版本裡修復的另外九個，而且你的網站會變慢。它能幫你撐過一個晚上，但算不上解決辦法。

### 真的必須重啟伺服器嗎？

必須，因為只要舊核心還在執行，新核心就一點用都沒有。算上一到兩分鐘的停機時間，選在你的訪客睡覺的時候。

## 我就說到這裡

這些漏洞從2001年和2012年起就在PHP裡，從2015年起就在nginx裡，這份工作越來越像是在某個星期五發現，你十年前裝的東西從一開始就是壞的。如果烤麵包、做木工或者養山羊對你有吸引力，現在就走吧，趁你的伺服器還是最新的。

我呢，我留下，因為總得有人來貼上這三段命令。還有，如果你有哪個網站已經來過不速之客，我在這裡解釋了[怎麼找出駭客是從哪裡進來的](/zh-cn/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)。

我就說到這裡……下一個漏洞見，就說一個月後吧。

---

*照片：[Brett Sayles](https://www.pexels.com/photo/2881229/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，在下一個漏洞之前，還是開發者*
