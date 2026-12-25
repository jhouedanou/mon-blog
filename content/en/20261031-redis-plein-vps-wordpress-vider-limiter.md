---
title: "Redis memory full: empty it and cap it"
createdAt: "2026-10-31T19:30:00Z"
description: "Redis memory full on your WordPress VPS? Empty it, then cap it with maxmemory and allkeys-lru. The commands, and why it keeps growing."
searchIntent: "How do I empty and limit Redis when its memory is full on a WordPress VPS (object cache), with maxmemory and allkeys-lru?"
tags: ["tutorial", "linux", "sysadmin", "wordpress", "development"]
---

::scene
---
draw: ["server", "full", "Redis"]
steps:
  - "Redis memory is full on your WordPress VPS."
  - "By default, Redis has no memory limit and deletes nothing."
  - "The WordPress object cache fills it until it takes up all the RAM."
  - "The fix is two settings, maxmemory and allkeys-lru."
  - "To get the memory back right away, empty it with FLUSHALL ASYNC."
---
::

If Redis memory is full on your WordPress VPS, blame the defaults, because Redis has no memory limit and deletes nothing. So the WordPress object cache keeps filling it until it takes up all the RAM. The fix is two settings: `maxmemory`, to set a limit, and `maxmemory-policy allkeys-lru`, so that Redis deletes the least used keys when it reaches that limit. To get the memory back right away, empty it with `FLUSHALL ASYNC`.

::scene
---
draw: ["number", 10.7, "GB"]
steps:
  - "On one of my WordPress VPSes, Redis had grown."
  - "39 million keys."
  - "10.7 GB. For a simple cache, that's huge."
  - "I fixed it with two lines."
---
::

## What happened to me

On one of my WordPress VPSes, Redis had grown to 10.7 GB, with 39 million keys. For a simple cache, that's huge. I fixed it with two lines: `maxmemory` and `allkeys-lru`.

::scene
---
draw: ["curve", "", "RAM"]
steps:
  - "No limit by default, maxmemory is 0."
  - "Nothing gets deleted. When full, Redis refuses new writes."
  - "WordPress keys don't expire."
  - "Every page, every search, every bot visit adds keys."
  - "RAM full, the server slows down, then Linux stops programs."
---
::

## Why Redis keeps growing

Three things add up:

- **No limit by default.** On a 64-bit system, `maxmemory` is 0, so Redis can take all of the server's memory.
- **Nothing gets deleted.** The default policy is called `noeviction`. When there's no room left, Redis refuses new writes instead of deleting keys.
- **WordPress keys don't expire.** WordPress stores the results of its queries in Redis. Many of these keys have no expiry date. With the Redis Object Cache plugin, no maximum lifetime is set by default (`WP_REDIS_MAXTTL` is 0).

So every page, every search, every [bot visit](/en/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec) adds keys, and none go away.

When the RAM is full, the server slows down. Then Linux stops programs to free memory: sometimes MySQL, sometimes Redis itself. And if a limit exists but with no policy to delete keys, WordPress gets the error `OOM command not allowed when used memory > 'maxmemory'`.

::scene
---
draw: ["terminal", "redis-cli INFO memory", "redis-cli INFO keyspace", "free -h"]
steps:
  - "SSH into the server."
  - "INFO memory gives the memory used, the limit and the policy."
  - "A limit of 0B means 'no limit'."
  - "INFO keyspace counts the keys, and those with an expiry date."
---
::

## 1. Measure Redis memory

SSH into the server, then:

```bash
redis-cli INFO memory | grep -E "used_memory_human|maxmemory_human|maxmemory_policy"
redis-cli INFO keyspace
free -h
```

- `used_memory_human`: the memory Redis uses.
- `maxmemory_human`: the limit. `0B` means "no limit".
- `maxmemory_policy`: what Redis does when it's full.
- `INFO keyspace` gives, for each database, the number of keys (`keys=`) and how many have an expiry date (`expires=`).

If Redis answers `NOAUTH`, it's password-protected: add `-a 'your_password'` after `redis-cli`.

::scene
---
draw: ["clean", "Redis"]
steps:
  - "Here, Redis is only a cache, so emptying it breaks nothing."
  - "First check that it holds no sessions or queues."
  - "FLUSHALL ASYNC frees the memory in the background."
  - "Redis keeps responding during the cleanup."
  - "Without a limit, it will grow again."
---
::

## 2. Empty Redis with FLUSHALL ASYNC

Here, Redis is only a cache and WordPress can rebuild everything in it, so emptying it breaks nothing. The site is just a bit slower while the cache fills up again.

**Careful:** first check that Redis is only used for that. If it also holds sessions or queues for another app on the server, those will be wiped too.

```bash
redis-cli FLUSHALL ASYNC
```

`FLUSHALL` empties every Redis database. `ASYNC` frees the memory in the background, and even with millions of keys, Redis keeps responding during the cleanup. This option has been around since Redis 4.0.

To empty only one database, the site's (often database 0):

```bash
redis-cli -n 0 FLUSHDB ASYNC
```

Emptying fixes nothing in the long run, because without a limit, Redis will grow again, hence the next step.

::scene
---
draw: ["terminal", "maxmemory 512mb", "maxmemory-policy allkeys-lru"]
steps:
  - "Two lines in redis.conf, then restart Redis."
  - "512 MB is only an example. Leave enough RAM for MySQL and PHP."
  - "allkeys-lru deletes the keys nobody has read for a long time."
  - "Popular pages stay cached."
  - "Not volatile-lru: with WordPress, Redis would refuse writes."
---
::

## 3. Cap Redis with maxmemory and allkeys-lru

Open the Redis configuration (on Debian and Ubuntu: `/etc/redis/redis.conf`). Add these two lines, or remove the `#` in front if they're already there:

```
maxmemory 512mb
maxmemory-policy allkeys-lru
```

Then restart Redis:

```bash
sudo systemctl restart redis-server
```

You can also apply the setting without a restart, then save it to the file:

```bash
redis-cli CONFIG SET maxmemory 512mb
redis-cli CONFIG SET maxmemory-policy allkeys-lru
redis-cli CONFIG REWRITE
```

`CONFIG REWRITE` writes the settings to `redis.conf`. Without it, they are lost at the next restart.

**Which limit?** There's no ideal value, and 512 MB is only an example. Leave enough RAM for MySQL and PHP, start with a modest value, then adjust with step 4.

**Why `allkeys-lru`?** LRU means *least recently used*. When Redis reaches the limit, it deletes the keys nobody has read for a long time, and popular pages stay cached. The [Redis documentation](https://redis.io/docs/latest/develop/reference/eviction/){target="_blank" rel="noopener"} calls `allkeys-lru` a good default choice.

Don't use `volatile-lru`, which only deletes keys that have an expiry date, while with WordPress, most have none. Redis would then behave as if it were set to `noeviction`, and refuse writes.

::scene
---
draw: ["checklist", "used_memory_human", "evicted_keys", "keyspace_hits"]
steps:
  - "A few days later, two commands."
  - "used_memory_human should stay under the limit."
  - "evicted_keys counts the keys deleted to make room."
  - "If the hit rate drops while evicted_keys climbs, raise the limit."
---
::

## 4. Check

A few days later:

```bash
redis-cli INFO memory | grep used_memory_human
redis-cli INFO stats | grep -E "keyspace_hits|keyspace_misses|evicted_keys"
```

- `used_memory_human` should stay under the limit.
- `evicted_keys` counts the keys deleted to make room.
- The cache hit rate is: `keyspace_hits` ÷ (`keyspace_hits` + `keyspace_misses`). If it drops a lot while `evicted_keys` climbs fast, the limit is too low: raise it.

::scene
---
draw: ["clock", "24 hours"]
link: ["See Redis Object Cache", "https://github.com/rhubarbgroup/redis-cache"]
steps:
  - "With the Redis Object Cache plugin, one line in wp-config.php."
  - "Keys with no expiry date then expire after 24 hours."
  - "Redis grows more slowly."
  - "Keep the limit anyway, it's what protects the server."
---
::

## 5. Optional: a lifetime for keys

With the Redis Object Cache plugin, add this line to `wp-config.php`:

```php
define( 'WP_REDIS_MAXTTL', 86400 ); // 24 hours at most
```

Keys with no expiry date then expire after 24 hours and Redis grows more slowly. Keep the limit from step 3 anyway, because that's what protects the server.

If several WordPress sites share the same Redis, give each one its own prefix with `WP_REDIS_PREFIX`, so their keys don't get mixed up.

::scene
---
draw: ["lock"]
steps:
  - "By default, Redis has neither a memory limit nor a rule to delete keys."
  - "FLUSHALL ASYNC empties it without blocking it."
  - "maxmemory and allkeys-lru fix the problem for good."
  - "CONFIG REWRITE keeps the setting after a restart."
  - "While you're on the server over SSH, check that PHP is up to date too."
---
::

## Key points

- By default, Redis has neither a memory limit nor a rule to delete keys.
- `redis-cli FLUSHALL ASYNC` empties it without blocking it.
- `maxmemory` and `allkeys-lru` fix the problem for good.
- `CONFIG REWRITE`, or an edit to `redis.conf`, keeps the setting after a restart.

While you're on the server over SSH, also check that PHP is up to date, here's [how to patch PHP against PHP2Shell](/en/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge). And if a WordPress site on the server was hacked, [its logs tell you how the attacker got in](/en/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre).

**Sources:**

- [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/){target="_blank" rel="noopener"}, Redis documentation (`maxmemory`, eviction policies, `INFO stats`)
- [FLUSHALL](https://redis.io/docs/latest/commands/flushall/){target="_blank" rel="noopener"}, Redis documentation
- [Example redis.conf file](https://github.com/redis/redis/blob/7.0/redis.conf){target="_blank" rel="noopener"}: `noeviction` by default
- [Redis Object Cache README](https://github.com/rhubarbgroup/redis-cache){target="_blank" rel="noopener"}: `WP_REDIS_MAXTTL` and `WP_REDIS_PREFIX`

---
*[Jean-Luc Houédanou](https://houedanou.com)*
