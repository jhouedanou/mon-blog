---
title: "PHP漏洞和nginx2root：给你的Ubuntu服务器打补丁"
createdAt: "2026-11-20T18:00:00Z"
image: "/images/articles/pexels-brett-sayles-2881229.webp"
description: "PHP会话的两个严重漏洞，nginx里的nginx2root：给运行Ubuntu 22.04或更新版本的服务器打补丁，要通过SSH粘贴的命令都在这里。"
searchIntent: "怎么通过SSH在Ubuntu服务器上修复PHP会话漏洞（CVE-2026-115560、CVE-2026-126714）和nginx2root（CVE-2026-123007）？"
tags: ["教程", "安全", "php", "nginx", "linux"]
---

7月我写过，[开发者真正的工作就是撞墙](/zh-cn/20260707-je-suis-encore-vivant)。我现在还是这么想，不过这墙是越来越多了。

一个月前，我花了一个晚上给[PHP2Shell](/zh-cn/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)打补丁。我以为能清静到圣诞节，结果只撑了三十天。幸好我有信仰，还有喀麦隆的网络喜剧人（Takam、Les Baos、Eric le Retour、Neil Cruz……），让这些孤独的时刻好过一点。这期间，我在2017款iMac上装了Omarchy，之前已经装过[同一年的MacBook Pro](/zh-cn/20261013-retournement-de-veste-omarchy-macbook-pro-2017)。

这个星期，PHP又有两个新的严重漏洞，nginx有一个，还有一个Linux内核要保持更新。你需要把nginx升到1.31.9（或者安装Ubuntu修补过的软件包），把PHP升到8.2.36、8.3.37、8.4.28或8.5.13，关闭`session.upload_progress`，然后重启服务器。一共三段命令，通过SSH粘贴进去，每台服务器十分钟。

**长话短说：**

- **PHP**：会话里有两个漏洞，评分9.2分（满分10分），2026年11月19日在PHP 8.5.13、8.4.28、8.3.37和8.2.36中修复。
- **nginx**：HTTP/2里的一个内存破坏漏洞，是nginx2root攻击链的第一环，11月18日在nginx 1.31.9和1.30.7中修复。
- **目前没有已知的攻击**，两边都没有。现在正是打补丁的好时候。
- **本文的命令**适用于Ubuntu 22.04或更新版本。

## 这次坏的是什么

### PHP的两个漏洞

两个都影响会话，也就是用来记住访客已经登录的机制。两个的评分都是9.2分（满分10分），在某些条件下，攻击者可以在服务器上执行代码。

- **[CVE-2026-115560](https://github.com/php/php-src/security/advisories/GHSA-658j-r8rw-q6mx){target="_blank" rel="noopener"}**：PHP可以用三种格式写入会话。如果会话用一种格式写入、用另一种格式读回，攻击者就能往里面塞进精心构造的数据。入口是`session.upload_progress`，也就是跟踪文件上传进度的选项。有问题的代码可以追溯到2012年发布的PHP 5.4。
- **[CVE-2026-126714](https://github.com/php/php-src/security/advisories/GHSA-fm2m-fjf5-v3cp){target="_blank" rel="noopener"}**：如果会话文件的写入在不凑巧的时刻被打断，文件里就混着两个会话的内容，而PHP读回来时会当它是有效的。这段代码可以追溯到2001年发布的PHP 4.1。

这些漏洞比PHP2Shell更难利用。[PHP项目](https://www.php.net/archive/2026.php#2026-11-18-1){target="_blank" rel="noopener"}说，这次发布中的严重漏洞需要特定或不常见的配置，而且应用里还得有攻击者能够重用的代码。目前没有人报告攻击。

“两个漏洞”也是一种客气的数法，因为根据[PHP更新日志](https://www.php.net/ChangeLog-8.php){target="_blank" rel="noopener"}，11月19日的版本一共修复了18个漏洞。我给你看的是最严重的两个，其余十六个跟着同一次更新一起来，所以你不用去认识它们。

### nginx2root攻击链里的nginx漏洞

**CVE-2026-123007**是nginx的HTTP/2模块里的一个内存破坏漏洞。[nginx](https://nginx.org/en/security_advisories.html){target="_blank" rel="noopener"}把它评为“major”，从1.9.5到1.31.8的所有版本都受影响。1.9.5版是2015年的，所以受影响的是十一年的nginx。前提是启用了HTTP/2，这在HTTPS网站上很常见。

[Xint](https://xint.io/blog/nginx2root-remote-code-execution){target="_blank" rel="noopener"}的研究人员把五个nginx漏洞串在一起，这个也在内，起名叫nginx2root。为了变成root，也就是机器的管理员，他们的攻击链最后用到了Linux内核里的一个漏洞，所以本文才有第三段命令。

这里同样没有已知的攻击。根据[StepSecurity](https://www.stepsecurity.io/blog/cve-2026-123007-nginx-http2-rce){target="_blank" rel="noopener"}的说法，要发动攻击，得在不到一小时内向一台负载很低的服务器发送大约119 GiB的数据。随便来个机器人可做不到。

而且跟PHP一样，“一个漏洞”是简化的说法，因为nginx 1.31.9修复了十个。

| 软件 | 主要漏洞 | 已修复版本 | 日期 |
|---|---|---|---|
| PHP | CVE-2026-115560和CVE-2026-126714（会话） | 8.5.13, 8.4.28, 8.3.37, 8.2.36 | 2026年11月19日 |
| nginx | CVE-2026-123007（HTTP/2，nginx2root） | 1.31.9（主线版），1.30.7（稳定版） | 2026年11月18日 |

根据[Netcraft 2026年9月的调查](https://www.netcraft.com/blog/september-2026-web-server-survey){target="_blank" rel="noopener"}，面向互联网的计算机有44%在运行nginx，所以受影响的人很多。

## 开始之前

这三段命令适用于**Ubuntu 22.04或更新版本**。先检查一下：

```bash
lsb_release -ds
```

然后切换到root，并刷新软件包列表：

```bash
sudo -i
```

```bash
apt-get update
```

最后，查一下你的nginx是从哪里来的。答案决定你是执行第1段，还是跳过它。这条命令来自[Laravel Forge的操作步骤](https://laravel.com/forge/docs/knowledge-base/nginx-to-root){target="_blank" rel="noopener"}：

```bash
dpkg-query -W -f='${Version}  ${Maintainer}\n' nginx
```

| 这一行包含 | 你的nginx来自 | 该怎么做 |
|---|---|---|
| `sury.org` | Ondřej Surý的仓库 | 第1段 |
| `nginx-packaging@f5.com` | nginx.org官方仓库 | 第1段（它只会做更新） |
| `Ubuntu` | Ubuntu的软件包 | 跳过第1段 |

如果你管理好几台服务器，PHP2Shell那篇文章里[在整批服务器上执行同一条命令](/zh-cn/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)的方法，这里也能用。

## 第1段：更新nginx

这一段适用于nginx来自Ondřej Surý的仓库（`ondrej/nginx`）或nginx.org官方仓库的服务器。如果你的nginx来自Ubuntu的软件包，就跳过它：第3段会更新它，因为Ubuntu已经发布了修复（[USN-9159-1](https://ubuntu.com/security/notices/USN-9159-1){target="_blank" rel="noopener"}和[USN-9182-1](https://ubuntu.com/security/notices/USN-9182-1){target="_blank" rel="noopener"}）。

### 在DigitalOcean还是别处，有什么不同

我找过专门针对DigitalOcean的操作步骤，没有找到任何相关文档。关键在于nginx是谁装的，跟哪家主机商无关。有三种情况：

- **2026年4月底以前由Laravel Forge创建的服务器**，在DigitalOcean或任何别的地方都一样：nginx来自Ondřej Surý的仓库。你得移除这个源，因为这个仓库已经被删掉，永远不会提供修复后的版本。注意，只移除源就行，不需要卸载nginx软件包，[Forge的操作步骤](https://laravel.com/forge/docs/knowledge-base/nginx-to-root){target="_blank" rel="noopener"}也没有这样要求。另外，平时用的命令`add-apt-repository --remove`会失败，因为仓库已经不存在了，所以第1段是手动删除那个文件。较新的Forge服务器已经在用nginx.org了。
- **没有用Forge配置的DigitalOcean Droplet**：nginx来自Ubuntu的软件包，DigitalOcean通过[自己的镜像](https://docs.digitalocean.com/products/droplets/details/mirrors/){target="_blank" rel="noopener"}提供。`apt-get update`的时候看到`mirrors.digitalocean.com`而不是`archive.ubuntu.com`，别惊讶。跳过第1段。
- **别处，没有用Forge**：nginx通常来自Ubuntu的软件包。跳过第1段。

拿不准的时候，上一节的`dpkg-query`命令会给你答案。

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

应该看到：`test is successful`、`nginx/1.31.9`、`active`。

找个访问量小的时段执行这一段：换仓库会替换nginx软件包，如果配置测试失败，在你修好之前，你的网站都打不开。

这一段依次做了这些事：

1. **它备份**`/etc/nginx`，存到`/root`。如果有东西坏了，之前的配置就在那里。
2. **它移除`ondrej/nginx`这个源。** 这个仓库已经不存在了。Ondřej Surý在1月宣布[他将不再提供nginx](https://codeberg.org/oerdnj/deb.sury.org/issues/67){target="_blank" rel="noopener"}，因为他在里面再也找不到“快乐或满足”，4月他就把这件事了结了。这才叫转行转得正是时候。
3. **它添加nginx官方仓库**的主线分支，连同签名密钥，并让它优先于Ubuntu的软件包。这是[nginx文档](https://nginx.org/en/linux_packages.html){target="_blank" rel="noopener"}里描述的方法。
4. **它更新nginx**，同时保留你的配置文件（`--force-confold`）。
5. **它停用示例网站**，也就是官方软件包装上的那个（`default.conf`，里面是`server_name localhost`），免得它抢在你的某个网站前面应答。
6. **它测试配置，然后重启nginx。** 是完整重启，因为重新加载会让旧程序继续留在内存里。

**如果`nginx -t`失败**，并且指向某一行`load_module`，这很正常：旧仓库附带的模块（brotli、geoip、image-filter、xslt）在官方软件包里不存在。打开它指出的文件，用`#`把那一行注释掉（或者删除`/etc/nginx/modules-enabled/`里失效的链接），然后再执行一次`nginx -t && systemctl restart nginx`。如果你的配置用到了brotli，把`brotli`指令也注释掉。

## 第2段：更新PHP

```bash
apt-get install -y --only-upgrade -o Dpkg::Options::=--force-confold $(dpkg -l | awk '/^ii/ && $2 ~ /^php8\.[0-9]/ {print $2}')
sed -i 's/^;\?\s*session.upload_progress.enabled.*/session.upload_progress.enabled = Off/' /etc/php/*/fpm/php.ini
for s in $(systemctl list-units --type=service --no-legend 'php*-fpm*' | awk '{print $1}'); do systemctl restart $s; done
for v in /usr/bin/php8.*; do $v -v | head -1; done
grep -H "upload_progress.enabled" /etc/php/*/fpm/php.ini
```

应该看到：8.2.36、8.3.37、8.4.28或8.5.13，而且处处都是`= Off`。

这一段做了这些事：

1. **它更新所有已安装的PHP 8软件包**，不管什么版本，也不会装新的。
2. **它关闭`session.upload_progress`**，改的是每个PHP-FPM的`php.ini`。第一个漏洞走的就是这个选项，而关闭它也是针对第二个漏洞的推荐防护。PHP的修复已经默认关闭了它，但如果你的服务器上已经有明确的设置，还是以那个设置为准，所以不如自己写上。
3. **它重启每个PHP-FPM**，然后显示版本和这项设置。

两点说明。

**8.x.y这些版本号是`ondrej/php`仓库的版本号**，这个仓库对Ubuntu 22.04和24.04仍在维护。如果你的PHP来自Ubuntu的软件包，版本号几乎不会变（例如Ubuntu 24.04上的`8.3.6-0ubuntu0.24.04.14`）：Ubuntu只修复，不改版本号。截至今天，[Ubuntu已经修复了CVE-2026-126714](https://ubuntu.com/security/CVE-2026-126714){target="_blank" rel="noopener"}，但[还没有修复CVE-2026-115560](https://ubuntu.com/security/CVE-2026-115560){target="_blank" rel="noopener"}。这种情况下，保护你的就是`sed`那一行。不要跳过它。

**检查一下有没有哪个网站在自己的配置里又把这个选项打开了**：

```bash
grep -rn "upload_progress.enabled" /etc/php/*/fpm/pool.d/ /etc/php/*/fpm/conf.d/
find /home /var/www -name .user.ini -exec grep -Hn upload_progress {} + 2>/dev/null
```

没有输出：什么都不用做。否则，在它指出的文件里把值设为`Off`，然后重启PHP-FPM。这一段只改PHP-FPM：如果用的是Apache和mod_php，就在`/etc/php/*/apache2/php.ini`里做同样的修改，然后重启Apache。唯一会有损失的，是那些用PHP来显示文件上传进度条的网站。大多数网站在浏览器里处理，不会察觉任何区别。

## 第3段：更新Ubuntu和内核

```bash
uname -r
apt-get upgrade -y --with-new-pkgs -o Dpkg::Options::=--force-confold
[ -f /var/run/reboot-required ] && echo "REDEMARRAGE NECESSAIRE"
```

如果出现“Newer kernel available”界面，按回车确认。

然后，找个访问量小的时段（停机1到2分钟）：

```bash
reboot
```

重新登录以后：

```bash
uname -r; nginx -v; systemctl is-active nginx
systemctl list-units --type=service 'php*-fpm*' --no-legend
```

应该看到：更新的内核、1.31.9版的nginx、`active`和`running`。如果你跳过了第1段，nginx会保持它平时的Ubuntu版本号，因为Ubuntu打补丁不改版本号。再执行一次开头的`dpkg-query`命令：打过补丁的软件包，在Ubuntu 24.04上是`1.24.0-2ubuntu7.21`，在Ubuntu 22.04上是`1.18.0-6ubuntu14.24`。如果版本号更旧，说明软件包还没有到：过一阵子再执行一次第3段。

内核之所以重要，是因为nginx2root攻击链最后是靠一个Linux内核漏洞变成root的。根据Xint的说法，他们的文章发表时，这个内核漏洞还没有修复。今天的重启会装上所有已经发布的修复。等那个修复出来，你还得再执行一次这一段。

对服务器来说，“访问量小的时段”就是夜里。

## 大家问我的问题

### 这些漏洞已经有人在利用了吗？

没有，截至2026年11月20日，据我所知没有。无论是PHP项目的公告、nginx，还是研究人员，都没有报告任何真实攻击。上个月的PHP2Shell，修复还没出来就已经有人在利用了。这一次，你有一点点领先时间，拿它来打补丁吧。

### 我还在用PHP 8.1或更旧的版本，该怎么办？

PHP项目不再为这些分支发布新版本。Ubuntu仍然会修复Ubuntu 22.04上自带的PHP 8.1，但真正的解决办法是换到受支持的版本。在此之前，关闭`session.upload_progress`：第2段的`sed`那一行在所有版本上都有效。

### 不更新nginx，能防住nginx2root吗？

能防一部分。停用HTTP/2（`http2 off;`，如果nginx早于1.25.1，就把`http2`从`listen`那几行里去掉）可以切断通往主要漏洞的路，但挡不住同一版本里修复的另外九个，而且你的网站会变慢。它能帮你撑过一个晚上，但算不上解决办法。

### 真的必须重启服务器吗？

必须，因为只要旧内核还在运行，新内核就一点用都没有。算上一到两分钟的停机时间，选在你的访客睡觉的时候。

## 我就说到这里

这些漏洞从2001年和2012年起就在PHP里，从2015年起就在nginx里，这份工作越来越像是在某个星期五发现，你十年前装的东西从一开始就是坏的。如果烤面包、做木工或者养山羊对你有吸引力，现在就走吧，趁你的服务器还是最新的。

我呢，我留下，因为总得有人来粘贴这三段命令。还有，如果你有哪个网站已经来过不速之客，我在这里解释了[怎么找出黑客是从哪里进来的](/zh-cn/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)。

我就说到这里……下一个漏洞见，就说一个月后吧。

---

*照片：[Brett Sayles](https://www.pexels.com/photo/2881229/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，在下一个漏洞之前，还是开发者*
