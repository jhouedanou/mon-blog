---
title: "Akai MPK Mini velocity: my settings for hitting hard"
createdAt: "2026-12-22T11:50:00Z"
image: "/images/articles/akai-mpk-mini-mk3-bureau.webp"
description: "Akai MPK Mini MK3 velocity: the hidden Full Level mode, the v1 to v4 values I recommend, and what they cost you in nuance."
searchIntent: "How do you adjust the key velocity on the Akai MPK Mini MK3, and which values should you pick for electronic music?"
tags: ["tutoriel", "musique", "outils"]
---

::scene
---
draw: ["swap", "courses", "music"]
steps:
  - "During my time off, I wanted to get further in my Vue.js courses."
  - "On the Vue Mastery site, every page said 'Site Not Found'."
  - "Okay, no courses, so I turned to music."
  - "That took me from a free plug-in to a hidden mode on my Akai MPK Mini MK3."
---
::

It all started during my time off, when I wanted to go on [Vue Mastery](https://www.vuemastery.com/){target="_blank" rel="noopener"} to get further in my Vue.js courses. Nothing worked. Every page said "Site Not Found", and the site [I was still recommending last month](/en/20261126-black-friday-vue-mastery-2026-claude-co-auteur) was gone.

Okay, no courses, so I turned to music, and that took me from a free plug-in to a hidden mode on my Akai MPK Mini MK3. If you only came for the velocity settings, [they're here](#the-values-i-recommend).

::scene
---
draw: ["wave", "audio into MIDI"]
link: ["Download Blink", "https://shop.mercurialtones.com/products/blink"]
steps:
  - "The plug-in is called Blink, and it turns audio into MIDI."
  - "Meaning notes your keyboard can play back."
  - "It's free until December 25, then it goes to €49."
  - "The copy you grab during the offer is yours to keep."
  - "You want to play those notes yourself, and the MPK Mini gets in the way."
---
::

## Blink, free until December 25

The plug-in is called [Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, it's made by Mercurial Tones, and it turns audio into MIDI, meaning notes your software or your keyboard can play back. You give it a synth riff or a piano take in **Single** mode, or a full track in **Multi** mode, and in that case it splits vocals, music and bass onto three lanes. [This video](https://www.youtube.com/watch?v=KnhimCCFM_c){target="_blank" rel="noopener"} shows it in action.

It's free until December 25, then it goes to €49, and the maker says the copy you grab during the offer is yours to keep. It runs on macOS 11 and later, and on 64-bit Windows 10 and later, as VST3, AAX or a standalone app, plus AU on Mac.

Once you have the notes of a track, you want to play them yourself, and that's where the MPK Mini gets in the way.

::scene
---
draw: ["mpk", "soft"]
tone: peche
steps:
  - "Each key sends a number from 1 to 127, the velocity."
  - "Out of the box, most presses come out below 64."
  - "Sometimes as low as 8, and a firm hit rarely goes above 100."
  - "The Full Level button forces velocity to 127, but only on the pads."
  - "For the keys, you have to go through a mode Akai doesn't mention."
---
::

## The keyboard plays too softly

Each key sends your software a number from 1 to 127, the velocity, which tells it how hard you hit, and so how loud to play the sound. Out of the box, the MPK Mini MK3 sends low numbers. [A user who logged his notes](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"} explains that most presses come out below 64, sometimes as low as 8, and that a firm hit rarely goes above 100.

The **Full Level** button forces velocity to 127, but only on the pads. For the keys, you have to go through a mode Akai doesn't mention in its documentation, which I found on [a Japanese author's page](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}. The author says you change these values at your own risk, but you can always put the factory ones back by hand.

::scene
---
draw: ["mpk", "hold"]
tone: nuit
steps:
  - "Hold Full Level for about five seconds."
  - "Turn knobs K1 to K4 to change v1 to v4."
  - "The higher a value, the higher the velocity a press produces."
  - "Hold Full Level again for about five seconds to save."
  - "The four values must always go down, from v1 to v4."
---
::

## The hidden Full Level mode

Plug the keyboard in over USB and open software that plays a sound, so you can hear what you're doing. Then there are three steps.

1. Hold **Full Level** for about five seconds. Knobs K1 to K5 take on new jobs.
2. Turn **K1 to K4** to change `v1` to `v4`, from 1.0 to 40.0. The higher a value, the higher the velocity a press produces. **K5** changes `Black bal`, from 0.5x to 2.0x, the sensitivity of the black keys compared to the white ones.
3. Hold **Full Level** again for about five seconds to save.

The four values must always go down, from `v1` to `v4`. Play while you turn, and you'll hear the change right away.

::scene
---
draw: ["mpk", "knobs"]
tone: creme
steps:
  - "Settings A and B come from a YouTube comment."
  - "Write down the factory values, the keyboard has no button to restore them."
  - "Mine is setting A."
  - "A medium press comes out almost as loud as a firm hit."
  - "Setting B only raises the middle of the curve."
---
::

## The values I recommend

Settings A and B come from a YouTube comment, which credits them to [a first video](https://www.youtube.com/watch?v=WFDqQWKLc-U){target="_blank" rel="noopener"} and [a second one](https://www.youtube.com/watch?v=nhXld7YFEEw){target="_blank" rel="noopener"}. Write down the factory values too, because the keyboard has no button to restore them.

| Value | Factory | Setting A (mine) | Setting B |
|---|---|---|---|
| `v1` | 24.0 | 20.6 | 24.0 |
| `v2` | 06.0 | 20.4 | 15.2 |
| `v3` | 04.0 | 11.4 | 08.2 |
| `v4` | 02.4 | 07.0 | 02.4 |
| `Black bal` | 0.7x | 0.9x | 0.7x |

With setting A, a medium press comes out almost as loud as a firm hit, a light press stays audible, and the black keys need barely more force than the white ones. Setting B only raises the middle of the curve, for people who want a less mushy keyboard without flattening everything.

::scene
---
draw: ["mpk", "curve"]
tone: marine
steps:
  - "With setting A, the keyboard barely tells a brushed key from a struck one."
  - "A piano, a Rhodes or strings need that difference."
  - "For a ballad, keep the factory values or go with setting B."
  - "In electronic music, though, a kick needs to come out loud."
  - "You no longer have to fix notes that came out too quiet with the mouse."
---
::

## What it costs

So yes, I know, with setting A the keyboard barely tells a brushed key from a struck one. A piano, a Rhodes or strings need that difference, and a ballad played this way comes out flat. For that kind of music, keep the factory values or go with setting B.

In electronic music, though, a kick, a bass or a synth chord needs to come out loud and at a steady level, and the differences get handled in the mix. You no longer have to fix recorded notes that came out too quiet with the mouse.

::scene
---
draw: ["pads", "MPC Beats"]
steps:
  - "I wanted to study Vue.js and I ended up adjusting a keyboard."
  - "Mine stays on setting A, with MPC Beats, Akai's free software."
  - "I'm back on hardware because the feeling is better."
  - "As for FL Studio clones, don't count on me to try them."
  - "If you want FL Studio, get FL Studio."
---
::

## I'm back on hardware

So there you go, I wanted to study Vue.js and I ended up adjusting a keyboard. Mine stays on setting A, with [MPC Beats, Akai's free software](https://jeanluchouedanou.blogspot.com/2021/09/mpc-beats-un-logiciel-de-creation.html){target="_blank" rel="noopener"} (post in French), and [Koala Sampler on Mac](/en/20260822-koala-sampler-gratuit-mac-boom-bap). I'm back on hardware because the *feeling* is better, and I'd rather touch up a note now and then than push as hard as I can just to hear my chords.

As for FL Studio clones, like [the one in this video](https://www.youtube.com/watch?v=ZWYMtii1AdE){target="_blank" rel="noopener"}, don't count on me to try them, even on vacation. If you want FL Studio, get FL Studio.

_Cover photo: my Akai MPK Mini MK3, on my desk._

**Sources:**

- [Workarounds for velocity issues on a AKAI MPK mini3](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"}, incenp.org, 2022
- [Hardware: MPK mini MK3 (Velocity Curve Settings)](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}, ツキシロ, note.com
- [Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, Mercurial Tones

---
*[Jean-Luc Houédanou](https://houedanou.com)*
