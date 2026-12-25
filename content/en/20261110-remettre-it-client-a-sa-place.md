---
title: "Why you sometimes have to put a client's IT person in their place"
createdAt: "2026-11-10T18:00:00Z"
draft: true
image: "/images/articles/it-client-en-copie.webp"
description: "Acceptance testing passed, then the client's IT person created their own database. My method: no WhatsApp, everyone in copy, and facts."
searchIntent: "How do you deal with a client's IT person who complicates a production release, and how do you set them straight without a conflict?"
tags: ["opinion", "project management", "development", "method"]
---

::scene
---
draw: ["mail", "facts"]
steps:
  - "Sometimes you have to put a client's IT person in their place."
  - "You do it by email, everyone in copy, with facts, without shouting."
  - "Acceptance testing is signed off, the client is happy."
  - "Only the go-live remains, and the last obstacle, the client's IT person."
---
::

Sometimes you have to put a client's IT person in their place, and you do it by email, with everyone in copy and with facts, without shouting.

We have a project to deploy for a client and everything goes well, acceptance testing is signed off, the client is happy and only the go-live remains. That is when the last obstacle shows up, the client's IT person.

::scene
---
draw: ["swap", "database", "their own"]
steps:
  - "The more junior they are, the less they know, the more of a pain they are."
  - "An experienced one asks two questions, reads the README and deploys."
  - "I send the go-live email, everything is prepared."
  - "They reply that they created their own database on their side."
  - "Nobody asked for a second database, and then they ask if they should have."
---
::

## The client's junior IT person

I have a rule, drawn from experience: the more junior they are, the less they know, and the more of a pain they are.

An experienced IT person asks two questions, reads the README and deploys, while a junior one has to show they exist and so does things nobody asked for.

Here is a recent example, where I removed the names and changed the details that would identify the project, but the sequence of events is true.

I send the go-live email. Everything that could be prepared already is, the environment variables are in a secure link and my colleagues are in copy.

The reply has two points. First, one variable is empty, and second, they created their own database on their side, and they ask whether they should change that.

Read the sentence again. The application ships with its database, already secured, and nobody asked for a second database, but they created one, plugged it in, and then asked whether they should have.

::scene
---
draw: ["layers", "The variable", "The database", "The configuration", "The accounts"]
steps:
  - "The empty variable was normal, it is generated after the deployment."
  - "Back to the planned database, and the application restarts in a loop."
  - "A test value was left in place."
  - "The administrator accounts no longer work, theirs included."
  - "More than ten messages, when in my opinion four would have been enough."
---
::

## What that database cost

Here is what followed, in order.

- **The empty variable.** That was normal, because this value can only be generated after the deployment. I replied with what works, what does not work, and the file and line where it blocks.
- **The database.** Back to the planned database. The application restarts in a loop, because the installation had been done for the other database.
- **The configuration.** Other settings are not the planned ones, and a test value was left in place.
- **The accounts.** Once the site was live, the administrator accounts no longer worked, theirs included. That was normal too, since those accounts had been created in the database they had invented.

It took more than ten messages in total, while in my opinion, without the surprise database, four would have been enough.

::scene
---
draw: ["checklist", "No WhatsApp", "Everyone in copy", "Facts"]
steps:
  - "I don't get angry, I apply three rules."
  - "I don't answer on WhatsApp, the answer leaves by email."
  - "I put everyone in copy, so they all read the same version."
  - "I point to facts: the proof, then the actions, one per line."
  - "And it works, they asked two good questions and the site went live."
---
::

## My three rules

I don't get angry, I apply three rules, always the same ones.

### 1. I don't answer on WhatsApp

A technical question on WhatsApp has no witness and no archive, and three weeks later nobody can find it. If the question arrives there, the answer leaves by email. I have explained elsewhere [why WhatsApp is not a work tool](/en/20261028-whatsapp-nest-pas-un-moyen-de-communication-professionnel).

### 2. I put everyone in copy

I do it so that the project manager, the salesperson and management read the same version as the IT person, and not to humiliate anyone.

In private, "I created another database" becomes, a month later, "the contractor delivered something that didn't work". In copy, the sentence stays what it is, with its date and its author.

### 3. I point to facts

Instead of writing "you shouldn't have", I write "The production database is the one in the email. There is no other one."

Then comes the proof, a check run directly on the database, step by step, with the screenshot attached, then the actions, numbered, one per line.

When they wrote that some accounts no longer worked, my answer was one line, I asked for the list of accounts to recreate, with no comment on the cause, since it is already written higher up in the thread and everyone has read it.

I use the same method to check a deliverable announced as done, because nobody argues with a line number.

### And it works

In the middle of the thread, they read the documentation and then asked two good, precise questions about the state of the database. I answered point by point, and the site was live shortly after.

The goal is to bring them onto the facts, because on the facts they work well.

::scene
---
draw: ["wave", "4, 3, 2, 1"]
steps:
  - "In 1997, LL Cool J invites a new rapper, Canibus, onto '4, 3, 2, 1'."
  - "Canibus asks to borrow his mic, and LL takes it as a challenge."
  - "The junior does the same: their own database on someone else's project."
  - "LL answered on the record, like my email with everyone in copy."
  - "On someone else's track, you lay down your verse and hand the mic back."
---
::

## Canibus, LL Cool J and the mic

In 1997, LL Cool J has more than ten years of career behind him and he invites four rappers onto the track "4, 3, 2, 1": Method Man, Redman, DMX, and a newcomer, Canibus.

LL has a microphone tattooed on his arm, and Canibus writes in his verse: "L, is that a mic on your arm? Let me borrow that."

LL takes it as a challenge, he writes an answer in his own verse and he asks Canibus to change his line. Canibus changes it, but LL keeps his answer on the record.

In 1998, Canibus releases "Second Round K.O.", with Mike Tyson, and [many people say he won that round](https://thesource.com/2026/03/24/today-in-hip-hop-history-canibus-dropped-his-ll-cool-j-diss-track-second-round-k-o-28-years-ago/){target="_blank" rel="noopener"}. LL answers with "The Ripper Strikes Back", then Canibus's first album disappoints, and people still talk about him mostly for this story, while LL Cool J was inducted into the Rock and Roll Hall of Fame in 2021.

The junior IT person does the same thing as Canibus, since they are invited onto someone else's project and they want to put their own database, their own domain on it.

From LL, I keep the place of the answer. He answered on the record, where everyone listens, rather than in the studio corridor, and my email with everyone in copy does the same thing.

The ego, though, I leave to him. LL answered a line that he himself had had erased, and that is what started the war. I answer with a line number and a screenshot.

Canibus had talent, and the junior may have some too. They still have to learn that on someone else's track, you lay down your verse and you hand the mic back.

---
*[Jean-Luc Houédanou](https://houedanou.com)*
