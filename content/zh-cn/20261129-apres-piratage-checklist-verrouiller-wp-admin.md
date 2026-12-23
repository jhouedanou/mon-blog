---
title: "被黑之后：锁好wp-admin的检查清单"
createdAt: "2026-11-29T09:00:00Z"
image: "/images/articles/pexels-5380664.webp"
description: "网站被黑后怎样保护WordPress后台：双重验证、Duplicator残留文件、删除WP File Manager。附上命令。"
searchIntent: "网站被黑后，怎样保护WordPress后台（wp-admin）？网站清理干净后，还要检查哪些门？"
tags: ["教程", "wordpress", "安全", "开发"]
---

10月，我讲过怎样[找出攻击者是从哪里进入WordPress网站的](/zh-cn/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)，并答应写个后续，因为找到那扇门还不够，你还得确认没有另外一扇。常常有三扇门是开着的：没有双重验证的wp-admin、留在服务器上的Duplicator残留文件，以及还装着的WP File Manager插件。

下面是检查清单，附带命令。

## 检查清单

1. 为每个管理员开启双重验证，并确认他们真的设置好了。
2. 删除多余的管理员账户，并关闭所有会话。
3. 删除Duplicator的安装文件和归档。
4. 卸载WP File Manager，或者任何其他文件管理器。
5. 只要做得到，就把`wp-login.php`限制给你自己的IP地址，并封锁`xmlrpc.php`。
6. 关闭后台的文件编辑器和插件安装功能。

和上一篇一样，在你确定网站干净之前，`wp`命令都在不加载插件和主题的情况下运行：

```bash
wp() { command wp --path=/var/www/mysite --skip-plugins --skip-themes "$@"; }
```

## 1. 双重验证，要来真的

在上一篇讲的那个网站上，是一个被猜中的密码打开了门，而双重验证能让这扇门一直关着，哪怕密码已经泄露。WordPress没有自带这个功能，需要装插件。最简单的是[Two Factor](https://wordpress.org/plugins/two-factor/){target="_blank" rel="noopener"}，由WordPress的贡献者开发，[WordPress.org自己的账户也在用](https://make.wordpress.org/meta/2022/12/22/two-factor-auth-progress-for-wordpress-org/){target="_blank" rel="noopener"}。

```bash
wp plugin install two-factor --activate
```

但光装插件，谁也保护不了。每个用户都得在自己的个人资料里开启双重验证（身份验证器应用、邮件验证码或备用码），而且这个插件[没有强制开启的设置](https://github.com/WordPress/two-factor/issues/255){target="_blank" rel="noopener"}。所以你得一个账户一个账户地检查，看谁真的开了：

```bash
for id in $(wp user list --role=administrator --field=ID); do
  login=$(wp user get "$id" --field=user_login)
  methods=$(wp user meta get "$id" _two_factor_enabled_providers --format=json 2>/dev/null)
  case "$methods" in ''|'""'|'[]'|'null') echo "$login : NO 2FA" ;; *) echo "$login : $methods" ;; esac
done
```

只要有一个管理员显示“NO 2FA”，门就对所有人开着。要么他今天就设置好，要么他就失去管理员角色。还要想到备用码，因为一个编辑换了手机，又没保存备用码，就再也登录不了了。

## 2. 少一点管理员，一个会话都不留

这是最基本的整理工作，但我每次都做。列出管理员和他们的创建日期：

```bash
wp user list --role=administrator --fields=ID,user_login,user_email,user_registered
```

如果某个账户是在攻击当天创建的，或者没人认得，就删掉（它的内容转给一个真实账户）。如果某个编辑拿着管理员角色，只是“因为这样省事”，就把他改回编辑：

```bash
wp user delete <suspect-ID> --reassign=<real-admin-ID>
wp user set-role <username> editor
```

然后更换`wp-config.php`里的密钥，让所有人都退出登录，包括攻击者：

```bash
wp config shuffle-salts
```

## 3. Duplicator的残留文件

[Duplicator](https://wordpress.org/plugins/duplicator/){target="_blank" rel="noopener"}用来复制或搬迁网站。它会生成一个归档，里面是整个网站，包括数据库，还有一个`installer.php`文件，负责在新服务器上把它解包。问题出在之后。如果迁移结束时没人点“Remove Installation Files”，这些文件就会留在网站根目录，谁知道文件名谁就能访问。而且[删掉插件并不会删掉它们](https://duplicator.com/knowledge-base/do-i-need-to-do-anything-after-step-4-is-completed/){target="_blank" rel="noopener"}。

这不是纸上谈兵。旧版本的Duplicator没有好好清理`installer.php`，结果[不用登录就能执行代码](https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/duplicator/duplicator-130-unauthenticated-remote-code-execution){target="_blank" rel="noopener"}。2022年，另一个漏洞[把完整归档的地址给了匿名访客](https://nvd.nist.gov/vuln/detail/CVE-2022-2551){target="_blank" rel="noopener"}（在1.4.7版中修复）。2020年2月，Wordfence拦下了[60,000多次下载`wp-config.php`的尝试](https://www.wordfence.com/blog/2020/02/active-attack-on-recently-patched-duplicator-plugin-vulnerability-affects-over-1-million-sites/){target="_blank" rel="noopener"}，利用的是Duplicator的一个漏洞，而这个插件装在一百多万个网站上。有了`wp-config.php`，攻击者就有了数据库密码。

在网站根目录和插件的备份文件夹里找残留文件：

```bash
cd /var/www/mysite
find . -maxdepth 3 \( -name 'installer.php' -o -name 'installer-backup.php' \
  -o -name 'installer-bootlog_*' -o -name '*_archive.zip' -o -name '*_archive.daf' \
  -o -name 'dup-installer' \) -print
ls -la wp-content/backups-dup-lite wp-content/backups-dup-pro wp-snapshots 2>/dev/null
```

删除之前，先看看日志，查查有没有人已经来找过：

```bash
zgrep -h -E 'installer(-backup)?\.php|_archive\.(zip|daf)|dup-installer|action=duplicator_download' ~/investigation/logs/*
```

如果某一行是对归档的`200`响应，来自一个你不认识的IP，就说明有人下载了网站的完整副本。这种情况下，数据库密码也要改（并更新`wp-config.php`），还有数据库里或插件设置里的所有密码和API密钥。

然后删除，并确认`https://yoursite.com/installer.php`真的返回`404`：

```bash
rm -rf installer.php installer-backup.php installer-bootlog_* *_archive.zip *_archive.daf dup-installer
curl -s -o /dev/null -w '%{http_code}\n' https://yoursite.com/installer.php
```

如果没有迁移计划，就把Duplicator也卸载掉。`backups-dup-lite`里的归档，如果你想留着，就放到你的电脑或外部存储上，不要放在网站的文件夹里。

## 4. WP File Manager，要卸载

[WP File Manager](https://wordpress.org/plugins/wp-file-manager/){target="_blank" rel="noopener"}会给后台加一个文件浏览器。没有FTP的时候很方便，但这也意味着，任何一个管理员账户，包括攻击者的，都能读取、修改和上传服务器上的PHP文件，完全不经过WordPress的任何设置。

而且这个插件曾经就是一个入口，连账户都不需要。2020年9月，Wordfence报告了一个漏洞，[正在被利用，而这个插件装在700,000多个网站上](https://www.wordfence.com/blog/2020/09/700000-wordpress-users-affected-by-zero-day-vulnerability-in-file-manager-plugin/){target="_blank" rel="noopener"}。一个示例文件`connector.minimal.php`，让任何人不用登录就能上传PHP文件，攻击者就在插件的`lib/files`文件夹里放了后门。这就是[CVE-2020-25213](https://nvd.nist.gov/vuln/detail/CVE-2020-25213){target="_blank" rel="noopener"}，在6.9版中修复。

如果网站上装了这个插件，先看看它有没有被利用过：

```bash
zgrep -h -E 'wp-file-manager/lib/php/connector|wp-file-manager/lib/files/' ~/investigation/logs/*
find wp-content/plugins/wp-file-manager/lib/files -type f 2>/dev/null
```

然后卸载它。偶尔需要动一下文件的时候，SFTP或SSH也能做同样的事，而且用的登录账户和WordPress完全无关。

```bash
wp plugin deactivate wp-file-manager && wp plugin delete wp-file-manager
```

其他文件管理器，以及可以在后台修改代码的插件，也照此处理。

## 5. 限制登录页面

如果管理员总是从同样的IP地址登录（办公室、固定IP、VPN），最有效的一招，就是把`wp-login.php`对其他所有人关上。没有登录，就没有管理员cookie，wp-admin也就没用了。用Nginx的话，在网站的`server`块里写：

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

不要用同样的方法关掉整个`/wp-admin/`文件夹，因为里面的`admin-ajax.php`也要为访客服务（表单、购物车、内容加载）。重新加载之前，用`sudo nginx -t`检查配置，再从另一个网络连接测试，确认页面真的返回`403`。

如果你的IP老是变，比如用4G上网，就跳过这一步。这时双重验证才是真正的锁，再加一个限制登录尝试次数的插件，至少能让日志不被淹没。

至于`xmlrpc.php`，只有在没有任何服务用它的时候才封锁，比如WordPress手机应用或Jetpack就会用到它。

## 6. 后台不再写代码

这是上一篇的结尾，我把它重新放进清单，因为在上一篇讲的那个网站上，攻击者从后台安装了他自己的插件。在`wp-config.php`里，至少要写上：

```php
define( 'DISALLOW_FILE_EDIT', true );
```

这会关闭插件和主题的文件编辑器。想更进一步的话，`DISALLOW_FILE_MODS`还会禁止从后台安装和更新插件，代价是以后更新都得通过SSH来做。注意，这些设置只管WordPress自己的工具，管不了已经装上的文件管理器，所以才有第4步。

## 我从中记住了什么

这三扇门，没有一扇需要未知漏洞或者天才黑客。一次做完却没清理的迁移，一个装过一次就忘了的插件，几个只靠密码保护的管理员，剩下的就交给那些扫遍所有WordPress网站的机器人了。

所以就这样吧，现在交到我手里的每个WordPress网站，不管有没有被黑过，我都会走一遍这份清单。

---

*照片：[Pexels](https://www.pexels.com/photo/5380664/){target="_blank" rel="noopener"}。*

---
*[Jean-Luc Houédanou](https://houedanou.com)，专门删别人的`installer.php`文件*
