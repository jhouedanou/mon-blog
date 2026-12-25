---
title: "Old iMac as a second monitor over Ethernet"
createdAt: "2026-09-29T20:30:00Z"
updatedAt: "2026-10-08T12:00:00Z"
image: "/images/articles/sharp-imac-ecran-secondaire.webp"
description: "Use an old iMac as a second monitor for a newer Mac, Apple Silicon included, with no Target Display Mode: Sharp, free, runs over Ethernet. Setup and limits."
searchIntent: "How can I use an old iMac as a second display for a MacBook or an Apple Silicon Mac, without Target Display Mode and without buying an expensive cable or adapter?"
tags: ["tutorial", "apple", "macos", "mac", "open-source", "hardware", "productivity"]
---

::scene
---
draw: ["screens", "iMac", "Mac"]
steps:
  - "Many of us have an old iMac sitting in a corner."
  - "The screen still looks great, but the computer has become slow."
  - "The idea is to use it as a second monitor for a newer Mac."
  - "Sharp, a free app, does the job with an Ethernet cable."
---
::

Many of us have an old iMac sitting in a corner. The screen still looks great, but the computer behind it has become slow, and macOS no longer updates it.

The idea is to use the old iMac as a second monitor for a newer Mac, including an Apple Silicon Mac. In practice, it was complicated until **Sharp**, a free, open source app spotted on [Reddit (r/iMac)](https://www.reddit.com/r/iMac/comments/1wsm7f8/use_your_imac_as_a_highresolution_display_over/), which does the job with an Ethernet cable.

![A MacBook and an iMac showing the same picture with Sharp, in mirror mode](/images/articles/sharp-imac-ecran-secondaire.webp)

::scene
---
draw: ["calendar", 2009, 2014]
steps:
  - "Apple's Target Display Mode let you use an iMac as a screen."
  - "But it only works with some iMacs from 2009 to 2014."
  - "Not with Apple Silicon Macs, and never with 5K Retina iMacs."
  - "AirPlay to Mac needs an iMac from 2019 or later."
  - "That left dedicated hardware, paid software or long workarounds."
---
::

## Why Target Display Mode is not enough

Apple used to offer **Target Display Mode**, which let you use an iMac as a screen, but it has three big drawbacks:

- it only works with **some iMacs from 2009 to 2014**;
- it does **not work with Apple Silicon Macs** (M1, M2, M3…);
- 5K Retina iMacs were **never** compatible.

The other option is **AirPlay to Mac**, but the iMac must be from 2019 or later, and older models can't act as receivers.

That left solutions with dedicated hardware (like the Luna Display dongle), paid software, or workarounds that take a long time to set up.

::scene
---
draw: ["laptop", "Sharp", "Ethernet"]
link: ["See Sharp on GitHub", "https://github.com/amineross/sharp"]
steps:
  - "Sharp was built by developer Amine Rostane."
  - "The first beta came out on 24 September 2026."
  - "Two Macs linked by an Ethernet cable, or Thunderbolt since beta 2."
  - "Two modes, Mirror for the same desktop, Extend for an extra screen."
  - "It's free and open source, for Intel and Apple Silicon Macs."
---
::

## What Sharp does

Sharp was built by developer Amine Rostane. The first version, Sharp 1.0 Beta 1, came out on 24 September 2026, and the app is still in beta. Here's what it offers:

- **two Macs linked by an Ethernet cable**, directly (no box or router needed) or both wired to the same switch;
- since beta 2, a **Thunderbolt cable** works too (through macOS's Thunderbolt Bridge), and Sharp prefers it over Ethernet;
- two modes: **Mirror** (the same desktop on both screens) and **Extend** (the iMac becomes an extra screen);
- **sound** can play through the iMac's speakers;
- **free and open source** (GPLv3 licence), with the [code on GitHub](https://github.com/amineross/sharp);
- a single installer for **Intel and Apple Silicon** Macs.

::scene
---
draw: ["shrink", "sharp"]
steps:
  - "Ethernet is too slow for the raw picture, so it has to be compressed."
  - "Video compression makes letters blurry and edges smudgy."
  - "When the picture moves, Sharp sends smooth compressed video."
  - "When it stops, it sends small 64 × 64 pixel squares with no loss."
  - "The text turns sharp again, pixel for pixel."
---
::

## Why text stays sharp

As the name says, text stays sharp, and that's the app's main strength.

The starting problem is that a standard (gigabit) Ethernet link is too slow to send the raw picture. 4K at 60 frames per second needs about twelve times more bandwidth, so the picture has to be compressed.

Video compression (H.264) is fine for a film, but on text or code, it makes letters blurry and edges smudgy.

So Sharp combines two methods:

1. **When the picture moves** (scrolling, video), it sends compressed video. The display stays smooth.
2. **When the picture stops**, it sends small 64 × 64 pixel squares **with no loss**. They replace the video, piece by piece.

So when you scroll a page it's smooth, and when you stop to read, the text turns sharp again, pixel for pixel.

Each square carries a version number, which Sharp checks against the displayed picture before placing it, so an old square can't cover a newer picture.

::scene
---
draw: ["checklist", "Mac: macOS 12.3", "iMac: macOS 10.15", "Ethernet cable", "Gigabit adapter"]
steps:
  - "The Mac sending the picture needs macOS 12.3 or later."
  - "The iMac used as the display needs macOS 10.15, so Late 2012 or newer."
  - "An ordinary Ethernet cable will do, or a Thunderbolt cable."
  - "With no Ethernet port, get a USB-C to gigabit Ethernet adapter."
  - "100 Mbit/s models, often the cheapest, are too slow."
---
::

## What you need

| Item | Requirement |
| --- | --- |
| Mac sending the picture | macOS 12.3 (Monterey) or later |
| Sound on the iMac | macOS 14.2 (Sonoma) or later on the sending Mac |
| iMac used as the display | macOS 10.15 (Catalina) or later, which means a Late 2012 iMac or newer |
| Older Intel iMac | macOS 10.13.6 (High Sierra), with the dedicated receiver (since beta 2) |
| Cable | an ordinary Ethernet cable (RJ45), or a Thunderbolt cable if both Macs have the port |
| Adapter | a USB-C to **gigabit** Ethernet adapter, if your Mac has no Ethernet port |

Two notes:

- **Get a gigabit adapter** (1 Gbit/s). 100 Mbit/s models, often the cheapest, are too slow.
- **An Ethernet cable costs almost nothing.** You may already have one that came with your internet box. In total, count the price of a cable and, if needed, an adapter. That's much cheaper than the Thunderbolt cables and Apple adapters Target Display Mode required.

::scene
---
draw: ["browser", "aminerostane.com/sharp"]
link: ["Download Sharp", "https://aminerostane.com/sharp"]
steps:
  - "Open aminerostane.com/sharp on each Mac and download Sharp."
  - "Drag it into Applications, and allow it to open if macOS blocks it."
  - "On the newer Mac, choose Send this Mac."
  - "On the iMac, choose Use as a display."
  - "Plug in the cable. If Sharp shows Connected, the picture is streaming."
---
::

## Set up the iMac as a second monitor in five steps

The app is in English, and button names are given as they appear.

### 1. Download Sharp on both Macs

Open [aminerostane.com/sharp](https://aminerostane.com/sharp) on **each Mac** and download the installer. It is also available in the [releases on GitHub](https://github.com/amineross/sharp/releases).

If your iMac is stuck on macOS 10.13.6 (High Sierra), install **Sharp-Receiver-High-Sierra** on it instead, a display-only receiver available in the GitHub releases.

### 2. Put it in Applications

Open the disk image. Drag **Sharp** into the **Applications** folder, then open it from there. Do this on both Macs.

Sharp must be in Applications to stay available after a restart.

### 3. Allow it to open

If macOS blocks the first launch, go to **System Settings → Privacy & Security**, then click **Open Anyway** for Sharp.

On older versions of macOS, look under **System Preferences → Security & Privacy**.

### 4. Choose each Mac's role

**On the newer Mac**, choose **Send this Mac**. Allow:

- **Screen Recording** (required);
- **System Audio** (only if you want sound on the iMac).

If macOS asks, reopen Sharp. Then click **Done**.

**On the iMac**, choose **Use as a display**.

On both Macs, allow **Local Network** access when Sharp asks for it. If the macOS firewall is on, also allow incoming connections for Sharp.

### 5. Plug in the cable

Connect the two Macs with the Ethernet (or Thunderbolt) cable. Sharp finds the other Mac on its own and picks the right connection.

Open Sharp in the menu bar. If you see **Connected** above the other Mac's name, you're set, the picture is streaming.

::scene
---
draw: ["sides", "Mirror", "Extend"]
steps:
  - "Sharp starts in Mirror mode, the same desktop on both screens."
  - "For more room, choose Extend."
  - "In System Settings, arrange the screens to match your desk."
  - "All that's left is to drag a window over to the iMac."
---
::

## Mirror or extended display

Sharp starts in **Mirror** mode, with the same desktop on both screens.

For more room, choose **Extend**. Then, in **System Settings → Displays**, arrange the screens to match your desk. All that's left is to drag a window over to the iMac.

::scene
---
draw: ["gears", "Settings"]
steps:
  - "From the menu bar, set the size and colour of the pointer."
  - "The speaker icon chooses where sound plays, Mac or iMac."
  - "Pause Sharp pauses the stream, and you resume from the same place."
  - "By default, the resolution stays equivalent to 2560 × 1440."
  - "So a 5K iMac does not start in 5K."
---
::

## Useful settings

From the menu bar:

- **Cursor**: two sliders set the size and colour of the pointer on the iMac.
- **Sound**: the speaker icon chooses where sound plays (Mac or iMac).
- **Pause Sharp**: pauses the stream. You resume from the same place.

In the settings window (the gear icon):

- **Resolution**: the choices depend on the iMac's screen. By default, Sharp stays at a resolution equivalent to **2560 × 1440**. Above that, choices are marked **Experimental**. So a 5K iMac does not start in 5K by default.
- **Start Sharp when I log in**: launches Sharp when you log in.
- **Advanced**: keeps separate settings for each paired Mac, and lets you pick the Ethernet port if you have several.
- **Reports → Create report**: creates a report to attach to an issue on GitHub if something goes wrong.

::scene
---
draw: ["wifi", "cut"]
steps:
  - "Sharp is promising, but keep this in mind."
  - "No Wi-Fi, an Ethernet or Thunderbolt cable is required."
  - "Mac to Mac only, no Windows PC, no iPad."
  - "Extend mode is fragile, a macOS update could break it."
  - "It's still a beta, from a single developer."
---
::

## The limits

Sharp is promising, but keep this in mind:

- **No Wi-Fi.** An Ethernet or Thunderbolt cable is required.
- **Mac to Mac only.** No Windows PC, no iPad. For a Linux PC or a Wi-Fi link, see [OpenDisplay, which turns an old iMac into a monitor for a Linux PC or a Mac](/en/20261030-opendisplay-vieil-imac-ecran-mac-linux), at the cost of less sharp text.
- **iMacs older than Late 2012 are limited.** They cannot install macOS Catalina. Only those running macOS 10.13.6 (High Sierra) can serve as a display, with the dedicated receiver.
- **Extend mode is fragile.** It relies on an undocumented Apple feature, and a macOS update could break it. If this mode fails, Sharp falls back to Mirror on its own.
- **5K is not guaranteed.** The author has not yet validated performance at that resolution.
- **The iMac is still a computer that stays on.** It uses more power than a plain screen. If either Mac goes to sleep, the stream stops, and it resumes on wake.
- **It's still a beta** (1.0 Beta 2.2 as of 8 October 2026), from a single developer. Expect a few bugs.

::scene
---
draw: ["tag", "cable"]
steps:
  - "You have a 2012 to 2020 iMac you no longer use, and a newer Mac."
  - "Sharp gives you a second screen for the price of an Ethernet cable."
  - "To bring the computer itself back, install macOS on an external SSD."
  - "On the go, read my review of the portable dual monitor."
---
::

## Who Sharp is for

If you have a 2012 to 2020 iMac at home that you no longer use, and a newer Mac, Sharp gives you a second screen for the price of an Ethernet cable.

And if it's the computer itself you want to bring back, [install macOS on an external SSD](/en/20261014-installer-macos-ssd-externe-imac-2017), which makes a 2017 iMac usable again without opening it.

On the go, you won't be carrying an iMac. In that case, read my review of [the portable dual monitor](/en/20260810-double-moniteur-portable-blackview-dcm6).

**Sources:**

- [Sharp announcement article](https://aminerostane.com/articles/sharp/), by Amine Rostane
- [Sharp source code on GitHub](https://github.com/amineross/sharp)
- [Discussion on Reddit (r/iMac)](https://www.reddit.com/r/iMac/comments/1wsm7f8/use_your_imac_as_a_highresolution_display_over/)
- [Sharp release notes on GitHub](https://github.com/amineross/sharp/releases)

*Updated October 8, 2026: Sharp is still in beta (1.0 Beta 2.2). Since beta 2, it also works over a Thunderbolt cable and offers a receiver for Intel Macs on macOS 10.13.6; it now also asks for Local Network access. Sources: [release notes](https://github.com/amineross/sharp/releases) and [README](https://github.com/amineross/sharp).*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
