---
title: "My favorite Omarchy plugins"
createdAt: "2026-12-09T12:00:00Z"
image: "/images/articles/omarchy-equal-tiling.webp"
description: "Equal Tiling, Lens, Fathom, omac and Theme Shelf, my favorite plugins for an Omarchy setup with no dock or taskbar, plus Omacale, which I don't use."
searchIntent: "Which Omarchy plugins help you work with tiles on Hyprland, what do Equal Tiling, Lens, Fathom, omac, Theme Shelf and Omacale do, and how do you install them?"
tags: ["linux", "omarchy", "hyprland", "open-source", "productivity"]
---

::scene
---
draw: ["browser", "plugins.omarchy.org"]
link: ["See the catalog", "https://plugins.omarchy.org/"]
steps:
  - "Okay, my 2017 MacBook Pro has been running Omarchy for two months now."
  - "Omarchy now has a plugin catalog."
  - "Five of those plugins have become my favorites."
  - "Equal Tiling, Lens, Fathom, omac and Theme Shelf."
  - "I'm adding Omacale, which I don't use, but which is very good."
---
::

Okay, my 2017 MacBook Pro has been running [Omarchy](/en/20261013-retournement-de-veste-omarchy-macbook-pro-2017) for two months now, and Omarchy now has [a plugin catalog](https://plugins.omarchy.org/){target="_blank" rel="noopener"}. Five of those plugins have become my favorites. Equal Tiling and Lens make tiled windows easier to work with, Fathom finds your windows without a dock, omac keeps the Mac shortcuts and Theme Shelf cleans up the theme list. I'm adding Omacale, which I don't use, but which is very good.

::scene
---
draw: ["swap", "dock", "tiles"]
steps:
  - "On macOS and on Windows, windows overlap."
  - "You find them again through the dock or the taskbar."
  - "My preference is to give Omarchy's tiles a real try."
  - "I didn't get there on the first try: I had a dock, then another one."
  - "I turned it off in early November. The rest happens on the keyboard."
---
::

## Why I'm leaving the dock behind

On macOS and on Windows, windows overlap, you drag them around with the mouse, and you find them again through the dock or the taskbar. My preference is to get out of that model and give Omarchy's responsive tiles a real try, where every new window takes its place and splits the screen on its own.

The Omarchy manual says so itself, in its chapter for people [coming from Mac or Windows](https://github.com/omacom/omarchy/blob/v4.6.0/manual/03-coming-from-mac-or-windows.md){target="_blank" rel="noopener"}: "you don't drag windows around or snap them to screen halves". And a little further down, "give the tiling a real chance first".

I didn't get there on the first try, and my dotfiles kept the record. On October 12, two days after the install, I already had a dock, nwg-dock-hyprland. At the end of October, I replaced it with another dock, which I turned off in early November. Omarchy now has its own dock, which "stays out while a workspace is empty, and once the workspace has a window it hides until the pointer reaches its edge" ([Omarchy manual](https://github.com/omacom/omarchy/blob/v4.6.0/manual/04-navigation.md){target="_blank" rel="noopener"}). On my machine, that's the only time it shows up, and the rest happens on the keyboard, with `Super + Space` for the menu and one app per workspace.

::scene
---
draw: ["shrink", "dwindle"]
steps:
  - "Omarchy's default layout is called dwindle."
  - "Each new window splits the focused one in two."
  - "With two windows, each gets half the screen."
  - "With four, the last two end up with an eighth each."
  - "It keeps all your windows visible, even if it has to shrink them down."
---
::

## What bothered me about the default layout

Omarchy's default layout is called dwindle, it arranges windows in a binary tree ([Hyprland wiki](https://wiki.hypr.land/Configuring/Layouts/Dwindle-Layout/){target="_blank" rel="noopener"}), and each new window splits the focused one in two. With two windows, each gets half the screen. With four, the first one keeps its half and the last two end up with an eighth each. The manual even warns that dwindle keeps all your windows visible "even if it has to shrink them down".

::scene
---
draw: ["photo", "/images/articles/omarchy-equal-tiling.webp"]
link: ["See Equal Tiling", "https://plugins.omarchy.org/plugin.html?id=ralphsmith80.equal-tiling"]
steps:
  - "Equal Tiling is a plugin by Ralph Smith."
  - "It brings over the equal tiling of COSMIC, the Pop!_OS desktop."
  - "Each new window gets an equal share of its group."
  - "First install the build tools, then the plugin."
  - "The first start builds in the background, so give it a few minutes."
---
::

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

::scene
---
draw: ["photo", "/images/articles/omarchy-lens.webp"]
link: ["See Lens", "https://plugins.omarchy.org/plugin.html?id=io.github.dumpsteredition.omarchy-lens"]
steps:
  - "Lens fixes a problem you only get with tiles."
  - "The app squeezed so tight that its buttons fall off the edge."
  - "Lens scales down apps in narrow tiles."
  - "A 581 × 625 pixel tile goes down to about 90%."
  - "Text and buttons get smaller too, of course."
---
::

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

::scene
---
draw: ["photo", "/images/articles/omarchy-fathom.webp"]
link: ["See Fathom", "https://plugins.omarchy.org/plugin.html?id=io.github.mtolhuys.fathom"]
steps:
  - "With no dock or taskbar, you still have to find your windows."
  - "That's the job of Fathom, an Alt + Tab by Maarten Tolhuijs."
  - "It places your windows in depth, the most recent one in front."
  - "Below the stack, a map shows every workspace with its windows."
  - "The plugin never moves, resizes or closes a window."
---
::

## Fathom, finding your windows without a dock

![The Fathom preview, windows stacked in depth with the most recent one in front, and the workspace map below](/images/articles/omarchy-fathom.webp)

With no dock or taskbar, you still have to find your windows somewhere, and that's the job of [Fathom](https://plugins.omarchy.org/plugin.html?id=io.github.mtolhuys.fathom){target="_blank" rel="noopener"}, an Alt + Tab by Maarten Tolhuijs. It places your windows in depth, by how long ago you last used them ([plugin repository](https://github.com/mtolhuys/fathom){target="_blank" rel="noopener"}). The window you used most recently is in front, and older ones recede into the fog.

You hold `Alt`, dive with `Tab`, the arrows or the wheel, and release `Alt` to focus the window in front. Below the stack, a map shows every workspace with its windows where they really are, and you can type a few letters to filter by app, title or workspace. A quick `Alt + Tab` switches back to the previous window without drawing Fathom at all. The plugin never moves, resizes or closes a window, and writes no file.

Installing it takes two steps. First the plugin:

```bash
omarchy plugin add https://github.com/mtolhuys/fathom --enable
```

Then, to give it `Alt + Tab`, add this block at the end of `~/.config/hypr/bindings.lua`:

```lua
-- fathom: begin
do
  local fathom = os.getenv("HOME") .. "/.config/omarchy/plugins/io.github.mtolhuys.fathom/hypr/fathom.lua"
  local file = io.open(fathom, "r")
  if file then
    file:close()
    pcall(dofile, fathom)
  end
end
-- fathom: end
```

Hyprland reloads its config as soon as you save the file. You need Omarchy 4.0 or newer, with Hyprland 0.56 configured in Lua, which is Omarchy's default. The current version is 0.3.6, under the MIT license.

::scene
---
draw: ["laptop", "omac", "⌘A ⌘Z ⌘T ⌘L"]
link: ["See omac", "https://plugins.omarchy.org/plugin.html?id=io.github.nchudleigh.omac"]
steps:
  - "omac, by Neil Chudleigh, is for people who kept their Mac habits."
  - "On a Mac keyboard, Omarchy's Super key is the ⌘ key."
  - "Omarchy already gives you ⌘C, ⌘V and ⌘X, omac adds the rest."
  - "The Omarchy shortcuts that omac takes over move to Ctrl + Alt."
  - "To remove it, run its uninstaller before removing the plugin."
---
::

## omac, the Mac shortcuts

[omac](https://plugins.omarchy.org/plugin.html?id=io.github.nchudleigh.omac){target="_blank" rel="noopener"}, by Neil Chudleigh, is for people who kept their Mac habits. On a Mac keyboard, Omarchy's Super key is the ⌘ key, right next to the space bar, and Omarchy already gives you ⌘C, ⌘V and ⌘X. omac adds the rest ([plugin repository](https://github.com/nchudleigh/omac){target="_blank" rel="noopener"}), with ⌘A to select all, ⌘Z to undo, ⌘T for a new tab, ⌘L for the address bar, ⌘← and ⌘→ to jump to the start and end of the line, and ⌥← and ⌥→ to move word by word.

⌘W closes the tab, then the window once there's no tab left, and ⌘V also pastes images in the terminal, for Claude Code for example. On the trackpad, scrolling follows your fingers, and a three-finger swipe switches workspaces.

```bash
omarchy plugin add https://github.com/nchudleigh/omac --enable
```

All the shortcuts live in a single file, `hypr/omac.lua`. The Omarchy shortcuts that omac takes over don't disappear, they move to `Ctrl + Alt`. Toggling a floating window, for example, moves from `Super + T` to `Ctrl + Alt + T`, and switching layouts from `Super + L` to `Ctrl + Alt + L`. The current version is 1.0.0, under the MIT license. To remove it, you have to run its uninstaller before removing the plugin, or omac puts its shortcuts back the next time the shell starts:

```bash
~/.config/omarchy/plugins/io.github.nchudleigh.omac/uninstall.sh
omarchy plugin remove io.github.nchudleigh.omac
```

::scene
---
draw: ["photo", "/images/articles/omarchy-theme-shelf.webp"]
link: ["See Theme Shelf", "https://plugins.omarchy.org/plugin.html?id=allie.image-picker"]
steps:
  - "Theme Shelf, by allisonhere, arrived in the catalog on December 9."
  - "It's a copy of the Omarchy 4.6 theme carousel."
  - "With a Hide button under the preview of the theme in the middle."
  - "Hidden themes stay installed."
  - "Ctrl + H hides the theme in the middle."
---
::

## Theme Shelf, hiding the themes you never use

![The Theme Shelf preview, the Omarchy theme carousel with the White theme in the middle and a Hide button below it](/images/articles/omarchy-theme-shelf.webp)

[Theme Shelf](https://plugins.omarchy.org/plugin.html?id=allie.image-picker){target="_blank" rel="noopener"}, by allisonhere, arrived in the catalog on December 9. It's a copy of the Omarchy 4.6 theme carousel, with a **Hide** button under the preview of the theme in the middle ([plugin repository](https://github.com/allisonhere/omarchy-theme-shelf){target="_blank" rel="noopener"}). Hidden themes stay installed, and the carousel remembers which ones you hid.

```bash
omarchy plugin add https://github.com/allisonhere/omarchy-theme-shelf.git --enable
```

You open the theme menu as usual, or with `Super + Ctrl + T`. `Ctrl + H` hides the theme in the middle, and `Ctrl + Shift + H` opens the list of hidden themes, where you can bring them back. You need Omarchy 4.6. The current version is 1.0.0, under the MIT license.

::scene
---
draw: ["pen", "Monokai Gradient"]
link: ["See Monokai Gradient", "https://github.com/jaapie/omarchy-monokai-gradient-theme"]
steps:
  - "I found Monokai Gradient, by jaapie, in Omarchy's theme gallery."
  - "It's a dark Monokai, with a green, cyan and pink gradient border."
  - "Neovim, the terminal and the rest of Omarchy pick up its colors."
  - "For the boot screen, I'm keeping Omarchy 4.6's, it's perfect."
---
::

## My theme, Monokai Gradient

I found my theme, [Monokai Gradient](https://github.com/jaapie/omarchy-monokai-gradient-theme){target="_blank" rel="noopener"}, by jaapie, in [Omarchy's theme gallery](https://omarchy.org/themes/){target="_blank" rel="noopener"}. It's a dark Monokai, with a green, cyan and pink gradient border around the active window, and two wallpapers. Neovim, the terminal and the rest of Omarchy pick up its colors.

```bash
omarchy theme install https://github.com/jaapie/omarchy-monokai-gradient-theme
```

Then you pick it in the theme selector, with `Super + Ctrl + T`. It's under the MIT license. For the boot screen, I'm keeping Omarchy 4.6's, it's perfect.

::scene
---
draw: ["photo", "/images/articles/omarchy-omacale.webp"]
link: ["See Omacale", "https://plugins.omarchy.org/plugin.html?id=omacale.bar"]
steps:
  - "Omacale isn't part of my setup, but it's very good."
  - "It replaces the Omarchy bar with a shell in the style of Caelestia."
  - "A frame around the screen, a slim vertical bar and drawers."
  - "I prefer the Omarchy look."
  - "It might be the best compromise between a Googlebook and Omarchy."
---
::

## Omacale, very good, but I don't use it

![The Omacale preview, a slim vertical bar on the left, a dashboard with the weather, a calendar and music, the app launcher and the notification column](/images/articles/omarchy-omacale.webp)

The last one, [Omacale](https://plugins.omarchy.org/plugin.html?id=omacale.bar){target="_blank" rel="noopener"}, by AyushKr2003, isn't part of my setup, but it's very good. It replaces the Omarchy bar with a shell in the style of [Caelestia](https://github.com/caelestia-dots/shell){target="_blank" rel="noopener"}, with a frame around the screen, a slim vertical bar and drawers that slide out from the edges ([plugin repository](https://github.com/AyushKr2003/omacale){target="_blank" rel="noopener"}). You get a dashboard with the weather, a calendar and music, an app launcher, a notification column, quick toggles, an overview of all your workspaces and a settings app. The colors follow Material 3, Google's design system, built from the Omarchy theme, and the fonts are Google Sans Flex and Rubik.

I prefer the Omarchy look, but I think Omacale might be the best compromise between a [Googlebook](https://blog.google/products-and-platforms/platforms/android/meet-googlebook/){target="_blank" rel="noopener"} and Omarchy.

```bash
git clone https://github.com/AyushKr2003/omacale.git
cd omacale
./install.sh
```

`scripts/omacale switch` swaps between the Omacale bar and the Omarchy bar, and both keep their settings. To remove it, use `./uninstall.sh`, not `omarchy plugin remove`. The current version is 0.59.3, under the GPL-3.0 license, with a few files under other licenses.

::scene
---
draw: ["lock", "open"]
steps:
  - "So yes, I know, installing plugins is taking a risk."
  - "The catalog warns that plugins run without a sandbox."
  - "The Equal Tiling README tells you to read the code before you enable it."
  - "omac moves shortcuts that Equal Tiling uses: check which ones respond."
  - "On the other hand, most of them turn off with a single command."
---
::

## Before you install them

So yes, I know, installing plugins that run inside Hyprland and the Omarchy shell, on a 2017 MacBook, is taking a risk. The catalog warns that plugins run without a sandbox and that its automated checks aren't a security audit. It has checked the current version of Fathom and Theme Shelf, but for Equal Tiling, Lens, omac and Omacale, it has only checked an older version.

Equal Tiling and Lens build code that runs inside Hyprland, the catalog lists both as manual installs, and the Equal Tiling README itself tells you to read the code before you enable it. After a Hyprland update, you have to log out and back in for Equal Tiling to rebuild, while Lens won't load at all until a compatible release comes out. And omac moves the `Super + arrows`, `Super + Shift + arrows` and `Super + L` shortcuts to `Ctrl + Alt`, the same ones Equal Tiling uses, so if you install both, check which ones respond.

On the other hand, most of them turn off with a single command, and Omarchy [takes a system snapshot](https://github.com/omacom/omarchy/blob/v4.6.0/manual/47-system-snapshots.md){target="_blank" rel="noopener"} on every update. For Fathom, you then reload Hyprland with `hyprctl reload` to get Omarchy's `Alt + Tab` back.

```bash
omarchy plugin disable ralphsmith80.equal-tiling
omarchy plugin disable io.github.dumpsteredition.omarchy-lens
omarchy plugin disable io.github.mtolhuys.fathom
omarchy plugin disable allie.image-picker
```

::scene
---
draw: ["robot", "Claude"]
steps:
  - "I have five or six plugins that I vibe coded with Claude."
  - "To manage the MacBook fan, or use the iMac cable."
  - "They're in my dotfiles on GitHub, and they sync on their own."
  - "For me, that's one of Omarchy's strengths, combined with AI."
  - "So install it. DHH isn't a role model, but his OS is good."
---
::

## My home-made plugins, vibe coded with Claude

On top of the ones from the catalog, I have five or six plugins that I vibe coded with Claude for my own needs, to manage the MacBook fan, connect to [the thermal printer](/en/20261021-imprimante-thermique-netum-a401s-linux-omarchy-claude) and to the DisplayLink dock, or use the iMac cable. They're in my dotfiles on GitHub, with my themes and my shortcuts, and they sync on their own once a day.

For me, that's one of Omarchy's strengths. Combined with AI, it lets you handle the features your computer needs to run properly yourself. So install it, and leave [the pointless debates](/en/20261204-to-omarchy-or-not-to-omarchy) about whether to install it to people who switch Macs with every new model, or who aren't into computers. DHH isn't a role model, but his OS is good.

::scene
---
draw: ["tiles"]
steps:
  - "So I'm keeping Equal Tiling, Lens, Fathom, omac and Theme Shelf."
  - "I won't go back to a dock or a taskbar."
  - "If you're coming from macOS or Windows, do what the Omarchy manual asks."
  - "Its section is called 'Give it two weeks'."
  - "Give the tiles that long before you install a dock again."
---
::

## No going back to the dock

So there you go, I'm keeping Equal Tiling, Lens, Fathom, omac and Theme Shelf, and I won't go back to a dock or a taskbar. If you're coming from macOS or Windows, do what the Omarchy manual asks in its section called "Give it two weeks", and give the tiles that long before you install a dock again.

_Images: previews of [Equal Tiling](https://github.com/r4lphio/omarchy-equal-tiling){target="_blank" rel="noopener"} (GPL-3.0), [Lens](https://github.com/dumpsteredition/omarchy-lens){target="_blank" rel="noopener"} (MIT license), [Fathom](https://github.com/mtolhuys/fathom){target="_blank" rel="noopener"} (MIT license), [Theme Shelf](https://github.com/allisonhere/omarchy-theme-shelf){target="_blank" rel="noopener"} (MIT license) and [Omacale](https://github.com/AyushKr2003/omacale){target="_blank" rel="noopener"} (GPL-3.0), taken from the plugin repositories._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
