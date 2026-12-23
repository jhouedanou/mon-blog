---
title: "Redis記憶體爆滿：清空佢，再設個上限"
createdAt: "2026-10-31T19:30:00Z"
description: "你部WordPress VPS上面嘅Redis記憶體爆滿？清空佢先，再用maxmemory同allkeys-lru設個上限。有齊指令，同埋佢點解不停咁大。"
searchIntent: "WordPress VPS上面（物件快取）嘅Redis記憶體爆滿，點樣用maxmemory同allkeys-lru清空同限制佢？"
tags: ["教學", "linux", "系統管理", "wordpress", "開發"]
---

如果你部WordPress VPS上面嘅Redis記憶體爆滿，要怪就怪預設設定，因為Redis冇記憶體上限，又乜都唔刪。所以WordPress嘅物件快取會不停塞嘢入去，直到佔晒所有RAM。解決方法係兩個設定：`maxmemory`用嚟設上限，`maxmemory-policy allkeys-lru`令Redis去到上限嗰陣刪走最少用嘅key。想即刻攞返啲記憶體，就用`FLUSHALL ASYNC`清空佢。

## 我遇到嘅情況

喺我其中一部WordPress VPS上面，Redis大到10.7 GB，有3900萬個key。淨係一個快取嚟講，真係好誇張。我用兩行嘢搞掂咗佢：`maxmemory`同`allkeys-lru`。

## Redis點解不停咁大

三樣嘢加埋一齊：

- **預設冇上限。** 喺64位元系統，`maxmemory`係0，所以Redis可以攞晒部伺服器嘅記憶體。
- **乜都唔會刪。** 預設策略叫`noeviction`。冇晒位嗰陣，Redis會拒絕新嘅寫入，而唔會刪走啲key。
- **WordPress嘅key唔會過期。** WordPress將查詢結果擺喺Redis度，當中好多key都冇過期時間。用Redis Object Cache外掛嘅話，預設冇設最長有效期（`WP_REDIS_MAXTTL`係0）。

所以每一頁、每次搜尋、每次[bot到訪](/zh-hk/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)都會加多啲key，但係一個都唔會走。

RAM一滿，部伺服器就會慢。跟住Linux會停咗啲程式嚟騰返啲記憶體：有時係MySQL，有時就係Redis自己。如果有設上限但係冇刪key嘅策略，WordPress就會收到錯誤`OOM command not allowed when used memory > 'maxmemory'`。

## 1. 度吓Redis用咗幾多記憶體

用SSH連入伺服器，然後：

```bash
redis-cli INFO memory | grep -E "used_memory_human|maxmemory_human|maxmemory_policy"
redis-cli INFO keyspace
free -h
```

- `used_memory_human`：Redis用緊嘅記憶體。
- `maxmemory_human`：上限。`0B`即係「冇上限」。
- `maxmemory_policy`：Redis滿咗之後會點做。
- `INFO keyspace`會畀你睇每個資料庫有幾多個key（`keys=`），同埋有幾多個設咗過期時間（`expires=`）。

如果Redis答你`NOAUTH`，即係佢有密碼保護：喺`redis-cli`後面加`-a 'your_password'`。

## 2. 用FLUSHALL ASYNC清空Redis

喺呢度，Redis淨係個快取，入面嘅嘢WordPress全部都可以重新整返，所以清空佢唔會整壞任何嘢。只係快取慢慢裝返滿嗰陣，個網站會慢少少。

**小心：** 先確認Redis淨係用嚟做呢樣嘢。如果入面仲有伺服器上另一個應用程式嘅session或者queue，都會一齊清埋。

```bash
redis-cli FLUSHALL ASYNC
```

`FLUSHALL`會清空Redis嘅所有資料庫。`ASYNC`喺背景釋放記憶體，就算有幾百萬個key，Redis清理嗰陣都繼續有反應。呢個選項由Redis 4.0開始就有。

如果淨係想清空一個資料庫，即係個網站用嗰個（多數係資料庫0）：

```bash
redis-cli -n 0 FLUSHDB ASYNC
```

清空佢唔係長遠嘅解決方法，因為冇上限嘅話，Redis又會再大返，所以要做埋下一步。

## 3. 用maxmemory同allkeys-lru限制Redis

打開Redis嘅設定檔（喺Debian同Ubuntu係`/etc/redis/redis.conf`）。加呢兩行，如果本身已經有，就刪走前面嘅`#`：

```
maxmemory 512mb
maxmemory-policy allkeys-lru
```

跟住重新啟動Redis：

```bash
sudo systemctl restart redis-server
```

你亦都可以唔重新啟動就套用設定，然後將佢存入個檔案：

```bash
redis-cli CONFIG SET maxmemory 512mb
redis-cli CONFIG SET maxmemory-policy allkeys-lru
redis-cli CONFIG REWRITE
```

`CONFIG REWRITE`會將啲設定寫入`redis.conf`。冇咗呢步，下次重新啟動就會冇晒。

**上限設幾多？** 冇所謂理想數值，512 MB只係個例子。留夠RAM畀MySQL同PHP，由一個保守嘅數值開始，再用第4步去調整。

**點解用`allkeys-lru`？** LRU即係*least recently used*，「最近最少用」。Redis去到上限嗰陣，會刪走好耐都冇人讀過嘅key，而受歡迎嘅頁面就留喺快取。[Redis文件](https://redis.io/docs/latest/develop/reference/eviction/){target="_blank" rel="noopener"}話`allkeys-lru`係一個好嘅預設選擇。

唔好用`volatile-lru`，佢淨係刪有過期時間嘅key，但係WordPress嘅key大部分都冇。咁Redis就會好似設咗`noeviction`一樣，拒絕寫入。

## 4. 檢查

幾日之後：

```bash
redis-cli INFO memory | grep used_memory_human
redis-cli INFO stats | grep -E "keyspace_hits|keyspace_misses|evicted_keys"
```

- `used_memory_human`應該keep住喺上限以下。
- `evicted_keys`係計為咗騰位而刪走嘅key。
- 快取命中率係：`keyspace_hits` ÷（`keyspace_hits` + `keyspace_misses`）。如果佢跌咗好多，而`evicted_keys`又升得好快，即係個上限太低：調高佢。

## 5. 可選：幫啲key設有效期

用Redis Object Cache外掛嘅話，喺`wp-config.php`加呢行：

```php
define( 'WP_REDIS_MAXTTL', 86400 ); // 24 hours at most
```

咁樣，冇過期時間嘅key就會喺24個鐘之後過期，Redis亦都大得慢啲。第3步嘅上限照樣要留低，因為保護到部伺服器嘅係佢。

如果幾個WordPress網站共用同一個Redis，就用`WP_REDIS_PREFIX`幫每個網站設個自己嘅前綴，費事啲key撈亂晒。

## 重點

- 預設情況下，Redis冇記憶體上限，又冇刪key嘅規則。
- `redis-cli FLUSHALL ASYNC`可以清空佢，又唔會塞死佢。
- `maxmemory`同`allkeys-lru`可以一次過搞掂個問題。
- `CONFIG REWRITE`，或者直接改`redis.conf`，可以令設定喺重新啟動之後仲喺度。

趁你用SSH連住部伺服器，順手睇埋PHP係咪最新，呢度有講[點樣幫PHP打補丁防PHP2Shell](/zh-hk/20261021-php2shell-mettre-a-jour-php-debian-ubuntu-sans-forge)。如果伺服器上面有WordPress網站畀人黑咗，[佢啲log會話畀你知黑客係點樣入嚟](/zh-hk/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre)。

**資料來源：**

- [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/){target="_blank" rel="noopener"}，Redis文件（`maxmemory`、淘汰策略、`INFO stats`）
- [FLUSHALL](https://redis.io/docs/latest/commands/flushall/){target="_blank" rel="noopener"}，Redis文件
- [redis.conf範例檔案](https://github.com/redis/redis/blob/7.0/redis.conf){target="_blank" rel="noopener"}：預設係`noeviction`
- [Redis Object Cache嘅README](https://github.com/rhubarbgroup/redis-cache){target="_blank" rel="noopener"}：`WP_REDIS_MAXTTL`同`WP_REDIS_PREFIX`

---
*[Jean-Luc Houédanou](https://houedanou.com)*
