---
title: "Is 2027 the year of Linux? Yes, for old PCs"
createdAt: "2026-12-31T13:00:00Z"
image: "/images/articles/omarchy-matrix-boot.webp"
description: "Windows 10 loses its security fixes on October 12, 2027. A freelance web developer in Abidjan on Linux, Omarchy and what to do with old PCs."
searchIntent: "Will 2027 be the year of Linux on the desktop, and should you install Linux or Omarchy on an old Windows 10 PC?"
tags: ["opinion", "linux", "omarchy", "windows", "open-source"]
---

::scene
---
draw: ["penguin"]
steps:
  - "I write from Abidjan, where few can pay 870,000 FCFA for a MacBook."
  - "Every year, we're told it's the year of Linux."
  - "And every year, Windows stays ahead."
  - "This time, there is a date: October 12, 2027."
  - "That day, Windows 10 loses its security fixes."
---
::

Before I start, I should say that I write from Abidjan and that I'm looking at this from Africa, where most people can't afford a Framework Laptop or a MacBook at 870,000 FCFA. In Côte d'Ivoire, that's more than eleven months of [the minimum wage, which is 75,000 FCFA a month](https://africapaierh.com/blog/smig-cote-divoire-2026/){target="_blank" rel="noopener"}. So I'm talking about the computers we already own.

Okay, every year we're told it's the year of Linux on the desktop, and every year Windows stays ahead. For 2027, the joke is already back. But this time I'm tempted to believe it, at least for old PCs, because there is a date. On October 12, 2027, Microsoft stops security updates for Windows 10 for home users.

::scene
---
draw: ["calendar", 2025, 2027]
steps:
  - "Regular Windows 10 support ended on October 14, 2025."
  - "Home users can still get the security fixes."
  - "They need a Microsoft account, and have to enroll their PC."
  - "It all stops on October 12, 2027."
---
::

## Windows 10 stops in October 2027

Regular support for Windows 10 ended [on October 14, 2025](https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates){target="_blank" rel="noopener"}. Since then, home users can enroll their PC in Extended Security Updates, [until October 12, 2027](https://www.microsoft.com/windows/extended-security-updates){target="_blank" rel="noopener"}. It's free if you sync your PC settings with your Microsoft account, otherwise it's $30 or 1,000 Microsoft Rewards points. So if you're still on Windows 10, start by checking that your PC is enrolled.

And you're not alone, since in November 2026 Windows 10 still made up [25.7% of visits](https://gs.statcounter.com/windows-version-market-share/desktop/worldwide){target="_blank" rel="noopener"} from Windows PCs. Some of those PCs can move to Windows 11. The others don't have what it asks for, [a TPM 2.0 chip](https://learn.microsoft.com/en-us/windows/whats-new/windows-11-requirements){target="_blank" rel="noopener"} for example, and their owners will have to buy a new computer, go without fixes or change systems.

::scene
---
draw: ["bars", ["World", 6.12, "%"], ["Côte d'Ivoire", 8.68, "%"]]
steps:
  - "Windows is still far ahead, with 80.18% in Côte d'Ivoire."
  - "Linux is at 8.68% there, against 6.12% worldwide."
  - "These are visits to websites, counted in November 2026."
---
::

## Linux is at 8.68% in Côte d'Ivoire

So yes, I know, Windows is still far ahead, with 80.18% in Côte d'Ivoire. But Linux is at [8.68% there in November](https://gs.statcounter.com/os-market-share/desktop/cote-d'ivoire){target="_blank" rel="noopener"}, against [6.12% worldwide](https://gs.statcounter.com/os-market-share/desktop/worldwide){target="_blank" rel="noopener"}. In September, when I was comparing [Mac and Linux](/en/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux), the worldwide figure was 4.54%.

StatCounter counts visits to websites, so I'm careful with these numbers, and two months don't make a trend.

::scene
---
draw: ["laptop", "Omarchy", "version 4.6.3"]
link: ["See Omarchy", "https://omarchy.org/"]
steps:
  - "Apple no longer updates my 2017 MacBook Pro."
  - "Since October, it has run Omarchy, DHH's distribution."
  - "Version 4.6.3 came out on December 24."
  - "On a PC, you can try it from the USB stick, disk untouched."
  - "On an Intel Mac, installing it wipes macOS."
---
::

## Omarchy on an old computer

My own old computer is a 2017 MacBook Pro that Apple no longer updates. In October I installed [Omarchy](https://omarchy.org/){target="_blank" rel="noopener"} on it, DHH's distribution based on Arch Linux, after [boycotting it for three days](/en/20261008-omarchy-dhh-homme-dotfiles), and it became my main computer again. The fan calmed down, the sound came back with a community driver, and I told the whole story in [my review](/en/20261013-retournement-de-veste-omarchy-macbook-pro-2017).

Omarchy has moved on since, and [version 4.6.3](https://github.com/omacom/omarchy/releases/tag/v4.6.3){target="_blank" rel="noopener"} came out on December 24. On a PC, you can now [try it from the USB stick](https://omarchy.org/manual/getting-started/){target="_blank" rel="noopener"} without touching the disk, by pressing Space on the welcome screen, and [install it next to Windows](https://omarchy.org/manual/dual-boot-install/){target="_blank" rel="noopener"} if there is free space left. You have to turn off Secure Boot first, or the stick won't start.

On an Intel Mac, though, the install [wipes the whole disk](https://omarchy.org/manual/mac-support/){target="_blank" rel="noopener"}, macOS included. The same page lists the supported models and their known issues, so read it before you start.

::scene
---
draw: ["checklist", "Gaming", "Design", "Fortnite", "TPM 2.0"]
steps:
  - "For me, two things hold Linux back: gaming and graphic design."
  - "By gaming, I mean Fortnite and the like, not the big AAA games."
  - "Since December 2, Fortnite runs on Linux, in beta."
  - "It needs TPM 2.0 and Secure Boot, and tournaments are closed."
  - "On an old PC, don't count on it too much."
---
::

## The first thing holding it back is gaming

That's all very nice, but as far as I'm concerned, two things still get in the way of moving to Linux, gaming and graphic design. And for gaming, I'm not thinking of the big AAA titles, I'm thinking more of Fortnite and the like.

Fortnite, as it happens, was blocked on Linux by its anti-cheat. Since December 2, [it's there, in beta](https://linuxiac.com/fortnite-is-finally-playable-on-linux-thanks-to-easy-anti-cheat-v2/){target="_blank" rel="noopener"}, and Epic tested it on five distributions, including Omarchy. But it needs a TPM 2.0 chip and Secure Boot, and tournaments are still closed to Linux players. The site Starry Hope tried it with a pre-release of Omarchy 4.6 on [an old Dell XPS 13](https://www.starryhope.com/linux/omarchy-4-6-whats-new/){target="_blank" rel="noopener"}, and the game usually crashed after a minute or two. So on an old PC, don't count on it too much.

::scene
---
draw: ["photo", "/images/articles/artcraft-photocraft.webp"]
link: ["See PhotoCraft", "https://getartcraft.com/apps/photocraft"]
steps:
  - "The other one: Adobe has never released Photoshop on Linux."
  - "PhotoCraft, from ArtCraft, is a very interesting alternative."
  - "It's free, and it opens PSD files with their layers."
  - "There is a package for Arch Linux, which Omarchy is based on."
  - "It's still an alpha: try it on copies."
---
::

## The second one is graphic design

For graphic design, the problem is called Photoshop, which Adobe has never released on Linux. But there is now a very interesting alternative, [PhotoCraft](https://getartcraft.com/apps/photocraft){target="_blank" rel="noopener"}, which is part of ArtCraft, [the open source suite I wrote about in October](/en/20261009-artcraft-vibe-code-suite-adobe-saaspocalypse). It's free, it copies the Photoshop interface, and it opens and saves PSD files with their layers. [Version 0.25.0](https://github.com/storytold/photocraft/releases){target="_blank" rel="noopener"} came out on December 28, with a .deb for Ubuntu and Zorin OS, and a package for Arch Linux, which Omarchy is based on.

![PhotoCraft with Hokusai's The Great Wave off Kanagawa open: the tools on the left, the layers on the right](/images/articles/artcraft-photocraft.webp)

It's still an alpha, though, and [its developers write](https://github.com/storytold/photocraft){target="_blank" rel="noopener"} that it doesn't replace Photoshop for daily professional work. What's missing most is generative AI, plug-ins and typography settings. I couldn't find minimum requirements either, so try it on your old PC with copies of your files before you cancel Adobe.

::scene
---
draw: ["checklist", "Copy your files", "Try it on USB", "Install", "Update"]
link: ["See Zorin OS", "https://zorin.com/os/"]
steps:
  - "Copy your files to another disk."
  - "Try Linux on a USB stick: the Wi-Fi, the sound, the printer."
  - "To get started, I recommend Zorin OS."
  - "Once it's installed, run the updates right away."
---
::

## Where to start

If you've never touched Linux, I still recommend Zorin OS, which looks like Windows and [can be tried from a USB stick](https://zorin.com/os/){target="_blank" rel="noopener"}. There is also Linux Mint 27, released on December 18, which [gets by with 2 GB of memory](https://hwbusters.com/news/linux-mint-27-brings-back-hibernation-and-trusts-wayland-just-not-enough-to-make-it-the-default/){target="_blank" rel="noopener"} and will get fixes until 2031. I keep Omarchy for people who want to do everything from the keyboard, and it takes two days to find your feet.

1. Copy your files to another disk.
2. Boot from the USB stick and try the Wi-Fi, the sound and the printer.
3. If everything works, install.
4. Run the updates right away.

That last step is worth doing this week, because [two flaws in sudo](https://www.justgeek.fr/linux-failles-securite-sudo-163517/){target="_blank" rel="noopener"}, the command that gives administrator rights, were made public on December 17 and 18, with a severity score of 7 out of 10. Ubuntu and Debian 13 have their fix. For Arch Linux, which Omarchy is based on, [the sudo package](https://archlinux.org/packages/core/x86_64/sudo/){target="_blank" rel="noopener"} still dated from October as of December 31, so watch for the next update.

::scene
---
draw: ["versus", "Win 10", "Linux"]
steps:
  - "So there you go, for old PCs, I say yes."
  - "Yours is too old for Windows 11? Don't throw it away."
  - "Try Linux on a USB stick before October."
  - "My MacBook turns ten in 2027, and it runs every day."
---
::

## For old PCs, I say yes

So there you go, 2027 can be the year of Linux on old PCs. If yours is too old for Windows 11, don't throw it away, and try Linux on a USB stick before October, while Windows 10 still gets its fixes. My MacBook turns ten in 2027, and it runs every day.

_Cover: the boot screen of my [omarchy-matrix-plymouth](https://github.com/jhouedanou/omarchy-matrix-plymouth){target="_blank" rel="noopener"} theme, recomposed from the images in the repository (MIT license). Screenshot: PhotoCraft (MIT or Apache-2.0 license), with Hokusai's [The Great Wave off Kanagawa](https://commons.wikimedia.org/wiki/File:Tsunami_by_hokusai_19th_century.jpg){target="_blank" rel="noopener"}, in the public domain._

**Sources:**

- [Windows 10 Extended Security Updates](https://www.microsoft.com/windows/extended-security-updates){target="_blank" rel="noopener"}, Microsoft
- [The minimum wage in Côte d'Ivoire in 2026 (in French)](https://africapaierh.com/blog/smig-cote-divoire-2026/){target="_blank" rel="noopener"}, Africa Paie RH
- [Desktop operating system market share in Côte d'Ivoire](https://gs.statcounter.com/os-market-share/desktop/cote-d'ivoire){target="_blank" rel="noopener"}, StatCounter, November 2026
- [Omarchy 4.6.3](https://github.com/omacom/omarchy/releases/tag/v4.6.3){target="_blank" rel="noopener"}, December 24, 2026, and [the Omarchy manual](https://omarchy.org/manual/getting-started/){target="_blank" rel="noopener"}
- [Fortnite Is Finally Playable on Linux Thanks to Easy Anti-Cheat v2](https://linuxiac.com/fortnite-is-finally-playable-on-linux-thanks-to-easy-anti-cheat-v2/){target="_blank" rel="noopener"}, Linuxiac, December 2, 2026
- [What's Coming in Omarchy 4.6](https://www.starryhope.com/linux/omarchy-4-6-whats-new/){target="_blank" rel="noopener"}, Starry Hope, December 4, 2026
- [PhotoCraft](https://getartcraft.com/apps/photocraft){target="_blank" rel="noopener"}, ArtCraft, and [its releases](https://github.com/storytold/photocraft/releases){target="_blank" rel="noopener"} on GitHub
- [Linux Mint 27 Brings Back Hibernation and Trusts Wayland](https://hwbusters.com/news/linux-mint-27-brings-back-hibernation-and-trusts-wayland-just-not-enough-to-make-it-the-default/){target="_blank" rel="noopener"}, Hardware Busters, December 18, 2026
- [Two security flaws in sudo (in French)](https://www.justgeek.fr/linux-failles-securite-sudo-163517/){target="_blank" rel="noopener"}, JustGeek, December 30, 2026

---
*[Jean-Luc Houédanou](https://houedanou.com)*
