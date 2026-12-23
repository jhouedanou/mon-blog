---
title: "Apple Pay和Visa漏洞：不用Face ID刷走1000英镑"
image: "/images/articles/apple-pay-visa-hack.webp"
createdAt: "2026-04-17"
description: "Apple Pay和Visa漏洞：2021年，研究人员利用快捷交通模式，从锁屏的iPhone上刷走了钱。为什么Mastercard挡得住，以及你该怎么保护自己。"
searchIntent: "Apple Pay和Visa的漏洞怎么能从锁屏的iPhone上扣款？该怎么保护自己？"
updatedAt: "2026-11-08T12:00:00Z"
tags: ["安全", "Apple Pay", "Visa", "NFC", "iPhone", "安全漏洞"]
---

Apple Pay和Visa的这个漏洞听起来很离谱，但它确实在大学实验室里演示过，有记录，也发表了，而且很可能就影响着你现在口袋里的那部手机。

伯明翰大学和萨里大学的研究人员证明，利用Apple Pay和Visa交易协议里的一系列弱点，可以**从一部锁屏的iPhone上刷走任意金额**（他们演示的是1000英镑），机主完全不需要做任何操作。

这项研究并不新。它在2021年9月30日公开（[萨里大学新闻稿](https://www.surrey.ac.uk/news/visa-and-apple-pay-vulnerabilities-leaves-iphone-users-open-payment-fraud){target="_blank" rel="noopener"}），并在2022年的IEEE安全与隐私研讨会上发表，题目是*Practical EMV Relay Protection*。但快捷交通模式和Visa卡还在我们的手机里，这个教训也依然有效。

观看完整演示（英文）
:youtube{video="PPJ6NJkmDAo" title="VISA"}

---

## 快捷交通模式，方便但危险

要理解这个攻击，先得理解Apple Pay的**快捷交通**模式（Express Transit）。

这个模式是为公共交通设计的：你把锁屏的iPhone靠近地铁闸机，付款马上完成，不用Face ID，也不用密码。想法是好的，因为没人愿意每过一次闸机就要乘客解锁一次手机。

问题在于，这个模式故意关掉了平时的保护，任何NFC终端只要发出正确的信号，就能*让iPhone以为自己面前是地铁闸机*。

---

## Apple Pay和Visa漏洞，三幕剧

### 第一幕：拦截（NFC中间人攻击）

研究人员用了两台市面上买得到的NFC设备：一台Proxmark，对着iPhone假装成支付终端；一部带NFC的安卓手机（甚至没有root），对着真正的终端假装成iPhone。

两台设备是连在一起的：在他们的测试里，Proxmark通过USB插在笔记本电脑上，笔记本再通过Wi-Fi把消息转发给安卓手机（[研究人员的页面](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}）。于是手机和终端都以为在直接和对方说话，其实所有数据都经过研究人员，他们可以读取，也可以在传输途中修改。

### 第二幕：骗过iPhone

研究人员发出一个模仿公共交通终端的信号，手机就自动切换到**快捷交通模式**。锁屏不再起作用，Apple Pay随时准备付款。

iPhone以为自己在付一趟2美元的车费。

### 第三幕：骗过终端

这一步更技术性。研究人员翻转交易数据里的几个比特：其中一项，是把告诉终端“持卡人已在手机上完成验证”（Face ID或密码）的那个标志位打开。于是终端读到的是一笔零售消费，比如说10,000美元，然后就批准了，就好像它收到了所有必需的验证一样。

手机说可以，因为它以为自己在付公交车费；终端说可以，因为它以为用户已经验证过了；钱就这么没了，谁也没察觉到什么。

---

## 为什么是Visa，不是Mastercard？

**Mastercard**在联机交易中要求使用**非对称加密**（数字签名）。具体来说，经过加密签名的数据，在传输途中一旦被修改就会被发现。改动一个比特，签名就失效，交易就被拒绝。

**Visa**则**没有强制要求联机零售交易使用这一层保护**。数据照样传输，但没有以同样的方式从头到尾“封好”。正是因为缺了这一层，上面说的比特篡改才成为可能。

Visa在这里做了一个架构上的选择，用一层安全换来简单和兼容，它的代码里并没有bug。

---

## 为什么安卓手机不受影响？

iPhone这边的漏洞来自一个特定的行为：iPhone信任终端发来的“小额交通”标签，**却不检查实际的金额数字**。

三星手机（以及一般的安卓手机）会独立**检查交易金额**。如果终端说是“交通”，金额却是10,000美元，手机就会拒绝这笔交易。

苹果做了不同的选择，大概是为了兼容各种各样的交通系统，而攻击利用的正是这个选择。

---

## Visa和苹果的立场

Visa回应说，这类欺诈[**在现实世界中很难大规模实施**](https://www.macrumors.com/2021/09/30/apple-pay-visa-express-transit-hack-iphone/){target="_blank" rel="noopener"}：你得在物理上靠近受害者，得有专门的硬件，还得实时配合完成攻击。Visa也提到了它的**零责任**政策：如果你遇上这种欺诈，钱会退给你。

苹果则把责任推给了Visa。在苹果看来，这是“Visa系统”的问题（[BBC News](https://www.bbc.co.uk/news/technology-58719891)）。

不过研究人员坚持认为，这个漏洞是真实存在的，也能被利用，哪怕大规模实施并不容易。

---

## 具体该怎么保护自己？

两个简单的办法：

1. **关掉快捷交通模式**：设置 → 钱包与Apple Pay → 快捷交通卡，不选任何卡（见[苹果关于快捷模式的支持页面](https://support.apple.com/en-us/105123)：当你添加符合条件的交通卡或其他兼容卡时，它默认是开启的）。
2. **不要把Visa卡设为快捷交通卡**。改用Mastercard，或者专用的交通卡。

如果你住的城市每天都要用手机坐公共交通，第2个办法大概是最好的折中。方便还在，又不会让Visa卡暴露在风险里。

如果iPhone丢了或者被偷了，研究人员建议开启丢失模式，并打电话给银行冻结卡片（[研究人员的页面](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}）。在安卓上，用来定位设备的是Find Hub，它帮我[在阿博博（Abobo）找回了丢失的手机](/zh-cn/20260730-telephone-perdu-retrouve-abobo-findhub)。

无论如何，遇到可疑扣款，去查你的银行账单，绝不要打邮件里给的电话号码：[假冒Zoho续费的邮件](/zh-cn/20260831-faux-mail-renouvellement-zoho-358-dollars)，整个陷阱就在这里。

---

## 这件事说明了我们和安全的关系

这件事让我印象最深的，是手机厂商和支付网络一直要面对的那种拉扯，一头是方便，一头是安全。

快捷交通很方便，Visa到处都能用也是优势，但正是这些优点让漏洞成为可能。[告诉老板你去过哪里的iPhone和AirTag](/zh-cn/20250705-cherscommerciaux)也是一样，让你生活更轻松的东西，也记录着你的行踪。

解决办法就在你的设置里，但大多数用户根本不知道有这个攻击面存在。

*2026年10月8日更正：这篇文章的第一版把这项研究说成是最近的。它其实是伯明翰大学和萨里大学在2021年9月发表的；日期和来源已加在文章开头。标题原本还写着“10,000美元”：演示的付款金额是1000英镑（[萨里大学](https://www.surrey.ac.uk/news/visa-and-apple-pay-vulnerabilities-leaves-iphone-users-open-payment-fraud){target="_blank" rel="noopener"}）。*

*2026年11月8日更正：攻击用的不是两台Proxmark，而是一台面对iPhone的Proxmark和一部面对终端的安卓手机，两者通过一台笔记本电脑连接；第三幕里篡改的，是表示持卡人已在手机上验证的标志位，不是“小额”或“大额”标记；而且对任意金额都有效（[研究人员的页面](https://practical_emv.gitlab.io/){target="_blank" rel="noopener"}）。新增内容：快捷模式默认开启（[苹果支持](https://support.apple.com/en-us/105123){target="_blank" rel="noopener"}），以及手机丢失或被盗时研究人员给出的建议。*

---
_[Jean-Luc Houédanou](https://houedanou.com)，庆幸自己用的是安卓手机。_
