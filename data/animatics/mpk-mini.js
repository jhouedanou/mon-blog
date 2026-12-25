// Valeurs reprises du billet (tableau « Les valeurs que je recommande »).
export const KNOBS = [
  { name: 'v1', factory: 24, mine: 20.6 },
  { name: 'v2', factory: 6, mine: 20.4 },
  { name: 'v3', factory: 4, mine: 11.4 },
  { name: 'v4', factory: 2.4, mine: 7 },
  { name: 'Black bal', factory: 0.7, mine: 0.9 },
]

// Ce que les dessins du billet écrivent, une langue par clé. Les phrases des
// scènes sont dans le billet lui-même (blocs `::scene`).
export const MPK_MINI = {
  fr: {
    factory: 'Usine',
    mine: 'Réglage A',
  },
  en: {
    factory: 'Factory',
    mine: 'Setting A',
  },
}
