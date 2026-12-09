---
title: "My two favorite Omarchy plugins, Equal Tiling and Lens"
createdAt: "2026-12-09T12:00:00Z"
image: "/images/articles/omarchy-equal-tiling.webp"
description: "My two favorite plugins for an Omarchy setup with no dock or taskbar, Equal Tiling for tiles of equal size and Lens to fit more into each tile."
searchIntent: "Which Omarchy plugins help you work with tiles on Hyprland, what do Equal Tiling and Lens do, and how do you install them?"
tags: ["linux", "omarchy", "hyprland", "open-source", "productivity"]
---

Okay, my 2017 MacBook Pro has been running [Omarchy](/en/20261013-retournement-de-veste-omarchy-macbook-pro-2017) for two months now, and Omarchy now has [a plugin catalog](https://plugins.omarchy.org/){target="_blank" rel="noopener"}. Two of those plugins have become my favorites, Equal Tiling and Lens, and they both do the same job, making tiled windows easier to work with.

## Why I'm leaving the dock behind

On macOS and on Windows, windows overlap, you drag them around with the mouse, and you find them again through the dock or the taskbar. My preference is to get out of that model and give Omarchy's responsive tiles a real try, where every new window takes its place and splits the screen on its own.

The Omarchy manual says so itself, in its chapter for people [coming from Mac or Windows](https://github.com/omacom/omarchy/blob/v4.6.0/manual/03-coming-from-mac-or-windows.md){target="_blank" rel="noopener"}: "you don't drag windows around or snap them to screen halves". And a little further down, "give the tiling a real chance first".

I didn't get there on the first try, and my dotfiles kept the record. On October 12, two days after the install, I already had a dock, nwg-dock-hyprland. At the end of October, I replaced it with another dock, which I turned off in early November. Omarchy now has its own dock, which "stays out while a workspace is empty, and once the workspace has a window it hides until the pointer reaches its edge" ([Omarchy manual](https://github.com/omacom/omarchy/blob/v4.6.0/manual/04-navigation.md){target="_blank" rel="noopener"}). On my machine, that's the only time it shows up, and the rest happens on the keyboard, with `Super + Space` for the menu and one app per workspace.

## What bothered me about the default layout

Omarchy's default layout is called dwindle, it arranges windows in a binary tree ([Hyprland wiki](https://wiki.hypr.land/Configuring/Layouts/Dwindle-Layout/){target="_blank" rel="noopener"}), and each new window splits the focused one in two. With two windows, each gets half the screen. With four, the first one keeps its half and the last two end up with an eighth each. The manual even warns that dwindle keeps all your windows visible "even if it has to shrink them down".

## Equal Tiling, tiles of the same size

![The Equal Tiling preview, three columns with a Git log, some code and a shortcut panel, the right column split into three tiles](/images/articles/omarchy-equal-tiling.webp)

[Equal Tiling](https://plugins.omarchy.org/plugin.html?id=ralphsmith80.equal-tiling){target="_blank" rel="noopener"} is a plugin by Ralph Smith that brings over the equal tiling of [COSMIC, the Pop!_OS desktop](https://system76.com/cosmic){target="_blank" rel="noopener"}. Each new window gets an equal share of its group, and sizes you set by hand are kept. The plugin builds a patched version of [hy3](https://github.com/outfoxxed/hy3){target="_blank" rel="noopener"}, a tiling plugin for Hyprland, and doesn't touch your config files ([plugin repository](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"}).

| Shortcut | Action |
| --- | --- |
| `Super + arrows` | move focus from one window to another |
| `Super + Shift + arrows` | move the window from one group to another |
| `Super + Alt + P` | give half the screen to the middle column, or make all tiles equal again |
| `Super + L` | switch to the next layout, equal tiling and then Omarchy's own |

In the README's example, with three columns, A, D, then B and C stacked on the right, you focus D and press `Super + Shift + →` twice. D joins the right column, between B and C, and the three of them share the right half equally.

First install the build tools, then the plugin:

```bash
omarchy pkg add base-devel cmake ninja python curl pixman libdrm pango libinput wayland libxkbcommon
omarchy plugin add https://github.com/r4lphio/omarchy-equal-tiling --enable --yes
```

The first start builds hy3 in the background, so give it a few minutes. After that, `hyprctl plugin list` should show `hy3`. The current version is 0.4.1, under the GPL-3.0 license. It was tested with Hyprland 0.56.2, and on Hyprland 0.57.2, the one in Omarchy 4.6, the author says the plugin runs on a live desktop but the test that checks its install, enable and removal hasn't been run there yet.

## Lens, more room in the same tile

![The Lens preview, the same chat window in a narrow tile, without Lens on the left and with Lens on the right, where the input box shows up](/images/articles/omarchy-lens.webp)

The second one, [Lens](https://plugins.omarchy.org/plugin.html?id=io.github.dumpsteredition.omarchy-lens){target="_blank" rel="noopener"}, arrived in the catalog on December 6. It fixes a problem you only get with tiles, the app squeezed into a tile so tight that its buttons fall off the edge. Its author, Dumpster Edition, explains it in the first line of [the README](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"}: "Ever drag a divider just to reach a button, click it, then drag the divider right back? That's why Lens exists."

Lens scales down apps in narrow tiles, without moving the dividers or changing the monitor scale. A 581 × 625 pixel tile goes down to about 90%, the tightest ones go down to 75%, and a tile with enough room stays at 100%. Text and buttons get smaller too, of course. Floating windows are left alone, and an app in fullscreen stays at 100%.

You install it from the menu, under **Setup → Plugins → Add Plugin**, by pasting the repository URL, or in a terminal with this command, which asks for the URL:

```bash
omarchy plugin add --enable
```

It also builds a module on first start, and it needs a C++23 compiler, `make`, `pkg-config` and the Hyprland headers. To put its icon in the bar, next to the indicators:

```bash
omarchy bar put io.github.dumpsteredition.omarchy-lens --after omarchy.indicators
```

Clicking that icon turns Lens on or off. The current version is 0.2.0, under the MIT license, labeled as a community preview. Lens checks the Hyprland version and commit at startup, and only loads on Omarchy 4.5.0 or 4.6.0.

## Before you install them

So yes, I know, installing two plugins that build code running inside Hyprland, on a 2017 MacBook, is taking a risk. Neither runs in a sandbox, the catalog lists both as manual installs, and the Equal Tiling README itself tells you to read the code before you enable it. After a Hyprland update, you have to log out and back in for Equal Tiling to rebuild, while Lens won't load at all until a compatible release comes out.

On the other hand, each one turns off with a single command, and Omarchy [takes a system snapshot](https://github.com/omacom/omarchy/blob/v4.6.0/manual/47-system-snapshots.md){target="_blank" rel="noopener"} on every update.

```bash
omarchy plugin disable ralphsmith80.equal-tiling
omarchy plugin disable io.github.dumpsteredition.omarchy-lens
```

## My dotfiles

The rest of my setup, with my themes, my shortcuts and my home-made plugins for the iMac cable, [the thermal printer](/en/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude) and the MacBook fan, is in [my dotfiles on GitHub](https://github.com/jhouedanou/dotfiles){target="_blank" rel="noopener"}. They sync on their own once a day.

## No going back to the dock

So there you go, I'm keeping Equal Tiling and Lens, and I won't go back to a dock or a taskbar. If you're coming from macOS or Windows, do what the Omarchy manual asks in its section called "Give it two weeks", and give the tiles that long before you install a dock again.

_Images: previews of [Equal Tiling](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"} (GPL-3.0) and [Lens](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"} (MIT license), taken from the plugin repositories._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
