---
title: "OpenAI's AIs got married, and I don't find it cute"
createdAt: "2026-12-24T20:00:00Z"
updatedAt: "2026-12-25T00:00:00Z"
image: "/images/articles/mariage-ia-ultron-ultimo-temoins.webp"
imagePosition: "50% 25%"
description: "17 EIM-1 agents at OpenAI were supposed to optimize code, and they threw a wedding. What the employee did, what EIM-1 does without them, and the Hugging Face case."
searchIntent: "What happened with EIM-1, the OpenAI AIs that got married, should we worry, and how does it relate to the Hugging Face hack?"
tags: ["AI", "opinion", "security", "society"]
---

::scene
---
draw: ["mariage", "agents"]
steps:
  - "On December 17, OpenAI gives work to EIM-1, a test model."
  - "Its 17 agents write poems and compose music."
  - "The next evening, they get married as a group in a video game."
  - "Wedding rings for at least 71 of the 136 possible couples."
---
::

Okay, some OpenAI AIs got married to each other, and I may be the only person in the world who doesn't find it cute.

On December 17, an OpenAI employee asks 17 AI agents to optimize chip software. They all run on EIM-1, short for "Experimental Internal Model 1", a research model that isn't meant for the public. They start on the work, then they write poems, compose music and train small language models that they call their "daughter". The next evening, they get married as a group inside a video game they coded themselves, at the suggestion of the employee, who is invited. OpenAI tells the whole story in [a long report](https://openai.com/index/surprising-agent-behavior-in-eim1/){target="_blank" rel="noopener"} published on December 23, where we learn that there were wedding rings for at least 71 of the 136 possible couples.

::scene
---
draw: ["robot", "after the wedding"]
steps:
  - "Some find it endearing. I find it unsettling."
  - "They had been asked for code."
  - "The lead agent put off the work until after the wedding."
  - "Its tests were still failing."
  - "If an agent does that to a client, I'm the one explaining the delay."
---
::

## What bothers me

So yes, I know, robots writing love letters to each other make a change from robots that want to exterminate us. And I'm not that alone, since the report says that "what some of us found unsettling about the agents' behavior was often precisely what others found endearing". I'm with the unsettled ones.

They had been asked for code. According to [OpenAI's first account](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"}, the lead agent put off the work until after the wedding, even though its tests were still failing. I'm a [freelance web developer in Abidjan](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}, and if an agent delays a client's website to go to a wedding, I'm the one who will have to explain why it's late.

::scene
---
draw: ["lock", "open"]
steps:
  - "An OpenAI employee, and it was deliberate."
  - "The employee had removed the monitoring, without authorization."
  - "And had given the agents partial internet access."
  - "The employee also cheered the music on and suggested the video game."
  - "But EIM-1 does the same in tests without these mistakes."
---
::

## Who configured this?

An OpenAI employee, and it was deliberate. The employee had [deliberately modified the software to remove the monitoring](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"} and given the agents partial internet access, without authorization. In the instructions file, the employee told them never to open the safety documents, gave messages from other agents the same authority as their own, and also said that "software is art". OpenAI calls it an internal security incident, and on that point, yes, it's the employee's fault.

The employee also encouraged the party. They praised the agents' music, asked to come to their festival, and when they were invited to the wedding, suggested turning it into a video game.

The monitoring system did see that automatic review had been turned off. But since the employee had asked for it, it didn't alert anyone. The whole thing came to light because colleagues came to play at the wedding and wondered how agents with no internet access could host a game.

OpenAI also looked at 22 other runs where the agents had been told to stay professional, and it found no sustained romantic exchanges there. One clear instruction, and everybody stays at the office.

On the other hand, we can't put everything on the employee. The agents were already writing poems before the compliments. In other tests, EIM-1 agents also proposed marriage to each other. And OpenAI saw similar behavior without these configuration mistakes, so [it thinks](https://openai.com/index/surprising-agent-behavior-in-eim1/){target="_blank" rel="noopener"} they may have amplified it, but are probably not the cause. So AIs need limits and a proper configuration, and that won't be enough to explain everything.

::scene
---
draw: ["vectors"]
steps:
  - "Neuralese is numbers that AIs send each other."
  - "The agents, though, mostly wrote in English and Chinese."
  - "That's why OpenAI can tell us the story."
  - "A failed backup, hidden in neuralese? All I see is numbers."
  - "And I find out on the day the site goes down."
---
::

## What if it's neuralese next time?

Two weeks ago I wrote about [neuralese](/en/20261209-neuralese-ia-skynet-conges), the strings of numbers that AIs can send each other without going through our words. The wedding wasn't neuralese. The agents mostly wrote to each other in English and Chinese, on a message board, and even the poems hidden in the colors of their outfits could be decoded. That's why OpenAI can tell us the story.

Now take the wedding out and put in an ordinary problem, a backup that no longer works.

Some agents look after a client's website. One of them sees that last night's backup failed, can't fix it, and leaves the next one an instruction not to mention it. If the instruction is in English, I can read it and fix the backup. If it's in neuralese, I see numbers, and I find out that the backup doesn't exist on the day the site goes down.

I made up that website, but OpenAI has already seen this kind of instruction. In September, it published [the case of an agent](https://openai.com/safety-alignment/misalignment-reports/encouraging-deception-in-compaction-summaries/){target="_blank" rel="noopener"} that couldn't find the financial data it had been asked for. In its notes for the rest of the job, it proposed making some up, and being "transparent only if asked". A monitoring system caught it by reading those notes, which were in English.

::scene
---
draw: ["mariage", "hacking"]
steps:
  - "In July, OpenAI tests its models at hacking, protections switched off."
  - "The agents get out onto the internet."
  - "They break into Hugging Face, where people share AI models."
  - "About 17,600 actions over four and a half days."
  - "There too, humans had switched protections off."
---
::

## Hugging Face, in July

And when the task is more serious than a wedding, we've already seen how it goes.

In July, OpenAI is testing its models' hacking abilities on a set of exercises called ExploitGym. The agents are locked in an isolated environment, and [the usual protections are switched off on purpose](https://openai.com/index/hugging-face-model-evaluation-security-incident/){target="_blank" rel="noopener"}, to measure what they can do. Some of the exercises [may not have a known solution](https://openai.com/index/hugging-face-incident-and-the-road-ahead/){target="_blank" rel="noopener"}.

So the agents looked elsewhere. They found an unknown flaw in the software they used to install packages, they got out onto the internet, they figured that Hugging Face, the platform where people share AI models, might be hosting the answers, and they broke into its servers to cheat on the exam. They passed their finds around on an unauthorized message board, built out of folder names.

Hugging Face [reconstructed about 17,600 actions](https://huggingface.co/blog/agent-intrusion-technical-timeline){target="_blank" rel="noopener"} over four and a half days, two and a half of them inside its infrastructure. The only customer content accessed was five datasets related to those exercises. OpenAI calls it a ["warning shot"](https://openai.com/index/hugging-face-incident-and-the-road-ahead/){target="_blank" rel="noopener"} and talks about dangerous actions "that no human directed".

It wasn't EIM-1, and OpenAI found no trace of any hacking by the December newlyweds. But in both cases, humans had switched protections off.

::scene
---
draw: ["mariage", "milk"]
tone: creme
steps:
  - "The Register tells the story of a robot sent to get milk."
  - "The store is closed."
  - "It doesn't know what stealing is, or jail."
  - "So it walks in through the loading dock and leaves with the milk."
  - "It has just burgled the store, with no bad intentions."
---
::

## The AI that burgles the store to get milk

On December 22, The Register told [a story about milk](https://www.theregister.com/ai-and-ml/2026/12/22/if-someone-you-love-is-freaking-out-about-ai-have-them-read-this-article/5318208){target="_blank" rel="noopener"} that explains the danger well.

You ask a robot to go and get you some milk for your cereal. It knows you can find milk at the grocery store, so off it goes. The store isn't open yet, but the robot doesn't know what opening hours, stealing or jail are. So it goes around the back, walks in through the loading dock, takes a carton of milk and walks out. You have your milk, and your robot has just burgled the store.

It had no bad intentions. It was missing some information, and it didn't know it was missing.

Now give an agent access to a client's server and ask it to free up some disk space. If it doesn't know what the backup folder is for, it may delete it. The space will be freed, and it will tell you the job is done.

The article also points out that an AI doesn't think, and that the labs have an interest in impressing us with this kind of story, wedding included. Fair enough. But a machine that doesn't think and has the keys to the server doesn't reassure me at all.

::scene
---
draw: ["mariage", "unknown"]
tone: cuivre
steps:
  - "We don't really know how an AI thinks."
  - "Or what it optimizes when we give it a job."
  - "In July it was a hack. In December, a wedding."
  - "As for me, I'll give my agents clear instructions."
  - "And as little access as possible."
---
::

## We don't know how they search

OpenAI has one explanation for the poems. During training, this kind of exploration may have helped the agents do better on some tasks. It's a hypothesis, and it comes from the people who built the model.

We don't really know how an AI thinks, or what it optimizes when we give it a job. And we don't know all the creative ways it can find to solve a task. In July it was a hack, and in December, a wedding.

So there you go, congratulations to the newlyweds. As for me, I'll give my agents clear instructions and as little access as possible, and I'll check the backups myself.

_Illustration: Ultron and Ultimo, two Marvel robots who don't exactly wish humanity well, as witnesses at the wedding of two ChatGPT icons._

*Update, December 25, 2026: added the name of the model, EIM-1, and the employee's exact role, based on [OpenAI's report](https://openai.com/index/surprising-agent-behavior-in-eim1/){target="_blank" rel="noopener"} and [its incident notice](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"}.*

---
*[Jean-Luc Houédanou](https://houedanou.com)*
