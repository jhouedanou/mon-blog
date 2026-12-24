// Phrases reprises du billet : dates et décisions publiques, rien sur la vie privée.
const makers = (and) => [
  ['Jessica Nono', 'MboaAI'],
  ['Jean-Patrick Ehouman', 'SheIsTheCode'],
  ['Edith Brou', 'Ayana'],
  ['Joseph-Olivier Biley', 'JooL International'],
  ['Yannick Boka', 'Laveiye'],
  [`Hassan Bourgi ${and} Régis Bamba`, 'Djamo'],
  ['Hafou Touré', 'HTS Partners'],
]

export const JENSEN_HUANG = {
  fr: {
    return: ['Le 12 novembre, Nvidia annonce la démission de Jensen Huang.', "Le 17, le conseil « n'a pas l'intention de réintégrer Jensen au poste de PDG ».", 'Et le 23, il est de nouveau PDG.', 'Onze jours.'],
    month: 'novembre',
    pay: ['Depuis, Nvidia a ramené son salaire à 1 dollar.', "Le 7 décembre, l'action était 45 % sous son record d'octobre.", 'Nvidia est tombée à la quatrième place des capitalisations. Quatrième, quand même.'],
    makersTitle: 'En Afrique, une minorité crée quand même',
    makers: makers('et'),
    less: ['En 2027, on prend les choses en main.', 'Moins de symposiums.', 'Plus de projets qui sortent.'],
  },
  en: {
    return: ["On November 12, Nvidia announces Jensen Huang's resignation.", 'On the 17th, the board "does not intend to reinstate Jensen as CEO".', "And on the 23rd, he's CEO again.", 'Eleven days.'],
    month: 'November',
    pay: ['Since then, Nvidia has cut his salary to $1.', 'On December 7, the stock was 45% below its October record.', 'Nvidia dropped to fourth place by market cap. Still, fourth.'],
    makersTitle: 'In Africa, a minority creates anyway',
    makers: makers('and'),
    less: ['In 2027, we take things into our own hands.', 'Fewer symposiums.', 'More projects that ship.'],
  },
  'zh-cn': {
    return: ['11月12日，英伟达宣布黄仁勋辞职。', '17日，董事会“无意让黄仁勋重新担任CEO”。', '到了23日，他又是CEO了。', '十一天。'],
    month: '11月',
    pay: ['从那以后，英伟达把他的年薪降到了1美元。', '12月7日，股价比10月的最高点低了45%。', '英伟达的市值跌到了第四位。可那也是第四啊。'],
    makersTitle: '在非洲，还是有少数人在做',
    makers: makers('和'),
    less: ['2027年，我们自己动手。', '少开研讨会。', '多把项目做出来。'],
  },
  'zh-tw': {
    return: ['11月12日，輝達宣布黃仁勳辭職。', '17日，董事會「無意讓黃仁勳回任執行長」。', '到了23日，他又是執行長了。', '十一天。'],
    month: '11月',
    pay: ['從那以後，輝達把他的年薪降到1美元。', '12月7日，股價比10月的最高點低了45%。', '輝達的市值掉到第四名。可是那也是第四名啊。'],
    makersTitle: '在非洲，還是有少數人在做',
    makers: makers('和'),
    less: ['2027年，我們自己動手。', '少開研討會。', '多把專案做出來。'],
  },
  'zh-hk': {
    return: ['11月12號，英偉達宣佈黃仁勳辭職。', '17號，董事會「無意讓黃仁勳復任行政總裁」。', '到咗23號，佢又係行政總裁喇。', '十一日。'],
    month: '11月',
    pay: ['自此之後，英偉達將佢嘅年薪減到1美元。', '12月7號，股價比10月嘅高位低咗45%。', '英偉達嘅市值跌到第四位。不過第四都仲係第四喎。'],
    makersTitle: '喺非洲，都有少數人做緊',
    makers: makers('同'),
    less: ['2027年，我哋自己郁手。', '少啲開研討會。', '多啲將項目整出嚟。'],
  },
}
