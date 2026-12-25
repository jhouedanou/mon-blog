---
title: "Apple Pay Visa hack: £1,000 without Face ID"
image: "/images/articles/apple-pay-visa-hack.webp"
createdAt: "2026-04-17"
description: "Apple Pay Visa hack: in 2021, researchers charged a locked iPhone through Express Transit mode. Why Mastercard holds up, and how to protect yourself."
searchIntent: "How can an Apple Pay and Visa flaw charge a locked iPhone, and how do you protect yourself?"
updatedAt: "2026-12-25T12:00:00Z"
tags: ["security", "Apple Pay", "Visa", "NFC", "iPhone", "security flaw"]
---

::scene
---
draw: ["number", 1000, "£"]
steps:
  - "The Apple Pay / Visa hack was demonstrated in a lab, and published."
  - "Researchers from Birmingham and Surrey charged a locked iPhone."
  - "Without any interaction from its owner."
  - "For any amount, £1,000 in their demonstration."
  - "The research dates from 2021, but the lesson still holds."
---
::

The Apple Pay / Visa hack sounds far-fetched, and yet it was demonstrated in a university lab, documented and published, and it very probably affects the phone sitting in your pocket right now.

Researchers from the universities of Birmingham and Surrey showed that it's possible to **charge a locked iPhone for any amount** (£1,000 in their demonstration), without any interaction from its owner, by exploiting a combination of weaknesses in Apple Pay and Visa's transaction protocols.

This research isn't new. It was made public on September 30, 2021 ([University of Surrey press release](https://www.surrey.ac.uk/news/visa-and-apple-pay-vulnerabilities-leaves-iphone-users-open-payment-fraud){target="_blank" rel="noopener"}) and presented at the 2022 IEEE Symposium on Security and Privacy, under the title *Practical EMV Relay Protection*. But Express Transit mode and Visa cards are still in our phones, and the lesson still holds.

Watch the full demonstration (English)
:youtube{video="PPJ6NJkmDAo" title="VISA"}

---

::scene
---
draw: ["metro", "Express"]
steps:
  - "Apple Pay's Express Transit mode was designed for public transport."
  - "A locked iPhone pays at a metro turnstile, no Face ID, no PIN."
  - "The problem is that this mode switches off the usual protections."
  - "Any NFC terminal can pose as a metro turnstile."
---
::

## Express Transit mode, convenient but dangerous

To understand the attack, you first need to understand Apple Pay's **Express Transit** mode.

This mode was designed for public transport: you hold your locked iPhone up to a metro turnstile, the payment goes through instantly, no Face ID, no PIN. The idea is a good one, because nobody wants to ask people to unlock their phone every time they walk through a gate.

The problem is that this mode deliberately switches off the usual protections, and any NFC terminal can, by sending the right signal, _make the iPhone think it's in front of a metro turnstile_.

---

::scene
---
draw: ["flow", "Interception", "iPhone", "Terminal"]
steps:
  - "Everything passes through the researchers' two off-the-shelf NFC devices."
  - "A signal imitates a public transport terminal, and the lock disappears."
  - "The iPhone thinks it's paying for a $2 ride."
  - "A few flipped bits tell the terminal the cardholder has authenticated."
  - "The terminal approves a purchase, say $10,000, and the money is gone."
---
::

## The Apple Pay Visa hack in three acts

### Act 1: Interception (NFC Man-in-the-Middle)

The researchers use two off-the-shelf NFC devices: a Proxmark, which pretends to be a payment terminal to the iPhone, and an NFC-enabled Android phone (not even rooted), which pretends to be an iPhone to a real terminal.

The two devices are linked together: in their tests, the Proxmark was plugged into a laptop over USB, and the laptop relayed the messages over Wi-Fi to the Android phone ([researchers' page](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}). So the phone and the terminal think they are talking directly to each other, while everything passes through the researchers, who can read and modify the data in transit.

### Act 2: Fooling the iPhone

The researchers send a signal that imitates a public transport terminal, and the phone automatically switches into **Express Transit mode**. The lock disappears and Apple Pay is ready to pay.

The iPhone thinks it's paying for a $2 ride.

### Act 3: Fooling the terminal

This step is more technical. The researchers flip a few bits in the transaction data: among other things, they set the flag that tells the terminal the cardholder has already authenticated on the phone (Face ID or passcode). The terminal therefore reads a retail purchase, let's say $10,000, and approves it as if it had received all the required verifications.

The phone said yes because it thought it was paying for a bus, the terminal said yes because it thought the user had authenticated, and the money is gone without anybody noticing anything.

---

::scene
---
draw: ["lock", "open"]
steps:
  - "Mastercard requires digital signatures on its online transactions."
  - "Change one bit, and the transaction is rejected."
  - "Visa does not mandate that layer for online retail transactions."
  - "Its data is not 'sealed' end to end in the same way."
  - "Visa made an architectural choice, and there is no bug in its code."
---
::

## Why Visa and not Mastercard?

**Mastercard** requires **asymmetric cryptography** (digital signatures) on its online transactions. In practice, cryptographically signed data cannot be modified in transit without the tampering being detected. Change one bit, the signature becomes invalid, the transaction is rejected.

**Visa**, on the other hand, **does not mandate that layer for online retail transactions**. The data travels, but it is not "sealed" end to end in the same way. That absence is what makes the bit manipulation described above possible.

Visa made an architectural choice here that trades a layer of security for simplicity and compatibility, and there is no bug in its code.

---

::scene
---
draw: ["shield"]
steps:
  - "The iPhone trusts a reader that calls itself 'transit'."
  - "It doesn't check the actual numeric amount."
  - "A locked Samsung phone only accepts an amount of zero."
  - "Google Pay refuses the attack above the contactless limit."
  - "Apple made a different choice, and that is what the attack exploits."
---
::

## Why aren't Android phones affected?

The flaw on the iPhone side comes from a specific behaviour: the iPhone trusts a reader that presents itself as a transit terminal, **without checking the actual numeric amount**.

Samsung phones **check the transaction amount**. When locked, they only accept an amount of zero. If a terminal says "transit" but the amount is $10,000, the phone rejects the transaction ([researchers' paper](https://practical_emv.gitlab.io/assets/practical_emv_rp.pdf){target="_blank" rel="noopener"}).

Google Pay has no transit mode. It lets some small payments through without unlocking, but on the Pixel 5 the researchers tested, it refused the attack above the contactless limit.

Apple made a different choice, probably for compatibility with a wide variety of transport systems, and that choice is what the attack exploits.

---

::scene
---
draw: ["sides", "Visa", "Apple"]
steps:
  - "Visa replied that this type of fraud is hard to scale in the real world."
  - "Visa also points to its zero liability policy, you get reimbursed."
  - "Apple, for its part, put the responsibility on Visa."
  - "The researchers maintain that the flaw is real and exploitable."
---
::

## Visa's and Apple's position

Visa replied that this type of fraud is **[hard to scale in the real world](https://www.macrumors.com/2021/09/30/apple-pay-visa-express-transit-hack-iphone/){target="_blank" rel="noopener"}**: you need to be physically close to the victim, have specialised hardware, and coordinate the attack in real time. Visa also points to its **zero liability** policy: if you fall victim to this kind of fraud, you get reimbursed.

Apple, for its part, put the responsibility on Visa. As far as Apple is concerned, it's an issue with "a Visa system" ([BBC News](https://www.bbc.co.uk/news/technology-58719891)).

The researchers, though, maintain that the flaw is real and exploitable, even if it isn't easy to pull off at scale.

---

::scene
---
draw: ["checklist", "Express turned off", "No Visa card", "Lost Mode"]
steps:
  - "Turn off Express Transit mode, in Wallet & Apple Pay."
  - "Or do not put a Visa card in the Express Transit slot."
  - "Use a Mastercard instead, or a dedicated transit card."
  - "iPhone lost or stolen, turn on Lost Mode and call your bank."
  - "Check a suspicious charge on your bank statement."
---
::

## How do you actually protect yourself?

Two simple options:

1. **Turn off Express Transit mode**: Settings → Wallet & Apple Pay → Express Transit Card, and leave no card selected (see [Apple's support page on Express Mode](https://support.apple.com/en-us/105123): it is turned on by default when you add an eligible transit card or other compatible card).
2. **Do not put a Visa card in the Express Transit slot**. Use a Mastercard instead, or a dedicated transit card.

If you live in a city where you use public transport with your phone every day, option 2 is probably the best compromise. You keep the convenience without exposing a Visa card.

And if the iPhone is lost or stolen, the researchers advise turning on Lost Mode and calling your bank to block the card ([researchers' page](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}). On Android, Find Hub is what locates the device, and it helped me [find my lost phone in Abobo](/en/20260730-telephone-perdu-retrouve-abobo-findhub).

Either way, check a suspicious charge on your bank statement, never through a phone number received by email: that's the whole trap of the [fake Zoho renewal email](/en/20260831-faux-mail-renouvellement-zoho-358-dollars).

---

::scene
---
draw: ["card", "Visa"]
steps:
  - "What strikes me is the constant tension between convenience and security."
  - "Express Transit is convenient, and Visa is accepted everywhere."
  - "But those advantages are what make the flaw possible."
  - "The fix is in your settings."
  - "But most users have no idea this attack surface exists."
---
::

## What this says about our relationship with security

What strikes me in this story is the constant tension between convenience and security that manufacturers and payment networks have to deal with.

Express Transit is convenient, and the fact that Visa is accepted everywhere is a strength, but those advantages are what make the flaw possible. It's the same with [the iPhone and AirTag that tell your boss where you've been](/en/20250705-cherscommerciaux), where what makes your life easier also keeps a record of your movements.

The fix is in your settings, but most users have no idea this attack surface exists.

*Correction, October 8, 2026: the first version of this post presented this research as recent. It was published in September 2021 by the universities of Birmingham and Surrey; the date and source have been added at the top of the article. The title also said "$10,000": the demo payment was £1,000 ([University of Surrey](https://www.surrey.ac.uk/news/visa-and-apple-pay-vulnerabilities-leaves-iphone-users-open-payment-fraud){target="_blank" rel="noopener"}).*

*Correction, November 8, 2026: the attack does not use two Proxmarks, but a Proxmark facing the iPhone and an Android phone facing the terminal, linked through a laptop; the manipulation in act 3 concerns the flag saying the cardholder authenticated on the phone, not a "low value" or "high value" marker; and it works for any amount ([researchers' page](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}). Added: Express Mode is on by default ([Apple Support](https://support.apple.com/en-us/105123){target="_blank" rel="noopener"}), and the researchers' advice if the phone is lost or stolen.*

*Correction, December 25, 2026: this post said that Android phones in general check the amount. The researchers observed it on Samsung Pay; Google Pay has a different protection, and lets some small payments through ([researchers' paper](https://practical_emv.gitlab.io/assets/practical_emv_rp.pdf){target="_blank" rel="noopener"}).*

---
_[Jean-Luc Houédanou](https://houedanou.com), happy to own an Android phone._
