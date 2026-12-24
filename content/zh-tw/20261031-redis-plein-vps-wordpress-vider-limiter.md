---
title: "Redis記憶體滿了：清空它，再給它設上限"
createdAt: "2026-10-31T19:30:00Z"
description: "你的WordPress VPS上Redis記憶體滿了？先清空，再用maxmemory和allkeys-lru給它設上限。附命令，以及它為什麼一直漲。"
searchIntent: "WordPress VPS上（物件快取）Redis記憶體滿了，怎樣用maxmemory和allkeys-lru清空並限制它？"
tags: ["教學", "linux", "系統管理", "wordpress", "開發"]
---

如果你的WordPress VPS上Redis記憶體滿了，要怪預設設定，因為Redis沒有記憶體上限，也什麼都不刪。所以WordPress的物件快取會一直往裡塞，直到佔滿全部記憶體。解決辦法是兩個設定：`maxmemory`用來設上限，`maxmemory-policy allkeys-lru`讓Redis在達到上限時刪除最少使用的鍵。想馬上把記憶體拿回來，就用`FLUSHALL ASYNC`清空它。

## 我遇到的情況

在我的一台WordPress VPS上，Redis漲到了10.7 GB，裡面有3900萬個鍵。就一個快取來說，這大得離譜。我用兩行配置解決了它：`maxmemory`和`allkeys-lru`。

## Redis為什麼一直漲

三件事疊加在一起：

- **預設沒有上限。** 在64位系統上，`maxmemory`是0，所以Redis可以佔用伺服器的全部記憶體。
- **什麼都不刪。** 預設策略叫`noeviction`。沒有空間的時候，Redis會拒絕新的寫入，而不去刪除鍵。
- **WordPress的鍵不過期。** WordPress把查詢結果存在Redis裡。其中很多鍵沒有過期時間。用Redis Object Cache外掛的話，預設沒有設定最長有效期（`WP_REDIS_MAXTTL`是0）。

所以每個頁面、每次搜尋、每次[機器人來訪](/zh-tw/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)都會增加鍵，而一個也不會消失。

記憶體滿了，伺服器就變慢。然後Linux會停掉一些程式來釋放記憶體：有時是MySQL，有時就是Redis自己。如果設了上限卻沒有刪除鍵的策略，WordPress就會收到錯誤`OOM command not allowed when used memory > 'maxmemory'`。

## 1. 檢視Redis記憶體

用SSH連上伺服器，然後：

```bash
redis-cli INFO memory | grep -E "used_memory_human|maxmemory_human|maxmemory_policy"
redis-cli INFO keyspace
free -h
```

- `used_memory_human`：Redis使用的記憶體。
- `maxmemory_human`：上限。`0B`表示「沒有上限」。
- `maxmemory_policy`：Redis滿了之後怎麼做。
- `INFO keyspace`會給出每個資料庫的鍵數量（`keys=`），以及其中有多少設了過期時間（`expires=`）。

如果Redis回答`NOAUTH`，說明它有密碼保護：在`redis-cli`後面加上`-a 'your_password'`。

## 2. 用FLUSHALL ASYNC清空Redis

在這裡，Redis只是一個快取，裡面的東西WordPress都能重建，所以清空它不會弄壞任何東西。只是在快取重新填滿的過程中，網站會稍微慢一點。

**注意：** 先確認Redis只用來做這件事。如果裡面還存著伺服器上另一個應用的會話或佇列，它們也會被一併清掉。

```bash
redis-cli FLUSHALL ASYNC
```

`FLUSHALL`會清空Redis的所有資料庫。`ASYNC`在後台釋放記憶體，即使有幾百萬個鍵，Redis在清理期間也能繼續響應。這個選項從Redis 4.0開始就有。

如果只想清空一個資料庫，也就是網站用的那個（通常是資料庫0）：

```bash
redis-cli -n 0 FLUSHDB ASYNC
```

清空並不能長久解決問題，因為沒有上限的話，Redis還會再漲起來，所以有下一步。

## 3. 用maxmemory和allkeys-lru限制Redis

開啟Redis的配置檔案（在Debian和Ubuntu上是`/etc/redis/redis.conf`）。加上這兩行，如果已經有了，就去掉前面的`#`：

```
maxmemory 512mb
maxmemory-policy allkeys-lru
```

然後重啟Redis：

```bash
sudo systemctl restart redis-server
```

你也可以不重啟就應用設定，然後把它儲存到檔案裡：

```bash
redis-cli CONFIG SET maxmemory 512mb
redis-cli CONFIG SET maxmemory-policy allkeys-lru
redis-cli CONFIG REWRITE
```

`CONFIG REWRITE`會把設定寫進`redis.conf`。沒有這一步，下次重啟設定就丟了。

**上限設多少？** 沒有理想值，512 MB只是一個例子。給MySQL和PHP留夠記憶體，從一個保守的值開始，再按第4步調整。

**為什麼用`allkeys-lru`？** LRU是*least recently used*的縮寫，意思是「最近最少使用」。Redis達到上限時，會刪除很久沒人讀過的鍵，熱門頁面則留在快取裡。[Redis文件](https://redis.io/docs/latest/develop/reference/eviction/){target="_blank" rel="noopener"}說`allkeys-lru`是一個很好的預設選擇。

不要用`volatile-lru`，它只刪除設了過期時間的鍵，而WordPress的鍵大多沒有。那樣Redis的表現就會跟設成`noeviction`一樣，拒絕寫入。

## 4. 檢查

幾天之後：

```bash
redis-cli INFO memory | grep used_memory_human
redis-cli INFO stats | grep -E "keyspace_hits|keyspace_misses|evicted_keys"
```

- `used_memory_human`應該保持在上限以下。
- `evicted_keys`統計為騰出空間而刪除的鍵。
- 快取命中率是：`keyspace_hits` ÷（`keyspace_hits` + `keyspace_misses`）。如果它大幅下降，同時`evicted_keys`快速上升，說明上限太低：調高它。

## 5. 可選：給鍵設有效期

用Redis Object Cache外掛的話，在`wp-config.php`里加上這一行：

```php
define( 'WP_REDIS_MAXTTL', 86400 ); // 24 hours at most
```

這樣，沒有過期時間的鍵就會在24小時後過期，Redis漲得也更慢。第3步的上限還是要留著，因為保護伺服器的是它。

如果幾個WordPress網站共用同一個Redis，就用`WP_REDIS_PREFIX`給每個網站設一個自己的字首，免得它們的鍵混在一起。

## 要點

- 預設情況下，Redis既沒有記憶體上限，也沒有刪除鍵的規則。
- `redis-cli FLUSHALL ASYNC`能清空它，又不會讓它卡住。
- `maxmemory`和`allkeys-lru`能徹底解決問題。
- `CONFIG REWRITE`，或者直接修改`redis.conf`，能讓設定在重啟後保留下來。

既然都用SSH連上伺服器了，也順便看看PHP是不是最新的，這裡講了[怎樣給PHP打補丁防範PHP2Shell](/zh-tw/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)。如果伺服器上有WordPress網站被黑了，[它的日誌會告訴你攻擊者是怎麼進來的](/zh-tw/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)。

**資料來源：**

- [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/){target="_blank" rel="noopener"}，Redis文件（`maxmemory`、淘汰策略、`INFO stats`）
- [FLUSHALL](https://redis.io/docs/latest/commands/flushall/){target="_blank" rel="noopener"}，Redis文件
- [redis.conf示例檔案](https://github.com/redis/redis/blob/7.0/redis.conf){target="_blank" rel="noopener"}：預設為`noeviction`
- [Redis Object Cache的README](https://github.com/rhubarbgroup/redis-cache){target="_blank" rel="noopener"}：`WP_REDIS_MAXTTL`和`WP_REDIS_PREFIX`

---
*[Jean-Luc Houédanou](https://houedanou.com)*
