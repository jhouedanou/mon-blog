---
title: "Logitech on Omarchy, Omalogi, OmaOptions or Solaar?"
createdAt: "2027-01-01T12:00:00Z"
image: "/images/articles/omarchy-omaoptions.webp"
description: "Omalogi for gaming mice, OmaOptions for MX and Pebble devices, Solaar for pairing and fixing things. Which one to install for your Logitech on Omarchy."
searchIntent: "Which app should you install to configure a Logitech mouse or keyboard on Omarchy, between Omalogi, OmaOptions and Solaar?"
tags: ["linux", "omarchy", "logitech", "open-source", "hardware"]
---

::scene
---
draw: ["swap", "G HUB"]
steps:
  - "Logitech makes neither G HUB nor Options+ for Linux."
  - "Your mouse works, but nothing official sets up its buttons."
  - "On Omarchy, three open source apps take care of that."
  - "Omalogi, OmaOptions and Solaar."
---
::

Okay, you plug your Logitech mouse into a PC running Omarchy, and it works. Then you want to set up the thumb button, and nobody's home, because Logitech makes neither [G HUB](https://itsfoss.com/openmouse/){target="_blank" rel="noopener"} nor [Options+](https://www.logitech.com/en-us/software/logi-options-plus.html){target="_blank" rel="noopener"} for Linux. Three open source apps do the job instead, Omalogi, OmaOptions and Solaar, and the right pick mostly depends on what you have under your hand. I'm comparing what their documentation says here.

::scene
---
draw: ["photo", "/images/articles/omarchy-omalogi.webp"]
link: ["See Omalogi", "https://plugins.omarchy.org/plugin.html?id=io.github.elberacasa.omalogi"]
steps:
  - "Omalogi handles Logitech's G-series mice."
  - "You drag an action onto a button, and it's set."
  - "The profiles are saved in the mouse."
  - "Careful, another project is also called Omalogi."
---
::

## Omalogi, for gaming mice

![The Omalogi panel, a G502 X mouse in the middle, each button linked to its action, and the list of actions on the left](/images/articles/omarchy-omalogi.webp)

[Omalogi](https://plugins.omarchy.org/plugin.html?id=io.github.elberacasa.omalogi){target="_blank" rel="noopener"} handles G-series mice. It shows a big picture of your mouse, you drag an action onto a button, and it's set. It also covers sensitivity (DPI) and the profiles saved in the mouse. It's the only one of the three in the Omarchy plugin catalog, so one command is enough:

```bash
omarchy plugin add https://github.com/elberacasa/omalogi.git --enable
```

Watch the name, though. [Another Omalogi](https://trendshift.io/repositories/270942){target="_blank" rel="noopener"}, by a different author, also configures Logitech mice on Omarchy. The one I'm talking about is by elberacasa.

::scene
---
draw: ["photo", "/images/articles/omarchy-omaoptions.webp"]
link: ["See OmaOptions", "https://github.com/andreinita21/omaoptions"]
steps:
  - "OmaOptions takes up the idea of Logi Options+."
  - "It sets up mouse and keyboard, MX, Pebble and others."
  - "Each device's battery shows in the bar."
  - "The thumb button can open the Omarchy menu."
  - "It's young, and installing it asks for your password."
---
::

## OmaOptions, for the office

![OmaOptions open on the right of the screen, with the battery of an MX Master 3S and an MX Keys Mini, then the pointer settings](/images/articles/omarchy-omaoptions.webp)

[OmaOptions](https://github.com/andreinita21/omaoptions){target="_blank" rel="noopener"} takes up the idea of Logi Options+, for the mouse and the keyboard. Its documentation lists the MX Master, MX Keys, Pebble and others. Each device's battery shows in the bar, and one click opens the settings.

Its advantage is that it knows Omarchy. By default, a tap on the thumb button opens the Omarchy menu, and the thumb wheel moves from one workspace to the next. On the keyboard, you set the backlight and the F1 to F12 keys.

```bash
git clone https://github.com/andreinita21/omaoptions ~/.config/omarchy/plugins/andreinita21.omaoptions
bash ~/.config/omarchy/plugins/andreinita21.omaoptions/install.sh
```

It needs Omarchy 4. The project is young, it isn't in the catalog, and its script asks for your admin password, so read it before you run it.

::scene
---
draw: ["photo", "/images/articles/solaar-fenetre.webp"]
link: ["See Solaar", "https://pwr-solaar.github.io/Solaar/"]
steps:
  - "Solaar runs on almost every Linux distribution."
  - "It pairs a keyboard or a mouse with its USB receiver."
  - "It configures a lot of devices, in a very plain window."
  - "On Omarchy, some of its rules don't work."
---
::

## Solaar, for pairing and fixing things

![The Solaar window, a Unifying receiver and two mice on the left, the battery and sensitivity of the M510 on the right](/images/articles/solaar-fenetre.webp)

[Solaar](https://pwr-solaar.github.io/Solaar/){target="_blank" rel="noopener"} isn't made for Omarchy, it runs on almost every distribution. It's not very pretty, but it can [pair a device with its USB receiver](https://pwr-solaar.github.io/Solaar/usage){target="_blank" rel="noopener"} and unpair it if the receiver allows it, and it configures keyboards, mice, trackballs and even headsets.

```bash
omarchy pkg add solaar
```

Its weak spot is that it prefers X11, while Omarchy runs on Wayland. The settings go through, but [some of its rules](https://pwr-solaar.github.io/Solaar/rules){target="_blank" rel="noopener"} don't work, for example the ones that depend on which app is open.

And if you install OmaOptions, you already have Solaar, since that's what does the work behind it. In that case, leave the rules in the Solaar window alone, OmaOptions writes them itself.

::scene
---
draw: ["checklist", "G series: Omalogi", "MX: OmaOptions", "Receiver: Solaar"]
steps:
  - "A G-series gaming mouse, get Omalogi."
  - "An MX or a Pebble, get OmaOptions."
  - "A receiver to pair, get Solaar."
  - "I have Pebbles, so I'm starting with OmaOptions."
---
::

## Which one to install

| You have | Install |
| --- | --- |
| a G-series gaming mouse | Omalogi |
| an MX mouse or keyboard, or Pebbles | OmaOptions |
| a USB receiver to pair with a new device | Solaar |
| a Logitech headset | Solaar |
| a mouse that already works the way you want | nothing, get to work |

So there you go, I have [a Pebble keyboard and mouse](/en/20261225-mode-desktop-google-pixel-claude-fatigue), and I'm starting with OmaOptions.

_Images: preview of [Omalogi](https://plugins.omarchy.org/plugin.html?id=io.github.elberacasa.omalogi){target="_blank" rel="noopener"} (MIT or Apache-2.0 license), screenshots of [OmaOptions](https://github.com/andreinita21/omaoptions){target="_blank" rel="noopener"} (MIT license) and [Solaar](https://github.com/pwr-Solaar/Solaar){target="_blank" rel="noopener"} (GPL-2.0), taken from their projects._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
