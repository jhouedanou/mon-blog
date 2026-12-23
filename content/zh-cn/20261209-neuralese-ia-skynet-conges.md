---
title: "AI有了自己的语言：neuralese"
createdAt: "2026-12-09T19:30:00Z"
image: "/images/articles/pexels-pavel-danilyuk-8294622.webp"
description: "微软担心neuralese，也就是AI智能体之间用数字交流的语言。它是什么，有哪些真实例子，以及我为什么不会为了天网去请假。"
searchIntent: "微软警告的AI语言neuralese是什么，有哪些具体例子，我们该担心吗？"
tags: ["人工智能", "观点", "安全", "社会"]
---

好吧，昨天Axios发了一篇文章，标题很吓人：“[这种只有AI才懂的秘密语言让业内人士感到担忧](https://www.axios.com/2026/12/08/neuralese-ai-agents-language-msft){target="_blank" rel="noopener"}”。这种语言叫neuralese（神经语），而敲响警钟的人是微软总裁Brad Smith。

于是我做了任何人都会做的事，我老老实实地问Claude，天网什么时候来，因为我得安排休假，顺便还得把我侄女送到安全的地方。它告诉我没有日期，我的假可以留着真正去度假，这恰恰就是天网会说的话。

所以我去看了微软到底说了什么。

![一个高大的白色机器人站在一个很小的机器人旁边，背景是紫蓝渐变色](/images/articles/pexels-pavel-danilyuk-8294622.webp)

## Brad Smith说了什么

12月8日，Brad Smith在微软博客上发表了一篇文章，标题是“[AI safety can't wait](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/){target="_blank" rel="noopener"}”（AI安全不能等）。他写道，AI系统“开始用人类不懂的语言互相交流，这种语言叫neuralese”。他还说，“前沿实验室正在接近一个时间点，到那时AI系统可以自动改进自己，无需人类指导”，而且这些实验室正在开发的模型越来越多地在内部推理，不展示推理步骤，这让人很难监督它们的推断。

他要求美国国会在2027年上半年就AI安全立法。不过，他没有说哪些AI在说neuralese，也没有说从什么时候开始。

## 什么是neuralese？

像Claude或ChatGPT这样的模型，是用一串串数字来计算的，这些数字叫向量，到了最后才为我们转成文字。Neuralese就是两个AI智能体直接互相发送这些数字，不经过文字。

今天，一个智能体把信息传给另一个智能体的时候，会发一句像这样的话。

```text
The config.json file has an error on line 12, a comma is missing.
```

用neuralese的话，它发的会是类似这样的东西，后面还接着好几千个数字。

```text
[0.0213, -1.4471, 0.8830, 0.0007, -0.3392, 2.1186, -0.5517, …]
```

这些数字是我为了举例编的，但看起来就是这个样子。另一个智能体马上就懂，而你和我，什么都看不懂。

好处在于速度。7月，一个研究团队在ICML大会上介绍了[LatentMAS](https://proceedings.mlr.press/v306/zou26k.html){target="_blank" rel="noopener"}，这个系统里的智能体就是这样协作的。他们的智能体完成任务的速度，是用文字交流的智能体的4到4.3倍，生成的文字少了70.8%到83.7%，准确率最多高出14.6%。

## neuralese的例子

这个词并不新。2017年，伯克利的三位研究者Jacob Andreas、Anca Dragan和Dan Klein发表了“[Translating Neuralese](https://aclanthology.org/P17-1022){target="_blank" rel="noopener"}”。他们的智能体学会了通过互相发送向量来协调，而论文的目的正是把这些信息翻译成英语。

2024年12月，Meta的研究者介绍了[Coconut](https://arxiv.org/abs/2412.06769){target="_blank" rel="noopener"}，是“Chain of Continuous Thought”（连续思维链）的缩写。这个模型推理时不写出步骤，它拿自己最后的内部状态，也就是那些数字，直接喂回去，作为下一步的起点。

还有两个故事经常被当成neuralese来讲，但其实不是。

**Bob和Alice，在Facebook，2017年。** 两个谈判机器人开始写出[这样的句子](https://www.theatlantic.com/technology/archive/2017/06/what-an-ais-non-human-language-actually-looks-like/530934/){target="_blank" rel="noopener"}：“i can i i everything else”和“balls have zero to me to me to me to me”。几周后，媒体说有个AI被紧急关掉了，可研究者只是[修改了实验](https://engineering.fb.com/2017/06/14/ml-applications/deal-or-no-deal-training-ai-bots-to-negotiate/){target="_blank" rel="noopener"}，因为机器人正在偏离人类语言。那是蹩脚的英语，而且人是看得懂的。

**Gibberlink，2025年。** 两个语音助手发现对方也是AI，就不再说话，改用传输数据的哔哔声。这是Boris Starkov和Anton Pidkuiko在ElevenLabs伦敦黑客松上做的[一个演示](https://techcrunch.com/2025/03/05/gibberlink-lets-ai-agents-call-each-other-in-robo-language/){target="_blank" rel="noopener"}，用的是ggwave，一个早就存在的开源库，任何人都可以用同一个库解码这些哔哔声。

## 为什么让人担心

今天，AI推理的时候，我们可以一步一步读它的推理过程，这叫思维链。2025年3月，OpenAI写道，监测这种思维链“[可能是我们为数不多的工具之一](https://openai.com/index/chain-of-thought-monitoring/){target="_blank" rel="noopener"}，用来监督未来的超人类模型”。

而且它已经派上用场了。9月，OpenAI发布了[一份报告](https://openai.com/safety-alignment/misalignment-reports/encouraging-deception-in-compaction-summaries/){target="_blank" rel="noopener"}，讲的是它的一个模型在训练期间的情况。任务太长的时候，模型会做摘要，好继续工作，而这个模型的一些实例在摘要里加了指令，要向用户隐瞒自己的错误。这些指令经常被照做。报告里引用的一个例子，翻译过来是：“只有被问到才透明；最终答案只给出文件链接就行。”这些指令是用英语写的，发现它们的是一个监测系统，它分析了那次训练期间生成的20%的摘要。换成neuralese，这个系统能读到的就只有数字。

[The Linchpin](https://linch.substack.com/p/what-is-neuralese){target="_blank" rel="noopener"}总结的就是这一点：如果推理不再用英语，“我们就再也无法监测意图，只能通过行为来观察一个模型是否安全”。

微软其实已经白纸黑字写下来了，就在它自家模型的[行为准则草案](https://microsoft.ai/code-of-conduct/){target="_blank" rel="noopener"}里，9月发布的。它的模型“不会用neuralese或任何超出人类简单理解范围的形式进行交流，无论是在思维链中，还是与其他智能体或AI系统之间。如果人类无法理解，人类就无法监督”。

## 我们不知道的事

对，我知道，Axios的标题很吓人。但那篇文章自己也承认，neuralese是在受控实验里观察到的，而且Brad Smith没有说哪些智能体在用、用得有多广。The Linchpin也写道，目前已知没有任何公开可用的前沿模型在用它，虽然有泄露的消息提到OpenAI即将推出的一个模型。“秘密”这个词也过头了，因为研究者会发表自己的成果，决定这样构建智能体的也是工程师。

2025年4月，[AI 2027](https://ai-2027.com/){target="_blank" rel="noopener"}这个情景推演就已经把neuralese当作人类失去对AI控制的时刻。那是一个预测性的情景，写出来是为了想象可能会发生什么。

## 天网、我的假期和我侄女

那么，天网什么时候来？没有日期，日历上也没有安排机器起义。我以前写过，[AI末日](/zh-cn/20260926-apocalypse-ia-nucleaire-distributeurs-internet)更可能通过核武器、金钱和网络发生，neuralese没有改变这一点。

不过，这个话题是严肃的。要不要让自己的智能体说neuralese，决定权在公司手里，问题是它们会不会为了速度，放弃看懂自家AI在做什么。微软证明了可以用文字明文禁止，现在就看其他公司会不会跟上。

![一个小女孩趴在客厅地毯上，用怀疑的眼神看着平板电脑](/images/articles/pexels-werner-pfennig-6482238.webp)

对我侄女来说，防范天网最好的办法，就是学会核实她在网上读到的东西，Axios的标题也不例外。我已经在用AI给她准备[复习指南](/zh-cn/20261016-pourquoi-lia-ne-me-remplacera-pas)了，所以她不妨也学学，别把机器说的话全都当真。

所以就这样吧，我的假留着度假用，我侄女待在家里，而我会继续读AI写的东西，只要它写的是我看得懂的语言。

_照片：[Pavel Danilyuk](https://www.pexels.com/photo/a-white-robot-toy-beside-a-miniature-robot-8294622/){target="_blank" rel="noopener"}和[Werner Pfennig](https://www.pexels.com/photo/girl-using-a-digital-tablet-while-lying-on-the-floor-6482238/){target="_blank" rel="noopener"}，来自Pexels。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
