---
title: "Freelancing in Abidjan, four realities to plan for"
createdAt: "2026-12-09T19:00:00Z"
image: "/images/articles/pexels-abidjan-tour-16940721.webp"
description: "Freelance web developer in Abidjan: power and internet cuts, unpredictable payments, WhatsApp, and the skills that set you apart from everyone vibe coding."
searchIntent: "What problems should you plan for when you work as a freelance web developer in Abidjan, and how do you protect yourself?"
tags: ["africa", "dev", "vibe coding", "opinion"]
---

Okay, I'm a [freelance web developer in Abidjan](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}, and if you want to start out here, there are four realities to plan for.

![A tower in Abidjan under a cloudy sky, behind palm trees and the roof of a low building](/images/articles/pexels-abidjan-tour-16940721.webp)

## The CIE and the internet have it in for you

The [CIE](https://www.cie.ci/){target="_blank" rel="noopener"}, Côte d'Ivoire's electricity company, has it in for you, and so does your internet provider. The power goes out, the internet too, and the client still expects the delivery. You'll have to plan for it, in your equipment and in the deadlines you give.

## Payments are unpredictable

Payments are unpredictable. Keep your emails, because they are what proves what was asked for and agreed, and only deliver once you've been paid.

## Avoid WhatsApp and set limits

You need to avoid WhatsApp and set limits. I learned it with a client, I'll call him Marc, who wanted to redo the home page of his company's website.

Everything happened on WhatsApp. Marc didn't like the background image on the home page, "it's not good", the site had to be "authentic", modern, and reuse the look and colours of his brochure. I explained that a brochure made for print can't be turned into a website as it is, and that the best thing was to start from a mockup that we'd both work from.

A few weeks later, I send him the new mockup. His answer: "not bad but there are things to fix", the heading font, check with someone else on the project, and the whole thing had to be ready ten days later. I ask him for the list of things to fix, so I can tell whether the date is realistic.

No answer.

Three weeks later, he asks when I'm available, then asks me to create two email addresses for him, then wants to see progress on the site the next day. I send my request for the list again, and I get "the way you started is good, you need to add this, in the spirit of the site". Six weeks after that, Marc sends me on WhatsApp some HTML code and instructions for putting a site online with Netlify, copied from a conversation with Claude.

In the end, several months for one home page, with several people involved, many rounds of back and forth, and never the list of what had to change. On WhatsApp, requests come in as short messages, at 11 p.m. as well as 8 a.m., and nothing keeps track of what was approved.

## Everyone is vibe coding

Everyone is vibe coding, Marc included. Your competition produces fast, and not always well. So you have to stand out from it. Either by coding the old way: then your creativity makes the difference. Or by using AI intelligently, with the skills below, to install in Claude Code. A skill is a folder of instructions the agent reads before it works, so it codes or writes in a certain way.

All the commands take `-a claude-code -y`. The `-a` option picks the agent, and `-y` skips the confirmations.

```bash
npx skills add pbakaus/impeccable --skill impeccable -a claude-code -y
npx skills add miqdadbadjuber/anti-slop -a claude-code -y
npx skills add aislon/uizze-mcp --skill uizze-ui-research -a claude-code -y
npx skills add emilkowalski/skills --skill emil-design-eng -a claude-code -y
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a claude-code -y
npx skills add adewale/anti-slop-writing -a claude-code -y
npx skills add blader/humanizer -a claude-code -y
npx skills add hardikpandya/stop-slop --skill stop-slop -a claude-code -y
```

- [Impeccable](https://github.com/pbakaus/impeccable){target="_blank" rel="noopener"}, by Paul Bakaus, removes the slop from interfaces, improves what's there and checks the result with its `critique` and `audit` commands.
- [anti-slop](https://github.com/miqdadbadjuber/anti-slop){target="_blank" rel="noopener"} installs several skills, including `antislop`, `antislop-ui` and `antislop-copywriting`, plus variants for mobile layout, accessibility and code.
- [uizze-ui-research](https://www.skills.sh/aislon/uizze-mcp/uizze-ui-research){target="_blank" rel="noopener"} has the agent look up real interface examples before it builds. The manual mode is free; the full Uizze offer is paid and needs an account.
- [emil-design-eng](https://github.com/emilkowalski/skills){target="_blank" rel="noopener"}, by Emil Kowalski, is mostly about animation, with some design advice.
- [web-design-guidelines](https://github.com/vercel-labs/agent-skills){target="_blank" rel="noopener"}, by Vercel, checks your interface code against more than 100 rules on accessibility, performance and usability.
- [anti-slop-writing](https://github.com/adewale/anti-slop-writing){target="_blank" rel="noopener"}, [humanizer](https://github.com/blader/humanizer){target="_blank" rel="noopener"} and [stop-slop](https://github.com/hardikpandya/stop-slop){target="_blank" rel="noopener"} deal with the text, so it doesn't read like an AI answer.

So there you go, if you're looking for a freelance web developer in Abidjan who has already been through all this, [my portfolio is here](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}.

_Cover photo: [Pexels](https://www.pexels.com/photo/16940721/){target="_blank" rel="noopener"}._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
