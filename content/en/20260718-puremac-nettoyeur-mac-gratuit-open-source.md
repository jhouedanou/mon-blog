---
title: "PureMac: a free, open-source Mac cleaner"
image: "/images/articles/puremac.webp"
createdAt: "2026-07-18"
updatedAt: "2026-10-08T12:00:00Z"
description: "PureMac, a free, open-source Mac cleaner with no telemetry: what it cleans, what it deletes for good, and how it stacks up against CleanMyMac."
searchIntent: "Is PureMac a good free, open-source Mac cleaner, with no telemetry, for freeing up space and cleanly uninstalling apps?"
tags: ["macOS", "open-source", "cleaner", "PureMac", "free software", "Homebrew"]
---

::scene
---
draw: ["clean", "256 GB"]
steps:
  - "Apple sells soldered SSDs, often capped at 256 GB."
  - "Cache files, logs and app leftovers take a lot of space."
  - "Most people turn to apps like CleanMyMac."
  - "The catch is the paid subscription and the telemetry."
  - "So I tested a free, open-source alternative, PureMac."
---
::

If you're looking for a free, open-source Mac cleaner, chances are you have a recent Mac (Air, Mac mini, entry-level MacBook Pro) and you know the problem: Apple sells soldered SSDs that can't be upgraded, often capped at 256 GB. So every gigabyte counts, and cache files, logs and leftovers from uninstalled apps end up taking a lot of space.

To deal with that, most people turn to apps like CleanMyMac. The catch is a paid subscription, telemetry switched on by default and alerts like "47 GB of dangerous files detected!" that make you panic over nothing. So I tested an alternative, PureMac.

---

::scene
---
draw: ["laptop", "PureMac", "open-source"]
steps:
  - "PureMac is a free macOS uninstaller and cleaner."
  - "No subscription, no account to create, no telemetry."
  - "It's open-source, and the app never 'phones home'."
  - "The code is public, you can check for yourself what it does."
---
::

## So what is PureMac?

PureMac is a free, open-source macOS uninstaller and cleaner, released under the MIT licence. No subscription, no account to create, no telemetry. The app never "phones home".

The code is public, so if you're a developer (or just curious: [you don't need to be a dev to love Mac and Linux](/en/20261008-pas-besoin-detre-dev-ou-barbu-mac-linux)), you can check for yourself what the app does before deleting anything.

---

::scene
---
draw: ["terminal", "brew install --cask puremac"]
link: ["Download PureMac", "https://github.com/momenbasel/PureMac/releases/latest"]
steps:
  - "The simplest way is through Homebrew, in the terminal."
  - "Otherwise, download the .dmg from the Releases page on GitHub."
  - "It's signed and notarised by Apple, so no Gatekeeper warning."
  - "You can also build it yourself from source."
---
::

## Installing PureMac

The simplest way is through Homebrew in the terminal:

```bash
brew install --cask puremac
```

Otherwise you can download the `.dmg`, signed and notarised by Apple, straight from the [Releases page on GitHub](https://github.com/momenbasel/PureMac/releases/latest) (version 3.1.0 as of October 8, 2026), then drag the app into `/Applications`. Since it's notarised, there's no Gatekeeper warning to work around.

The [developer's repository is on GitHub](https://github.com/momenbasel/PureMac).

And if you'd rather build it yourself from source:

```bash
brew install xcodegen
git clone https://github.com/momenbasel/PureMac.git
cd PureMac
xcodegen generate
xcodebuild -project PureMac.xcodeproj -scheme PureMac -configuration Release -derivedDataPath build build
open build/Build/Products/Release/PureMac.app
```

---

::scene
---
draw: ["checklist", "App uninstaller", "Orphan files", "Node caches", "macOS Trash"]
steps:
  - "It uninstalls an app and tracks down every file it left behind."
  - "It spots orphan files from apps you already removed."
  - "It empties system caches and those of npm, yarn and pnpm."
  - "Uninstalls, orphans and duplicates go through the Trash."
  - "The rest can delete permanently, so review your selection."
---
::

## What this free Mac cleaner does

- **App uninstaller**: when you delete an app, PureMac tracks down every file it left behind (preferences, cache, containers, logs) using a 10-level matching engine.
- **Orphan file detector**: spots leftovers from apps you already removed some other way.
- **System cleaner**: system caches, Mail files, trash, Xcode leftovers, Homebrew cache, Docker, and so on.
- **Node cache cleanup**: PureMac also empties the caches of the JavaScript package managers (npm, yarn and pnpm). If you're a dev, those caches balloon quickly (several GB), and getting them back in one click makes a difference on a 256 GB SSD.
- **Scheduled cleaning**: you can automate scans at regular intervals.

Careful: only app uninstalls, orphan removal and duplicate removal go through the macOS Trash. Category cleanup, scheduled cleaning, emptying the Trash or the Docker and Xcode clean-up can delete permanently, according to [the project's promise](https://github.com/momenbasel/PureMac#our-promise). So review your selection before you confirm. The upside is that the project writes it down in black and white instead of hiding it.

Another honest point, the app doesn't try to "free up purgeable space", unlike other cleaners. That space is managed by macOS itself and no third-party app can reliably free it. PureMac shows it to you, but doesn't count it as "to be deleted".

---

::scene
---
draw: ["versus", "CleanMyMac", "PureMac"]
steps:
  - "PureMac is free, CleanMyMac is $40+/year, on subscription."
  - "PureMac has no telemetry, CleanMyMac does."
  - "Both do roughly the same cleaning job."
  - "The gap comes down to trust."
  - "Same Full Disk Access, but only PureMac shows its code."
---
::

## PureMac vs CleanMyMac comparison

| Criterion | PureMac | CleanMyMac |
| --- | --- | --- |
| Price | Free | [$40+/year](https://apps.apple.com/us/app/cleanmymac/id1339170533?mt=12){target="_blank" rel="noopener"} |
| Open-source | Yes (MIT) | No |
| Telemetry | None | [Yes](https://macpaw.com/cleanmymac-privacy-policy){target="_blank" rel="noopener"} |
| Subscription | No | Yes |
| Signed and notarised | Yes | Yes |
| App uninstaller | Yes | Yes |
| App uninstall via the Trash | Yes | Partial |
| Honest about purgeable space | Yes | No |

Both do roughly the same cleaning job, and the gap comes down to trust. CleanMyMac asks for Full Disk Access while its code is closed and the app is paid. PureMac asks for the same permission, but all the code that decides what to delete is public and verifiable.

---

::scene
---
draw: ["lock", "open"]
steps:
  - "PureMac needs Full Disk Access."
  - "Without that permission, some of the cleanup stays out of reach."
  - "The onboarding on first launch walks you through enabling it."
  - "If it gets stuck, the app opens System Settings itself."
---
::

## The permissions it asks for

PureMac needs Full Disk Access to read the folders macOS protects (Mail, Safari, app containers). Without that permission, some cleanup categories and app containers stay out of reach. The onboarding on first launch walks you through enabling it, and if it gets stuck, the app opens System Settings itself and automatically restarts the cleanup once the permission is granted.

---

::scene
---
draw: ["tag", "free", "subscription"]
steps:
  - "I manage servers and several machines every day."
  - "Neither a subscription nor blind trust, that's exactly what's needed."
  - "MacSai and Mole are two other free alternatives."
  - "If you want to try it, brew install --cask puremac."
---
::

## My take

For someone who manages servers and several machines every day (including a [2017 iMac revived with macOS on an external SSD](/en/20261014-installer-macos-ssd-externe-imac-2017)), this kind of tool that asks for neither a subscription nor blind trust is exactly what's needed. And if you want to compare, I've also written about [MacSai and Mole, two other free alternatives to CleanMyMac](/en/20260901-macsai-mole-alternatives-gratuites-cleanmymac).

If you want to try it: `brew install --cask puremac`.

*Updated October 8, 2026: download link now points to the latest version (3.1.0), and a correction on deletion: only uninstalls, orphans and duplicates go through the Trash, the rest of the cleanup can be permanent, according to the [PureMac README](https://github.com/momenbasel/PureMac#our-promise).*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
