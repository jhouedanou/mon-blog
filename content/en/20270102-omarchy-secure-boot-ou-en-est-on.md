---
title: "Omarchy and Secure Boot, where do things stand?"
createdAt: "2027-01-02T16:00:00Z"
image: "/images/articles/omarchy-matrix-boot.webp"
description: "Omarchy Secure Boot has worked since 4.6, but you still have to clear the BIOS keys. The file for Microsoft's signature has been under review since December 24."
searchIntent: "Can Omarchy boot with Secure Boot turned on, and when will Omarchy be signed by Microsoft so it works without touching the BIOS?"
tags: ["linux", "omarchy", "security", "open-source"]
---

::scene
---
draw: ["lock"]
steps:
  - "On Thursday, I wrote that you must turn off Secure Boot to try Omarchy."
  - "That's still true for the USB stick."
  - "Once installed, Omarchy can boot with Secure Boot on."
  - "You just have to go through the BIOS once."
  - "The no-BIOS version is waiting for a signature from Microsoft."
---
::

On Thursday, in my post about [2027 and Linux on old PCs](/en/20261231-2027-annee-linux-vieux-pc-omarchy), I wrote that you have to turn off Secure Boot to boot Omarchy from a USB stick. That's still true, but it's only part of the story. Since version 4.6, released on December 2, an installed Omarchy can boot with Secure Boot turned on, as long as you clear the BIOS keys once. For everything to work without touching the BIOS, it needs a signature from Microsoft, and the file that leads there has been under review since December 24. Here's where things stand.

::scene
---
draw: ["flow", "BIOS", "Bootloader", "Kernel"]
steps:
  - "Secure Boot checks every program launched at startup."
  - "A program without a recognized signature is refused."
  - "Most PCs only trust Microsoft's signatures."
  - "Fortnite on Linux, for one, needs it."
---
::

## What Secure Boot does

Secure Boot is a feature of the BIOS on recent PCs (strictly speaking UEFI, the software that starts the machine before the operating system). It checks the signature of every program launched at startup and refuses the ones it doesn't recognize. The problem is that most PCs leave the factory trusting only Microsoft's keys. A Linux distribution that wants to boot without changing anything has to go through a small program called *shim*, signed by Microsoft, which then launches the rest.

As long as you turn Secure Boot off, none of this matters. But some games need it, since [Fortnite on Linux](https://linuxiac.com/fortnite-is-finally-playable-on-linux-thanks-to-easy-anti-cheat-v2/){target="_blank" rel="noopener"} requires a TPM 2.0 chip and Secure Boot, and it's also real protection against programs that install themselves before the operating system.

::scene
---
draw: ["checklist", "x86 PC", "TPM 2.0", "Clear the keys", "One command"]
steps:
  - "Since 4.6, new Omarchy installs boot with systemd-boot."
  - "The bootloader and the kernel are signed by Omarchy."
  - "You need an x86 PC with a TPM 2.0 chip."
  - "You clear the BIOS keys once, then one command does the rest."
---
::

## What already works since Omarchy 4.6

According to [the Omarchy 4.6 announcement](https://omarchy.org/news/2026/12/omarchy-4-6/){target="_blank" rel="noopener"}, new UEFI installs boot with systemd-boot, a simpler bootloader than GRUB, and both the bootloader and the kernel are signed by Omarchy. Secure Boot is for x86 machines with a TPM 2.0 chip, so not for Macs or ARM PCs.

To turn it on, the announcement says you have to go "into your BIOS once to clear its Secure Boot keys", then run a command that adds Omarchy's:

```bash
sudo omarchy-boot-secure enable
```

You can also go through Omarchy's menu, **Setup** > **Security** > **Secure Boot**. Clearing the BIOS keys is the scary part, because every manufacturer puts the option somewhere else and calls it something else.

If you have Windows alongside, read the [dual boot install manual](https://omarchy.org/manual/dual-boot-install/){target="_blank" rel="noopener"} first. It says to "suspend BitLocker before setting up Secure Boot", otherwise Windows will ask for its recovery key on the next boot. BitLocker is the disk encryption built into Windows.

::scene
---
draw: ["calendar", 2, 24]
steps:
  - "Announced on December 2, the shim was filed for review on the 24th."
  - "It isn't at Microsoft yet."
  - "Volunteers review the file first."
  - "A first review found no problem in the files."
---
::

## The file submitted on December 24

In its December 2 announcement, Omarchy wrote: "We will be submitting our shim to Microsoft for signing shortly." On December 24, Krzysztof Wilczyński opened [issue no. 606](https://github.com/rhboot/shim-review/issues/606){target="_blank" rel="noopener"} on shim-review, on behalf of the Omacom Foundation, for a shim 16.1 on x86_64 and aarch64.

One detail matters here, shim-review is the step that comes before Microsoft. It's a repository where reviewers, "in most cases volunteers" according to [its front page](https://www.github.com/rhboot/shim-review){target="_blank" rel="noopener"}, check the file before it goes to Microsoft. The file is accepted when it gets the "accepted" label. Only then does Microsoft sign the shim, now with its UEFI CA 2023 key.

That same day, a community reviewer rebuilt the files and wrote that they "found no problem with the shim binaries". They asked two questions about the kernel configuration, adding that neither one blocks the shim. It's a community review, not an accredited one, so the file is still waiting.

::scene
---
draw: ["clock", "2-3 months"]
steps:
  - "Shim-review warns that a review can take 2 to 3 months."
  - "Then Microsoft still has to sign."
  - "Only then will the USB stick boot with Secure Boot on."
---
::

## How long it will take

Shim-review warns that "a reasonable timeframe of waiting for a review can reach 2-3 months". After acceptance, there's still the trip to Microsoft and the signature, and nobody has said how long that takes. So I wouldn't bet on an Omarchy USB stick that boots with Secure Boot on before spring.

In the meantime, nothing changes for trying it out, you still have to turn off Secure Boot to boot the stick. Once Omarchy is installed, you can turn it back on with the BIOS method.

::scene
---
draw: ["sides", "BIOS", "Microsoft"]
steps:
  - "If you're comfortable with the BIOS, 4.6 is enough."
  - "Otherwise, wait for Microsoft's signature."
  - "I wouldn't recommend it to a beginner yet."
---
::

## My take

Okay, I find the approach serious, because Omarchy is going through the same queue as the big distributions instead of asking people to tinker with their BIOS forever. But until the signature is there, clearing the BIOS keys remains a step I wouldn't ask of someone who's new to Linux. So there you go, if you're comfortable with the BIOS, 4.6 already does the job. Otherwise, I'd wait for Microsoft's signature, and I'll update this post when the file is accepted.

_Cover: the boot screen of my [omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"} theme, recomposed from the images in the repository (MIT license)._

**Sources:**

- [Omarchy 4.6 runs local models, Fortnite, RTX Sparks, Snapdragons, China](https://omarchy.org/news/2026/12/omarchy-4-6/){target="_blank" rel="noopener"}, Omarchy, December 2, 2026
- [Omacom Foundation (Omarchy) shim 16.1 for x86_64 and aarch64](https://github.com/rhboot/shim-review/issues/606){target="_blank" rel="noopener"}, rhboot/shim-review, December 24, 2026
- [shim-review](https://www.github.com/rhboot/shim-review){target="_blank" rel="noopener"}, rhboot
- [Dual boot install](https://omarchy.org/manual/dual-boot-install/){target="_blank" rel="noopener"}, Omarchy manual
- [Arch-Based Omarchy 4.6 Adds Secure Boot, Fortnite, and Local AI Support](https://linuxiac.com/arch-based-omarchy-4-6-adds-secure-boot-fortnite-and-local-ai-support/){target="_blank" rel="noopener"}, Linuxiac, December 5, 2026

---
*[Jean-Luc Houédanou](https://houedanou.com)*
