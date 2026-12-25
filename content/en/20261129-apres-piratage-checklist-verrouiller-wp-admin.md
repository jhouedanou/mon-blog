---
title: "After a hack: the checklist to lock down wp-admin"
createdAt: "2026-11-29T09:00:00Z"
image: "/images/articles/pexels-5380664.webp"
description: "Securing the WordPress admin after a hack: two-factor authentication, leftover Duplicator files, removing WP File Manager. Commands included."
searchIntent: "How do I secure the WordPress admin (wp-admin) after a hack, and which doors should I check once the site is clean?"
tags: ["tutorial", "wordpress", "security", "development"]
---

::scene
---
draw: ["lock", "open"]
steps:
  - "Finding how the attacker got into a WordPress site isn't enough."
  - "You also have to check there isn't another door."
  - "Three are often left open."
  - "A wp-admin without two-factor authentication, leftover Duplicator files."
  - "And the WP File Manager plugin still installed."
---
::

In October, I explained how to [find how the attacker got into a WordPress site](/en/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre), and I promised a follow-up, because finding the door isn't enough, you also have to check there isn't another one. Three are often left open: a wp-admin without two-factor authentication, leftover Duplicator files on the server and the WP File Manager plugin still installed.

Here's the checklist, commands included.

::scene
---
draw: ["checklist", "Two-factor authentication", "Accounts and sessions", "Duplicator files", "WP File Manager", "wp-login.php", "File editor"]
steps:
  - "Turn on two-factor authentication for every administrator."
  - "Delete the extra accounts and Duplicator's files."
  - "Uninstall WP File Manager, restrict wp-login.php to your IP addresses."
  - "Turn off the file editor from the dashboard."
  - "The wp commands run without plugins or theme."
---
::

## The checklist

1. Turn on two-factor authentication for every administrator, and check they actually set it up.
2. Delete the extra administrator accounts and close every session.
3. Delete Duplicator's installer files and archives.
4. Uninstall WP File Manager, or any other file manager.
5. Restrict `wp-login.php` to your IP addresses when you can, and block `xmlrpc.php`.
6. Turn off the file editor and plugin installs from the dashboard.

As in the previous post, the `wp` commands run without plugins or theme, until you're sure the site is clean:

```bash
wp() { command wp --path=/var/www/mysite --skip-plugins --skip-themes "$@"; }
```

::scene
---
draw: ["terminal", "wp plugin install two-factor --activate", "NO 2FA"]
link: ["See Two Factor", "https://wordpress.org/plugins/two-factor/"]
steps:
  - "It keeps the door shut even when the password is known."
  - "The simplest is the Two Factor plugin."
  - "But installing the plugin protects nobody."
  - "Each user has to turn it on in their profile."
  - "An administrator showing 'NO 2FA' sets it up or loses the role."
---
::

## 1. Two-factor authentication, for real

On the site from the previous post, a guessed password opened the door, and two-factor authentication keeps it shut even when the password is known. It isn't built into WordPress, you need a plugin. The simplest is [Two Factor](https://wordpress.org/plugins/two-factor/){target="_blank" rel="noopener"}, developed by WordPress contributors and [used for WordPress.org's own accounts](https://make.wordpress.org/meta/2022/12/22/two-factor-auth-progress-for-wordpress-org/){target="_blank" rel="noopener"}.

```bash
wp plugin install two-factor --activate
```

But installing the plugin protects nobody. Each user has to turn on two-factor authentication in their profile (an authenticator app, a code by email or backup codes), and the plugin [has no setting to enforce it](https://github.com/WordPress/two-factor/issues/255){target="_blank" rel="noopener"}. So you have to check, account by account, who actually did it:

```bash
for id in $(wp user list --role=administrator --field=ID); do
  login=$(wp user get "$id" --field=user_login)
  methods=$(wp user meta get "$id" _two_factor_enabled_providers --format=json 2>/dev/null)
  case "$methods" in ''|'""'|'[]'|'null') echo "$login : NO 2FA" ;; *) echo "$login : $methods" ;; esac
done
```

An administrator showing "NO 2FA" keeps the door open for everyone. Either they set it up today, or they lose the Administrator role. And think about backup codes, because an editor who changes phones without keeping them won't be able to log in anymore.

::scene
---
draw: ["clean", "admins"]
steps:
  - "This is basic housekeeping, but I do it every time."
  - "List the administrators, with their creation date."
  - "An account created on the day of the attack gets deleted."
  - "The editor who has the Administrator role goes back to Editor."
  - "Then wp config shuffle-salts logs everyone out, attacker included."
---
::

## 2. Fewer administrators, no sessions left

This is basic housekeeping, but I do it every time. List the administrators, with their creation date:

```bash
wp user list --role=administrator --fields=ID,user_login,user_email,user_registered
```

An account created on the day of the attack, or that nobody recognizes, gets deleted (with its content reassigned to a real account). An editor who has the Administrator role "because it was simpler" goes back to Editor:

```bash
wp user delete <suspect-ID> --reassign=<real-admin-ID>
wp user set-role <username> editor
```

Then log everyone out, attacker included, by changing the secret keys in `wp-config.php`:

```bash
wp config shuffle-salts
```

::scene
---
draw: ["folder", "Duplicator", "out"]
steps:
  - "Duplicator creates an archive of the whole site and an installer.php file."
  - "Without cleanup, they stay at the root, open to anyone."
  - "In February 2020, more than 60,000 attempts to download wp-config.php."
  - "Look for leftovers, then check the logs to see if someone came."
  - "Then delete, and check that installer.php really returns 404."
---
::

## 3. Leftover Duplicator files

[Duplicator](https://wordpress.org/plugins/duplicator/){target="_blank" rel="noopener"} copies or moves a site. It creates an archive containing the whole site, database included, and an `installer.php` file that unpacks it on the new server. The problem is what comes after. If nobody clicks "Remove Installation Files" at the end of the migration, these files stay at the root of the site, open to anyone who knows their name. And [deleting the plugin doesn't delete them](https://duplicator.com/knowledge-base/do-i-need-to-do-anything-after-step-4-is-completed/){target="_blank" rel="noopener"}.

This isn't a theoretical worry. Old versions of Duplicator didn't clean up `installer.php` properly, which allowed [running code without being logged in](https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/duplicator/duplicator-130-unauthenticated-remote-code-execution){target="_blank" rel="noopener"}. In 2022, another flaw gave [the address of the full archive to an anonymous visitor](https://nvd.nist.gov/vuln/detail/CVE-2022-2551){target="_blank" rel="noopener"} (fixed in version 1.4.7). And in February 2020, Wordfence blocked [more than 60,000 attempts to download `wp-config.php`](https://www.wordfence.com/blog/2020/02/active-attack-on-recently-patched-duplicator-plugin-vulnerability-affects-over-1-million-sites/){target="_blank" rel="noopener"} through a Duplicator flaw, on a plugin installed on more than a million sites. With `wp-config.php`, the attacker has the database password.

Look for leftovers, at the root and in the plugin's backup folders:

```bash
cd /var/www/mysite
find . -maxdepth 3 \( -name 'installer.php' -o -name 'installer-backup.php' \
  -o -name 'installer-bootlog_*' -o -name '*_archive.zip' -o -name '*_archive.daf' \
  -o -name 'dup-installer' \) -print
ls -la wp-content/backups-dup-lite wp-content/backups-dup-pro wp-snapshots 2>/dev/null
```

Before deleting them, check the logs to see if someone already came looking:

```bash
zgrep -h -E 'installer(-backup)?\.php|_archive\.(zip|daf)|dup-installer|action=duplicator_download' ~/investigation/logs/*
```

A `200` line on an archive, from an IP you don't know, means someone downloaded a full copy of the site. In that case, also change the database password (and update `wp-config.php`), along with every password and API key that was in the database or in the plugin settings.

Then delete, and check that `https://yoursite.com/installer.php` really returns `404`:

```bash
rm -rf installer.php installer-backup.php installer-bootlog_* *_archive.zip *_archive.daf dup-installer
curl -s -o /dev/null -w '%{http_code}\n' https://yoursite.com/installer.php
```

If no migration is planned, uninstall Duplicator too. The archives in `backups-dup-lite`, if you want to keep them, go on your computer or on external storage, not in a folder of the site.

::scene
---
draw: ["swap", "WP File Manager", "SFTP"]
steps:
  - "WP File Manager adds a file explorer to the dashboard."
  - "Any administrator account, including an attacker's, can upload PHP files."
  - "A flaw was exploited in September 2020. It was on more than 700,000 sites."
  - "Uninstall it. SFTP or SSH do the same job."
  - "Do the same for other file managers."
---
::

## 4. WP File Manager, to uninstall

[WP File Manager](https://wordpress.org/plugins/wp-file-manager/){target="_blank" rel="noopener"} adds a file explorer to the dashboard. It's handy when you don't have FTP, but it means any administrator account, including an attacker's, can read, edit and upload PHP files on the server, without going through any of WordPress's settings.

And this plugin has already been a way in without even needing an account. In September 2020, Wordfence reported a flaw [exploited on a plugin installed on more than 700,000 sites](https://www.wordfence.com/blog/2020/09/700000-wordpress-users-affected-by-zero-day-vulnerability-in-file-manager-plugin/){target="_blank" rel="noopener"}. An example file, `connector.minimal.php`, let anyone upload a PHP file without logging in, and attackers dropped backdoors in the plugin's `lib/files` folder. That's [CVE-2020-25213](https://nvd.nist.gov/vuln/detail/CVE-2020-25213){target="_blank" rel="noopener"}, fixed in version 6.9.

If the plugin is on the site, first check whether it was used:

```bash
zgrep -h -E 'wp-file-manager/lib/php/connector|wp-file-manager/lib/files/' ~/investigation/logs/*
find wp-content/plugins/wp-file-manager/lib/files -type f 2>/dev/null
```

Then uninstall it. For the rare times you need to touch a file, SFTP or SSH do the same job, with a login that has nothing to do with WordPress.

```bash
wp plugin deactivate wp-file-manager && wp plugin delete wp-file-manager
```

Do the same for other file managers and for plugins that let you edit code from the dashboard.

::scene
---
draw: ["browser", "wp-login.php", "403"]
steps:
  - "If your IPs never change, close wp-login.php to the rest of the world."
  - "Don't close all of /wp-admin/: admin-ajax.php also serves visitors."
  - "Test from another connection that the page really returns 403."
  - "If your IP changes all the time, as with 4G, skip this step."
  - "Only block xmlrpc.php if no service uses it."
---
::

## 5. Restrict the login page

If the administrators always log in from the same IP addresses (the office, a fixed IP, a VPN), the most effective move is to close `wp-login.php` to the rest of the world. No login means no admin cookie, and wp-admin becomes useless. With Nginx, in the site's `server` block:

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

Don't close the whole `/wp-admin/` folder the same way, because `admin-ajax.php`, which lives there, also serves visitors (forms, carts, loading content). Check the configuration with `sudo nginx -t` before reloading, and test from another connection that the page really returns `403`.

If your IP changes all the time, as with a 4G connection, skip this step. Two-factor authentication is then the real lock, and a plugin that limits login attempts at least keeps the logs from drowning.

As for `xmlrpc.php`, only block it if no service uses it, like the WordPress mobile app or Jetpack.

::scene
---
draw: ["terminal", "define( 'DISALLOW_FILE_EDIT', true );"]
steps:
  - "The attacker had installed their own plugin from the dashboard."
  - "In wp-config.php, DISALLOW_FILE_EDIT turns off the file editor."
  - "DISALLOW_FILE_MODS also blocks installing plugins."
  - "Updates then happen over SSH."
  - "These settings don't cover a file manager that's already installed."
---
::

## 6. No more code from the dashboard

That was the end of the previous post, and I'm putting it back on the list because on the site from the previous post, the attacker installed their own plugin from the dashboard. In `wp-config.php`, at the very least:

```php
define( 'DISALLOW_FILE_EDIT', true );
```

This turns off the plugin and theme file editor. To go further, `DISALLOW_FILE_MODS` also blocks installing and updating plugins from the dashboard, with the trade-off that updates then happen over SSH. Careful, these settings only cover WordPress's own tools, not a file manager that's already installed, hence step 4.

::scene
---
draw: ["shield"]
steps:
  - "None of these three doors needs a genius hacker."
  - "A migration without cleanup, a forgotten plugin, a password alone."
  - "The bots that crawl every WordPress site do the rest."
  - "So there you go, I run this checklist on every site I'm handed."
  - "Hacked or not."
---
::

## What I take away from it

None of these three doors needs an unknown flaw or a genius hacker. A migration finished without cleaning up, a plugin installed once and forgotten, administrators protected by a password alone, and the bots that crawl every WordPress site do the rest.

So there you go, I now run this checklist on every WordPress site I'm handed, hacked or not.

---

*Photo: [Pexels](https://www.pexels.com/photo/5380664/){target="_blank" rel="noopener"}.*

---
*[Jean-Luc Houédanou](https://houedanou.com), who deletes other people's `installer.php` files*
