---
title: "Fake Zoho renewal email: $358.25, don't call"
createdAt: "2026-08-31"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/zoho.webp"
description: "Fake Zoho renewal email: $358.25 for Backstage, no link or attachment, just a phone number to call. How this scam works and what to do if you get it."
searchIntent: "How to recognise a fake Zoho renewal email with a phone number, and what to do if you have already called."
tags: [security, phishing, alert]
---

::scene
---
draw: ["mail", "$358.25"]
steps:
  - "This morning, an email confirms a payment of 358.25 dollars."
  - "Renewal processed, thank you for choosing Zoho Backstage."
  - "I've never bought anything from Zoho, so it's a fake email."
  - "The first reflex is to look for the cancel button."
  - "That's exactly what the authors of this email are counting on."
---
::

This morning I open my inbox and find a payment confirmation: 358.25 dollars, renewal processed successfully, transaction completed, thank you for choosing Zoho Backstage.

The problem is that I've never bought anything from Zoho Backstage, so it's a fake Zoho renewal email. I don't have a Zoho account, I've never organised an event, and I've never paid 358 dollars for anything at all. Yet the email is there, with an official tone and a logo that looks authentic.

The first reflex, the one we all have, is to look for the cancel button. That's exactly what the authors of this email are counting on.

The second reflex, fortunately, was to remember that I don't usually leave that kind of amount sitting on my prepaid cards. It helps me stay calm.

::scene
---
draw: ["phone", "no link", "a number"]
steps:
  - "This email has nothing to click, nothing to download."
  - "Just a phone number, slipped into the middle of the text."
  - "Anti-phishing filters analyse links and domains."
  - "A number sets off no alarm."
  - "It's the refund scam, or vishing. The attack happens during the call."
---
::

## What makes this fake Zoho email different

We've been repeating the same advice for ten years: don't click the links, don't download the attachments, check the address before logging in (that was the whole point of the [fake Bing Webmaster Tools page at the top of Google](/en/20260618-alerte-phishing-bing-webmaster-tools)). Except this email asks for none of that. There's nothing to click, nothing to download, no login form. The only call to action sits in one discreet line, slipped into the middle of the text:

> Refund help is available through +1 (812) 552-8528 when a transaction appears without your consent

It's just a phone number, and that's precisely why the message gets through, because anti-phishing filters analyse links and domains, and a number placed in the middle of a block of text sets off no alarm, not at Gmail and not in your head.

This technique has a name, the refund scam, or vishing (voice phishing). The email is only a pretext to get you to pick up your phone, and the attack happens during the call.

::scene
---
draw: ["flow", "refund", "AnyDesk", "transfer"]
steps:
  - "Someone very pleasant offers to refund you."
  - "First you install a remote-assistance tool, AnyDesk."
  - "They 'make a mistake' on the amount, $3,580 instead of $358."
  - "They panic and beg you to send back the difference."
  - "Nothing was transferred. You send a real transfer."
---
::

## What happens if you call

The script is well rehearsed and hardly ever varies.

1. Someone very pleasant picks up, confirms the charge, apologises and offers to refund you immediately.
2. To "process the refund", you need to install a little remote-assistance tool, AnyDesk, TeamViewer or UltraViewer. It's standard, sir, it's our procedure.
3. They have you open your bank account on screen, then "make a mistake" typing the amount: instead of $358, they supposedly transferred $3,580 to you. They panic and beg you to send back the difference.
4. In reality, nothing was transferred. The screen was manipulated, or the money comes from a stolen account. You, on the other hand, send a real transfer from a real account, to an account that will have vanished within the hour.

And all this time, that person has control of your machine.

::scene
---
draw: ["checklist", "American number", "precise amount", "mixed content", "never used", "real sender", "no account details"]
steps:
  - "An American number to call back. This signal alone is enough."
  - "A precise amount, with cents, because it looks real."
  - "Two messages mixed together, for a service you've never used."
  - "The display name says 'Zoho Backstage', but the address is different."
  - "No invoice number, no plan name. They know nothing about you."
---
::

## The six signals to spot a fake Zoho email

1. The American phone number. No serious software vendor puts a number to call back in a billing email. At Zoho, Adobe or Microsoft, support goes through your customer portal, never through a number received in an unsolicited message. This signal alone is enough.

2. The precise amount. $358.25, not 350 or 400, because an amount with cents looks real. It's calibrated to worry you while staying plausible enough that you don't immediately think "that's impossible".

3. The inconsistent content. The email mixes a payment confirmation with an invitation to become Space Admin of a brand. Those are two completely different messages that nobody would send together. You can spot blocks copied and pasted from real templates.

4. The service you've never used. Zoho Backstage is an event management tool. If you've never organised a conference, you have nothing to renew there. The senders send this email to millions of addresses knowing that a small fraction of recipients will have a doubt, and that doubt is enough for them.

5. The real sender. The display name says "Zoho Backstage", but the actual address is different. In Gmail, click the arrow next to the name, or open Show original to read the full headers. Look at the `Return-Path` and the result of the SPF and DKIM checks. If they fail, or if the domain isn't a Zoho domain (`zoho.com`, `zohocorp.com` or a regional variant such as `zoho.eu` or `zoho.in`), the email is a fake.

6. The absence of any account details. A real billing email contains an invoice number, the last four digits of the card, the plan name and the due date. Here, there's none of that, because they know nothing about you.

::scene
---
draw: ["feed", "Norton", "McAfee", "Geek Squad", "PayPal", "Zoho"]
steps:
  - "The same campaigns have been running for years with Norton or PayPal."
  - "Services you may have subscribed to without remembering."
  - "They exploit the legitimate wish to get your money back."
  - "Zoho enters the rotation because SMEs use it widely."
---
::

## Why Zoho, of all things?

The same campaigns have been running for years with Norton, McAfee, Geek Squad or PayPal. What they have in common is services you may have subscribed to without remembering: an antivirus installed three years ago, an account created for a test, a team subscription paid by a colleague.

These campaigns try to convince you that you may already have paid, and they exploit the legitimate wish to get your money back (the [fake Brad Pitt scam](/en/20250115-l-histoire-danne), for its part, played on feelings).

Zoho enters the rotation because the suite is widely used by SMEs, including here at home. Many of us have a Zoho account somewhere. Backstage, far fewer, but nobody takes the time to check the difference when they see 358 dollars leaving.

::scene
---
draw: ["checklist", "don't call", "bank statement", "type zoho.com", "report", "warn your team"]
steps:
  - "Don't call, ever."
  - "Check your statement from your bank's app or website."
  - "If you have a Zoho account, type zoho.com yourself."
  - "Report the message to Zoho, then delete it."
  - "Warn your team, these emails also land with your accountant."
---
::

## What to do if you get this email

- Don't call, ever.
- Check your bank statement directly, from your bank's app or website. If there's no charge, the story ends there.
- If you have a real Zoho account, type `zoho.com` yourself into the address bar and look at your invoices from your account. Never go through the email.
- Report the message to `abuse@zohocorp.com`, [the address Zoho gives](https://help.zoho.com/portal/en/community/topic/phishing-alert-a-must-read-for-all-zoho-sign-users) for phishing, then delete it.
- Warn your team, because these emails also land with your accountant, your assistant, the colleague who holds the company's bank card, and they don't necessarily have the reflex.

::scene
---
draw: ["wifi", "cut"]
steps:
  - "It happens, and it's not the end of the world if you react quickly."
  - "Uninstall the remote access software, disconnect the machine."
  - "Call your bank to have the account monitored."
  - "Change your passwords from another device."
  - "If a transfer went out, report it to the bank within the hour."
---
::

## If someone has already called

It happens, and it's not the end of the world provided you react quickly.

- Immediately uninstall any remote access software installed during the call.
- Disconnect the machine from the network, then have it scanned.
- Call your bank to report the attempt and have the account monitored.
- Change your passwords from another device, never from the one that was shared.
- If a transfer went out, report it to the bank within the hour. That's the only window in which there's still a chance of getting it back.

::scene
---
draw: ["hook", "an ugly email"]
steps:
  - "We secure servers, we enforce MFA everywhere."
  - "The attack that gets through is still an ugly email with a number in it."
  - "It all comes down to a well-chosen amount and panic."
  - "An email never proves a charge, only your bank does."
---
::

## The rule to remember

We secure servers, we enforce MFA everywhere, we run audits, we dig through the logs to [find out how the attacker got into a WordPress site](/en/20261020-site-wordpress-pirate-trouver-par-ou-le-pirate-est-entre). And the attack most likely to get through is still an ugly email with no link and a phone number in it. It all comes down to a well-chosen amount and the bet that panic will do the rest.

For you and for your colleagues, an email never proves a charge, only your bank does.

*Updated October 8, 2026: clarified Zoho's legitimate sending domains, which aren't limited to `zohocorp.com` (`zoho.com`, `zoho.eu`, `zoho.in`…), based on [the phishing alert published by Zoho](https://help.zoho.com/portal/en/community/topic/phishing-alert-a-must-read-for-all-zoho-sign-users).*

---
[Jean-Luc Houédanou](https://houedanou.com) · Zoho Backstage's "customer service" still hasn't called me back 🙂
