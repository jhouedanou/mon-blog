---
title: "Akai MPK Mini velocity: my settings for hitting hard"
createdAt: "2026-12-22T11:50:00Z"
image: "/images/articles/akai-mpk-mini-mk3-bureau.webp"
description: "Akai MPK Mini MK3 velocity: the hidden Full Level mode, the v1 to v4 values I recommend, and what they cost you in nuance."
searchIntent: "How do you adjust the key velocity on the Akai MPK Mini MK3, and which values should you pick for electronic music?"
tags: ["tutoriel", "musique", "outils"]
---

On the Akai MPK Mini MK3, key velocity is set in a hidden mode. You hold the **Full Level** button for about five seconds, turn knobs K1 to K4 to change the values `v1` to `v4` and K5 for `Black bal`, then hold **Full Level** for another five seconds to save. The values I recommend are `v1` 20.6, `v2` 20.4, `v3` 11.4, `v4` 07.0 and `Black bal` 0.9x, and they make almost every note come out loud, at the cost of nuance.

Here's the method, with the factory values so you can go back.

## Keys that play too softly

Velocity is the MIDI number, from 1 to 127, that tells your software how hard you hit the key, and so how loud to play the sound. Out of the box, the MPK Mini MK3 sends low velocities. [A user who logged his notes](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"} explains that most presses come out below 64, sometimes as low as 8, and that a firm hit rarely goes above 100.

The **Full Level** button fixes this on the pads by forcing velocity to 127, but it doesn't touch the keys.

Akai doesn't mention this mode in its documentation, and [the Japanese author who describes it](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"} says you change these values at your own risk. Okay, in practice you won't break anything, since you can always type the factory values back in by hand.

## Before you start

- An MPK Mini MK3 plugged into your computer over USB.
- Software that plays a sound when you press a key, so you can hear the effect while you adjust. I use [MPC Beats, Akai's free software](https://jeanluchouedanou.blogspot.com/2021/09/mpc-beats-un-logiciel-de-creation.html){target="_blank" rel="noopener"}, but any music software will do.
- The factory values written down somewhere (they're further down), because the keyboard has no button to restore them.

## 1. Enter the velocity adjustment mode

Hold **Full Level** for about five seconds. The keyboard switches to velocity curve adjustment mode, and knobs K1 to K5 take on new jobs.

## 2. Adjust the velocity curve

- **K1 to K4** change `v1` to `v4`, from 1.0 to 40.0. They are the four points of the curve that turns the force of your press into velocity. The higher a value, the higher the velocity a press produces.
- **K5** changes `Black bal`, from 0.5x to 2.0x. It's the sensitivity of the black keys compared to the white ones. At 1.0x, a black key responds like a white one.

The four values must always go down, `v1` above `v2`, `v2` above `v3`, `v3` above `v4`. Play while you turn the knobs, and you'll hear the change right away.

## 3. Save

Hold **Full Level** again for about five seconds. The keyboard saves the curve and goes back to normal.

## The velocity settings I recommend

I found two sets of values in a YouTube comment, which credits them to [a first video](https://www.youtube.com/watch?v=WFDqQWKLc-U){target="_blank" rel="noopener"} and [a second one](https://www.youtube.com/watch?v=nhXld7YFEEw){target="_blank" rel="noopener"}. The same comment lists the factory values, which are also [the ones the Japanese author recorded](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}.

| Value | Factory | Setting A (my pick) | Setting B |
|---|---|---|---|
| `v1` | 24.0 | 20.6 | 24.0 |
| `v2` | 06.0 | 20.4 | 15.2 |
| `v3` | 04.0 | 11.4 | 08.2 |
| `v4` | 02.4 | 07.0 | 02.4 |
| `Black bal` | 0.7x | 0.9x | 0.7x |

Setting A takes `v2` from 6.0 to 20.4 and `v4` from 2.4 to 7.0, so a medium press comes out almost as loud as a firm hit, and even a light press stays audible. With `Black bal` at 0.9x, the black keys need barely more force than the white ones.

Setting B keeps the factory `v1` and `v4` and only raises the middle of the curve. It's a compromise for people who want less mushy keys without flattening everything.

## What you lose in nuance

So yes, I know. With setting A, the keyboard barely tells a brushed key from a struck one, and that difference is exactly what gives expression to a piano, a Rhodes or strings. A ballad played with these values comes out flat, every note at the same level.

If you play that kind of music, stay on the factory values or go with setting B.

## Made for electronic music

On the other hand, if you make electronic music, nuance often matters less than loudness, how loud a track sounds to the ear. A kick, a bass, a synth chord or a drum sample needs to come out loud and at a steady level, and volume differences get handled later in the mix.

In that case, keys that send high velocities on every hit save you time, because you no longer have to fix recorded notes that came out too quiet with the mouse.

## Blink, a free plug-in until December 25

[Blink, by Mercurial Tones](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, turns audio into MIDI, meaning notes your keyboard or your software can play back. You give it a synth riff, a piano take or even a full track, and in **Multi** mode it splits vocals, music and bass onto three MIDI lanes. For a single instrument, you pick **Single** mode. The plug-in is shown in [this video](https://www.youtube.com/watch?v=KnhimCCFM_c){target="_blank" rel="noopener"}.

It's free until December 25, then it goes to €49, and the maker's page says the copy you grab during the offer is yours to keep. It runs on macOS 11 and later (VST3, AU, AAX and standalone) and on 64-bit Windows 10 and later (VST3, AAX and standalone). Once you have the MIDI, you can play the part back on your MPK Mini with whichever velocity setting you like.

## My choice

So there you go, I'm back on [MPC Beats](https://jeanluchouedanou.blogspot.com/2021/09/mpc-beats-un-logiciel-de-creation.html){target="_blank" rel="noopener"} (post in French), I'm keeping [Koala Sampler on Mac](/en/20260822-koala-sampler-gratuit-mac-boom-bap), and above all I'm back on hardware, because the *feeling* is better. My MPK Mini stays on setting A, and I'd rather touch up a note now and then than push every key as hard as I can just to hear my chords.

On the other hand, don't count on me for FL Studio clones, like [the one in this video](https://www.youtube.com/watch?v=ZWYMtii1AdE){target="_blank" rel="noopener"}. I won't spend my precious time trying them. If you want FL Studio, get FL Studio.

_Cover photo: my Akai MPK Mini MK3, on my desk._

**Sources:**

- [Workarounds for velocity issues on a AKAI MPK mini3](https://incenp.org/notes/2022/akai-mpk-mini3-velocity.html){target="_blank" rel="noopener"}, incenp.org, 2022
- [Hardware: MPK mini MK3 (Velocity Curve Settings)](https://note.com/moonwhite/n/n74301ddc9151?hl=en){target="_blank" rel="noopener"}, ツキシロ, note.com
- [Blink](https://shop.mercurialtones.com/products/blink){target="_blank" rel="noopener"}, Mercurial Tones

---
*[Jean-Luc Houédanou](https://houedanou.com)*
