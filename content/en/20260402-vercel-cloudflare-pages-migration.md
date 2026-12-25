---
title: "Vercel to Cloudflare Pages: no more bills"
image: "/images/articles/cloudflarevercel.webp"
createdAt: "2026-04-02"
description: "How I migrated a Nuxt site from Vercel to Cloudflare Pages: unlimited bandwidth, a zero bill, and the four deployment errors I had to get through."
updatedAt: "2026-11-08T12:00:00Z"
searchIntent: "How to migrate a Nuxt project from Vercel to Cloudflare Pages to cut hosting costs."
tags: ["tutorial", "dev", "africa"]
---

::scene
---
draw: ["flow", "Vercel", "Cloudflare"]
steps:
  - "You launch your little side project on Vercel, everything's fine."
  - "Until your first invoice shows up."
  - "Here's how I migrated this Nuxt blog to Cloudflare Pages."
  - "All the way down to a hosting bill of 0 FCFA."
  - "If I have to choose my tools, they might as well be free, and good."
---
::

You launch your little side project on Vercel, everything's fine... until your first invoice shows up.

I've been there too, so here's how I migrated this Nuxt blog from Vercel to Cloudflare Pages, all the way down to a hosting bill of 0 FCFA.

> **Warning**: this article contains unreasonable quantities of error messages, frustration, and at least one web form that refuses to work. Not for the faint of heart.

Except that after [my forced move from cPanel to CyberPanel](/en/20260327-cpanel-cyberpanel-migration) and the impossible licence payments (thanks, Uncle Donald 🫡… well, no, he had nothing to do with it: it was the standoff between GIM-UEMOA and Visa/Mastercard), I told myself: **if I have to choose my tools, they might as well be free, and they might as well be good.**

That's how I found out you don't really need to pay for hosting that rocks.

---

::scene
---
draw: ["server", "full", "100 GB"]
steps:
  - "Vercel is very comfortable."
  - "But the free tier is 100 GB of bandwidth per month."
  - "Go over and it usually means a 30-day wait, or Pro at $20 a month."
  - "I have to host several personal projects, and the bill adds up."
  - "Vercel isn't bad, but it's built for funded startups."
---
::

## The problem with Vercel (and why I have to move)

Vercel is very comfortable.

- Deployment from GitHub in three clicks
- Free HTTPS
- Global CDN
- Free Edge Functions

But the free tier is **100 GB of bandwidth per month**. And once you go over (or get close), prices climb fast. On the free Hobby plan, going over a limit usually means waiting 30 days before you can use that resource again; to carry on straight away, you have to move to Pro, at $20 per member per month ([Vercel Hobby plan](https://vercel.com/docs/plans/hobby){target="_blank" rel="noopener"}).

Given that I have to host several personal projects (including this blog, [which left WordPress for Nuxt in 2024](/en/20241005-on-fait-un-peu-le-menage), and other digital experiments), the bill adds up.

Vercel isn't bad, but it's built for funded startups more than for African developers who want to keep their independence.

---

::scene
---
draw: ["checklist", "Bandwidth", "Full SSR", "Very fast CDN", "100,000 requests"]
steps:
  - "Unlimited bandwidth, against 100 GB a month on Vercel."
  - "Full SSR, with free edge functions."
  - "A very fast CDN, so less latency for our local users."
  - "100,000 requests a day, and my blog used 492 on its first day."
  - "For what I do, it's the best free value for money I've found."
---
::

## Why Cloudflare Pages?

Okay, first, Cloudflare isn't perfect, but for what I do, it's the best free value for money I've found.

Here's why:

### 1. **Unlimited bandwidth**

With Vercel: 100 GB/month (free), then it gets expensive.
With Cloudflare Pages: **unlimited**.

If your blog suddenly takes off (optimistic scenario), you won't pay a cent more.

### 2. **Full SSR** (free Edge Functions)

Unlike GitHub Pages (which only does static), Cloudflare Pages supports **edge functions** for free.

In practice, I can serve dynamic content, API calls and server-side rendering at no extra cost.

My Nuxt 3 SSR setup runs on it without a hitch.

### 3. **A very fast CDN**

Cloudflare runs [one of the largest networks](https://www.cloudflare.com/network/){target="_blank" rel="noopener"} of data centres in the world. Your site is served from the Cloudflare server closest to the user.

**Less latency for our local users**.

### 4. **100,000 requests per day (free)**

My blog has just been migrated, and on its first day on Cloudflare Pages it used **492 requests out of the 100,000 allowed per day**, so there's plenty of headroom.

Vercel limits bandwidth, Cloudflare limits requests, but at 100,000/day, your site has to go viral to hit that limit.

### 5. **Ridiculously simple configuration**

- 3,000 build minutes/month (free, and with only 27 minutes used after several deployments, we have plenty of room). That's the [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/){target="_blank" rel="noopener"} quota; a Pages-type project is counted in builds, 500 a month ([Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/){target="_blank" rel="noopener"})
- Direct connection to GitHub
- Auto-deploy on every push
- Auto-renewed SSL certificates
- 200,000 observability events/day (logs, traces)

It's almost too simple, in theory at least, so read the "Traps" section below before celebrating. 😬

### 6. **The price of a custom domain**

Cloudflare charges nothing for pointing a custom domain. You keep your registrar (Namecheap, GoDaddy, whatever), and Cloudflare provides the DNS.

It's free.

---

::scene
---
draw: ["terminal", "preset: 'cloudflare-pages'", "wrangler.toml", "npx wrangler deploy"]
link: ["See Cloudflare Pages", "https://pages.cloudflare.com"]
steps:
  - "In the Nuxt config, set the Nitro preset to cloudflare-pages."
  - "Create a wrangler.toml, depending on a Pages or a Workers project."
  - "Connect your GitHub repo and give it the build command."
  - "Point your domain, preferably with Cloudflare's nameservers."
  - "The CNAME option only works for a subdomain such as www."
---
::

## How I migrated from Vercel to Cloudflare Pages (and how you can too)

### Step 1: Change the Nitro preset

In `nuxt.config.js` (or `nuxt.config.ts`):

```js
export default defineNuxtConfig({
  nitro: {
    preset: 'cloudflare-pages'
  }
})
```

That's all you need to change in your Nuxt config.

### Step 2: Create the `wrangler.toml` file

At the root of your project. **Careful**: the config depends on how your project was created on Cloudflare.

**If your project is a Pages project** (created via Cloudflare Pages):

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
pages_build_output_dir = "./dist"
```

**If your project is a Workers project** (or if the dashboard forces you to use `npx wrangler deploy`):

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
main = "dist/_worker.js/index.js"

[assets]
directory = "./dist"
```

How do you know? Try changing the deploy command in the dashboard. If you can't change it, it's a Workers project, so use the second config.

### Step 3: Connect your GitHub repo

1. Go to [Cloudflare Pages](https://pages.cloudflare.com)
2. "Create a project" → "Connect to Git"
3. Select your GitHub repo
4. Build command: `yarn run build` (or `npm run build`)
5. Deploy command: `npx wrangler deploy` (imposed by Cloudflare if it's a Workers project)
6. Build output directory: checked automatically via `wrangler.toml`

**Careful**: the "Build configuration" form in the Cloudflare dashboard can be temperamental. I got `An internal error prevented the form from submitting` errors while trying to change the deploy command. If that happens to you, don't force it, adapt your `wrangler.toml` instead.

### Step 4: Point your domain

At your DNS registrar (GoDaddy in my case):

**Option A** (recommended): use Cloudflare's nameservers:
- Replace the nameservers with Cloudflare's
- Cloudflare handles the rest

**Option B**: CNAME only:
- Add a CNAME: `www` → `your-project.pages.dev`
- Cloudflare gives you the exact URL

You can keep your DNS at GoDaddy and just add a CNAME, or move everything to Cloudflare (that's free too).

Careful, though: option B only works for a subdomain such as `www`, on a Pages project. An apex domain (`example.com`) requires Cloudflare's nameservers ([Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/){target="_blank" rel="noopener"}), and a Workers project's custom domain requires an active Cloudflare zone ([Workers Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/){target="_blank" rel="noopener"}). In both cases, go with option A.

---

::scene
---
draw: ["bug"]
steps:
  - "Make sure all your envvars are configured in the dashboard."
  - "Cloudflare uses _redirects or _headers instead of vercel.json."
  - "The wrangler.toml cost me hours going round in circles."
  - "Four deployment errors to end up with an echo."
  - "Don't fight the dashboard form, because it will win."
---
::

## The traps (because there are always some)

### 1. **Environment variables**

Make sure all your envvars are configured in the Cloudflare Pages dashboard. I nearly left my API key in plain sight... 😅

### 2. **Redirects and rewrites**

Cloudflare uses `_redirects` or `_headers` instead of `vercel.json`. It's easy to adapt, but you need to know about it.

Example `_redirects`:

```
/old-page /new-page 301
/api/* https://api.example.com/:splat 200
```

And while you're at it, 301-redirect your old addresses. On this blog, I only did it months later, and I explain what it cost me in [my post on the SEO I lost after the migration](/en/20261018-migration-wordpress-nuxt-referencement-perdu-recupere).

### 3. **The `wrangler.toml`**

This one cost me hours going round in circles between cryptic error messages and a buggy Cloudflare dashboard.

**First error**: my `wrangler.toml` had a `[site]` config with `bucket = "./dist"`, a leftover from the old Workers Sites method. So Wrangler was looking for a `workers-site/index.js` file that didn't exist:

```
✘ [ERROR] The entry-point file at "workers-site/index.js" was not found.
```

**Second error**: I replaced it with `pages_build_output_dir = "./dist"`, which is the right config for Cloudflare **Pages**. Except that my deploy command in the dashboard was `npx wrangler deploy`, which is a command for **Workers**, not for Pages, and that gave:

```
▲ [WARNING] It seems that you have run `wrangler deploy` on a Pages project,
  `wrangler pages deploy` should be used instead.

✘ [ERROR] Missing entry-point to Worker script or to assets directory
```

**Third error**: I tried to change the deploy command in the Cloudflare dashboard to `npx wrangler pages deploy dist/`. But the form kept throwing back:

```
An internal error prevented the form from submitting. Please try again.
Invalid request body
```

Even `npx wrangler pages deploy` with no argument gave the same error, and the form refused everything except `npx wrangler deploy`, which was frustrating.

**The final solution**: since the dashboard was forcing `npx wrangler deploy` on me, I adapted the `wrangler.toml` so that **this command** would work. That means configuring it as a Workers project that serves assets:

```toml
name = "mon-blog"
compatibility_date = "2026-04-01"
main = "dist/_worker.js/index.js"

[assets]
directory = "./dist"
```

- `main` points to the SSR worker that Nuxt automatically generates in `dist/_worker.js/index.js`
- `[assets]` tells Wrangler to serve static files from `./dist`

I thought it was over, but no.

**Fourth error**: the build passes, Wrangler reads the config, starts scanning the 515 files in the `dist/` folder... and panics because it finds the `_worker.js/` folder inside. It refuses to upload it as a public asset (fair enough, since it's private server code):

```
✘ [ERROR] Uploading a Pages _worker.js directory as an asset.
  This could expose your private server-side code to the public Internet.
```

The fix is to create a `.assetsignore` file in `dist/` containing `_worker.js`. Except that `dist/` is regenerated on every build, so it has to be created automatically. I modified my build script in `package.json`:

```json
"build": "nuxt build && echo _worker.js > dist/.assetsignore"
```

Four deployment errors to end up with an `echo`.

The line between "Pages" and "Workers" projects at Cloudflare is blurry. If your project was created on the Workers side, the dashboard forces you to use `wrangler deploy`. Adapt your `wrangler.toml` accordingly, don't forget the `.assetsignore`, and above all **don't fight the dashboard form**, because it will win.

### 4. **404 errors during prerendering**

During the build, you'll see `[404] Document not found!` in the logs. Don't panic.

It's normal if you use `documentDriven: true` in Nuxt Content. The crawler tries to find a markdown document for every route, including `/manifest.json` or `/robots.txt`, which obviously aren't articles.

Add `failOnError: false` to your Nitro config so these errors don't block the build:

```js
nitro: {
  preset: 'cloudflare-pages',
  prerender: {
    crawlLinks: true,
    failOnError: false,
    routes: ['/sitemap.xml', '/feed.xml', '/robots.txt', '/'],
  },
},
```

### 5. **Builds that fail silently**

Sometimes Cloudflare builds your site with no error... but the result is broken. Always read the build logs.

### 6. **GitHub authentication**

Make sure Cloudflare has the right permissions on your repo. If your build gets rate-limited, that's often where the problem lies.

---

::scene
---
draw: ["versus", "Vercel", "Cloudflare"]
steps:
  - "The cost stays at $0, but bandwidth becomes unlimited."
  - "1 million requests a month on Vercel, 100,000 a day here."
  - "Setup is less easy, 4 errors and one echo later."
  - "I gained zero financial stress."
  - "With the same or better performance."
---
::

## What I gained by moving from Vercel to Cloudflare Pages

| Metric | Vercel | Cloudflare |
|----------|--------|-----------|
| Cost | $0 (100 GB/month) | $0 (unlimited) |
| SSR | ✅ | ✅ |
| Speed | ⚡⚡⚡ | ⚡⚡⚡⚡ |
| Bandwidth | 100 GB/month | Unlimited |
| Included requests | 1 million per month | 100,000 per day (492 used on day 1) |
| Build minutes/month | 6,000 | 3,000 (27 used in 2 days) |
| Edge functions | A few free ones | Included (100,000 requests/day) |
| Ease of setup | ⭐⭐⭐ | ⭐ (4 errors and one `echo` later) |
| Support | Good | Excellent |

I gained zero financial stress, with the same or better performance.

---

::scene
---
draw: ["layers", "GitHub Pages", "Netlify", "Render", "Cloudflare"]
steps:
  - "GitHub Pages is free, but static only, with no SSR."
  - "Netlify is solid, with full SSR and a free plan of 300 credits."
  - "Render is free, but the service 'sleeps' after inactivity."
  - "Up against those three, Cloudflare Pages wins every time."
---
::

## What about the other free Vercel alternatives?

To be thorough:

- **GitHub Pages**: Free, but static only (no SSR). Good for a portfolio or a simple blog.
- **Netlify**: Solid, full SSR, free plan with 300 credits (bandwidth is counted in credits). A good alternative to Cloudflare.
- **Render**: Free but the service "sleeps" after inactivity. Not ideal for a blog.

But up against those three, Cloudflare Pages wins every time.

---

::scene
---
draw: ["speed", "4 errors", "120 ms"]
steps:
  - "My afternoon of 2 April 2026, in order: four errors, one echo."
  - "Cloudflare, your build configuration form is broken."
  - "Once it's set up, you get a TTFB of about 120 ms and a bill of 0 FCFA."
  - "Free and open-source tools do the job."
  - "For an African developer, a free tool that works is priceless."
---
::

## The moment I realised it was working

My afternoon of 2 April 2026, in order:

1. ❌ `workers-site/index.js` not found (obsolete Workers Sites config)
2. ❌ `Missing entry-point` (Pages vs Workers conflict)
3. ❌ Cloudflare dashboard refusing to save (`An internal error prevented the form from submitting`)
4. ❌ `_worker.js` uploaded as a public asset (server code exposed on the Internet)
5. ✅ One `echo _worker.js > dist/.assetsignore` and everything works

If someone from Cloudflare is reading this: **your build configuration form is broken**. And the distinction between Pages and Workers is not clear at all.

But once it's set up, honestly, here's what you get:

TTFB: ~120 ms\
Rendered pages: instant\
Bill: 0 FCFA

Since moving from cPanel to CyberPanel, I've learned that **free and open-source tools do the job, even if they're sometimes a pain to configure.**

Cloudflare Pages is an excellent service that's a pain to get running, but once it runs, you won't regret it.

And for an African developer who has to juggle currency conversions, bank fees and random payment failures, **a free tool that works is priceless**, even if getting it running costs you a few hairs (no big deal in my case, given how few I have left).

*Updated October 8, 2026: the step 1 example has been corrected; the Nitro config key is `preset` (singular, a plain string), as in the example in trap no. 4 ([Nitro documentation](https://nitro.build/deploy/providers/cloudflare)). The "Edge functions" row of the table now shows the free plan limit, 100,000 requests per day ([Cloudflare Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)). Netlify has moved to credit-based pricing: the free plan gives 300 credits, and bandwidth uses 20 of them per GB ([Netlify pricing](https://www.netlify.com/pricing/)). Finally, the Nitro documentation now recommends Cloudflare Workers over Pages for new deployments, and this blog no longer uses a Worker at all: it is served as static files ([here is why](/en/20260922-jai-recupere-le-trafic-de-mon-blog-et-les-bots-qui-vont-avec)).*

*Correction, November 8, 2026: "thanks, Uncle Donald" was unfair. The card payment blockage came from GIM-UEMOA's Decision No. 31, which gave Visa and Mastercard an ultimatum to comply by March 31, 2026 ([Financial Afrik](https://www.financialafrik.com/2026/01/29/uemoa-les-cartes-visa-et-mastercard-ont-90-jours-pour-se-conformer/){target="_blank" rel="noopener"}). In the table, Vercel does publish a request quota for its free plan: 1 million per month ([Hobby plan](https://vercel.com/docs/plans/hobby){target="_blank" rel="noopener"}), not "not disclosed". Added the same day: what happens when you go over Vercel's free plan, the difference between the Workers and Pages build quotas, and the limits of the CNAME option.*

---
*[Jean-Luc Houédanou](https://houedanou.com), still hunting for tools that don't break the piggy bank*
