---
title: "Checking the LiteSpeed cache: the curl -I trap"
createdAt: "2026-12-12T15:00:00Z"
image: "/images/articles/pexels-serveur-disques-1148820.webp"
description: "Check the LiteSpeed cache with the x-litespeed-cache header: what hit and miss mean, and why curl -I can show miss when the page is cached."
searchIntent: "How do you check that the LiteSpeed cache works on a WordPress site, read the x-litespeed-cache header, and why can a HEAD request (curl -I) give a false miss?"
tags: ["tutoriel", "sysadmin", "wordpress", "dev", "linux"]
---

::scene
---
draw: ["terminal", "curl -I https://example.com/", "x-litespeed-cache: miss"]
steps:
  - "My WordPress sites run with the LiteSpeed Cache plugin."
  - "To check that the cache was working, I ran curl -I on a page."
  - "The answer said miss. I thought the cache was useless."
  - "Yet in GET, the same page was coming out of the cache just fine."
  - "Read the x-litespeed-cache header in GET, twice in a row."
---
::

Okay, I'm a [freelance web developer in Abidjan](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}, and my WordPress sites run on a VPS with [CyberPanel and OpenLiteSpeed](/en/20260327-cpanel-cyberpanel-migration), with the LiteSpeed Cache plugin. To check that the cache was working, I ran `curl -I` on a page, and the answer said `miss`. I thought the cache was useless, when in GET the same page was coming out of the cache just fine.

To check the LiteSpeed cache, read the `x-litespeed-cache` header of a real GET request, twice in a row, without being logged in to the site.

![A row of hard drives in a server rack, with their green lights on](/images/articles/pexels-serveur-disques-1148820.webp)

::scene
---
draw: ["checklist", "miss", "hit", "no-cache", "no header"]
steps:
  - "miss: the page wasn't cached, LiteSpeed has just stored it."
  - "hit: the page comes from the cache, PHP and the database did no work."
  - "no-cache: the page was served without the cache, by an exclusion rule."
  - "No header at all: the cache configuration has a problem."
  - "With the QUIC.cloud CDN, the header is called x-qc-cache."
---
::

## What the x-litespeed-cache header says

When LiteSpeed Cache is active, every page sends back the `x-litespeed-cache` header. The [LiteSpeed documentation](https://docs.litespeedtech.com/lscache/lscwp/installation/){target="_blank" rel="noopener"} gives the values to know:

- **`miss`**: the page wasn't cached yet, and LiteSpeed has just stored it. That's normal on the first visit, or right after a purge.
- **`hit`**: the page comes from the cache, PHP and the database didn't do any work.
- **`x-litespeed-cache-control: no-cache`**: the page was served without the cache, on purpose, because of an exclusion rule.
- **No header at all**: according to the docs, the cache configuration has a problem.

If the site goes through the QUIC.cloud CDN, the header to look at is called `x-qc-cache`, with the same `hit` and `miss` values.

::scene
---
draw: ["sides", "HEAD", "GET"]
steps:
  - "curl -I sends a HEAD request, the headers of a GET without the content."
  - "In theory, you should see the same thing."
  - "On my server, curl -I answered miss, while the browser got hit."
  - "On the QUIC.cloud website, curl -I does return hit."
  - "It depends on the configuration. You can't rely on curl -I."
---
::

## The curl -I trap

`curl -I` sends a HEAD request. According to [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/HEAD){target="_blank" rel="noopener"}, a HEAD request asks for the headers the server would have sent for a GET, without the page content. In theory, you should see the same thing.

On my server, that wasn't the case. In HEAD, `curl -I` answered `miss` every time, while the browser, in GET, got `hit`. The LiteSpeed documentation says nothing about HEAD requests, and on the QUIC.cloud website, which also runs on LiteSpeed, `curl -I` does return `hit`. So it depends on the configuration, and that's exactly why you can't rely on `curl -I` to check the cache.

::scene
---
draw: ["terminal", "curl -s -o /dev/null -D - \\", "https://example.com/ \\", "| grep -i x-litespeed", "x-litespeed-cache: miss", "x-litespeed-cache: hit"]
steps:
  - "This command sends a real GET and shows only the cache headers."
  - "Run it twice."
  - "The first answer can be miss."
  - "The second one should be hit. If not, look at the exclusion rules."
  - "Don't be logged in, and test the right address."
---
::

## Checking the LiteSpeed cache in GET

This command sends a real GET request, throws away the page content and shows only the cache headers:

```bash
curl -s -o /dev/null -D - https://example.com/ | grep -i x-litespeed
```

Run it twice. The first answer can be `miss`, since the page may have just been cached. The second one should be `hit`. If it stays on `miss`, the cache isn't keeping the page, and you need to look at the plugin's exclusion rules.

Two precautions:

- **Don't be logged in.** According to [the plugin documentation](https://docs.litespeedtech.com/lscache/lscwp/cache/){target="_blank" rel="noopener"}, pages for logged-in users go into a private cache, stored by IP address and session. `curl` doesn't send your cookies, but a browser logged in to the WordPress dashboard does. Run the test in a private window.
- **Test the right address.** With or without `www`, in `http` or `https`, these aren't the same pages for the cache, and a redirect sends back its own headers.

::scene
---
draw: ["browser", "example.com", "hit"]
link: ["Open check.lscache.io", "https://check.lscache.io/"]
steps:
  - "In the browser, open the developer tools, then the Network tab."
  - "Reload the page and click the first line."
  - "The x-litespeed-cache header is in the response headers."
  - "That's the documentation's method, again without being logged in."
  - "The online tool check.lscache.io also tells you if the page is cached."
---
::

## Without a terminal

In the browser, open the developer tools, then the Network tab, reload the page and click the first line: the `x-litespeed-cache` header is in the response headers. That's the method the LiteSpeed documentation gives, again without being logged in.

LiteSpeed also has an online tool, [check.lscache.io](https://check.lscache.io/){target="_blank" rel="noopener"}, which tells you whether the page is cached and shows the headers.

::scene
---
draw: ["swap", "curl -I", "GET"]
steps:
  - "So there you go, curl -I is still handy to see a status code."
  - "But for the LiteSpeed cache, I don't use it anymore."
  - "I check in GET, twice, without being logged in."
  - "And I look at x-litespeed-cache."
---
::

## No more curl -I for the cache

So there you go, `curl -I` is still handy to see a status code or a redirect, but for the LiteSpeed cache, I don't use it anymore. I check in GET, twice, without being logged in, and I look at `x-litespeed-cache`.

_Cover photo: [Pexels](https://www.pexels.com/photo/1148820/){target="_blank" rel="noopener"}._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
