---
title: "Zenitude, my Chrome extension against spoilers"
createdAt: "2026-12-19T22:00:00Z"
image: "/images/articles/zenitude-spoilers-masques.webp"
description: "After an Avengers: Doomsday screening ruined in Abidjan, I made Zenitude, a Chrome extension that hides Avengers and Secret Wars spoilers and shows where to watch Marvel titles in Africa."
searchIntent: "How do you avoid Avengers: Doomsday and Secret Wars spoilers online? A free Chrome extension that blurs spoilers based on your keywords, and shows where to watch Marvel titles on VOD in African countries."
tags: ["tech", "cinema", "marvel", "africa"]
---

::scene
---
draw: ["cinema", "Doomsday"]
steps:
  - "I went to see Avengers: Doomsday at the cinema."
  - "What I didn't tell you about is the screening."
  - "I had decided never to go to the cinema with people from Abidjan again."
  - "The screening reminded me why."
---
::

Okay, I went to see Avengers: Doomsday at the cinema, and I already told you [what I think of the film](/en/20261219-avengers-doomsday-critique-pas-catastrophe). What I didn't tell you about is the screening, which reminded me why, after The Matrix Revolutions and Black Panther: Wakanda Forever, I had decided never to go to the cinema with people from Abidjan again.

::scene
---
draw: ["megaphone", "spoilers"]
steps:
  - "I had bought my ticket online to avoid the crowd and the queue."
  - "And I had picked my seat to avoid neighbours."
  - "That was without counting on the 'I'm going to spoil everything'."
  - "Or on the woman behind me kicking the seat."
  - "Or on the girl who sits right next to you, with four empty rows."
---
::

## And yet I had planned everything

This time, I had stacked the odds in my favour. I had bought my ticket online to avoid the crowd and the queue for paper tickets, as well as the bad manners and the people who cut the line. And I had picked my seat to avoid neighbours.

That was without counting on the "I'm here to impress my girlfriend, so I'm going to spoil everything in advance". Or on the woman behind me kicking the seat. Or on the girl who comes and sits right next to you when she has four empty rows.

::scene
---
draw: ["feed", "spoiler"]
steps:
  - "An app can't fix good manners."
  - "Against the kicks and the girl glued to my seat, I have nothing."
  - "However, the spoiler doesn't stay in the cinema."
  - "You run into it again online, in a video title or in a comment."
  - "So I made a Chrome extension, and I called it Zenitude."
---
::

## What an app can do

I know an app can't fix good manners, so against the kicks and the girl glued to my seat, I have nothing. For those, you have to change seats, if you can. However, the spoiler doesn't stay in the cinema. You run into it again online, in a video title or in a comment, and there, I can do something for those who want it.

So, as a [freelance web developer in Abidjan](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}, I made a Chrome extension, and I called it Zenitude.

::scene
---
draw: ["photo", "/images/articles/zenitude-spoilers-masques.webp"]
steps:
  - "Zenitude starts from a list of keywords, like Avengers or Secret Wars."
  - "On every site, it blurs each block of a page that contains one."
  - "You change the list, and it also works for a series or a match."
  - "It sends no data, everything stays in your browser."
  - "It doesn't see a spoiler inside an image or a video."
---
::

## How Zenitude hides spoilers

Zenitude starts from a list of keywords, and on every site, it blurs each block of a page that contains one, whether it's a paragraph, a heading, a video card or a comment. The list starts with Avengers, Doomsday, Secret Wars, Doctor Doom, Docteur Fatalis (Doom's French name) and Battleworld. I put Secret Wars in because it is [the direct sequel to Doomsday](https://fr.wikipedia.org/wiki/Avengers:_Secret_Wars){target="_blank" rel="noopener"}, planned for December 17, 2027 according to French Wikipedia, and I don't feel like going through this again in a year.

![A news page where the two articles about Avengers: Doomsday and Secret Wars are blurred, between three readable articles about traffic, a recipe and football](/images/articles/zenitude-spoilers-masques.webp)

In this screenshot, the two articles about Doomsday and Secret Wars are blurred, and the rest of the page reads normally. If you still want to read a block, you click it and it shows.

Since everything starts from the list, you can change it. You open the settings, you put one keyword per line, and the extension then also works for a series or a match. You can pause it on a site, and it sends no data, your settings stay in your browser.

So yes, I know, it has a limit. It reads the text of the page, so it doesn't see a spoiler written inside an image or said in a video. That's why on video sites like YouTube, as soon as it finds a spoiler, it opens a small window that offers to blur the whole page, and it pauses the video if you accept.

::scene
---
draw: ["photo", "/images/articles/zenitude-ou-regarder-cote-divoire.webp"]
steps:
  - "At home, you still need to know where to find the films legally."
  - "So I added a 'Where to watch' tab to Zenitude."
  - "You pick your country among the 54 African countries."
  - "For Côte d'Ivoire, JustWatch lists no offer."
  - "JustWatch doesn't see everything. Also check in your country."
---
::

## And for watching Marvel at home

Hiding spoilers doesn't solve the cinema problem. If, like me, you end up preferring to watch films at home, you still need to know where to find them legally, and that was already my only complaint in the post about Doomsday: the film depends on Disney+, while Disney+ is out of reach here.

So I added a "Where to watch" tab to Zenitude. You pick your country among the 54 African countries, and the extension shows the legal offers that [JustWatch](https://www.justwatch.com/ci){target="_blank" rel="noopener"} lists for Loki, Infinity War, Endgame, Shang-Chi, Thunderbolts*, The Fantastic Four: First Steps and Doomsday.

![Zenitude's "Where to watch" tab, in French, set to Côte d'Ivoire, with "Aucune offre recensée" (no offer listed) under each of the seven Marvel titles](/images/articles/zenitude-ou-regarder-cote-divoire.webp)

The result confirms what I wrote. I collected the data on December 19, 2026, and for Côte d'Ivoire, JustWatch lists no offer for these seven titles, while in South Africa and Egypt, Loki is on Disney+. For 25 countries, including Benin and Togo, JustWatch has no page at all.

However, JustWatch doesn't see everything. Disney+ [launched in Morocco in June 2022](https://press.disneyplus.com/news/disney-plus-sets-dates-for-summer-2022-launches){target="_blank" rel="noopener"}, and yet the data shows no offer for Morocco. So also check with the services available in your country.

::scene
---
draw: ["checklist", "The GitHub folder", "chrome://extensions", "Developer mode", "Load unpacked"]
link: ["Download Zenitude", "https://github.com/jhouedanou/zenitude"]
steps:
  - "Zenitude is not on the Chrome Web Store. The code is on GitHub."
  - "You download the folder and you open chrome://extensions."
  - "You turn on developer mode and you click 'Load unpacked'."
  - "So there you go, for the spoiler, there is now Zenitude."
  - "For the woman behind me, I'm still looking."
---
::

## How to install it

If you want to try it, Zenitude is not on the Chrome Web Store, so you install it by hand. The code is [on GitHub](https://github.com/jhouedanou/zenitude){target="_blank" rel="noopener"}. You download the folder, you open `chrome://extensions`, you turn on developer mode and you click ["Load unpacked"](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked){target="_blank" rel="noopener"}.

So there you go, for the spoiler, there is now Zenitude. For the woman behind me and the girl with the four empty rows, I'm still looking.

---
*[Jean-Luc Houédanou](https://houedanou.com)*
