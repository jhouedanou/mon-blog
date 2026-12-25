---
title: "Design handoff check: 'it's integrated'? No."
draft: true
createdAt: "2026-09-08T20:17:00Z"
image: "/images/articles/maquette-integree-non.webp"
description: "Checking a design handoff with grep: only two of the four 'integrated' screens really were. Plus five web project traps I now handle differently."
searchIntent: "How to verify a handoff deliverable announced as complete, and how to avoid the classic traps of a web project: batched feedback, unfinalised content, validation without a deadline, refused DNS access, secrets shared in a Drive."
tags: ["project management", "development", "handoff", "method", "opinion"]
---

::scene
---
draw: ["chat", "eight gaps", "it's integrated"]
steps:
  - "I pick up a handoff package, with nine days to deliver."
  - "After a first read, I list eight gaps."
  - "Two days later, I'm told four points are fixed."
  - "The mockup supposedly includes the cookie banner and consent."
  - "Perfect, I tell myself. Except no."
---
::

There are phrases that should make us prick up our ears, like "Trust me", "it takes two minutes", or "can we do a call to talk about it?". Since last week, I've added "it's been integrated" to my list. A design handoff announced as done is something you check.

I pick up a handoff package for a client project, with specifications, scoring matrix, HTML mockups, design system, graphic kit and tracking plan. The pack looks serious, it even has a table of contents, and I have nine days to deliver.

After a first read, I list eight gaps. The answer comes two days later, in a mission-accomplished tone: four points fixed, the mockup now includes the privacy policy, the legal notice, the cookie banner and consent in the forms.

Perfect, I tell myself. Except no.

::scene
---
draw: ["terminal", "grep -n -i -E \"cookie\" *.dc.html"]
steps:
  - "Before opening an editor, I open a terminal."
  - "One grep on the mockups, then a second, broader pass."
  - "The two legal pages are in the footer, and nothing else."
  - "No cookie banner and no consent checkbox."
  - "Two points out of four. I send back the findings with line numbers."
---
::

## Checking a design handoff in thirty seconds

Before opening an editor, I open a terminal. It's a habit I've picked up over time.

```bash
grep -n -i -E "confidentialit|mentions l|cookie|consentement|RGPD" *.dc.html
```

Ten lines come back, with "Politique de confidentialité" and "Mentions légales" in the footer, on three boards, and nothing else.

I do a second, broader pass, in case the cookie banner was hiding under another name:

```bash
grep -n -i -o -E ".{0,90}(cookie|consent|données personnelles|j'accepte).{0,90}" *.dc.html
```

A single result, and it's an admin toggle: "Autoriser l'export de données personnelles". There is no cookie banner and no consent checkbox, and the word "cookie" appears nowhere in the [mockup files](/en/20260519-comment-installer-adobe-xd-en-2026).

Two points out of four, then. I sent back the findings with line numbers and board names. It's amazing how a line number cuts a debate short, because you can't do a call to talk about it with `grep`.

::scene
---
draw: ["clock"]
steps:
  - "Two missing screens can be fixed in a day, maybe two."
  - "Before, when I was told 'it's done', I integrated."
  - "Now I open the files, at every announcement."
  - "Nobody has costed that time."
  - "A single unverified announcement cost me trust."
---
::

## The cost of an unverified announcement

Two missing screens can be fixed in a day, maybe two. What costs is what changes afterwards.

Before, when I was told "it's done", I integrated. Now I open the files, at every announcement, even when I'm told "it's really done this time". Nobody has costed that time, it doesn't appear in any schedule, any quote, any Excel line, and it is now permanent on this project.

A single unverified announcement cost me trust, far more than the two screens, and trust saves you time that nothing else can replace.

::scene
---
draw: ["layers", "batches", "content", "validation", "DNS zone", "secret"]
steps:
  - "Feedback in batches means redoing the integration three times."
  - "Content not finalised. I send the empty file with the request."
  - "Validation with no deadline. Ask for forty-eight working hours."
  - "No DNS access. Propose an NS delegation for the subdomain only."
  - "An API token dropped in the shared Drive is compromised."
---
::

## Five web project traps served in one week

They're not specific to my client, I've run into them everywhere. You'll surely recognise them.

### 1. "To avoid back-and-forth, I'll send you feedback in batches."

The intention is good, but the result is the opposite. A batch works when the items are independent. Here, the consent screens touch the same forms and the same pages as everything else, so delivering them in three rounds means redoing the integration three times.

Rather than refusing, it's better to rephrase in terms of dependencies, saying what blocks what and what can move forward in parallel. A batch of independent items, yes, but a batch of prerequisites, no.

### 2. "The content isn't finalised."

That's the classic answer when you ask for a site structure, and it's in good faith, because the other person hears "content" when you were asking for "structure".

The problem comes from the request. "The list of chapters and the topics covered" reads like an order for editorial content, therefore like three weeks of work, therefore like "we'll see". It's better to name the exact object you want to receive: a table, one row per chapter, with the columns listed and one example row filled in, provisional is fine. Then there's no room for interpretation.

Since then, I send the empty file along with the request. It has cut my back-and-forth by two thirds.

### 3. "No validation deadline is imposed at this stage."

This one is sneaky, because it looks like flexibility. In reality, your delivery has a date, but the validation of your delivery doesn't. If functional acceptance drags on for five days, those five days come out of your correction time, and you are the one who misses the deadline.

Ask for a window. Forty-eight working hours from delivery is reasonable, and nobody can refuse it without explaining themselves.

### 4. "No access to our DNS zone can be provided."

It's classic and often legitimate, because the client doesn't want to open their zone to a contractor, and they're right.

Except that without access, every record becomes a ticket. Between subdomain validation, the TLS certificate, SPF, DKIM and DMARC, you easily get a dozen, each with a round trip and a wait. That can take a week of a two-week project.

The solution is an NS delegation for the subdomain only, and it fits in one line in their zone. They keep full control of the main domain, give no access, and can revoke the delegation whenever they want. You manage the subdomain's records without asking permission every time. It meets their need for control in a different way. Propose it before accepting ticket mode, half the time it goes through.

### 5. The secret dropped in the shared Drive

In the consolidated pack, I'm told the Conversions API token has been "filled in in the handoff folder". So it was dropped into a Drive document shared with a dozen people, whose link has been circulating by email for two weeks.

An API token is not project data. It isn't passed along in a deliverable, it isn't stored next to the specifications, and once it has been through there, it must be considered compromised. Ask for it to be regenerated and for a separate channel, without drama, but in writing.

::scene
---
draw: ["swap", "analysis", "dates"]
steps:
  - "I spent a long time answering with analysis. Nobody read my emails."
  - "In return, 'can we do a call to talk about it?'."
  - "What works is dependencies and dates."
  - "What is blocked and by what, what has been received and when."
  - "Everything in writing, in a channel visible to everyone."
---
::

## Dependencies and dates

On this kind of project, I spent a long time answering with analysis, in well-argued, precise emails, with headings, bullet points and appendices, explaining why this blocked that. Nobody read them. In return, I got the all-time classic: "I don't really see it, can we do a call to talk about it?". I've already devoted [an entire article to that meeting "to talk about it"](/en/20260326-lareunionpourenparler), which is a lot like "it's been integrated", since in both cases people prefer talking because in writing, you can check.

What works is dependencies and dates, and it's shorter and less tiring.

- What is blocked, and by what exactly.
- What has been received, and when.
- The countdown starts at receipt, not at the announcement.

It reads like a fact rather than a reproach, so it isn't argued about.

And above all, everything in writing, in a channel visible to everyone, with no [private messages on WhatsApp](/en/20261028-whatsapp-nest-pas-un-moyen-de-communication-professionnel) or anywhere else on anything that commits to a date, because the day the deadline slips, the only thing protecting you is a dated history nobody can rewrite.

::scene
---
draw: ["checklist", "check", "empty template", "validation window", "dependencies, dates"]
steps:
  - "I check every announcement in the files before integrating."
  - "I send the empty template with the request."
  - "I ask for a validation window with a number on it."
  - "I answer in dependencies and dates, never in a call."
  - "An announced deliverable is not a received deliverable."
---
::

## What I do now, systematically

1. I check every announcement in the files before integrating. Thirty seconds.
2. I send the empty template with the request, instead of describing what I want.
3. I ask for a validation window with a number on it.
4. I propose subdomain delegation before accepting ticket mode.
5. I answer in dependencies and dates, never in analysis, and never in a call.

I do all this because I've understood that an announced deliverable is not a received deliverable. Check, it takes thirty seconds.

---
*Photo: [Ketut Subiyanto](https://www.pexels.com/photo/4584385/), Pexels.*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
