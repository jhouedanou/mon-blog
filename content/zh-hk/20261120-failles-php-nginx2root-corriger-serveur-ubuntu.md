---
title: "PHP漏洞同nginx2root：幫你部Ubuntu伺服器打補丁"
createdAt: "2026-11-20T18:00:00Z"
image: "/images/articles/pexels-brett-sayles-2881229.webp"
description: "PHP session嘅兩個嚴重漏洞，nginx入面嘅nginx2root：幫行緊Ubuntu 22.04或以上嘅伺服器打補丁，要經SSH貼上去嘅指令都喺晒度。"
searchIntent: "點樣經SSH喺Ubuntu伺服器修正PHP session漏洞（CVE-2026-115560、CVE-2026-126714）同nginx2root（CVE-2026-123007）？"
tags: ["教學", "保安", "php", "nginx", "linux"]
---

7月我寫過，[開發者真正嘅工作就係撼牆](/zh-hk/20260707-je-suis-encore-vivant)。我而家仲係咁諗，不過啲牆開始多得滯喇。

一個月前，我用咗成晚幫[PHP2Shell](/zh-hk/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)打補丁。我以為可以清靜到聖誕，結果捱咗三十日。好彩我有信仰，仲有喀麥隆嘅網上喜劇人（Takam、Les Baos、Eric le Retour、Neil Cruz……），令呢啲孤單嘅時刻易捱啲。呢段時間，我喺2017年嘅iMac裝咗Omarchy，之前已經裝咗[同年嘅MacBook Pro](/zh-hk/20261013-retournement-de-veste-omarchy-macbook-pro-2017)。

呢個星期，PHP又有兩個新嘅嚴重漏洞，nginx有一個，仲有個Linux內核要保持更新。你要將nginx升到1.31.9（或者裝Ubuntu修正過嘅套件），將PHP升到8.2.36、8.3.37、8.4.28或者8.5.13，閂咗`session.upload_progress`，跟住重新開機。總共三段指令，經SSH貼上去，每部伺服器十分鐘。

**長話短說：**

- **PHP**：session入面有兩個漏洞，評分9.2分（滿分10分），2026年11月19號喺PHP 8.5.13、8.4.28、8.3.37同8.2.36修正咗。
- **nginx**：HTTP/2入面一個記憶體損毀漏洞，係nginx2root攻擊鏈嘅第一環，11月18號喺nginx 1.31.9同1.30.7修正咗。
- **暫時冇已知嘅攻擊**，兩邊都冇。而家正正係打補丁嘅好時機。
- **呢篇文嘅指令**適用於Ubuntu 22.04或以上。

## 今次壞咗啲咩

### PHP嘅兩個漏洞

兩個都影響session，即係用嚟記住訪客已經登入咗嘅機制。兩個嘅評分都係9.2分（滿分10分），喺某啲條件下，攻擊者可以喺伺服器執行代碼。

- **[CVE-2026-115560](https://github.com/php/php-src/security/advisories/GHSA-658j-r8rw-q6mx){target="_blank" rel="noopener"}**：PHP可以用三種格式寫入session。如果一個session用一種格式寫入，又用另一種格式讀返出嚟，攻擊者就可以塞啲特登砌出嚟嘅數據入去。入口係`session.upload_progress`，即係追蹤檔案上載進度嘅選項。出事嘅代碼要數返去2012年出嘅PHP 5.4。
- **[CVE-2026-126714](https://github.com/php/php-src/security/advisories/GHSA-fm2m-fjf5-v3cp){target="_blank" rel="noopener"}**：如果session檔案寫到一半，喺唔啱嘅時刻畀嘢打斷，個檔案就會撈埋兩個session嘅內容，而PHP讀返嗰陣會當佢係有效。呢段代碼要數返去2001年出嘅PHP 4.1。

呢啲漏洞比PHP2Shell難利用。[PHP項目](https://www.php.net/archive/2026.php#2026-11-18-1){target="_blank" rel="noopener"}話，今次版本嘅嚴重漏洞需要特定或者唔常見嘅設定，而且個應用程式入面仲要有攻擊者可以重用嘅代碼。暫時冇人報告有攻擊。

「兩個漏洞」其實都係一種客氣嘅數法，因為根據[PHP更新日誌](https://www.php.net/ChangeLog-8.php){target="_blank" rel="noopener"}，11月19號嘅版本總共修正咗18個漏洞。我畀你睇嘅係最嚴重嗰兩個，其餘十六個跟同一次更新一齊嚟，所以你唔使識佢哋。

### nginx2root攻擊鏈入面嘅nginx漏洞

**CVE-2026-123007**係nginx嘅HTTP/2模組入面一個記憶體損毀漏洞。[nginx](https://nginx.org/en/security_advisories.html){target="_blank" rel="noopener"}將佢評為「major」，由1.9.5到1.31.8嘅所有版本都受影響。1.9.5版係2015年嘅，所以受影響嘅係十一年嘅nginx。前提係開咗HTTP/2，呢樣喺HTTPS網站好常見。

[Xint](https://xint.io/blog/nginx2root-remote-code-execution){target="_blank" rel="noopener"}嘅研究人員將五個nginx漏洞串埋一齊，呢個都計埋，改名叫nginx2root。為咗變成root，即係部機嘅管理員，佢哋嘅攻擊鏈最後用到Linux內核入面嘅一個漏洞，所以呢篇文先有第三段指令。

呢度一樣冇已知嘅攻擊。根據[StepSecurity](https://www.stepsecurity.io/blog/cve-2026-123007-nginx-http2-rce){target="_blank" rel="noopener"}嘅講法，要發動攻擊，就要喺一個鐘之內，向一部負載好低嘅伺服器送大約119 GiB數據。隨便嚟個機械人係做唔到嘅。

而且同PHP一樣，「一個漏洞」係簡化嘅講法，因為nginx 1.31.9修正咗十個。

| 軟件 | 主要漏洞 | 已修正版本 | 日期 |
|---|---|---|---|
| PHP | CVE-2026-115560同CVE-2026-126714（session） | 8.5.13, 8.4.28, 8.3.37, 8.2.36 | 2026年11月19日 |
| nginx | CVE-2026-123007（HTTP/2，nginx2root） | 1.31.9（主線版），1.30.7（穩定版） | 2026年11月18日 |

根據[Netcraft 2026年9月嘅調查](https://www.netcraft.com/blog/september-2026-web-server-survey){target="_blank" rel="noopener"}，面向互聯網嘅電腦有44%行緊nginx，所以受影響嘅人好多。

## 開始之前

呢三段指令適用於**Ubuntu 22.04或以上**。檢查咗先：

```bash
lsb_release -ds
```

跟住轉做root，再更新套件清單：

```bash
sudo -i
```

```bash
apt-get update
```

最後，查吓你嘅nginx係邊度嚟。個答案決定你係行第1段，定係跳過佢。呢條指令嚟自[Laravel Forge嘅操作步驟](https://laravel.com/forge/docs/knowledge-base/nginx-to-root){target="_blank" rel="noopener"}：

```bash
dpkg-query -W -f='${Version}  ${Maintainer}\n' nginx
```

| 嗰行入面有 | 你嘅nginx嚟自 | 要做啲咩 |
|---|---|---|
| `sury.org` | Ondřej Surý嘅儲存庫 | 第1段 |
| `nginx-packaging@f5.com` | nginx.org官方儲存庫 | 第1段（佢淨係會做更新） |
| `Ubuntu` | Ubuntu嘅套件 | 跳過第1段 |

如果你管理好幾部伺服器，PHP2Shell嗰篇文章[喺成批伺服器行同一條指令](/zh-hk/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)嘅方法，呢度都用得。

## 第1段：更新nginx

呢一段適用於nginx嚟自Ondřej Surý儲存庫（`ondrej/nginx`）或者nginx.org官方儲存庫嘅伺服器。如果你嘅nginx嚟自Ubuntu嘅套件，就跳過佢：第3段會更新佢，因為Ubuntu已經出咗修正（[USN-9159-1](https://ubuntu.com/security/notices/USN-9159-1){target="_blank" rel="noopener"}同[USN-9182-1](https://ubuntu.com/security/notices/USN-9182-1){target="_blank" rel="noopener"}）。

### 喺DigitalOcean定係第度，有咩唔同

我搵過專門畀DigitalOcean用嘅操作步驟，搵唔到任何文件。關鍵係nginx係邊個裝嘅，同邊間寄存商冇關係。有三種情況：

- **2026年4月底之前由Laravel Forge開嘅伺服器**，喺DigitalOcean定係任何第度都一樣：nginx嚟自Ondřej Surý嘅儲存庫。你要移除呢個來源，因為個儲存庫已經刪除咗，永遠都唔會有修正咗嘅版本。小心，淨係移除個來源就得，唔使解除安裝nginx套件，[Forge嘅操作步驟](https://laravel.com/forge/docs/knowledge-base/nginx-to-root){target="_blank" rel="noopener"}都冇咁要求。另外，平時用開嘅指令`add-apt-repository --remove`會失敗，因為個儲存庫已經唔存在，所以第1段係手動刪除個檔案。新啲嘅Forge伺服器已經用緊nginx.org。
- **冇用Forge設定嘅DigitalOcean Droplet**：nginx嚟自Ubuntu嘅套件，DigitalOcean經[自己嘅鏡像](https://docs.digitalocean.com/products/droplets/details/mirrors/){target="_blank" rel="noopener"}提供。行`apt-get update`嗰陣見到`mirrors.digitalocean.com`而唔係`archive.ubuntu.com`，唔使驚訝。跳過第1段。
- **第度，冇用Forge**：nginx通常嚟自Ubuntu嘅套件。跳過第1段。

唔肯定嘅話，上一節嘅`dpkg-query`指令會畀到答案你。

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

應該見到：`test is successful`、`nginx/1.31.9`、`active`。

揀個靜啲嘅時段行呢一段：換儲存庫會換走nginx套件，如果設定測試失敗，喺你整返好之前，你啲網站都會上唔到。

呢一段順次序做咗呢啲嘢：

1. **佢備份**`/etc/nginx`，放去`/root`。如果有嘢壞咗，之前嘅設定就喺嗰度。
2. **佢移除`ondrej/nginx`呢個來源。** 呢個儲存庫已經唔存在。Ondřej Surý喺1月宣佈[佢唔會再提供nginx](https://codeberg.org/oerdnj/deb.sury.org/issues/67){target="_blank" rel="noopener"}，因為佢喺入面再搵唔到「快樂或者滿足」，4月佢就將件事了結咗。呢個人先叫做轉行轉得啱時候。
3. **佢加入nginx官方儲存庫**嘅主線分支，連埋簽署密鑰，再令佢優先過Ubuntu嘅套件。呢個係[nginx文件](https://nginx.org/en/linux_packages.html){target="_blank" rel="noopener"}入面講嘅方法。
4. **佢更新nginx**，同時保留你啲設定檔（`--force-confold`）。
5. **佢停用示範網站**，即係官方套件裝埋落嚟嗰個（`default.conf`，入面係`server_name localhost`），費事佢搶先代你某個網站回應。
6. **佢測試設定，跟住重新啟動nginx。** 係完整重新啟動，因為reload會令舊程式繼續留喺記憶體。

**如果`nginx -t`失敗**，仲指住某一行`load_module`，咁係正常嘅：舊儲存庫跟埋嘅模組（brotli、geoip、image-filter、xslt）喺官方套件入面係冇嘅。打開佢指出嘅檔案，用`#`將嗰行註解咗佢（或者刪除`/etc/nginx/modules-enabled/`入面壞咗嘅連結），跟住再行一次`nginx -t && systemctl restart nginx`。如果你嘅設定用到brotli，就將啲`brotli`指示都註解埋佢。

## 第2段：更新PHP

```bash
apt-get install -y --only-upgrade -o Dpkg::Options::=--force-confold $(dpkg -l | awk '/^ii/ && $2 ~ /^php8\.[0-9]/ {print $2}')
sed -i 's/^;\?\s*session.upload_progress.enabled.*/session.upload_progress.enabled = Off/' /etc/php/*/fpm/php.ini
for s in $(systemctl list-units --type=service --no-legend 'php*-fpm*' | awk '{print $1}'); do systemctl restart $s; done
for v in /usr/bin/php8.*; do $v -v | head -1; done
grep -H "upload_progress.enabled" /etc/php/*/fpm/php.ini
```

應該見到：8.2.36、8.3.37、8.4.28或者8.5.13，同埋周圍都係`= Off`。

呢一段做咗呢啲嘢：

1. **佢更新所有已經裝咗嘅PHP 8套件**，唔理咩版本，亦唔會裝新嘅。
2. **佢閂咗`session.upload_progress`**，改嘅係每個PHP-FPM嘅`php.ini`。第一個漏洞就係行呢個選項，而閂咗佢亦係針對第二個漏洞嘅建議防護。PHP嘅修正已經預設閂咗佢，但如果你部伺服器已經有明確嘅設定，都係會以嗰個為準，所以不如自己寫落去。
3. **佢重新啟動每個PHP-FPM**，跟住顯示版本同呢項設定。

兩點補充。

**8.x.y呢啲版本號係`ondrej/php`儲存庫嘅版本號**，呢個儲存庫對Ubuntu 22.04同24.04仲有維護。如果你嘅PHP嚟自Ubuntu嘅套件，個版本號幾乎唔會變（例如Ubuntu 24.04上面嘅`8.3.6-0ubuntu0.24.04.14`）：Ubuntu會修正，但唔改版本號。到今日為止，[Ubuntu已經修正咗CVE-2026-126714](https://ubuntu.com/security/CVE-2026-126714){target="_blank" rel="noopener"}，但[仲未修正CVE-2026-115560](https://ubuntu.com/security/CVE-2026-115560){target="_blank" rel="noopener"}。咁嘅情況，保護你嘅就係`sed`嗰行。唔好跳過佢。

**檢查吓有冇邊個網站喺自己嘅設定入面又開返呢個選項**：

```bash
grep -rn "upload_progress.enabled" /etc/php/*/fpm/pool.d/ /etc/php/*/fpm/conf.d/
find /home /var/www -name .user.ini -exec grep -Hn upload_progress {} + 2>/dev/null
```

冇輸出：乜都唔使做。有嘅話，就喺佢指出嘅檔案將個值設做`Off`，再重新啟動PHP-FPM。呢一段淨係改PHP-FPM：如果用Apache同mod_php，就喺`/etc/php/*/apache2/php.ini`做同樣嘅改動，跟住重新啟動Apache。唯一有損失嘅，係嗰啲用PHP顯示檔案上載進度條嘅網站。大部分都係喺瀏覽器度處理，唔會覺得有分別。

## 第3段：更新Ubuntu同內核

```bash
uname -r
apt-get upgrade -y --with-new-pkgs -o Dpkg::Options::=--force-confold
[ -f /var/run/reboot-required ] && echo "REDEMARRAGE NECESSAIRE"
```

如果彈出「Newer kernel available」畫面，撳Enter確認。

跟住，揀個靜啲嘅時段（停機1至2分鐘）：

```bash
reboot
```

重新登入之後：

```bash
uname -r; nginx -v; systemctl is-active nginx
systemctl list-units --type=service 'php*-fpm*' --no-legend
```

應該見到：新啲嘅內核、1.31.9版嘅nginx、`active`同`running`。如果你跳過咗第1段，nginx會保留佢平時嘅Ubuntu版本號，因為Ubuntu打補丁唔會改版本號。再行一次開頭嘅`dpkg-query`指令：打咗補丁嘅套件，喺Ubuntu 24.04係`1.24.0-2ubuntu7.21`，喺Ubuntu 22.04係`1.18.0-6ubuntu14.24`。如果版本號舊過呢啲，即係個套件仲未到：遲啲再行多次第3段。

內核重要，係因為nginx2root攻擊鏈最後靠一個Linux內核漏洞變成root。根據Xint嘅講法，佢哋篇文出嗰陣，嗰個內核漏洞仲未有修正。今日重新開機會裝埋所有已經出咗嘅修正。等嗰個修正出咗，你仲要再行多次呢一段。

對伺服器嚟講，「靜啲嘅時段」即係夜晚。

## 大家問我嘅問題

### 呢啲漏洞已經有人利用緊未？

未，到2026年11月20號為止，據我所知未有。無論係PHP項目嘅公告、nginx，定係研究人員，都冇報告任何真實攻擊。上個月嘅PHP2Shell，修正都未出就已經有人利用緊。今次，你有少少時間行先，就攞嚟打補丁啦。

### 我仲用緊PHP 8.1或者更舊嘅版本，點算？

PHP項目唔再為呢啲分支出新版本。Ubuntu仲會修正Ubuntu 22.04上面自己嗰個PHP 8.1，但真正嘅解決方法係轉去有支援嘅版本。喺咁之前，閂咗`session.upload_progress`先：第2段嘅`sed`嗰行喺所有版本都有效。

### 唔更新nginx，防唔防到nginx2root？

防到一部分。停用HTTP/2（`http2 off;`，如果nginx舊過1.25.1，就將`http2`由`listen`嗰幾行攞走）可以切斷去主要漏洞嘅路，但擋唔住同一版本修正嘅另外九個，而且你啲網站會慢咗。佢可以幫你捱過一晚，但算唔上係解決方法。

### 係咪真係一定要重新開機？

係，因為只要舊內核仲行緊，新內核就一啲用都冇。預一至兩分鐘停機時間，揀你啲訪客瞓緊覺嘅時候做。

## 我講到呢度喇

呢啲漏洞由2001年同2012年起就喺PHP入面，由2015年起就喺nginx入面，呢份工越嚟越似係喺某個星期五先發現，你十年前裝嘅嘢由一開始就係壞嘅。如果焗包、做木工或者養山羊吸引到你，而家就走啦，趁你啲伺服器仲係最新。

我就留低喇，因為總要有人嚟貼呢三段指令。仲有，如果你有邊個網站已經嚟過不速之客，我喺呢度解釋咗[點樣搵出黑客由邊度入嚟](/zh-hk/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)。

我講到呢度喇……下個漏洞再見，就當係一個月之後啦。

---

*相片：[Brett Sayles](https://www.pexels.com/photo/2881229/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，下個漏洞嚟之前，都仲係開發者*
