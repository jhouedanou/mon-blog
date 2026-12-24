---
title: "PHP2Shell補丁：不靠Forge更新PHP"
createdAt: "2026-10-21T21:30:00Z"
image: "/images/articles/pexels-panumas-nikhomkhai-1148820.webp"
description: "PHP2Shell：兩個嚴重的PHP漏洞，已經有人在利用。Forge沒有響應？這裡是在Debian和Ubuntu上透過SSH安裝補丁的命令。"
searchIntent: "怎樣修復PHP2Shell（CVE-2026-109618、CVE-2026-109619），在Debian或Ubuntu伺服器（包括Laravel Forge伺服器）上透過SSH更新PHP-FPM？"
tags: ["教學", "資安", "php", "linux", "開發"]
---

PHP有兩個漏洞，外號叫PHP2Shell，攻擊者只要發一個請求，不用密碼，就能控制一台網頁伺服器。補丁在10月21日星期三發布，包含在PHP 8.5.12、8.4.27、8.3.36和8.2.35裡，而漏洞已經有人在利用了。在Laravel Forge伺服器上，自動更新不會動PHP，所以你得自己更新。既然Forge今晚沒有響應，下面就是透過SSH來做的方法，還有我在自己伺服器上跑的那條命令。

## PHP2Shell是什麼

兩個漏洞，評分都是9.2分，滿分10分（CVSS 4.0）：

- **CVE-2026-109618**：當PHP在不巧的時刻耗盡記憶體，它可能留下一個只初始化了一半的請求，然後把它當成有效的請求來清理。
- **CVE-2026-109619**：一個請求的資料在釋放之後仍然殘留，同一個行程處理的下一個請求又用到了它。

攻擊者傳送一個精心構造的請求，就能在伺服器上執行自己的程式碼，而且是在你的應用啟動之前，不需要帳號，也不需要有漏洞的外掛。根據[Help Net Security](https://www.helpnetsecurity.com/2026/10/21/php2shell-php-vulnerabilities-patched-cve-2026-109618-cve-2026-109619/){target="_blank" rel="noopener"}，所有提供網頁服務的PHP安裝都受影響：PHP-FPM、帶mod_php的Apache、php-cgi、FrankenPHP、LiteSpeed。[watchTowr](https://watchtowr.com/intelligence/php-remote-code-execution-php2shell/){target="_blank" rel="noopener"}報告說已經出現實際攻擊，Cloudflare在補丁出來之前就看到了攻擊嘗試，美國的[CISA](https://www.cisa.gov/news-events/alerts/2026/10/21/critical-vulnerabilities-php-require-immediate-patching){target="_blank" rel="noopener"}則要求所有人立即打補丁。

已修復的版本，根據[PHP專案的公告](https://www.php.net/archive/2026.php){target="_blank" rel="noopener"}：

| 分支 | 已修復的版本 |
|---|---|
| PHP 8.5 | 8.5.12 |
| PHP 8.4 | 8.4.27 |
| PHP 8.3 | 8.3.36 |
| PHP 8.2 | 8.2.35 |
| PHP 8.1及更早 | 沒有官方版本：已停止支援 |

對於PHP 8.1及更早的版本，PHP專案發布了需要自己編譯的原始碼補丁，有些發行版會提供打好補丁的包。但真正的解決辦法還是換到受支援的版本。另外，PHP 8.2的安全支援到2026年12月31日就結束了。

## 為什麼你的Forge伺服器沒有更新

一台開了Ubuntu自動更新的伺服器，並不會因此就安全，因為Forge安裝的PHP來自Ondřej Surý的軟體包，不是Ubuntu的，而`unattended-upgrades`只安裝Ubuntu自己的安全更新。[Forge的公告](https://laravel.com/forge/docs/knowledge-base/php-security-release-october-2026){target="_blank" rel="noopener"}說得很清楚：你必須自己更新PHP，一台一台伺服器、一個一個版本地來。

Forge建議透過它的控制面板來做：PHP標籤頁，「Update PHP」按鈕。好處是它會順便修好軟體包源。只是今晚Forge沒有響應，那就只剩SSH了。

## 透過SSH給PHP打補丁的命令

用root登入（`sudo -i`），貼上下面這一整塊。它適用於Ubuntu和Debian，搭配Nginx和PHP-FPM（Forge就是這樣配置伺服器的），或者搭配Apache，用PHP-FPM或mod_php都行。它不適用於LiteSpeed：請看後面。

```bash
FIXED="8.5.12 8.4.27 8.3.36 8.2.35"
export DEBIAN_FRONTEND=noninteractive NEEDRESTART_MODE=a LC_ALL=C
echo "=== $(hostname) – $(lsb_release -ds 2>/dev/null)"
WEB=""; for w in nginx apache2 lsws; do systemctl is-active --quiet $w && WEB="$WEB $w"; done
echo "Web server:${WEB:- none detected}"
MODPHP=$(ls /etc/apache2/mods-enabled/ 2>/dev/null | grep -oE '^php[0-9.]+\.load' | grep -oE '[0-9]+\.[0-9]+')
[ -n "$MODPHP" ] && echo "⚠️ Apache mod_php enabled (PHP $MODPHP) – highest risk according to PHP"
echo "$WEB" | grep -q lsws && echo "⚠️ LiteSpeed detected: PHP comes from lsphp packages, use the LiteSpeed procedure"
for f in $(grep -l 'launchpad.*ondrej/php' /etc/apt/sources.list.d/* 2>/dev/null); do cp "$f" /root/$(basename "$f").bak; sed -i 's#https\?://ppa\.launchpad\(content\)\?\.net/ondrej/php/ubuntu#https://ppa.setup-php.com/ondrej/php/ubuntu#' "$f"; echo "Package source switched: $f"; done
apt-get update 2>&1 | grep -iE 'err.*php|gpg|no_pubkey'
for v in $(ls /etc/php); do
  C=$(apt-cache policy php$v-common | awk '/Candidate/ {print $2}' | cut -d- -f1)
  if [ -n "$C" ] && echo "$FIXED" | grep -qwF "$C"; then
    echo "PHP $v: installing $C..."
    apt-get install -qq --only-upgrade -y -o Dpkg::Options::="--force-confold" $(dpkg -l "php$v*" "libapache2-mod-php$v*" 2>/dev/null | awk '/^ii/ {print $2}') >/dev/null
  else
    echo "PHP $v: ⚠️ NO PATCH AVAILABLE (installed: $(dpkg-query -W -f='${Version}' php$v-common 2>/dev/null), candidate: $(apt-cache policy php$v-common | awk '/Candidate/ {print $2}')) – temporary mitigation only"
  fi
done
sed -i 's/^;\?session.upload_progress.enabled.*/session.upload_progress.enabled = 0/' /etc/php/*/fpm/php.ini /etc/php/*/apache2/php.ini /etc/php/*/cgi/php.ini 2>/dev/null
for s in $(systemctl list-units --type=service --no-legend --plain 'php*-fpm*' | awk '{print $1}'); do systemctl restart "$s"; done
echo "$WEB" | grep -q apache2 && systemctl restart apache2
for a in $(ls /home/*/*/artisan /home/*/*/current/artisan 2>/dev/null); do sudo -u $(stat -c %U $a) php $a queue:restart >/dev/null 2>&1; done
echo "=== RESULT"
grep -H '^session.upload_progress.enabled' /etc/php/*/fpm/php.ini /etc/php/*/apache2/php.ini 2>/dev/null | sed 's#^/etc/php/#MITIGATION #'
FPMV=$(grep -rhoE 'php[0-9.]+-fpm' /etc/nginx/ /etc/apache2/ 2>/dev/null | grep -oE '[0-9]+\.[0-9]+' | sort -u)
[ -z "$FPMV$MODPHP" ] && echo "No website uses PHP: PHP is not exposed to the web on this server"
chk(){ if [ -n "$2" ] && echo "$FIXED" | grep -qwF "$2"; then echo "PHP VERSION ($1): $2 ✅ patched"; else echo "PHP VERSION ($1): $2 ❌ NOT patched"; fi; }
for v in $FPMV; do chk "php-fpm $v" "$(/usr/sbin/php-fpm$v -v 2>/dev/null | head -1 | awk '{print $2}')"; done
for v in $MODPHP; do chk "mod_php $v" "$(dpkg-query -W -f='${Version}' libapache2-mod-php$v 2>/dev/null | cut -d- -f1)"; done
DOMS=$( { grep -RhE '^\s*server_name\s' /etc/nginx/sites-enabled/ /etc/nginx/conf.d/ 2>/dev/null | sed -E 's/^\s*server_name\s+//;s/;.*//'; grep -RhiE '^\s*(ServerName|ServerAlias)\s' /etc/apache2/sites-enabled/ 2>/dev/null | sed -E 's/^\s*\S+\s+//'; } | tr -s ' \t' '\n' | sed 's/:.*//' | grep -vE '^$|^_$|^localhost$|^[0-9.]+$|default|\*' | sort -u)
for d in $DOMS; do echo "DOMAIN: $d → HTTP $(curl -s -o /dev/null -m 10 -w '%{http_code}' https://$d)"; done
echo "DATE: $(date -u '+%d %b %Y, %H:%M') (UTC)"
```

PHP-FPM重啟的時候，每個PHP版本會中斷幾秒鐘。如果時間可以選，就挑訪客最少的時候。

你應該在結果裡看到的：

- `MITIGATION`：每個檔案（fpm和/或apache2）都是`session.upload_progress.enabled = 0`。
- 每個正在使用的版本（php-fpm或mod_php）都是`✅`。
- 每個域名的HTTP狀態碼是`200`、`301`或`302`。
- 「LiteSpeed detected」：這個指令碼不適合你，請用lsphp的步驟（在後面）。

## 這條命令一步一步做了什麼

**1. 它識別網頁伺服器**。它會列出Nginx、Apache和LiteSpeed當中正在執行的那些。它還會標出mod_php，按PHP的說法這是風險最高的情況，因為攻擊發生在任何應用程式碼執行之前，就在Apache自己的行程裡。如果LiteSpeed在執行，它也會警告你，因為LiteSpeed的PHP來自別的軟體包，這個指令碼不會碰。

**2. 它修復軟體包源**。比較舊的Forge伺服器還指向Launchpad，也就是`ondrej/php`倉庫最初的地址。Forge現在用的是`ppa.setup-php.com`，那個倉庫的一個映象。`for f in …`迴圈把前者換成後者，換之前會先把原檔案複製到`/root/`（`.bak`）。Forge的按鈕會替你做這一步，而走SSH的時候，大家忘的就是這一步。

**3. 它檢查補丁是不是已經在那裡**。`apt-get update`只顯示跟PHP或GPG金鑰有關的錯誤。接著，對每一個已安裝的版本（`ls /etc/php`），`apt-cache policy`會給出你即將裝上的版本。如果它不在`FIXED`列表裡，命令就什麼都不裝，並且告訴你，同時顯示已安裝的版本和候選版本。這是故意的，因為今晚有些軟體包還沒有到達映象，尤其是ARM伺服器上的（arm64的8.4和8.5，據[映象的維護者](https://github.com/shivammathur/setup-php/issues/1139){target="_blank" rel="noopener"}說）。

**4. 它升級這個版本的所有軟體包**。`--only-upgrade`不會安裝任何新東西，`--force-confold`會原樣保留你的`php.ini`和PHP-FPM的pool。Apache模組（`libapache2-mod-php`）也會跟著一起升級。開頭的那些變數讓apt和`needrestart`不會停下來提問。`LC_ALL=C`強制apt用英語回答：在設定成法語的伺服器上，它顯示的是「Candidat」而不是「Candidate」，命令就一個版本都找不到了。

**5. 它關掉PHP的一個功能，以防萬一**。`session.upload_progress.enabled = 0`是PHP推薦的臨時緩解措施之一，[荷蘭NCSC](https://github.com/NCSC-NL/php2shell){target="_blank" rel="noopener"}也轉發了。它能部分保護還沒修復的版本。代價是，靠這個功能做的上傳進度條會失效。如果你的網站沒有這種進度條，就讓它一直關著。命令會在PHP-FPM、Apache和CGI的`php.ini`檔案裡把它關掉。

**6. 它重啟PHP-FPM、Apache和Laravel佇列**。一個行程只要沒重啟，記憶體裡就還是舊的PHP。命令會重啟每一個`php*-fpm`服務，然後重啟正在執行的Apache（完整的`restart`，因為用mod_php的話，`reload`不夠），再對`/home`下面找到的每一個Laravel應用，以擁有它的使用者身份執行`php artisan queue:restart`。如果你用Horizon、Reverb或Octane，也要重啟它們：`php artisan horizon:terminate`、`php artisan reverb:restart`，至於Octane，要完整重啟它的Supervisor程式（`octane:reload`不夠）。

**7. 它給出報告**。首先是第5步的緩解措施那一行，一個檔案一行。然後，對Nginx或Apache用到的每一個PHP版本，顯示已安裝的PHP-FPM或mod_php版本，帶上✅或❌。如果沒有任何網站使用PHP，它會告訴你：這台伺服器上的PHP沒有暴露在網上。最後，它會訪問Nginx（`server_name`）和Apache（`ServerName`、`ServerAlias`）配置裡宣告的每一個域名，並顯示HTTP狀態碼：`200`、`301`或`302`，網站有響應；`502`，PHP-FPM沒在執行，去看看；`000`，完全沒有響應（域名已經不指向這台伺服器，或者缺少證書）。

## 用API和Termius處理多台Forge伺服器

只有一兩台伺服器的話，登入，貼上命令，搞定。如果是一大批，你得先知道哪個網站跑在哪個PHP上，然後到處檢查。我分兩步來做：用Forge的API盤點和更新，用[Termius](https://termius.com/){target="_blank" rel="noopener"}透過SSH一次檢查所有伺服器。

### 用Forge API盤點

你需要一個token：在Forge裡，個人選單，**API**，然後點*Create token*。盤點只需要讀取許可權。如果要透過API觸發更新，還需要伺服器管理許可權。新的API按組織劃分（`https://forge.laravel.com/api/orgs/{org}/…`）。有用的端點如下，依據是[它的OpenAPI規範](https://forge.laravel.com/api/docs.openapi){target="_blank" rel="noopener"}：

| 請求 | 返回什麼 |
|---|---|
| `GET /orgs` | 每個組織的`slug` |
| `GET /orgs/{org}/servers` | IP、SSH埠、Ubuntu版本、網站和命令列預設使用的PHP |
| `GET /orgs/{org}/servers/{id}/sites` | 每個網站，以及它的`php_version` |
| `GET /orgs/{org}/servers/{id}/php/versions` | 已安裝的PHP版本，以及它們的ID |
| `PUT /orgs/{org}/servers/{id}/php/versions/{php_id}` | 把這個版本更新到最新補丁：等於不用控制面板的「Update PHP」按鈕 |

這個小小的Python指令碼會把所有東西過一遍，但不會改動任何東西。它只需要Python，macOS和Linux上本來就有：

```python
#!/usr/bin/env python3
# PHP inventory of every Forge server (read-only).
# FORGE_TOKEN=... python3 forge-php.py         → servers, PHP versions, sites
# FORGE_TOKEN=... python3 forge-php.py --ssh   → ~/.ssh/config blocks for Termius
import json, os, sys, urllib.request

API = "https://forge.laravel.com/api"
TOKEN = os.environ["FORGE_TOKEN"]

def get(path):
    """Paginated GET: returns every item in data[]."""
    items, url = [], f"{API}{path}?page[size]=100"
    while url:
        req = urllib.request.Request(url, headers={"Authorization": f"Bearer {TOKEN}", "Accept": "application/json"})
        with urllib.request.urlopen(req) as r:
            body = json.load(r)
        items += body.get("data", [])
        nxt = (body.get("links") or {}).get("next")
        url = (nxt if nxt.startswith("http") else "https://forge.laravel.com" + nxt) if nxt else None
    return items

for org in get("/orgs"):
    slug = org["attributes"]["slug"]
    for srv in get(f"/orgs/{slug}/servers"):
        a, sid = srv["attributes"], srv["id"]
        if "--ssh" in sys.argv:
            print(f"Host {a['name']}\n  HostName {a['ip_address']}\n  Port {a['ssh_port']}\n  User forge\n")
            continue
        php = get(f"/orgs/{slug}/servers/{sid}/php/versions")
        print(f"\n■ {a['name']}  {a['ip_address']}  Ubuntu {a['ubuntu_version']}  [org {slug}, server {sid}]")
        print("  Installed PHP: " + ", ".join(f"{p['attributes']['version']} (id {p['id']})" for p in php))
        for site in get(f"/orgs/{slug}/servers/{sid}/sites"):
            print(f"  - {site['attributes']['name']:<40} {site['attributes'].get('php_version')}")
```

API有一個局限，它只給出分支（`php83`），不給補丁版本號。它能告訴你一個網站跑在PHP 8.3上，卻不會告訴你是8.3.35還是8.3.36。要知道這一點，就得到伺服器上去看。

### 用Termius到處檢查

同一個指令碼，加上`--ssh`執行，會為每台伺服器寫一條SSH配置：

```bash
FORGE_TOKEN=your_token python3 forge-php.py --ssh >> ~/.ssh/config
```

在Termius裡：點**Hosts**，開啟**New Host**選單，選**Import**，然後選 **~/.ssh**（[文件](https://docs.termius.com/getting-started/import-existing-hosts/){target="_blank" rel="noopener"}）。所有伺服器一次就匯入了。使用者是`forge`：你的SSH金鑰必須在Termius裡，並且已經在Forge裡新增到這個帳號。

接著是**Vault**、**Snippets**、**New Snippet**，再放入這個指令碼。它不需要root：

```bash
FIXED="8.5.12 8.4.27 8.3.36 8.2.35"
for f in /etc/nginx/sites-enabled/*; do
  v=$(grep -ohE 'php[0-9.]+-fpm' "$f" | head -1 | grep -oE '[0-9]+\.[0-9]+'); [ -z "$v" ] && continue
  r=$(/usr/sbin/php-fpm$v -v 2>/dev/null | head -1 | awk '{print $2}')
  echo "$FIXED" | grep -qwF "$r" && e="✅" || e="❌"
  echo "$(hostname) | $(basename "$f") | PHP $r $e"
done
```

開啟這個snippet，勾選所有伺服器，點選**Run**：Termius會為每台伺服器開啟一個標籤頁，在裡面執行指令碼（[snippet文件](https://docs.termius.com/terminal/snippets.md){target="_blank" rel="noopener"}）。**Save targets**會記住這次的選擇，下次還能用。每個網站輸出一行：伺服器、網站、PHP-FPM的真實版本、✅或❌。

### 修復那些❌

最簡單的辦法是走API，不用SSH，也不用密碼。版本ID（`php_id`）就是盤點時顯示的那個：

```bash
curl -X PUT -H "Authorization: Bearer $FORGE_TOKEN" -H "Accept: application/json" \
  https://forge.laravel.com/api/orgs/ORG/servers/SERVER/php/versions/PHP_ID
```

Forge會馬上回應（`202`），隨後就執行更新。等一分鐘，再執行一次Termius的snippet。如果你想改用Termius來跑這篇文章裡的大命令，那就需要root：以`forge`使用者身份，`sudo -i`會要求輸入伺服器的sudo密碼，就是建立伺服器時Forge顯示的那個，每台都不一樣。對一大批伺服器來說，API更簡單。

不管用哪種辦法，佇列都不會自己重啟，所以你還需要最後一個snippet，在每個應用裡執行`php artisan queue:restart`（用Horizon的話還有`horizon:terminate`）。

## 不用Forge：Debian和Ubuntu

在Debian上，用發行版自帶的PHP，事情更簡單：補丁跟其他東西一樣，從Debian的安全倉庫來。根據[Mattias Geniar的總結](https://ma.ttias.be/php-cve-2026-109618-patch/){target="_blank" rel="noopener"}，已修復的軟體包是Debian 13的`8.4.27-1~deb13u1`和Debian 12的`8.2.35-1~deb12u1`。

```bash
sudo apt-get update
apt-cache policy php8.4-fpm      # or php8.2-fpm on Debian 12
sudo apt-get install --only-upgrade $(dpkg -l 'php8.4*' 'libapache2-mod-php8.4' 2>/dev/null | awk '/^ii/ {print $2}')
sudo systemctl restart php8.4-fpm
```

如果開著`unattended-upgrades`，它可能已經裝好補丁了。還是要檢查一下版本，也檢查一下PHP-FPM有沒有重啟。用Apache和mod_php的話，命令是`sudo systemctl restart apache2`：`reload`不夠。

如果你用的是`packages.sury.org`倉庫（在Debian上裝多個PHP版本），開頭那條命令可以直接用：它只改Launchpad的源，並且會把候選版本跟列表對比。不過那邊也一樣，今晚arm64的軟體包慢了一步。

**不用Forge的Ubuntu**有一個坑，如果用的是Ubuntu自帶的PHP：發行版會把補丁移植到它的舊版本裡，版本號卻不變。Ubuntu 24.04上已修復的PHP 8.3是`8.3.6-0ubuntu0.24.04.13`，而`php -v`仍然顯示8.3.6。開頭那條命令認不出這是已修復的版本：它什麼都不裝，並顯示「NO PATCH AVAILABLE」。在這些伺服器上，用上面Debian的方法（把`8.4`換成`8.3`），然後檢視軟體包的更新日誌，確認補丁已經在裡面：

```bash
zgrep -E 'CVE-2026-10961[89]' /usr/share/doc/php8.3-fpm/changelog.Debian.gz
```

### 用LiteSpeed或CyberPanel

OpenLiteSpeed和LiteSpeed既不用PHP-FPM，也不用mod_php，用的是它們自己的軟體包`lsphp`（比如`lsphp83`），裝在`/usr/local/lsws/`下面。CyberPanel就是這種情況，我在Hostinger的一台AlmaLinux VPS上用它（我在[從cPanel搬到CyberPanel](/zh-tw/20260327-cpanel-cyberpanel-migration)裡講過）。開頭那條命令看不到它們。步驟如下：

```bash
# AlmaLinux, Rocky
sudo dnf upgrade 'lsphp*'
# Ubuntu, Debian
sudo apt-get install --only-upgrade $(dpkg -l 'lsphp*' | awk '/^ii/ {print $2}')
# then, in both cases
sudo pkill lsphp
/usr/local/lsws/lsphp83/bin/php -v
```

`pkill lsphp`會停掉PHP行程：下一次有人訪問時，LiteSpeed會用新版本重新啟動它們。檢查一下這個版本在不在已修復版本的表格裡：如果軟體包還沒出來，`session.upload_progress`這項緩解措施要寫進每個`lsphp`的`php.ini`（比如在Ubuntu上是`/usr/local/lsws/lsphp83/etc/php/8.3/litespeed/php.ini`）。

最後一種情況：FrankenPHP自帶PHP，apt不會更新它。請升級到FrankenPHP 1.13.2，或者重新構建Docker映象。

## 如果補丁還沒有出來

如果命令顯示「NO PATCH AVAILABLE」，對比一下括號裡的兩個版本。除非你用的是Ubuntu和它自帶的PHP（見上文），否則就是修復好的軟體包還沒到你的映象。一小時後再執行一次。在這期間：

- **`session.upload_progress`緩解措施**已經由命令啟用了。它能降低風險，但不能消除風險。
- **Cloudflare**已經針對已知的攻擊部署了防火牆規則，所有客戶都有，包括免費套餐，根據[Help Net Security](https://www.helpnetsecurity.com/2026/10/21/php2shell-php-vulnerabilities-patched-cve-2026-109618-cve-2026-109619/){target="_blank" rel="noopener"}的說法。如果你的網站在Cloudflare後面，就多了一層保護。Cloudflare的防火牆已經幫我趕走過不受歡迎的機器人，那時候[我的部落格一直撞上Cloudflare Workers的CPU上限](/zh-tw/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)。
- **英國NCSC**建議，不能馬上修復的東西就先下線。如果是一個可以等到明天早上的展示型網站，這是最穩妥的選擇。

如果伺服器還在跑PHP 8.1或更早的版本，等多久都沒用：裝一個受支援的版本，把網站切過去。

## 檢查有沒有行程還在跑舊的PHP

命令的報告檢查的是磁碟上安裝的PHP-FPM版本，不是記憶體裡正在執行的那個。要確認沒有任何行程還在跑舊檔案，不管是PHP-FPM、一個被遺忘的worker，還是手動啟動的指令碼：

```bash
sudo grep -lsE 'php.*\(deleted\)$' /proc/[0-9]*/maps
```

如果沒有任何輸出，就說明沒有東西在用舊的PHP了。如果有，路徑裡的數字（`/proc/<number>/maps`）就是要重啟的行程。

既然你已經透過SSH登入了一台WordPress伺服器，順便也看看Redis有沒有把記憶體佔滿：這裡是[Redis記憶體滿了該怎麼辦](/zh-tw/20261031-redis-plein-vps-wordpress-vider-limiter)。

## 我先忙去了

一個不用密碼就能交出伺服器的漏洞，出在支撐著大半個Web的語言裡，而且攻擊已經開始了，沒什麼好分析的，打補丁就是了。昨天我講過一個[被黑的WordPress網站](/zh-tw/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)，說的是機器人並不專門針對誰，它們到處都試，什麼都試。今晚，它們在試PHP2Shell。

我先忙去了……今晚會很長。

**更新，2026年11月20日**：一個月以後，PHP和nginx又出現了嚴重漏洞。後續在這裡：[在Ubuntu上修復PHP會話漏洞和nginx2root](/zh-tw/20261120-failles-php-nginx2root-corriger-serveur-ubuntu)。

---

*照片：[Panumas Nikhomkhai](https://www.pexels.com/photo/1148820/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，今晚在SSH上，一台伺服器接著一台*
