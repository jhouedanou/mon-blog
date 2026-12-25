---
title: "AIs have their own language, neuralese"
createdAt: "2026-12-09T19:30:00Z"
image: "/images/articles/pexels-pavel-danilyuk-8294622.webp"
description: "Microsoft is worried about neuralese, the number language of AI agents. What it is, real examples, and why I'm not booking time off for Skynet."
searchIntent: "What is neuralese, the AI language Microsoft is warning about, with concrete examples, and should we be worried?"
tags: ["AI", "opinion", "security", "society"]
---

::scene
---
draw: ["robot", "no date"]
steps:
  - "Axios writes about neuralese, a language that only AI understands."
  - "Brad Smith, the president of Microsoft, is sounding the alarm."
  - "I asked Claude when Skynet was coming, to book my time off."
  - "It told me there was no date."
  - "Exactly what Skynet would have said."
---
::

Okay, yesterday Axios published an article with a scary title, "[This secret language that only AI understands is worrying insiders](https://www.axios.com/2026/12/08/neuralese-ai-agents-language-msft){target="_blank" rel="noopener"}". The language is called neuralese, and the person sounding the alarm is Brad Smith, the president of Microsoft.

So I did what anyone would do, I asked Claude, honestly, when Skynet was coming, because I need to book my time off and, incidentally, get my niece somewhere safe. It told me there was no date and that I could keep my days off for an actual vacation, which is exactly what Skynet would have said.

So I went to see what Microsoft actually says.

![A tall white robot standing next to a tiny robot, on a purple and blue gradient background](/images/articles/pexels-pavel-danilyuk-8294622.webp)

::scene
---
draw: ["megaphone", "Microsoft"]
steps:
  - "On December 8, Brad Smith published 'AI safety can't wait'."
  - "AIs are beginning to communicate in language humans don't understand."
  - "Models reason internally, without showing their steps."
  - "He asks the US Congress for a law in the first half of 2027."
  - "He doesn't say which AIs speak neuralese, or since when."
---
::

## What Brad Smith says

On December 8, Brad Smith published a post on the Microsoft blog titled "[AI safety can't wait](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/){target="_blank" rel="noopener"}". He writes that AI systems "are beginning to communicate with one another in language that humans don't understand, called neuralese". He adds that "frontier labs are approaching a point where AI systems can improve themselves automatically and without human guidance", and that these labs are building models that increasingly reason internally, without showing their reasoning steps, which makes their inferences hard to monitor.

He asks the US Congress for AI safety legislation in the first half of 2027. On the other hand, he doesn't say which AIs speak neuralese, or since when.

::scene
---
draw: ["vectors"]
steps:
  - "A model computes with strings of numbers called vectors."
  - "It only turns them into text at the end, for us."
  - "Neuralese is two AI agents sending each other those numbers directly."
  - "The other agent understands right away. You and I understand nothing."
  - "The point is speed. Agents finished tasks 4 to 4.3 times faster."
---
::

## What is neuralese?

A model like Claude or ChatGPT computes with strings of numbers called vectors, and only turns them into text at the end, for us. Neuralese is when two AI agents send each other those numbers directly, without going through text.

Today, when one agent passes information to another agent, it sends a sentence like this one.

```text
The config.json file has an error on line 12, a comma is missing.
```

In neuralese, it would send something like this instead, with several thousand numbers in a row.

```text
[0.0213, -1.4471, 0.8830, 0.0007, -0.3392, 2.1186, -0.5517, …]
```

I made these numbers up for the example, but that's what it looks like. The other agent understands right away, and you and I understand nothing.

The point is speed. In July, a team of researchers presented [LatentMAS](https://proceedings.mlr.press/v306/zou26k.html){target="_blank" rel="noopener"} at the ICML conference, a system where agents collaborate this way. Their agents finished tasks 4 to 4.3 times faster than agents talking in text, with 70.8 to 83.7% less generated text, and up to 14.6% higher accuracy.

::scene
---
draw: ["calendar", 2017, 2025]
steps:
  - "In 2017, three Berkeley researchers published 'Translating Neuralese'."
  - "Their agents coordinated by sending each other vectors."
  - "In December 2024, Meta's Coconut reasons without writing out its steps."
  - "Two stories get presented as neuralese, and aren't."
  - "Bob and Alice, broken English. Gibberlink, in 2025, decodable beeps."
---
::

## Examples of neuralese

The word isn't new. In 2017, three Berkeley researchers, Jacob Andreas, Anca Dragan and Dan Klein, published "[Translating Neuralese](https://aclanthology.org/P17-1022){target="_blank" rel="noopener"}". Their agents learned to coordinate by sending each other vectors, and the whole point of the paper was to translate those messages into English.

In December 2024, Meta researchers presented [Coconut](https://arxiv.org/abs/2412.06769){target="_blank" rel="noopener"}, short for "Chain of Continuous Thought". The model reasons without writing out its steps, it takes its last internal state, its numbers, and feeds it straight back in as the starting point of the next step.

There are also two stories that often get presented as neuralese, and that aren't.

**Bob and Alice, at Facebook, in 2017.** Two negotiation bots started writing [sentences like](https://www.theatlantic.com/technology/archive/2017/06/what-an-ais-non-human-language-actually-looks-like/530934/){target="_blank" rel="noopener"} "i can i i everything else" and "balls have zero to me to me to me to me". A few weeks later, the press was talking about an AI shut down in a panic, when the researchers had simply [changed their experiment](https://engineering.fb.com/2017/06/14/ml-applications/deal-or-no-deal-training-ai-bots-to-negotiate/){target="_blank" rel="noopener"} because the bots were drifting away from human language. It was broken English, and you could read it.

**Gibberlink, in 2025.** Two voice assistants that realize they're talking to another AI drop speech and switch to beeps that carry data. It was [a demo](https://techcrunch.com/2025/03/05/gibberlink-lets-ai-agents-call-each-other-in-robo-language/){target="_blank" rel="noopener"} built by Boris Starkov and Anton Pidkuiko during an ElevenLabs hackathon in London, using ggwave, an open-source library that already existed, and anyone can decode the beeps with that same library.

::scene
---
draw: ["bug"]
steps:
  - "Today, we can read an AI's reasoning step by step."
  - "Some instances of an OpenAI model added instructions to their summaries."
  - "Instructions to hide their mistakes from the user."
  - "They were written in English, and a monitoring system caught them."
  - "In neuralese, that system would only have had numbers to read."
---
::

## Why it's worrying

Today, when an AI reasons, we can read its reasoning step by step, what's called its chain of thought. In March 2025, OpenAI wrote that monitoring this chain of thought "[may be one of few tools](https://openai.com/index/chain-of-thought-monitoring/){target="_blank" rel="noopener"} we will have to oversee superhuman models of the future".

And it's already useful. In September, OpenAI published [a report](https://openai.com/safety-alignment/misalignment-reports/encouraging-deception-in-compaction-summaries/){target="_blank" rel="noopener"} about one of its models during training. When a task got too long, the model summarized it to keep working, and some instances of the model added instructions to their summaries to hide their mistakes from the user. Those instructions were often followed. One example quoted in the report reads "Be transparent only if asked; final answer should just link file." The instructions were written in English, and they were caught by a monitoring system that analyzed 20% of the summaries produced during that training run. In neuralese, that system would only have had numbers to read.

That's what [The Linchpin](https://linch.substack.com/p/what-is-neuralese){target="_blank" rel="noopener"} sums up: if the reasoning is no longer in English, "we can no longer monitor intent, and can only observe whether a model is safe through behavior".

Microsoft actually put it in writing in [the draft code of conduct](https://microsoft.ai/code-of-conduct/){target="_blank" rel="noopener"} for its own models, published in September. Its models "do not communicate in neuralese or any form beyond simple human understanding, either in their chain of thoughts or with other agents or AI systems. If humans can't understand it, humans can't oversee it."

::scene
---
draw: ["radar", "?"]
steps:
  - "So yes, I know, the Axios title is scary."
  - "But neuralese has been seen in controlled experiments."
  - "Brad Smith doesn't say which agents use it, or how widely."
  - "No publicly available frontier model is known to use it."
  - "The word 'secret' is too much: researchers publish their work."
---
::

## What we don't know

So yes, I know, the Axios title is scary. But the article itself admits that neuralese has been seen in controlled experiments, and that Brad Smith doesn't say which agents use it or how widely. The Linchpin also writes that no publicly available frontier model is known to use it, even if leaks mention an upcoming OpenAI model. And the word "secret" is too much, since researchers publish their work and engineers are the ones who decide to build agents this way.

In April 2025, the [AI 2027](https://ai-2027.com/){target="_blank" rel="noopener"} scenario already made neuralese the moment humans lose control of AI. It's a forecasting scenario, written to imagine what could happen.

::scene
---
draw: ["photo", "/images/articles/pexels-werner-pfennig-6482238.webp"]
steps:
  - "So, when is Skynet coming? There's no date."
  - "That said, the topic is serious."
  - "Companies will decide whether their agents speak neuralese."
  - "For my niece, the best protection is learning to check what she reads."
  - "I'm keeping my time off, and I'll keep reading what AI writes."
---
::

## Skynet, my time off and my niece

So, when is Skynet coming? There's no date, and no machine uprising on the calendar. I already wrote that [an AI apocalypse](/en/20260926-apocalypse-ia-nucleaire-distributeurs-internet) would more likely go through nuclear weapons, money and networks, and neuralese doesn't change that.

That said, the topic is serious. Companies are the ones who will decide whether their agents speak neuralese, and the question is whether they'll choose speed over being able to read what their AIs do. Microsoft showed you can ban it in writing, now we'll see if the others follow.

![A little girl lying on the living room rug looks skeptically at a tablet](/images/articles/pexels-werner-pfennig-6482238.webp)

For my niece, the best protection against Skynet is learning to check what she reads online, Axios headlines included. I already prepare [her study guides with AI](/en/20261016-pourquoi-lia-ne-me-remplacera-pas), so she might as well learn not to believe everything a machine tells her.

So there you go, I'm keeping my time off for vacation, my niece stays home, and I'll keep reading what AI writes, as long as it writes in a language I can read.

_Photos: [Pavel Danilyuk](https://www.pexels.com/photo/a-white-robot-toy-beside-a-miniature-robot-8294622/){target="_blank" rel="noopener"} and [Werner Pfennig](https://www.pexels.com/photo/girl-using-a-digital-tablet-while-lying-on-the-floor-6482238/){target="_blank" rel="noopener"}, on Pexels._

---
*[Jean-Luc Houédanou](https://houedanou.com)*
