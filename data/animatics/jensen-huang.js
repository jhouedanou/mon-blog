// Noms et projets repris du billet (partie « En Afrique, on parle beaucoup »).
const makers = (and) => [
  ['Jessica Nono', 'MboaAI'],
  ['Jean-Patrick Ehouman', 'SheIsTheCode'],
  ['Edith Brou', 'Ayana'],
  ['Joseph-Olivier Biley', 'JooL International'],
  ['Yannick Boka', 'Laveiye'],
  [`Hassan Bourgi ${and} Régis Bamba`, 'Djamo'],
  ['Hafou Touré', 'HTS Partners'],
]

// Ce que les dessins du billet écrivent, une langue par clé. Les phrases des
// scènes sont dans le billet lui-même (blocs `::scene`).
export const JENSEN_HUANG = {
  fr: {
    month: 'novembre',
    dollar: '1 $',
    makers: makers('et'),
  },
  en: {
    month: 'November',
    dollar: '$1',
    makers: makers('and'),
  },
}
