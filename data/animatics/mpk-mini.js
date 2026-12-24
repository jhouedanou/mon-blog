// Phrases et valeurs reprises du billet (tableau « Les valeurs que je recommande »).
export const KNOBS = [
  { name: 'v1', factory: 24, mine: 20.6 },
  { name: 'v2', factory: 6, mine: 20.4 },
  { name: 'v3', factory: 4, mine: 11.4 },
  { name: 'v4', factory: 2.4, mine: 7 },
  { name: 'Black bal', factory: 0.7, mine: 0.9 },
]

export const MPK_MINI = {
  fr: {
    soft: ['Chaque touche envoie un chiffre de 1 à 127, la vélocité.', 'En sortie de boîte, la plupart des pressions donnent moins de 64, parfois 8.', 'Et une frappe franche dépasse rarement 100.'],
    hold: ['Maintenez Full Level environ cinq secondes.', 'Les potards K1 à K5 changent de rôle.'],
    knobs: ["Au départ, ce sont les valeurs d'usine.", 'Tournez K1 à K5 pour arriver au réglage A, le mien.', 'Maintenez de nouveau Full Level environ cinq secondes pour enregistrer.'],
    curve: ['Avec le réglage A, une pression légère reste audible.', "Par contre, le clavier ne fait presque plus la différence entre une touche effleurée et une touche frappée."],
    factory: 'Usine',
    mine: 'Réglage A',
  },
  en: {
    soft: ['Each key sends a number from 1 to 127, the velocity.', 'Out of the box, most presses come out below 64, sometimes as low as 8.', 'And a firm hit rarely goes above 100.'],
    hold: ['Hold Full Level for about five seconds.', 'Knobs K1 to K5 take on new jobs.'],
    knobs: ['You start from the factory values.', 'Turn K1 to K5 to reach setting A, mine.', 'Hold Full Level again for about five seconds to save.'],
    curve: ['With setting A, a light press stays audible.', 'But the keyboard barely tells a brushed key from a struck one anymore.'],
    factory: 'Factory',
    mine: 'Setting A',
  },
  'zh-cn': {
    soft: ['每个琴键都会发一个1到127的数字，也就是力度。', '出厂状态下，大多数按键都低于64，有时低到8。', '用力按也很少超过100。'],
    hold: ['按住Full Level大约五秒。', 'K1到K5旋钮会换成新的功能。'],
    knobs: ['一开始是出厂数值。', '转动K1到K5，调到设置A，也就是我用的。', '再按住Full Level大约五秒来保存。'],
    curve: ['用设置A，轻按也听得见。', '不过键盘几乎分不出轻触和重击了。'],
    factory: '出厂',
    mine: '设置A',
  },
  'zh-tw': {
    soft: ['每個琴鍵都會發一個1到127的數字，也就是力度。', '出廠狀態下，大多數按鍵都低於64，有時低到8。', '用力按也很少超過100。'],
    hold: ['按住Full Level大約五秒。', 'K1到K5旋鈕會換成新的功能。'],
    knobs: ['一開始是出廠數值。', '轉動K1到K5，調到設定A，也就是我用的。', '再按住Full Level大約五秒來儲存。'],
    curve: ['用設定A，輕按也聽得見。', '不過鍵盤幾乎分不出輕觸和重擊了。'],
    factory: '出廠',
    mine: '設定A',
  },
  'zh-hk': {
    soft: ['每粒琴鍵都會傳一個1到127嘅數字，即係力度。', '出廠嗰陣，大部分㩒落去都低過64，有時低到8。', '大力㩒都好少過100。'],
    hold: ['㩒住Full Level大約五秒。', 'K1到K5旋鈕會變咗做第二啲功能。'],
    knobs: ['一開始係出廠數值。', '扭K1到K5，調到設定A，即係我用嘅。', '再㩒住Full Level大約五秒嚟儲存。'],
    curve: ['用設定A，輕輕㩒都聽到。', '不過個鍵盤差唔多分唔到輕掂同大力㩒。'],
    factory: '出廠',
    mine: '設定A',
  },
}
