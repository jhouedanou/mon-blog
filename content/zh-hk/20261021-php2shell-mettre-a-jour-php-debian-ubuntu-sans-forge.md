---
title: "PHP2Shell修補：唔靠Forge更新PHP"
createdAt: "2026-10-21T21:30:00Z"
image: "/images/articles/pexels-panumas-nikhomkhai-1148820.webp"
description: "PHP2Shell：兩個嚴重嘅PHP漏洞，已經有人利用緊。Forge冇反應？呢度有喺Debian同Ubuntu經SSH裝修補嘅指令。"
searchIntent: "點樣修補PHP2Shell（CVE-2026-109618、CVE-2026-109619），喺Debian或者Ubuntu伺服器（包括Laravel Forge伺服器）經SSH更新PHP-FPM？"
tags: ["教學", "保安", "php", "linux", "開發"]
---

PHP有兩個漏洞，花名叫PHP2Shell，攻擊者只要send一個請求，唔使密碼，就可以控制一部網頁伺服器。修補喺10月21號星期三推出，包含喺PHP 8.5.12、8.4.27、8.3.36同8.2.35入面，而啲漏洞已經有人利用緊。喺Laravel Forge伺服器上面，自動更新唔會掂PHP，所以你要自己更新。既然Forge今晚冇反應，以下就係經SSH做嘅方法，仲有我喺自己啲伺服器行咗嗰個指令。

## PHP2Shell係咩嚟

兩個漏洞，評分都係9.2分，滿分10分（CVSS 4.0）：

- **CVE-2026-109618**：PHP喺唔啱嘅時候用晒記憶體，就可能留低一個淨係初始化咗一半嘅請求，然後當佢係有效咁去清理。
- **CVE-2026-109619**：一個請求嘅資料釋放咗之後仲殘留喺度，同一個程序處理嘅下一個請求又用返佢。

攻擊者send一個特製嘅請求，就可以喺伺服器度行自己嘅code，而且係喺你個應用程式啟動之前，唔使有帳戶，亦都唔使有漏洞嘅插件。根據[Help Net Security](https://www.helpnetsecurity.com/2026/10/21/php2shell-php-vulnerabilities-patched-cve-2026-109618-cve-2026-109619/){target="_blank" rel="noopener"}，所有提供網頁服務嘅PHP都受影響：PHP-FPM、用mod_php嘅Apache、php-cgi、FrankenPHP、LiteSpeed。[watchTowr](https://watchtowr.com/intelligence/php-remote-code-execution-php2shell/){target="_blank" rel="noopener"}話已經有真實攻擊，Cloudflare喺修補未出之前就見到有人試，美國嘅[CISA](https://www.cisa.gov/news-events/alerts/2026/10/21/critical-vulnerabilities-php-require-immediate-patching){target="_blank" rel="noopener"}就叫所有人即刻修補。

已經修補嘅版本，根據[PHP項目嘅公佈](https://www.php.net/archive/2026.php){target="_blank" rel="noopener"}：

| 分支 | 已修補嘅版本 |
|---|---|
| PHP 8.5 | 8.5.12 |
| PHP 8.4 | 8.4.27 |
| PHP 8.3 | 8.3.36 |
| PHP 8.2 | 8.2.35 |
| PHP 8.1同更舊 | 冇官方版本：已經停止支援 |

對於PHP 8.1同更舊嘅版本，PHP項目推出咗要自己編譯嘅原始碼修補，有啲發行版會提供埋。不過真正嘅解決方法始終係轉去仲有支援嘅版本。另外，PHP 8.2嘅安全支援到2026年12月31號就完。

## 點解你部Forge伺服器冇更新

一部開咗Ubuntu自動更新嘅伺服器，唔代表就冇事，因為Forge裝嘅PHP係嚟自Ondřej Surý嘅套件，唔係Ubuntu嗰啲，而`unattended-upgrades`淨係會裝Ubuntu自己嘅安全更新。[Forge嘅公告](https://laravel.com/forge/docs/knowledge-base/php-security-release-october-2026){target="_blank" rel="noopener"}講得好清楚：你要自己更新PHP，逐部伺服器、逐個版本咁做。

Forge建議經佢個控制台做：PHP分頁，「Update PHP」掣。好處係佢會順手執返好個套件來源。不過今晚Forge冇反應，咁就得返SSH。

## 經SSH修補PHP嘅指令

用root登入（`sudo -i`），貼上以下成嚿嘢。佢喺Ubuntu同Debian行得到，配Nginx同PHP-FPM（Forge就係咁樣設定伺服器），或者配Apache，用PHP-FPM或者mod_php都得。佢唔啱LiteSpeed用：睇下面。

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

PHP-FPM重新啟動嗰陣，每個PHP版本會停幾秒。如果揀得時間，就揀最少人睇嗰陣。

你應該喺結果度見到嘅嘢：

- `MITIGATION`：每個檔案（fpm同／或apache2）都係`session.upload_progress.enabled = 0`。
- 每個用緊嘅版本（php-fpm或者mod_php）都係`✅`。
- 每個網域嘅HTTP狀態碼係`200`、`301`或者`302`。
- 「LiteSpeed detected」：呢個指令碼唔啱你用，用lsphp嘅步驟（喺下面）。

## 呢個指令一步步做咗啲咩

**1. 佢認出網頁伺服器**。佢會列出Nginx、Apache同LiteSpeed入面行緊邊啲。佢仲會標出mod_php，照PHP講呢種情況風險最高，因為攻擊喺任何應用程式嘅code行之前已經發生，就喺Apache自己嘅程序入面。如果LiteSpeed行緊，佢亦都會警告你，因為佢啲PHP嚟自其他套件，呢個指令碼唔會掂。

**2. 佢執返好套件來源**。舊啲嘅Forge伺服器仲指住Launchpad，即係`ondrej/php`儲存庫最初嘅位置。Forge而家用嘅係`ppa.setup-php.com`，嗰個儲存庫嘅一個鏡像。`for f in …`迴圈會將前者換成後者，換之前會先將原本嘅檔案抄去`/root/`（`.bak`）。Forge粒掣會幫你做呢一步，而經SSH做嗰陣，大家唔記得嘅就係呢一步。

**3. 佢檢查修補係咪已經喺度**。`apt-get update`淨係顯示同PHP或者GPG密鑰有關嘅錯誤。跟住，對每個裝咗嘅版本（`ls /etc/php`），`apt-cache policy`會話你知你即將裝到邊個版本。如果佢唔喺`FIXED`清單入面，個指令就乜都唔裝，並且話你知，仲會顯示已安裝嘅版本同候選版本。呢個係特登嘅，因為今晚有啲套件仲未去到鏡像，尤其係ARM伺服器嘅（arm64嘅8.4同8.5，[鏡像嘅維護者](https://github.com/shivammathur/setup-php/issues/1139){target="_blank" rel="noopener"}係咁講）。

**4. 佢升級嗰個版本嘅所有套件**。`--only-upgrade`唔會裝任何新嘢，`--force-confold`會原封不動咁保留你嘅`php.ini`同PHP-FPM嘅pool。Apache模組（`libapache2-mod-php`）都會跟住一齊升級。開頭嗰啲變數令apt同`needrestart`唔會停低問問題。`LC_ALL=C`強制apt用英文回答：喺設定咗法文嘅伺服器上面，佢顯示嘅係「Candidat」而唔係「Candidate」，個指令就會一個版本都搵唔到。

**5. 佢閂咗PHP一個功能，以防萬一**。`session.upload_progress.enabled = 0`係PHP建議嘅臨時緩解措施之一，[荷蘭NCSC](https://github.com/NCSC-NL/php2shell){target="_blank" rel="noopener"}都有轉發。佢可以保護到未修補嘅版本一部分。代價係，靠呢個功能整嘅上載進度條會用唔到。如果你個網站冇呢啲嘢，就由得佢閂住。個指令會喺PHP-FPM、Apache同CGI嘅`php.ini`檔案度閂咗佢。

**6. 佢重新啟動PHP-FPM、Apache同Laravel隊列**。一個程序未重新啟動，佢啲記憶體入面就仲係舊嘅PHP。個指令會重新啟動每一個`php*-fpm`服務，然後係行緊嘅Apache（完整嘅`restart`，因為用mod_php嘅話，`reload`係唔夠嘅），再對`/home`下面搵到嘅每一個Laravel應用程式，用擁有佢嗰個用戶嘅身份行`php artisan queue:restart`。如果你用Horizon、Reverb或者Octane，都要重新啟動佢哋：`php artisan horizon:terminate`、`php artisan reverb:restart`，至於Octane，就要完整重新啟動佢個Supervisor程式（`octane:reload`唔夠）。

**7. 佢會匯報返**。首先係第5步緩解措施嗰行，逐個檔案列出。然後，對Nginx或者Apache用緊嘅每個PHP版本，顯示已安裝嘅PHP-FPM或者mod_php版本，附上✅或者❌。如果冇網站用PHP，佢會話你知：呢部伺服器上面嘅PHP冇暴露喺網上。最後，佢會去勻Nginx（`server_name`）同Apache（`ServerName`、`ServerAlias`）設定入面寫咗嘅每個網域，顯示HTTP狀態碼：`200`、`301`或者`302`，個網站有回應；`502`，PHP-FPM冇行到，去睇吓；`000`，完全冇回應（個網域已經唔係指住呢部伺服器，或者冇咗證書）。

## 用API同Termius搞掂幾部Forge伺服器

得一兩部伺服器嘅話，登入，貼個指令，搞掂。如果係成大隊，你首先要知道邊個網站行緊邊個PHP，然後周圍檢查。我分兩步做：用Forge嘅API嚟盤點同更新，用[Termius](https://termius.com/){target="_blank" rel="noopener"}經SSH一次過檢查晒所有伺服器。

### 用Forge API盤點

你需要一個token：喺Forge入面，個人選單，**API**，然後撳*Create token*。盤點嘅話，讀取權限就夠。想經API觸發更新，仲要有伺服器管理權限。新嘅API係按組織劃分嘅（`https://forge.laravel.com/api/orgs/{org}/…`）。有用嘅endpoint如下，根據[佢嘅OpenAPI規格](https://forge.laravel.com/api/docs.openapi){target="_blank" rel="noopener"}：

| 請求 | 會畀返啲咩 |
|---|---|
| `GET /orgs` | 每個組織嘅`slug` |
| `GET /orgs/{org}/servers` | IP、SSH埠、Ubuntu版本、網站同指令列預設用嘅PHP |
| `GET /orgs/{org}/servers/{id}/sites` | 每個網站，同埋佢嘅`php_version` |
| `GET /orgs/{org}/servers/{id}/php/versions` | 已安裝嘅PHP版本，同埋佢哋嘅ID |
| `PUT /orgs/{org}/servers/{id}/php/versions/{php_id}` | 將嗰個版本更新到最新修補：即係唔使用控制台嘅「Update PHP」掣 |

呢個細細嘅Python指令碼會行勻所有嘢，但係唔會改到任何嘢。佢淨係需要Python，macOS同Linux本身已經有：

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

個API有個限制，佢淨係畀分支（`php83`），冇修補版本號碼。佢話到你知一個網站行緊PHP 8.3，但係唔會話你知係8.3.35定8.3.36。想知嘅話，就要上伺服器度睇。

### 用Termius周圍檢查

同一個指令碼，加`--ssh`嚟行，會幫每部伺服器寫一段SSH設定：

```bash
FORGE_TOKEN=your_token python3 forge-php.py --ssh >> ~/.ssh/config
```

喺Termius入面：撳**Hosts**，打開**New Host**選單，揀**Import**，然後揀 **~/.ssh**（[說明文件](https://docs.termius.com/getting-started/import-existing-hosts/){target="_blank" rel="noopener"}）。所有伺服器一次過就匯入晒。個用戶係`forge`：你條SSH密鑰一定要喺Termius入面，仲要喺Forge度加咗落嗰個帳戶。

跟住去**Vault**、**Snippets**、**New Snippet**，再放呢個指令碼入去。佢唔使root：

```bash
FIXED="8.5.12 8.4.27 8.3.36 8.2.35"
for f in /etc/nginx/sites-enabled/*; do
  v=$(grep -ohE 'php[0-9.]+-fpm' "$f" | head -1 | grep -oE '[0-9]+\.[0-9]+'); [ -z "$v" ] && continue
  r=$(/usr/sbin/php-fpm$v -v 2>/dev/null | head -1 | awk '{print $2}')
  echo "$FIXED" | grep -qwF "$r" && e="✅" || e="❌"
  echo "$(hostname) | $(basename "$f") | PHP $r $e"
done
```

打開個snippet，剔晒所有伺服器，撳**Run**：Termius會幫每部伺服器開一個分頁，喺入面行個指令碼（[snippet說明文件](https://docs.termius.com/terminal/snippets.md){target="_blank" rel="noopener"}）。**Save targets**會記低你今次揀咗啲咩，下次再用。每個網站出一行：伺服器、網站、PHP-FPM嘅真實版本、✅或者❌。

### 執返好啲❌

最簡單嘅方法係經API，唔使SSH，亦都唔使密碼。版本ID（`php_id`）就係盤點嗰陣顯示嗰個：

```bash
curl -X PUT -H "Authorization: Bearer $FORGE_TOKEN" -H "Accept: application/json" \
  https://forge.laravel.com/api/orgs/ORG/servers/SERVER/php/versions/PHP_ID
```

Forge會即刻回應（`202`），跟住就行更新。等一分鐘，再行多次Termius個snippet。如果你想用Termius嚟行呢篇文嗰個大指令，咁就要有root：用`forge`用戶嘅話，`sudo -i`會問你攞部伺服器嘅sudo密碼，即係開伺服器嗰陣Forge顯示嗰個，每部都唔同。對成大隊伺服器嚟講，API簡單啲。

無論用邊個方法，啲隊列都唔會自己重新啟動，所以你仲要最後一個snippet，喺每個應用程式度行`php artisan queue:restart`（用Horizon嘅話仲有`horizon:terminate`）。

## 唔用Forge：Debian同Ubuntu

喺Debian上面，用發行版自己嘅PHP，就簡單啲：啲修補同其他嘢一樣，經Debian嘅安全儲存庫嚟。根據[Mattias Geniar嘅總結](https://ma.ttias.be/php-cve-2026-109618-patch/){target="_blank" rel="noopener"}，已經修補嘅套件係Debian 13嘅`8.4.27-1~deb13u1`同Debian 12嘅`8.2.35-1~deb12u1`。

```bash
sudo apt-get update
apt-cache policy php8.4-fpm      # or php8.2-fpm on Debian 12
sudo apt-get install --only-upgrade $(dpkg -l 'php8.4*' 'libapache2-mod-php8.4' 2>/dev/null | awk '/^ii/ {print $2}')
sudo systemctl restart php8.4-fpm
```

如果開咗`unattended-upgrades`，佢可能已經裝好咗修補。都係檢查吓個版本，同埋檢查吓PHP-FPM有冇重新啟動。用Apache同mod_php嘅話，就係`sudo systemctl restart apache2`：`reload`唔夠。

如果你用`packages.sury.org`儲存庫（喺Debian裝幾個PHP版本），開頭嗰個指令照用就得：佢淨係會掂Launchpad嘅來源，並且將候選版本同張清單對比。不過嗰邊都係一樣，今晚arm64嘅套件慢咗。

**唔用Forge嘅Ubuntu**有個陷阱，如果用嘅係Ubuntu自己嘅PHP：發行版會將修補搬返去佢嘅舊版本度，但係唔改版本號碼。Ubuntu 24.04上面已經修補嘅PHP 8.3係`8.3.6-0ubuntu0.24.04.13`，而`php -v`仲係話8.3.6。開頭嗰個指令認唔出呢個係已修補嘅版本：佢乜都唔裝，並且顯示「NO PATCH AVAILABLE」。喺呢啲伺服器上面，用返上面Debian嘅方法（將`8.4`換成`8.3`），然後睇吓個套件嘅更新記錄，確認修補喺入面：

```bash
zgrep -E 'CVE-2026-10961[89]' /usr/share/doc/php8.3-fpm/changelog.Debian.gz
```

### 用LiteSpeed或者CyberPanel

OpenLiteSpeed同LiteSpeed唔係用PHP-FPM，亦都唔係用mod_php，佢哋用自己嘅套件`lsphp`（例如`lsphp83`），裝喺`/usr/local/lsws/`下面。CyberPanel就係呢種情況，我喺Hostinger一部AlmaLinux VPS上面用緊佢（我喺[由cPanel搬去CyberPanel](/zh-hk/20260327-cpanel-cyberpanel-migration)講過）。開頭嗰個指令睇唔到佢哋。步驟係咁：

```bash
# AlmaLinux, Rocky
sudo dnf upgrade 'lsphp*'
# Ubuntu, Debian
sudo apt-get install --only-upgrade $(dpkg -l 'lsphp*' | awk '/^ii/ {print $2}')
# then, in both cases
sudo pkill lsphp
/usr/local/lsws/lsphp83/bin/php -v
```

`pkill lsphp`會停咗啲PHP程序：下次有人嚟睇，LiteSpeed就會用新版本重新開返佢哋。檢查吓嗰個版本喺唔喺已修補版本嗰張表入面：如果個套件仲未出，`session.upload_progress`呢個緩解措施就要寫入每個`lsphp`嘅`php.ini`（例如喺Ubuntu上面係`/usr/local/lsws/lsphp83/etc/php/8.3/litespeed/php.ini`）。

最後一種情況：FrankenPHP自帶PHP，apt唔會更新佢。請升級去FrankenPHP 1.13.2，或者重新build個Docker映像。

## 如果修補仲未出

如果個指令顯示「NO PATCH AVAILABLE」，對比吓括號入面嗰兩個版本。除非你用緊Ubuntu同佢自己嘅PHP（睇上面），唔係嘅話就係修補好嘅套件仲未去到你個鏡像。一個鐘之後再行多次。喺呢段時間：

- **`session.upload_progress`緩解措施**已經由個指令開咗。佢可以減低風險，但係消除唔到。
- **Cloudflare**已經針對已知嘅攻擊加咗防火牆規則，所有客戶都有，包括免費計劃，根據[Help Net Security](https://www.helpnetsecurity.com/2026/10/21/php2shell-php-vulnerabilities-patched-cve-2026-109618-cve-2026-109619/){target="_blank" rel="noopener"}所講。如果你個網站喺Cloudflare後面，就多一重保護。Cloudflare嘅防火牆已經幫我趕走過啲唔受歡迎嘅bot，嗰陣[我個網誌成日撞到Cloudflare Workers嘅CPU上限](/zh-hk/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)。
- **英國NCSC**建議，唔可以即刻修補嘅嘢就落線先。如果係一個可以等到聽朝嘅宣傳網站，呢個係最穩陣嘅選擇。

如果部伺服器仲行緊PHP 8.1或者更舊，等幾耐都冇用：裝一個仲有支援嘅版本，將啲網站轉過去。

## 檢查吓有冇程序仲行緊舊PHP

個指令嘅匯報檢查嘅係磁碟上面裝咗嘅PHP-FPM版本，唔係記憶體入面行緊嗰個。想確認冇任何程序仲行緊舊檔案，無論係PHP-FPM、一個唔記得咗嘅worker，定係手動開嘅指令碼：

```bash
sudo grep -lsE 'php.*\(deleted\)$' /proc/[0-9]*/maps
```

如果冇任何輸出，即係冇嘢再用緊舊嘅PHP。如果有，路徑入面嗰個數字（`/proc/<number>/maps`）就係要重新啟動嘅程序。

既然你已經SSH咗入一部WordPress伺服器，順便睇吓Redis有冇食晒啲記憶體：呢度有[Redis記憶體滿咗點算](/zh-hk/20261031-redis-plein-vps-wordpress-vider-limiter)。

## 我去做嘢先

一個唔使密碼就交咗部伺服器出去嘅漏洞，出喺撐起大半個Web嘅語言度，而且攻擊已經開始咗，冇乜好分析，修補就係。我尋日講過一個[畀人黑咗嘅WordPress網站](/zh-hk/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)，話啲bot唔係針對邊個，佢哋周圍試，乜都試。今晚，佢哋試緊PHP2Shell。

我去做嘢先……今晚會好長。

**更新，2026年11月20號**：一個月之後，PHP同nginx又有嚴重漏洞。後續喺呢度：[喺Ubuntu修補PHP session漏洞同nginx2root](/zh-hk/20261120-failles-php-nginx2root-corriger-serveur-ubuntu)。

---

*相片：[Panumas Nikhomkhai](https://www.pexels.com/photo/1148820/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，今晚喺SSH度，一部伺服器跟住一部*
