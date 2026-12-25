// Chiffres de la rétrospective 2026 : billets publiés en français du 11 mars au
// 22 décembre 2026, brouillons exclus. Mots comptés hors code, liens et balises.
export const WRAPPED_2026 = {
  months: [0, 0, 5, 5, 3, 1, 3, 4, 11, 18, 7, 14],
  tags: [
    { fr: 'opinion', en: 'opinion', count: 25 },
    { fr: 'tutoriel', en: 'tutorial', count: 24 },
    { fr: 'afrique', en: 'africa', count: 17 },
    { fr: 'dev', en: 'dev', count: 17 },
    { fr: 'tech', en: 'tech', count: 16 },
  ],
  words: 87096,
  minutes: 7 * 60 + 15,
}

export const WRAPPED_TEXT = {
  fr: {
    monthNames: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
    posts: 'billets',
    recordMonth: 'Octobre, mon mois record',
    tags: 'Mes tags en boucle',
    sideA: { date: 'Jeudi 8 octobre', word: 'Boycott' },
    sideB: { date: 'Samedi 10 octobre', word: 'Installé' },
    side: 'Face',
    words: 'mots publiés',
    reading: 'de lecture, à 200 mots par minute',
    time: '7 h 15',
    alt: {
      months: 'Billets publiés par mois en 2026 : aucun en janvier et février, 5 en mars, 5 en avril, 3 en mai, 1 en juin, 3 en juillet, 4 en août, 11 en septembre, 18 en octobre, 7 en novembre et 14 en décembre, soit 71 billets.',
      tags: 'Les cinq tags les plus utilisés en 2026 : opinion 25, tutoriel 24, afrique 17, dev 17 et tech 16.',
      record: 'Un vinyle Omarchy qui se retourne : face A, jeudi 8 octobre, boycott ; face B, samedi 10 octobre, installé.',
      words: '87 096 mots publiés en 2026, soit 7 h 15 de lecture à 200 mots par minute.',
    },
  },
  en: {
    monthNames: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    posts: 'posts',
    recordMonth: 'October, my record month',
    tags: 'My tags on repeat',
    sideA: { date: 'Thursday, October 8', word: 'Boycott' },
    sideB: { date: 'Saturday, October 10', word: 'Installed' },
    side: 'Side',
    words: 'words published, in French',
    reading: 'of reading, at 200 words per minute',
    time: '7 h 15 min',
    alt: {
      months: 'Posts published per month in 2026: none in January and February, 5 in March, 5 in April, 3 in May, 1 in June, 3 in July, 4 in August, 11 in September, 18 in October, 7 in November and 14 in December, 71 posts in total.',
      tags: 'The five most used tags in 2026: opinion 25, tutorial 24, africa 17, dev 17 and tech 16.',
      record: 'An Omarchy vinyl record flipping over: side A, Thursday October 8, boycott; side B, Saturday October 10, installed.',
      words: '87,096 words published in French in 2026, or 7 h 15 min of reading at 200 words per minute.',
    },
  },
}
