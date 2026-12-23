---
title: "PHP2Shell补丁：不靠Forge更新PHP"
createdAt: "2026-10-21T21:30:00Z"
image: "/images/articles/pexels-panumas-nikhomkhai-1148820.webp"
description: "PHP2Shell：两个严重的PHP漏洞，已经有人在利用。Forge没有响应？这里是在Debian和Ubuntu上通过SSH安装补丁的命令。"
searchIntent: "怎样修复PHP2Shell（CVE-2026-109618、CVE-2026-109619），在Debian或Ubuntu服务器（包括Laravel Forge服务器）上通过SSH更新PHP-FPM？"
tags: ["教程", "安全", "php", "linux", "开发"]
---

PHP有两个漏洞，外号叫PHP2Shell，攻击者只要发一个请求，不用密码，就能控制一台网页服务器。补丁在10月21日星期三发布，包含在PHP 8.5.12、8.4.27、8.3.36和8.2.35里，而漏洞已经有人在利用了。在Laravel Forge服务器上，自动更新不会动PHP，所以你得自己更新。既然Forge今晚没有响应，下面就是通过SSH来做的方法，还有我在自己服务器上跑的那条命令。

## PHP2Shell是什么

两个漏洞，评分都是9.2分，满分10分（CVSS 4.0）：

- **CVE-2026-109618**：当PHP在不巧的时刻耗尽内存，它可能留下一个只初始化了一半的请求，然后把它当成有效的请求来清理。
- **CVE-2026-109619**：一个请求的数据在释放之后仍然残留，同一个进程处理的下一个请求又用到了它。

攻击者发送一个精心构造的请求，就能在服务器上运行自己的代码，而且是在你的应用启动之前，不需要账号，也不需要有漏洞的插件。根据[Help Net Security](https://www.helpnetsecurity.com/2026/10/21/php2shell-php-vulnerabilities-patched-cve-2026-109618-cve-2026-109619/){target="_blank" rel="noopener"}，所有提供网页服务的PHP安装都受影响：PHP-FPM、带mod_php的Apache、php-cgi、FrankenPHP、LiteSpeed。[watchTowr](https://watchtowr.com/intelligence/php-remote-code-execution-php2shell/){target="_blank" rel="noopener"}报告说已经出现实际攻击，Cloudflare在补丁出来之前就看到了攻击尝试，美国的[CISA](https://www.cisa.gov/news-events/alerts/2026/10/21/critical-vulnerabilities-php-require-immediate-patching){target="_blank" rel="noopener"}则要求所有人立即打补丁。

已修复的版本，根据[PHP项目的公告](https://www.php.net/archive/2026.php){target="_blank" rel="noopener"}：

| 分支 | 已修复的版本 |
|---|---|
| PHP 8.5 | 8.5.12 |
| PHP 8.4 | 8.4.27 |
| PHP 8.3 | 8.3.36 |
| PHP 8.2 | 8.2.35 |
| PHP 8.1及更早 | 没有官方版本：已停止支持 |

对于PHP 8.1及更早的版本，PHP项目发布了需要自己编译的源码补丁，有些发行版会提供打好补丁的包。但真正的解决办法还是换到受支持的版本。另外，PHP 8.2的安全支持到2026年12月31日就结束了。

## 为什么你的Forge服务器没有更新

一台开了Ubuntu自动更新的服务器，并不会因此就安全，因为Forge安装的PHP来自Ondřej Surý的软件包，不是Ubuntu的，而`unattended-upgrades`只安装Ubuntu自己的安全更新。[Forge的公告](https://laravel.com/forge/docs/knowledge-base/php-security-release-october-2026){target="_blank" rel="noopener"}说得很清楚：你必须自己更新PHP，一台一台服务器、一个一个版本地来。

Forge建议通过它的控制面板来做：PHP标签页，“Update PHP”按钮。好处是它会顺便修好软件包源。只是今晚Forge没有响应，那就只剩SSH了。

## 通过SSH给PHP打补丁的命令

用root登录（`sudo -i`），粘贴下面这一整块。它适用于Ubuntu和Debian，搭配Nginx和PHP-FPM（Forge就是这样配置服务器的），或者搭配Apache，用PHP-FPM或mod_php都行。它不适用于LiteSpeed：请看后面。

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

PHP-FPM重启的时候，每个PHP版本会中断几秒钟。如果时间可以选，就挑访客最少的时候。

你应该在结果里看到的：

- `MITIGATION`：每个文件（fpm和/或apache2）都是`session.upload_progress.enabled = 0`。
- 每个正在使用的版本（php-fpm或mod_php）都是`✅`。
- 每个域名的HTTP状态码是`200`、`301`或`302`。
- “LiteSpeed detected”：这个脚本不适合你，请用lsphp的步骤（在后面）。

## 这条命令一步一步做了什么

**1. 它识别网页服务器**。它会列出Nginx、Apache和LiteSpeed当中正在运行的那些。它还会标出mod_php，按PHP的说法这是风险最高的情况，因为攻击发生在任何应用代码运行之前，就在Apache自己的进程里。如果LiteSpeed在运行，它也会警告你，因为LiteSpeed的PHP来自别的软件包，这个脚本不会碰。

**2. 它修复软件包源**。比较旧的Forge服务器还指向Launchpad，也就是`ondrej/php`仓库最初的地址。Forge现在用的是`ppa.setup-php.com`，那个仓库的一个镜像。`for f in …`循环把前者换成后者，换之前会先把原文件复制到`/root/`（`.bak`）。Forge的按钮会替你做这一步，而走SSH的时候，大家忘的就是这一步。

**3. 它检查补丁是不是已经在那里**。`apt-get update`只显示跟PHP或GPG密钥有关的错误。接着，对每一个已安装的版本（`ls /etc/php`），`apt-cache policy`会给出你即将装上的版本。如果它不在`FIXED`列表里，命令就什么都不装，并且告诉你，同时显示已安装的版本和候选版本。这是故意的，因为今晚有些软件包还没有到达镜像，尤其是ARM服务器上的（arm64的8.4和8.5，据[镜像的维护者](https://github.com/shivammathur/setup-php/issues/1139){target="_blank" rel="noopener"}说）。

**4. 它升级这个版本的所有软件包**。`--only-upgrade`不会安装任何新东西，`--force-confold`会原样保留你的`php.ini`和PHP-FPM的pool。Apache模块（`libapache2-mod-php`）也会跟着一起升级。开头的那些变量让apt和`needrestart`不会停下来提问。`LC_ALL=C`强制apt用英语回答：在设置成法语的服务器上，它显示的是“Candidat”而不是“Candidate”，命令就一个版本都找不到了。

**5. 它关掉PHP的一个功能，以防万一**。`session.upload_progress.enabled = 0`是PHP推荐的临时缓解措施之一，[荷兰NCSC](https://github.com/NCSC-NL/php2shell){target="_blank" rel="noopener"}也转发了。它能部分保护还没修复的版本。代价是，靠这个功能做的上传进度条会失效。如果你的网站没有这种进度条，就让它一直关着。命令会在PHP-FPM、Apache和CGI的`php.ini`文件里把它关掉。

**6. 它重启PHP-FPM、Apache和Laravel队列**。一个进程只要没重启，内存里就还是旧的PHP。命令会重启每一个`php*-fpm`服务，然后重启正在运行的Apache（完整的`restart`，因为用mod_php的话，`reload`不够），再对`/home`下面找到的每一个Laravel应用，以拥有它的用户身份运行`php artisan queue:restart`。如果你用Horizon、Reverb或Octane，也要重启它们：`php artisan horizon:terminate`、`php artisan reverb:restart`，至于Octane，要完整重启它的Supervisor程序（`octane:reload`不够）。

**7. 它给出报告**。首先是第5步的缓解措施那一行，一个文件一行。然后，对Nginx或Apache用到的每一个PHP版本，显示已安装的PHP-FPM或mod_php版本，带上✅或❌。如果没有任何网站使用PHP，它会告诉你：这台服务器上的PHP没有暴露在网上。最后，它会访问Nginx（`server_name`）和Apache（`ServerName`、`ServerAlias`）配置里声明的每一个域名，并显示HTTP状态码：`200`、`301`或`302`，网站有响应；`502`，PHP-FPM没在运行，去看看；`000`，完全没有响应（域名已经不指向这台服务器，或者缺少证书）。

## 用API和Termius处理多台Forge服务器

只有一两台服务器的话，登录，粘贴命令，搞定。如果是一大批，你得先知道哪个网站跑在哪个PHP上，然后到处检查。我分两步来做：用Forge的API盘点和更新，用[Termius](https://termius.com/){target="_blank" rel="noopener"}通过SSH一次检查所有服务器。

### 用Forge API盘点

你需要一个token：在Forge里，个人菜单，**API**，然后点*Create token*。盘点只需要读取权限。如果要通过API触发更新，还需要服务器管理权限。新的API按组织划分（`https://forge.laravel.com/api/orgs/{org}/…`）。有用的端点如下，依据是[它的OpenAPI规范](https://forge.laravel.com/api/docs.openapi){target="_blank" rel="noopener"}：

| 请求 | 返回什么 |
|---|---|
| `GET /orgs` | 每个组织的`slug` |
| `GET /orgs/{org}/servers` | IP、SSH端口、Ubuntu版本、网站和命令行默认使用的PHP |
| `GET /orgs/{org}/servers/{id}/sites` | 每个网站，以及它的`php_version` |
| `GET /orgs/{org}/servers/{id}/php/versions` | 已安装的PHP版本，以及它们的ID |
| `PUT /orgs/{org}/servers/{id}/php/versions/{php_id}` | 把这个版本更新到最新补丁：等于不用控制面板的“Update PHP”按钮 |

这个小小的Python脚本会把所有东西过一遍，但不会改动任何东西。它只需要Python，macOS和Linux上本来就有：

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

API有一个局限，它只给出分支（`php83`），不给补丁版本号。它能告诉你一个网站跑在PHP 8.3上，却不会告诉你是8.3.35还是8.3.36。要知道这一点，就得到服务器上去看。

### 用Termius到处检查

同一个脚本，加上`--ssh`运行，会为每台服务器写一条SSH配置：

```bash
FORGE_TOKEN=your_token python3 forge-php.py --ssh >> ~/.ssh/config
```

在Termius里：点**Hosts**，打开**New Host**菜单，选**Import**，然后选 **~/.ssh**（[文档](https://docs.termius.com/getting-started/import-existing-hosts/){target="_blank" rel="noopener"}）。所有服务器一次就导入了。用户是`forge`：你的SSH密钥必须在Termius里，并且已经在Forge里添加到这个账号。

接着是**Vault**、**Snippets**、**New Snippet**，再放入这个脚本。它不需要root：

```bash
FIXED="8.5.12 8.4.27 8.3.36 8.2.35"
for f in /etc/nginx/sites-enabled/*; do
  v=$(grep -ohE 'php[0-9.]+-fpm' "$f" | head -1 | grep -oE '[0-9]+\.[0-9]+'); [ -z "$v" ] && continue
  r=$(/usr/sbin/php-fpm$v -v 2>/dev/null | head -1 | awk '{print $2}')
  echo "$FIXED" | grep -qwF "$r" && e="✅" || e="❌"
  echo "$(hostname) | $(basename "$f") | PHP $r $e"
done
```

打开这个snippet，勾选所有服务器，点击**Run**：Termius会为每台服务器打开一个标签页，在里面运行脚本（[snippet文档](https://docs.termius.com/terminal/snippets.md){target="_blank" rel="noopener"}）。**Save targets**会记住这次的选择，下次还能用。每个网站输出一行：服务器、网站、PHP-FPM的真实版本、✅或❌。

### 修复那些❌

最简单的办法是走API，不用SSH，也不用密码。版本ID（`php_id`）就是盘点时显示的那个：

```bash
curl -X PUT -H "Authorization: Bearer $FORGE_TOKEN" -H "Accept: application/json" \
  https://forge.laravel.com/api/orgs/ORG/servers/SERVER/php/versions/PHP_ID
```

Forge会马上回应（`202`），随后就执行更新。等一分钟，再运行一次Termius的snippet。如果你想改用Termius来跑这篇文章里的大命令，那就需要root：以`forge`用户身份，`sudo -i`会要求输入服务器的sudo密码，就是创建服务器时Forge显示的那个，每台都不一样。对一大批服务器来说，API更简单。

不管用哪种办法，队列都不会自己重启，所以你还需要最后一个snippet，在每个应用里运行`php artisan queue:restart`（用Horizon的话还有`horizon:terminate`）。

## 不用Forge：Debian和Ubuntu

在Debian上，用发行版自带的PHP，事情更简单：补丁跟其他东西一样，从Debian的安全仓库来。根据[Mattias Geniar的总结](https://ma.ttias.be/php-cve-2026-109618-patch/){target="_blank" rel="noopener"}，已修复的软件包是Debian 13的`8.4.27-1~deb13u1`和Debian 12的`8.2.35-1~deb12u1`。

```bash
sudo apt-get update
apt-cache policy php8.4-fpm      # or php8.2-fpm on Debian 12
sudo apt-get install --only-upgrade $(dpkg -l 'php8.4*' 'libapache2-mod-php8.4' 2>/dev/null | awk '/^ii/ {print $2}')
sudo systemctl restart php8.4-fpm
```

如果开着`unattended-upgrades`，它可能已经装好补丁了。还是要检查一下版本，也检查一下PHP-FPM有没有重启。用Apache和mod_php的话，命令是`sudo systemctl restart apache2`：`reload`不够。

如果你用的是`packages.sury.org`仓库（在Debian上装多个PHP版本），开头那条命令可以直接用：它只改Launchpad的源，并且会把候选版本跟列表对比。不过那边也一样，今晚arm64的软件包慢了一步。

**不用Forge的Ubuntu**有一个坑，如果用的是Ubuntu自带的PHP：发行版会把补丁移植到它的旧版本里，版本号却不变。Ubuntu 24.04上已修复的PHP 8.3是`8.3.6-0ubuntu0.24.04.13`，而`php -v`仍然显示8.3.6。开头那条命令认不出这是已修复的版本：它什么都不装，并显示“NO PATCH AVAILABLE”。在这些服务器上，用上面Debian的方法（把`8.4`换成`8.3`），然后查看软件包的更新日志，确认补丁已经在里面：

```bash
zgrep -E 'CVE-2026-10961[89]' /usr/share/doc/php8.3-fpm/changelog.Debian.gz
```

### 用LiteSpeed或CyberPanel

OpenLiteSpeed和LiteSpeed既不用PHP-FPM，也不用mod_php，用的是它们自己的软件包`lsphp`（比如`lsphp83`），装在`/usr/local/lsws/`下面。CyberPanel就是这种情况，我在Hostinger的一台AlmaLinux VPS上用它（我在[从cPanel搬到CyberPanel](/zh-cn/20260327-cpanel-cyberpanel-migration)里讲过）。开头那条命令看不到它们。步骤如下：

```bash
# AlmaLinux, Rocky
sudo dnf upgrade 'lsphp*'
# Ubuntu, Debian
sudo apt-get install --only-upgrade $(dpkg -l 'lsphp*' | awk '/^ii/ {print $2}')
# then, in both cases
sudo pkill lsphp
/usr/local/lsws/lsphp83/bin/php -v
```

`pkill lsphp`会停掉PHP进程：下一次有人访问时，LiteSpeed会用新版本重新启动它们。检查一下这个版本在不在已修复版本的表格里：如果软件包还没出来，`session.upload_progress`这项缓解措施要写进每个`lsphp`的`php.ini`（比如在Ubuntu上是`/usr/local/lsws/lsphp83/etc/php/8.3/litespeed/php.ini`）。

最后一种情况：FrankenPHP自带PHP，apt不会更新它。请升级到FrankenPHP 1.13.2，或者重新构建Docker镜像。

## 如果补丁还没有出来

如果命令显示“NO PATCH AVAILABLE”，对比一下括号里的两个版本。除非你用的是Ubuntu和它自带的PHP（见上文），否则就是修复好的软件包还没到你的镜像。一小时后再运行一次。在这期间：

- **`session.upload_progress`缓解措施**已经由命令启用了。它能降低风险，但不能消除风险。
- **Cloudflare**已经针对已知的攻击部署了防火墙规则，所有客户都有，包括免费套餐，根据[Help Net Security](https://www.helpnetsecurity.com/2026/10/21/php2shell-php-vulnerabilities-patched-cve-2026-109618-cve-2026-109619/){target="_blank" rel="noopener"}的说法。如果你的网站在Cloudflare后面，就多了一层保护。Cloudflare的防火墙已经帮我赶走过不受欢迎的机器人，那时候[我的博客一直撞上Cloudflare Workers的CPU上限](/zh-cn/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)。
- **英国NCSC**建议，不能马上修复的东西就先下线。如果是一个可以等到明天早上的展示型网站，这是最稳妥的选择。

如果服务器还在跑PHP 8.1或更早的版本，等多久都没用：装一个受支持的版本，把网站切过去。

## 检查有没有进程还在跑旧的PHP

命令的报告检查的是磁盘上安装的PHP-FPM版本，不是内存里正在运行的那个。要确认没有任何进程还在跑旧文件，不管是PHP-FPM、一个被遗忘的worker，还是手动启动的脚本：

```bash
sudo grep -lsE 'php.*\(deleted\)$' /proc/[0-9]*/maps
```

如果没有任何输出，就说明没有东西在用旧的PHP了。如果有，路径里的数字（`/proc/<number>/maps`）就是要重启的进程。

既然你已经通过SSH登录了一台WordPress服务器，顺便也看看Redis有没有把内存占满：这里是[Redis内存满了该怎么办](/zh-cn/20261031-redis-plein-vps-wordpress-vider-limiter)。

## 我先忙去了

一个不用密码就能交出服务器的漏洞，出在支撑着大半个Web的语言里，而且攻击已经开始了，没什么好分析的，打补丁就是了。昨天我讲过一个[被黑的WordPress网站](/zh-cn/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)，说的是机器人并不专门针对谁，它们到处都试，什么都试。今晚，它们在试PHP2Shell。

我先忙去了……今晚会很长。

**更新，2026年11月20日**：一个月以后，PHP和nginx又出现了严重漏洞。后续在这里：[在Ubuntu上修复PHP会话漏洞和nginx2root](/zh-cn/20261120-failles-php-nginx2root-corriger-serveur-ubuntu)。

---

*照片：[Panumas Nikhomkhai](https://www.pexels.com/photo/1148820/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，今晚在SSH上，一台服务器接着一台*
