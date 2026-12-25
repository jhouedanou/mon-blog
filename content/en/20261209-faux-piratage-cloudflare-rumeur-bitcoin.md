---
title: "Cloudflare wasn't hacked, some bitcoiners were just upset"
createdAt: "2026-12-09T20:30:00Z"
image: "/images/articles/pexels-karolina-grabowska-5980888.webp"
description: "An engineer nobody can find, five \"code reds\" out of nowhere and an Apple outage pinned on Cloudflare. Where the hack rumor came from, and why it annoys me."
searchIntent: "Was Cloudflare hacked in December 2026? Where did the rumor come from, who started it, and what does Cloudflare say?"
tags: ["opinion", "security", "cloudflare", "crypto"]
---

::scene
---
draw: ["radar", "no"]
steps:
  - "Part of X is convinced that Cloudflare got hacked."
  - "This blog is hosted on Cloudflare, and my VPN, WARP, is Cloudflare's."
  - "So before panicking, I checked."
  - "I found no evidence of a hack."
  - "But crypto accounts hold a grudge against its CEO since bitcoin dropped."
---
::

Okay, since last night, part of X has been convinced that Cloudflare got hacked. This blog is hosted on Cloudflare, several of my projects run on Cloudflare Workers and my VPN is WARP, Cloudflare's VPN, so before panicking, I checked.

I found no evidence of a hack. What I did find was a lot of crypto accounts holding a grudge against Cloudflare's CEO since bitcoin dropped last week.

![A gold bitcoin coin lying on a phone that shows a red price chart](/images/articles/pexels-karolina-grabowska-5980888.webp)

::scene
---
draw: ["curve", "down", "14%"]
steps:
  - "On December 2, the NSA says some cryptography in use is impacted."
  - "That same evening, Cloudflare's CEO wrote on X 'Do not ignore this.'"
  - "Bitcoin relies on elliptic curves, which Prince says are affected."
  - "The next morning it had lost as much as 14%."
  - "On December 8, Prince went at it again."
---
::

## It starts with a post by Matthew Prince

On December 2, the NSA, CISA and the White House Office of the National Cyber Director put out a joint statement. Discoveries made with AI "impact the security of some cryptography currently in use", but they "do not present an immediate and widespread threat to that cryptography", [Gizmodo reports](https://gizmodo.com/cloudflare-ceo-sparks-massive-crypto-sell-off-with-encryption-warning-2000848670){target="_blank" rel="noopener"}.

That same evening, Matthew Prince, Cloudflare's CEO, wrote on X "Do not ignore this. Do not underestimate it." Someone asked him what was affected, and he answered "Assume anything that uses RSA or Elliptic Curve cryptography." When someone else asked whether RSA-2048 had been cracked, he replied "There are things worse than that", then deleted the reply.

Bitcoin relies on elliptic curves, and the next morning it had lost as much as 14%, from $59,300 to around $50,900. The same day, Cloudflare announced it would move its whole network to post-quantum encryption by 2027 instead of 2029, and its stock [closed up 13.2%](https://unusualwhales.com/news/cloudflare-stock-jumps-post-quantum-encryption-warning-2026-12-03){target="_blank" rel="noopener"}.

And on December 8, Prince went at it again. Under a post about bitcoin and quantum computing, he added "And it won't even require a quantum computer it turns out…", [according to IBTimes](https://www.ibtimes.co.uk/cloudflare-hack-rumours-bitcoin-cryptography-warnings-1837652){target="_blank" rel="noopener"}.

::scene
---
draw: ["feed", "rumors", "breached", "5 code reds", "Apple"]
steps:
  - "Calle, a crypto developer, is 'hearing credible rumors'."
  - "The MDBitcoin account claims Cloudflare was 'breached by AI'."
  - "A 'senior engineer at Cloudflare' posts about 5 internal code reds."
  - "An hour later, it says it is 'just passing that on'."
  - "During the night, Apple has an outage, and on X people blame Cloudflare."
---
::

## How the rumor grew

That same day, at 5:30 p.m. Abidjan time, which is also UTC, Calle, a crypto developer known on X as @callebtc, wrote that he was "hearing credible rumors" of "existential vulnerabilities" in Cloudflare's systems. His post passed a million views, [according to The Bay Area Brief](https://thebayareabrief.com/articles/cloudflare-matthew-prince-bitcoin-vagueposting-crypto-backlash-fake-breach-rumors-stock-dec-9-2026){target="_blank" rel="noopener"}. Less than three hours later, the MDBitcoin account claimed in all caps that Cloudflare had been "breached by AI".

At 9:27 p.m., Cameron Winklevoss announced that he had moved the Winklevoss Capital website to AWS and that Gemini (the exchange he founded with his brother, nothing to do with Google's AI) would follow. About twenty minutes later, an account presenting itself as a "senior engineer at Cloudflare" posted about "5 separate internal code reds in the last 24 hours", [Cyber Kendra recounts](https://www.cyberkendra.com/2026/12/cloudflare-hack-rumors-fact-check.html){target="_blank" rel="noopener"}. The post got [more than 800,000 views](https://www.fool.com/investing/2026/12/09/bitcoin-vs-cloudflare-what-investors-need-to-know-about-the-feud/){target="_blank" rel="noopener"}, and an hour later the same account said it was "hearing things through the grapevine and just passing that on", [according to Android Authority](https://www.androidauthority.com/cloudflare-hacked-viral-claims-3744377/){target="_blank" rel="noopener"}. Nobody could confirm that it works at Cloudflare, and Decrypt, quoted by The Bay Area Brief, called the whole thing "a coordinated Crypto Twitter gag".

During the night, Apple was the one having problems. From 12:37 a.m., its status page listed issues with the App Store, Apple Music and Apple TV, and on X people blamed Cloudflare. Calle even wrote that a "Cloudflare breach took Apple down". Apple hasn't given a cause for its outage, and the only incident Cloudflare listed that night, a configuration problem on one of its network services, had been resolved at 12:07 a.m., half an hour earlier.

To top it off, Changpeng Zhao, the founder of Binance, replied to one of the code red posts with "Their CEO was worried about bitcoin…" and a laughing emoji, then posted a list of alternatives to Cloudflare. The French account Cyberattaque.org [summed up the frenzy well](https://x.com/CyberattaqueOrg/status/2130700342258020506){target="_blank" rel="noopener"} this afternoon.

::scene
---
draw: ["server", "ok", "normally"]
steps:
  - "Cloudflare settled for one sentence, it is 'operating normally'."
  - "Its status page shows no security incident."
  - "The stock lost as much as 5.7% before Wall Street opened."
  - "When Cloudflare has a real problem, it says so on its blog."
  - "I find it hard to believe it would hide a hack."
---
::

## What Cloudflare says

Cloudflare settled for one sentence. A spokesperson told Investing.com that the company is "operating normally", and the status page shows no security incident, only routine incidents and scheduled maintenance. The stock, on the other hand, lost as much as 5.7% before Wall Street opened this Wednesday, and it was still down about 3% in the morning, according to The Motley Fool.

And when Cloudflare has a real problem, it says so. On November 18, 2025, when [its network went down for several hours](https://blog.cloudflare.com/18-november-2025-outage/){target="_blank" rel="noopener"}, Cloudflare published a detailed write-up on its blog. On October 26, it even disclosed [a data exposure in Workers AI](https://blog.cloudflare.com/kv-cache-exposure-remediation/){target="_blank" rel="noopener"} itself, where 155 responses from one model contained other customers' data. I find it hard to believe that a company that publishes this kind of mistake would hide a hack in which internet traffic was being decrypted, as Calle claimed without showing anything.

::scene
---
draw: ["mask", "senior engineer"]
steps:
  - "So yes, I know, Matthew Prince was asking for it."
  - "The crypto accounts invented an incident, and a witness nobody can find."
  - "And someone is bound to move their site in the middle of the night."
  - "A move leaves marks."
  - "Bitcoiners say 'Don't trust, verify'. They trusted."
---
::

## Why it annoys me

So yes, I know, Matthew Prince was asking for it. Saying "we've been briefed, it's serious, but I can't tell you anything", deleting a reply, then coming back six days later with a quip about bitcoin keeps everything vague, and when you run a company that size, vagueness moves markets. I understand being upset when you lost 14% in one morning.

But Prince was talking about a weakness in encryption methods, and the NSA had just warned about it too. The crypto accounts invented an incident at Cloudflare, with an inside witness nobody can identify.

And this rumor doesn't only affect traders. If Cloudflare really had been hacked, I would have had to rotate my API tokens and the secrets in my Workers, check the logs of every project, warn the people I work for and wonder what had gone through my VPN. When Jen Zhu, another crypto voice on X, [writes](https://www.androidauthority.com/cloudflare-hacked-viral-claims-3744377/){target="_blank" rel="noopener"} that it is "urgent to move everything out of Cloudflare for your own safety", someone, somewhere, is bound to move their site in the middle of the night.

A move leaves marks. In the spring, when this blog [went from Vercel to Cloudflare](/en/20260402-vercel-cloudflare-pages-migration) and its URLs changed, it took me five months to notice that [the old ones were no longer redirected](/en/20261018-migration-wordpress-nuxt-referencement-perdu-recupere). So a move made in the middle of the night, on the word of an anonymous account, I'd rather not imagine.

And then there's the bitcoiners' motto, "Don't trust, verify". Last night, they trusted an account none of them could verify.

::scene
---
draw: ["shield"]
steps:
  - "So there you go, I'm not moving anything."
  - "The blog stays on Cloudflare, so do my projects, and WARP stays on."
  - "If Cloudflare ever really gets hacked, I'll read about it on its blog."
  - "The 'senior engineers', I'll leave to the bitcoiners."
---
::

## I'm not moving anything

So there you go, I'm not moving anything. The blog stays on Cloudflare, so do my Workers, and WARP stays on. If Cloudflare ever really gets hacked, I'll read about it on its blog, with the times, the causes and what to do. The "senior engineers" who are just passing on what they heard, I'll leave to the bitcoiners.

_Photo: [Karolina Grabowska (Kaboompics)](https://www.pexels.com/photo/close-up-of-a-bitcoin-coin-lying-on-a-screen-displaying-a-stock-market-chart-5980888/){target="_blank" rel="noopener"}, on Pexels._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
