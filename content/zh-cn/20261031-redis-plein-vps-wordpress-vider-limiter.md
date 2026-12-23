---
title: "Redis内存满了：清空它，再给它设上限"
createdAt: "2026-10-31T19:30:00Z"
description: "你的WordPress VPS上Redis内存满了？先清空，再用maxmemory和allkeys-lru给它设上限。附命令，以及它为什么一直涨。"
searchIntent: "WordPress VPS上（对象缓存）Redis内存满了，怎样用maxmemory和allkeys-lru清空并限制它？"
tags: ["教程", "linux", "系统管理", "wordpress", "开发"]
---

如果你的WordPress VPS上Redis内存满了，要怪默认设置，因为Redis没有内存上限，也什么都不删。所以WordPress的对象缓存会一直往里塞，直到占满全部内存。解决办法是两个设置：`maxmemory`用来设上限，`maxmemory-policy allkeys-lru`让Redis在达到上限时删除最少使用的键。想马上把内存拿回来，就用`FLUSHALL ASYNC`清空它。

## 我遇到的情况

在我的一台WordPress VPS上，Redis涨到了10.7 GB，里面有3900万个键。就一个缓存来说，这大得离谱。我用两行配置解决了它：`maxmemory`和`allkeys-lru`。

## Redis为什么一直涨

三件事叠加在一起：

- **默认没有上限。** 在64位系统上，`maxmemory`是0，所以Redis可以占用服务器的全部内存。
- **什么都不删。** 默认策略叫`noeviction`。没有空间的时候，Redis会拒绝新的写入，而不去删除键。
- **WordPress的键不过期。** WordPress把查询结果存在Redis里。其中很多键没有过期时间。用Redis Object Cache插件的话，默认没有设置最长有效期（`WP_REDIS_MAXTTL`是0）。

所以每个页面、每次搜索、每次[机器人来访](/zh-cn/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)都会增加键，而一个也不会消失。

内存满了，服务器就变慢。然后Linux会停掉一些程序来释放内存：有时是MySQL，有时就是Redis自己。如果设了上限却没有删除键的策略，WordPress就会收到错误`OOM command not allowed when used memory > 'maxmemory'`。

## 1. 查看Redis内存

用SSH连上服务器，然后：

```bash
redis-cli INFO memory | grep -E "used_memory_human|maxmemory_human|maxmemory_policy"
redis-cli INFO keyspace
free -h
```

- `used_memory_human`：Redis使用的内存。
- `maxmemory_human`：上限。`0B`表示“没有上限”。
- `maxmemory_policy`：Redis满了之后怎么做。
- `INFO keyspace`会给出每个数据库的键数量（`keys=`），以及其中有多少设了过期时间（`expires=`）。

如果Redis回答`NOAUTH`，说明它有密码保护：在`redis-cli`后面加上`-a 'your_password'`。

## 2. 用FLUSHALL ASYNC清空Redis

在这里，Redis只是一个缓存，里面的东西WordPress都能重建，所以清空它不会弄坏任何东西。只是在缓存重新填满的过程中，网站会稍微慢一点。

**注意：** 先确认Redis只用来做这件事。如果里面还存着服务器上另一个应用的会话或队列，它们也会被一并清掉。

```bash
redis-cli FLUSHALL ASYNC
```

`FLUSHALL`会清空Redis的所有数据库。`ASYNC`在后台释放内存，即使有几百万个键，Redis在清理期间也能继续响应。这个选项从Redis 4.0开始就有。

如果只想清空一个数据库，也就是网站用的那个（通常是数据库0）：

```bash
redis-cli -n 0 FLUSHDB ASYNC
```

清空并不能长久解决问题，因为没有上限的话，Redis还会再涨起来，所以有下一步。

## 3. 用maxmemory和allkeys-lru限制Redis

打开Redis的配置文件（在Debian和Ubuntu上是`/etc/redis/redis.conf`）。加上这两行，如果已经有了，就去掉前面的`#`：

```
maxmemory 512mb
maxmemory-policy allkeys-lru
```

然后重启Redis：

```bash
sudo systemctl restart redis-server
```

你也可以不重启就应用设置，然后把它保存到文件里：

```bash
redis-cli CONFIG SET maxmemory 512mb
redis-cli CONFIG SET maxmemory-policy allkeys-lru
redis-cli CONFIG REWRITE
```

`CONFIG REWRITE`会把设置写进`redis.conf`。没有这一步，下次重启设置就丢了。

**上限设多少？** 没有理想值，512 MB只是一个例子。给MySQL和PHP留够内存，从一个保守的值开始，再按第4步调整。

**为什么用`allkeys-lru`？** LRU是*least recently used*的缩写，意思是“最近最少使用”。Redis达到上限时，会删除很久没人读过的键，热门页面则留在缓存里。[Redis文档](https://redis.io/docs/latest/develop/reference/eviction/){target="_blank" rel="noopener"}说`allkeys-lru`是一个很好的默认选择。

不要用`volatile-lru`，它只删除设了过期时间的键，而WordPress的键大多没有。那样Redis的表现就会跟设成`noeviction`一样，拒绝写入。

## 4. 检查

几天之后：

```bash
redis-cli INFO memory | grep used_memory_human
redis-cli INFO stats | grep -E "keyspace_hits|keyspace_misses|evicted_keys"
```

- `used_memory_human`应该保持在上限以下。
- `evicted_keys`统计为腾出空间而删除的键。
- 缓存命中率是：`keyspace_hits` ÷（`keyspace_hits` + `keyspace_misses`）。如果它大幅下降，同时`evicted_keys`快速上升，说明上限太低：调高它。

## 5. 可选：给键设有效期

用Redis Object Cache插件的话，在`wp-config.php`里加上这一行：

```php
define( 'WP_REDIS_MAXTTL', 86400 ); // 24 hours at most
```

这样，没有过期时间的键就会在24小时后过期，Redis涨得也更慢。第3步的上限还是要留着，因为保护服务器的是它。

如果几个WordPress网站共用同一个Redis，就用`WP_REDIS_PREFIX`给每个网站设一个自己的前缀，免得它们的键混在一起。

## 要点

- 默认情况下，Redis既没有内存上限，也没有删除键的规则。
- `redis-cli FLUSHALL ASYNC`能清空它，又不会让它卡住。
- `maxmemory`和`allkeys-lru`能彻底解决问题。
- `CONFIG REWRITE`，或者直接修改`redis.conf`，能让设置在重启后保留下来。

既然都用SSH连上服务器了，也顺便看看PHP是不是最新的，这里讲了[怎样给PHP打补丁防范PHP2Shell](/zh-cn/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)。如果服务器上有WordPress网站被黑了，[它的日志会告诉你攻击者是怎么进来的](/zh-cn/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)。

**资料来源：**

- [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/){target="_blank" rel="noopener"}，Redis文档（`maxmemory`、淘汰策略、`INFO stats`）
- [FLUSHALL](https://redis.io/docs/latest/commands/flushall/){target="_blank" rel="noopener"}，Redis文档
- [redis.conf示例文件](https://github.com/redis/redis/blob/7.0/redis.conf){target="_blank" rel="noopener"}：默认为`noeviction`
- [Redis Object Cache的README](https://github.com/rhubarbgroup/redis-cache){target="_blank" rel="noopener"}：`WP_REDIS_MAXTTL`和`WP_REDIS_PREFIX`

---
*[Jean-Luc Houédanou](https://houedanou.com)*
