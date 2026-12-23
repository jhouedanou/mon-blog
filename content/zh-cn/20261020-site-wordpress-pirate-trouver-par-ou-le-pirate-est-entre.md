---
title: "WordPress网站被黑：他们是怎么进来的？"
createdAt: "2026-10-20T09:00:00Z"
image: "/images/articles/pexels-pixabay-276452.webp"
description: "WordPress网站被黑了？清理之前，先从服务器日志里找出入口：被猜中的管理员密码、通过wp-admin上传的插件。附全部命令。"
updatedAt: "2026-11-08"
searchIntent: "我的WordPress网站被黑了：首先该做什么，又怎么从服务器日志里查出攻击者是怎么进来的（管理员密码、插件、FTP）？"
tags: ["教程", "wordpress", "安全", "开发"]
---

WordPress网站被黑以后，在清理任何东西之前，先把服务器日志复制下来。然后找入口：一连串`POST /wp-login.php`后面跟着一次成功登录，说明密码被猜中了；紧接着出现`upload-plugin`，说明攻击者从后台装了他自己的插件。只要你还不知道他们是怎么进来的，他们就会走同一条路回来，哪怕你恢复了一份干净的备份。

我在一个必须救回来的网站上，发现的正是这种情况。下面是方法，命令都附上了。

## WordPress网站被黑，首先该做什么

第一反应是全部删掉，恢复备份，但这恰恰是抹掉证据、把门敞着的最好办法。按顺序来：

1. **复制日志**，马上就做。访问日志会轮转，根据主机商不同，几天前的文件会被压缩，然后删除。没有日志，就没有什么可调查的。
2. **把被黑的网站存档**（文件和数据库），带着感染原样保存。它留着攻击的痕迹。
3. **修改每个管理员的密码**，并让所有打开的会话失效。
4. **找到入口**，这篇文章剩下的部分讲的就是这个。
5. 做完这些，才清理或者恢复，然后把门关上。

在敲任何`wp`命令之前，有一点要小心。[WP-CLI](https://wp-cli.org/){target="_blank" rel="noopener"}会加载WordPress，也就是说它也会加载插件，包括攻击者的插件。它的代码可能会运行，或者把它的管理员账号从结果里藏起来。在被黑的网站上，运行WP-CLI一定要不加载插件和主题。最简单的办法是为整个会话设置一次：

```bash
wp() { command wp --path=/var/www/mysite --skip-plugins --skip-themes "$@"; }
```

然后，第1步到第3步，通过SSH执行：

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

`wp config shuffle-salts`会更换`wp-config.php`里的密钥，让所有登录cookie失效，包括攻击者的。`--prompt=user_pass`会询问新密码，不会把它留在你的shell历史里。每个管理员账号都重复一遍。

## 去哪里找服务器日志

WordPress不记录登录尝试。它只在数据库里保留打开的会话，带有日期、IP地址和浏览器（下面会细讲）。其余的证据都在网页服务器的访问日志里，它记录每一个请求：IP地址、日期、请求的页面、响应码。

| 服务器或面板 | 访问日志的常见位置 |
|---|---|
| Nginx | `/var/log/nginx/access.log` |
| Apache（Debian、Ubuntu） | `/var/log/apache2/access.log` |
| Apache（AlmaLinux、Rocky） | `/var/log/httpd/access_log` |
| cPanel | `/usr/local/apache/domlogs/<domain>`和`<domain>-ssl_log`；没有root权限时，`~/access-logs/`和`~/logs/` |
| CyberPanel（OpenLiteSpeed） | `/home/<domain>/logs/<domain>.access_log` |

在没有SSH的共享主机上，控制面板通常可以下载原始日志。把能拿到的全都拿下来，包括`.gz`文件，放到`~/investigation/logs/`里。下面的命令里，`zgrep`读压缩文件跟读普通文件一样，不管文件叫什么名字。

一行日志长这样（常见的“combined”格式）：

```
203.0.113.45 - - [12/Aug/2026:03:14:07 +0000] "POST /wp-login.php HTTP/1.1" 200 4521 "-" "Mozilla/5.0"
```

依次是：IP、日期、请求，然后是**响应码**（这里是`200`）。我们要找的就是这个响应码。

## 线索1：被猜中的管理员密码

密码错误时，`wp-login.php`会返回`200`，重新显示表单和一条错误信息。密码正确时，它返回`302`，也就是重定向到`/wp-admin/`。所以暴力破解会留下非常容易辨认的特征，几百个返回`200`的`POST`请求，然后是一个`302`。

统计每个IP地址的尝试次数：

```bash
zgrep -h 'POST /wp-login.php HTTP' ~/investigation/logs/* \
  | awk '{print $1}' | sort | uniq -c | sort -rn | head -20
```

找出成功的登录：

```bash
zgrep -h 'POST /wp-login.php HTTP' ~/investigation/logs/* | awk '$9 == 302'
```

`wp-login.php HTTP`这个模式会排除“忘记密码”页面（`wp-login.php?action=lostpassword`），因为它们也返回`302`。如果网站用了双因素认证，正确的密码会先返回`200`（要求输入验证码的页面），这时就要靠下一条线索和会话记录。

别只看`wp-login.php`。机器人也会走`xmlrpc.php`，这是旧的远程发布接口。它也接受用户名和密码，但总是返回`200`，不管尝试成不成功。`POST /xmlrpc.php`的数量不正常，就是一个警告信号，哪怕看不到任何`302`：

```bash
zgrep -h 'POST /xmlrpc.php' ~/investigation/logs/* \
  | awk '{print $1}' | sort | uniq -c | sort -rn | head
```

攻击者知道用户名，是因为WordPress自己把它交了出去：`/?author=1`会重定向到`/author/<name>/`，那往往就是用户名本身，而`/wp-json/wp/v2/users`（或`?rest_route=/wp/v2/users`）会列出发表过文章的作者。在那一连串尝试之前，找找这些请求。

最后，看看WordPress为每个管理员保留的会话：登录时间、IP和浏览器。

```bash
wp user session list <username> --fields=login_time,ip,ua
```

**怎么读结果：**

- **同一个IP多次失败，然后成功一次**：密码被猜中了。它太短，或者太常见。
- **`xmlrpc.php`上一连串请求，然后`wp-login.php`上只有一个`302`**：同样的情况。密码是通过`xmlrpc.php`找到的，然后用在登录页上，所以登录页没有失败记录。
- **一次成功的登录，哪里都没有失败记录，来自陌生的IP**：攻击者本来就有密码，可能是在别处重复使用的密码、钓鱼邮件，或者编辑电脑上的间谍软件。这就是[假冒Zoho续费邮件](/zh-cn/20260831-faux-mail-renouvellement-zoho-358-dollars)的套路，攻击者直接向你要密码，根本不用猜。

## 线索2：通过wp-admin上传的恶意插件

一旦成了管理员，攻击者就不需要漏洞了，因为WordPress给了他一个按钮，**插件 > 安装新插件 > 上传插件**。他传一个ZIP文件，WordPress装上它，攻击者的代码就在服务器上运行了。这次上传会经过一个特定的地址，而随后的激活会暴露插件文件夹的名字：

```bash
zgrep -h -E 'update\.php\?action=upload-(plugin|theme)' ~/investigation/logs/*
zgrep -h 'plugins.php?action=activate' ~/investigation/logs/*
```

一行`POST /wp-admin/update.php?action=upload-plugin`，如果团队里没有人做过，那就是攻击的第二步。还要找找内置的文件编辑器，攻击者会用它把代码塞进已有的插件或主题里。保存会经过`admin-ajax.php`，在日志里不显眼，但打开编辑器会留下痕迹：

```bash
zgrep -h -E 'plugin-editor\.php|theme-editor\.php' ~/investigation/logs/*
```

然后找到那些文件本身。攻击者可以伪造文件的修改日期，但伪造不了它的状态变更时间（`ctime`）。把`wp-content`里的PHP文件从新到旧列出来：

```bash
cd /var/www/mysite
find wp-content -name '*.php' -printf '%C+ %p\n' | sort -r | head -30
find wp-content/uploads -name '*.php'
```

第二条命令应该什么都不返回，因为媒体文件夹没有理由存放PHP。要小心，`chmod`、`chown`或者恢复备份也会更新`ctime`，所以要在动这些文件之前做这个搜索。

在日志里，对插件的某个PHP文件的请求，会显示它是什么时候、从哪里被使用的：

```bash
zgrep -h '/wp-content/plugins/PLUGIN-NAME/' ~/investigation/logs/*
```

别相信名字。恶意插件常常取一个让人放心的名字，跟某个有名的缓存、安全或者SEO插件很像。一个没有人装过的插件就是可疑的，哪怕它的名字叫“security”。

## 还原时间线

现在你手里有一两个IP地址了。把它们做过的一切按顺序提取出来：

```bash
cd ~/investigation/logs
zgrep -h '^203\.0\.113\.45 ' $(ls -tr) > ~/investigation/timeline.txt
```

`ls -tr`会把文件从旧到新排序，这样你就能从上往下读事件。`^`和结尾的空格可以避免抓到另一个开头相同的IP。如果是密码被猜中、接着上传插件，时间线是这样的：查用户名、尝试密码、登录、上传插件，然后是对它的PHP文件的调用。记下每一步的时间，因为它能告诉你哪份备份早于攻击。

有两个陷阱。攻击者经常在不同步骤之间换IP地址，如果线索断了，就按行为来搜，比如同一个浏览器（`User-Agent`），或者对恶意插件的请求。另外，如果网站在Cloudflare或者别的代理后面，第一列可能是代理的IP，不是攻击者的，除非服务器配置成记录真实地址。

也要检查数据库。有管理员权限的攻击者，经常会再建一个管理员账号，好在第一个密码被改掉以后还能进来：

```bash
wp user list --role=administrator --fields=ID,user_login,user_email,user_registered
```

如果有个账号是在攻击当天创建的，邮箱地址谁都不认识，先记下来，再删掉它。

## 如果日志里两样都没有

如果没有可疑的`302`，也没有上传，那攻击者就是从别的地方进来的。下面是最常见的特征：

| 入口 | 去哪里看 | 找什么 |
|---|---|---|
| 插件漏洞 | 访问日志 | 对`admin-ajax.php`或某个插件文件的`POST`请求，之前没有登录 |
| 被盗的FTP或SSH权限 | `/var/log/secure`（AlmaLinux），`/var/log/auth.log`或`journalctl -u ssh`（Debian、Ubuntu），面板的FTP日志 | 来自陌生IP的成功登录 |
| 主机账号被攻破 | 面板的登录历史 | 不是你打开的会话 |
| 被感染的邻居网站 | 同一账号下的其他网站 | 同一个恶意文件，时间更早，在别的地方 |
| PHP本身的漏洞，比如2026年10月的PHP2Shell | 已安装的PHP-FPM或mod_php版本 | 没有打补丁的版本：看[怎么给PHP打补丁防PHP2Shell](/zh-cn/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge) |

对第一条线索，WP-CLI可以把WordPress核心和官方目录里的插件跟原版对比。任何被修改或新增的文件都会显示出来：

```bash
wp core verify-checksums
wp plugin verify-checksums --all
```

如果WP-CLI找不到某个插件的校验和，说明它不在官方目录里。如果是付费插件或者定制插件，就跟开发商的全新副本手动对比。如果谁都不知道它从哪儿来的，那你可能已经找到元凶了。

## 把门关上

找到入口，却让它继续敞着，那就白找了。针对密码被猜中和通过wp-admin上传插件的情况，最低限度要做到：

- **每个管理员账号都用又长又唯一的密码**，再加上双因素认证。
- **减少管理员。** 编辑发文章不需要管理员角色。
- **不再从后台安装插件**，在`wp-config.php`里加上这一行，它会禁用文件编辑器、上传，以及插件和主题的安装与更新。

```php
define( 'DISALLOW_FILE_MODS', true );
```

代价是自动更新也会停掉，包括安全更新。以后更新就要通过SSH（`wp core update`、`wp plugin update --all`）或者你的部署流程来做。只有真的有人会去做，才选这个办法。

- **限制登录尝试次数**，如果没有东西在用`xmlrpc.php`（手机应用、Jetpack），就把它封掉。

这些设置要有用，前提是你先确认没有东西残留：一个被遗忘的插件、第二个管理员账号，或者一个会重新生成后门的脚本。这会是以后一篇文章的主题。

## 我从中记住的

在那个网站上，没有未知的漏洞，也没有天才黑客。管理员密码被猜中了，剩下的事WordPress代劳了，因为它让任何管理员点三下就能在服务器上安装代码。一切都在日志里，只要你在全部清空之前去读它们。

这些机器人并不针对哪个人。它们在每个网站上试同样的地址，包括已经不用WordPress的网站。这个博客[两年前](/zh-cn/20261018-migration-wordpress-nuxt-referencement-perdu-recupere)就离开了它，机器人还在找它的`wp-login.php`，这也是[我的博客老是撞上Cloudflare Workers CPU上限的原因](/zh-cn/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)。所以没有哪个网站小到不会被黑。

*2026年11月8日更新：入口的表格现在多了一行，PHP本身的漏洞，比如2026年10月21日修复的PHP2Shell（[PHP项目公告](https://www.php.net/archive/2026.php){target="_blank" rel="noopener"}）。*

---

*照片：[Pixabay](https://www.pexels.com/photo/276452/)，Pexels。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，日志读者，最好是在大扫除之前*
