---
title: "Netflix black screen with DisplayLink on Mac"
createdAt: "2026-10-23T21:00:00Z"
updatedAt: "2026-11-08"
image: "/images/articles/pexels-luca-sammarco-6142159.webp"
description: "Netflix black screen on a Mac, but the sound plays? Blame the DisplayLink screen. Three fixes, and the native port on the Ugreen CM555 dock."
searchIntent: "How do I watch Netflix on a Mac connected to a DisplayLink dock when the video stays black but the sound works, and which port on the Ugreen CM555 dock is native?"
tags: ["tutorial", "apple", "macos", "hardware", "tech"]
---

::scene
---
draw: ["blackout", "Netflix"]
steps:
  - "On a Mac, one screen connected through DisplayLink is enough."
  - "Netflix shows a black screen, with sound."
  - "You can turn off hardware acceleration in Chrome or Edge."
  - "Or disconnect the DisplayLink screens for the length of the movie."
  - "Or use a native video output: the HDMI 2 port on the CM555 dock."
---
::

On a Mac, Netflix shows a black screen, with sound, as soon as a screen is connected through DisplayLink. Three fixes: turn off hardware acceleration in Chrome or Edge, switch browsers or disconnect the DisplayLink screens for the length of the movie, or plug the screen into a native video output. On the Ugreen CM555 dock, the native output is the **HDMI 2** port.

::scene
---
draw: ["photo", "/images/articles/pexels-pixabay-461461.webp"]
steps:
  - "At home, I work on an M1 MacBook, the base model."
  - "It only handles one external display, and I have two."
  - "To connect both, I use a Ugreen CM555 dock."
  - "Its DisplayLink software sends the picture over the USB cable."
  - "For coding, everything is fine, but not for Netflix."
---
::

## My hardware

I keep my machines for a long time and get everything I can out of them: my [2017 iMac boots from an external SSD](/en/20261014-installer-macos-ssd-externe-imac-2017), and my [2017 MacBook Pro has switched to Omarchy](/en/20261013-retournement-de-veste-omarchy-macbook-pro-2017). At home, I work on an M1 MacBook, the base model. I use it almost like a desktop computer.

The catch is that a base M1 Mac only handles **one external display**, and I have two:

- a 34-inch curved Xiaomi Mi Monitor;
- a 29-inch Lenovo ultrawide.

![A curved ultrawide monitor on a desk, with a keyboard, a mouse and a headset](/images/articles/pexels-minhphuc-workspace-20648391.webp)

To connect both, I use a **Ugreen CM555** dock (model 90325, also sold as the Revodok Pro 312). It's a bit expensive, but it's worth it. It uses **DisplayLink**: a piece of software, DisplayLink Manager, adds screens to the Mac and sends them the picture over the USB cable. That's what makes [my multi-screen layout](/en/20260810-double-moniteur-portable-blackview-dcm6) possible.

![A laptop connected to a USB-C adapter](/images/articles/pexels-pixabay-461461.webp)

For coding, everything is fine, but not for Netflix.

::scene
---
draw: ["lock"]
steps:
  - "The video starts, the sound plays, but the picture stays black."
  - "One DisplayLink screen can block it everywhere, even on the Mac's own."
  - "Its software copies the screen's picture, then sends it over USB."
  - "But Netflix videos are copy-protected."
  - "So you get a black rectangle instead."
---
::

## Netflix black screen, with sound but no picture

With a DisplayLink screen connected, the video starts, the sound plays, but the picture stays black. DisplayLink acknowledges this in [its documentation](https://support.displaylink.com/knowledgebase/articles/830301-content-protected-video-does-not-play-on-mac-while){target="_blank" rel="noopener"}. Netflix isn't alone, since Disney+, Amazon Prime Video, HBO, YouTube TV, Udemy and iTunes are affected too.

The most annoying part is that, according to DisplayLink, **as soon as one DisplayLink screen is connected, protected video can be blocked on every screen**, including the Mac's own.

That's because a DisplayLink screen isn't connected to the graphics card. The software copies the screen's picture, then sends it over USB. That's why macOS asks you to give it the "Screen Recording" permission ([Deux Ordis](https://deuxordis.xyz/blog/displaylink-mac-autorisations/){target="_blank" rel="noopener"}, in French). But Netflix videos are copy-protected, so they don't go through that path and you get a black rectangle instead.

Netflix's own help pages don't mention DisplayLink. For a black screen with sound on a Mac, they advise updating your browser or switching to another one, and point out that AirPlay, screen mirroring and Sidecar are no longer supported ([Netflix Help](https://help.netflix.com/en/node/11634){target="_blank" rel="noopener"}).

::scene
---
draw: ["checklist", "Chrome or Edge", "Settings", "System", "Acceleration", "Cmd + Q"]
steps:
  - "This fix works in Chrome and Edge, not in Safari or Firefox."
  - "Go to Settings, then System."
  - "Turn off graphics acceleration, or hardware acceleration."
  - "Quit the browser completely with Cmd + Q, then open it again."
  - "If Chrome gets slow, turn the option back on after the movie."
---
::

## Fix 1: turn off hardware acceleration (Chrome or Edge)

This is the fix that DisplayLink and Anker suggest. It works in **Google Chrome** and **Microsoft Edge**, but not in Safari or Firefox ([Anker](https://service.anker.com/article-description/What-Should-I-Do-If-Protected-Videos-Won-t-Play-On-My-Mac-When-Connected-to-a-DisplayLink-Monitor-A83B3?ref=Home_Page){target="_blank" rel="noopener"}).

1. Open Google Chrome or Microsoft Edge.
2. Go to **Settings** (three-dot menu, top right).
3. Search for or open **System**.
4. Turn off "**Use graphics acceleration when available**" (in Edge: "Use hardware acceleration when available").
5. Quit the browser completely (`Cmd + Q` on a Mac), then open it again.

Don't skip step 5. On the [DisplayLink forum](https://www.displaylink.org/forum/showthread.php?t=69146){target="_blank" rel="noopener"}, a user explained in January 2026 that the setting only worked after quitting and reopening Chrome.

Good to know: without acceleration, the processor does all of the browser's graphics work. If Chrome gets slow, turn the option back on after the movie.

::scene
---
draw: ["laptop", "Netflix", "Mac's screen"]
steps:
  - "DisplayLink also suggests trying another browser."
  - "Or disconnecting all DisplayLink screens for the length of the movie."
  - "You then watch the video on the Mac's built-in screen."
  - "No need to touch the cables: quit DisplayLink Manager."
---
::

## Fix 2: switch browsers or watch on the Mac's screen

DisplayLink also offers two simple options ([DisplayLink support](https://support.displaylink.com/knowledgebase/articles/830301-content-protected-video-does-not-play-on-mac-while){target="_blank" rel="noopener"}):

- **Try another browser.**
- **Temporarily disconnect all DisplayLink screens** for the length of the movie, and watch the video on the Mac's built-in screen.

Tip: no need to touch the cables. DisplayLink screens only work while DisplayLink Manager is running. Quit it from its icon in the menu bar, and the DisplayLink screens go dark. Open it again after the movie.

::scene
---
draw: ["screens", "HDMI 1", "HDMI 2"]
steps:
  - "To watch on a big screen, you need a native video output."
  - "On the Ugreen CM555 dock, it's the HDMI 2 port, marked 8K."
  - "The HDMI 1 port and the DisplayPort go through DisplayLink."
  - "A base M1 Mac has only one native output."
  - "The other screen can still get in the way: quit DisplayLink Manager."
---
::

## Fix 3: plug the screen into a native video output

To watch on a big screen without changing any settings, you need a **native video output**: a USB-C to HDMI or DisplayPort cable, or an adapter that doesn't use DisplayLink ([Deux Ordis](https://deuxordis.xyz/blog/displaylink-mac-autorisations/){target="_blank" rel="noopener"}, [Reddit](https://www.reddit.com/r/mac/comments/18yui77/how_to_stream_netflixhulu_while_using_a/){target="_blank" rel="noopener"}). Not every USB-C adapter uses DisplayLink, but some do. Read the product page before you buy.

### On the Ugreen CM555 dock, the HDMI 2 port is native

Good news, on the Ugreen CM555 dock, not every video port goes through DisplayLink. The **HDMI 2** port (the one marked 8K) is a native output, which works even without DisplayLink Manager. The HDMI 1 port and the DisplayPort go through DisplayLink ([DisplayLink forum](https://www.displaylink.org/forum/archive/index.php/t-69160.html){target="_blank" rel="noopener"}).

So plug the screen you watch movies on into the HDMI 2 port.

Two limits:

- **Only one native output.** A base M1 Mac has just one, so only one screen can sit on the HDMI 2 port and the other one stays on DisplayLink.
- **The other screen can still get in the way.** According to DisplayLink, a connected DisplayLink screen can block video on every screen. If the picture stays black on the HDMI 2 screen, quit DisplayLink Manager for the length of the movie, or use fix 1.

To find out which screen is on the native port, quit DisplayLink Manager. The screen that stays on is the one plugged into the native port.

::scene
---
draw: ["flow", "Acceleration", "Browser", "Native output"]
steps:
  - "Turning off hardware acceleration doesn't work in Safari or Firefox."
  - "Quitting DisplayLink Manager makes its screen go dark during the movie."
  - "There is only one native output on a base M1 Mac."
  - "The Mac's screen is not enough while a DisplayLink screen stays connected."
---
::

## The three fixes in a table

| Fix | What to do | Limit |
|---|---|---|
| Turn off hardware acceleration | Change the setting in Chrome or Edge, then `Cmd + Q` | Not in Safari or Firefox |
| Another browser or the Mac's screen | Switch browsers, or quit DisplayLink Manager | The DisplayLink screen goes dark during the movie |
| Native video output | Plug the screen into the CM555's HDMI 2 port, or use a USB-C to HDMI cable | Only one native output on a base M1 Mac |

*Correction, November 8, 2026: fix 2 now follows [DisplayLink's documentation](https://support.displaylink.com/knowledgebase/articles/830301-content-protected-video-does-not-play-on-mac-while){target="_blank" rel="noopener"}, which advises temporarily disconnecting all DisplayLink screens. Watching on the Mac's screen is not enough while one of them is still connected. Added what Netflix's help pages say.*

---

*Photos: [Luca Sammarco](https://www.pexels.com/photo/6142159/), [minhphuc .workspace](https://www.pexels.com/photo/20648391/) and [Pixabay](https://www.pexels.com/photo/461461/), Pexels.*

---
*[Jean-Luc Houédanou](https://houedanou.com), two screens for coding, one for Netflix*
