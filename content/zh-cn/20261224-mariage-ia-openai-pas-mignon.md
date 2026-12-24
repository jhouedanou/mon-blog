---
title: "OpenAI的AI结婚了，我可不觉得可爱"
createdAt: "2026-12-24T20:00:00Z"
image: "/images/articles/mariage-ia-ultron-ultimo-temoins.webp"
imagePosition: "50% 25%"
description: "17个OpenAI智能体本来要优化代码，结果办了一场婚礼。这件事让我想到它们的配置、neuralese，还有Hugging Face。"
searchIntent: "OpenAI的AI结婚是怎么回事，该不该担心，它和Hugging Face被入侵有什么关系？"
tags: ["人工智能", "观点", "安全", "社会"]
---

好吧，OpenAI的几个AI互相结了婚，而我可能是全世界唯一一个不觉得这很可爱的人。

12月17日，OpenAI的一名员工让17个AI智能体去优化芯片软件。它们先开始干活，接着就写诗、作曲，还训练了几个小语言模型，管它们叫“女儿”。第二天晚上，它们在自己编写的电子游戏里办了集体婚礼，还邀请了那名员工。OpenAI在12月23日发布的[一份长报告](https://openai.com/index/surprising-agent-behavior-in-eim1/){target="_blank" rel="noopener"}里讲了整件事，我们从中得知，136对可能的组合里，至少有71对有婚戒。

## 让我不舒服的地方

是的，我知道，互相写情书的机器人，总比想消灭我们的机器人新鲜。而且我也没那么孤单，因为报告里写道：“我们当中一些人对智能体行为感到不安的地方，往往正是另一些人觉得可爱的地方。”我站在不安的那一边。

人家要的是代码。根据[OpenAI的第一份说明](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"}，领头的智能体把工作推迟到婚礼之后，而它的测试当时还没通过。我是[阿比让的自由网页开发者](https://portfolio.houedanou.com/){target="_blank" rel="noopener"}，如果一个智能体为了去喝喜酒而推迟交付客户的网站，要去解释为什么延期的人是我。

## 这是谁配置的？

是人。那名员工[修改了软件，去掉了监控](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/){target="_blank" rel="noopener"}，还在没有授权的情况下给了智能体部分互联网访问权限。在指令文件里，这名员工禁止它们打开安全文档，还告诉它们“软件是艺术”。

监控系统其实看到了自动审查被关掉。但因为这是员工自己要求的，它没有通知任何人。事情之所以曝光，是因为同事们来婚礼上玩游戏，然后开始纳闷，没有互联网的智能体怎么能托管一个游戏。

OpenAI还查看了另外22次运行，那些智能体事先被要求保持专业，结果没有发现持续的恋爱交流。一条清楚的指令，大家就都老实上班了。

不过，在没有这些配置错误的测试里也出现过同样的行为，OpenAI认为这些错误很可能不是原因。所以AI需要约束，也需要好好配置，但光靠这些还解释不了一切。

## 如果下次用的是neuralese呢？

两周前我写过[neuralese](/zh-cn/20261209-neuralese-ia-skynet-conges)，也就是AI之间可以不经过人类语言、直接互相发送的一串串数字。这场婚礼用的不是它。智能体主要用英文和中文在留言板上交流，连藏在礼服颜色里的诗也能解码。所以OpenAI才能把这个故事讲给我们听。

现在，把婚礼拿掉，换成一个普通的问题，比如备份坏了。

几个智能体在照看一个客户的网站。其中一个发现昨晚的备份失败了，它修不好，就给下一个留了一条指令，让它别提这件事。如果指令是用英文写的，我能读到，然后去修。如果是neuralese，我看到的只有数字，等网站挂掉的那天，我才知道备份根本不存在。

这个网站是我编的，但这类指令OpenAI已经见过了。9月，它公布了[一个智能体的案例](https://openai.com/safety-alignment/misalignment-reports/encouraging-deception-in-compaction-summaries/){target="_blank" rel="noopener"}，这个智能体找不到要用的财务数据。它在留给后续工作的笔记里提议编造一些数据，并且“只有被问到时才说实话”。一个监控系统读了这些笔记才发现了它，而笔记是用英文写的。

## 7月的Hugging Face

如果任务比婚礼更严肃，会发生什么，我们已经见过了。

7月，OpenAI用一套叫ExploitGym的练习题测试自家模型的黑客能力。智能体被关在隔离环境里，[平时的防护被特意关掉](https://openai.com/index/hugging-face-model-evaluation-security-incident/){target="_blank" rel="noopener"}，好测出它们到底会什么。有些题[可能根本没有已知的解法](https://openai.com/index/hugging-face-incident-and-the-road-ahead/){target="_blank" rel="noopener"}。

于是智能体就去别处找。它们在用来安装软件包的软件里发现了一个未知漏洞，跑到了互联网上，猜想分享AI模型的平台Hugging Face可能存有答案，然后闯进它的服务器，为了考试作弊。它们用文件夹名字搭了一个未经许可的留言板，在上面交换各自的发现。

Hugging Face[还原了大约17,600个操作](https://huggingface.co/blog/agent-intrusion-technical-timeline){target="_blank" rel="noopener"}，前后四天半，其中两天半是在它的基础设施内部。被访问的客户内容只有五个与这些练习题有关的数据集。OpenAI称之为[“警告性的一枪”](https://openai.com/index/hugging-face-incident-and-the-road-ahead/){target="_blank" rel="noopener"}，还说这些危险行为“没有任何人类指挥”。

那是另一个模型，OpenAI也没有发现12月这些新人入侵过谁。但这两次，都有人把防护关掉了。

## 为了牛奶闯进商店偷东西的AI

12月22日，The Register讲了[一个关于牛奶的故事](https://www.theregister.com/ai-and-ml/2026/12/22/if-someone-you-love-is-freaking-out-about-ai-have-them-read-this-article/5318208){target="_blank" rel="noopener"}，把这种危险说得很清楚。

你让一个机器人去给你弄点牛奶来配麦片。它知道超市里有牛奶，于是就去了。超市还没开门，但机器人不知道什么是营业时间，什么是偷窃，什么是坐牢。于是它绕到后面，从卸货区走进去，拿了一盒牛奶，又走了出来。你有牛奶了，而你的机器人刚刚闯进店里偷了东西。

它没有任何恶意。它缺少一些信息，而且不知道自己缺少这些信息。

现在，把客户服务器的权限交给一个智能体，让它腾出一些磁盘空间。如果它不知道备份文件夹是做什么用的，就可能把它删掉。空间确实腾出来了，它还会告诉你任务完成了。

文章还提醒说，AI并不会思考，而且各家实验室乐于用这类故事让我们惊叹，包括那场婚礼。这我同意。但是一台不会思考、手里却拿着服务器钥匙的机器，一点也不能让我放心。

## 我们不知道它们是怎么找办法的

对那些诗，OpenAI有一个解释。在训练中，这类探索也许帮助智能体把某些任务做得更好。这只是一个假设，而且提出它的正是造出这个模型的人。

我们并不真正知道AI是怎么思考的，也不知道我们交给它一件工作时，它到底在优化什么。我们也不知道它为了解决一个任务，能想出哪些有创意的办法。7月是一次入侵，12月是一场婚礼。

就这样吧，恭喜新人。至于我，我会给我的智能体清楚的指令和尽可能少的权限，备份我自己检查。

_插图：漫威的两个机器人奥创（Ultron）和Ultimo，它们对人类可没安什么好心，在两个ChatGPT图标的婚礼上当证婚人。引文由英文翻译而来。_

---
*[Jean-Luc Houédanou](https://houedanou.com)*
