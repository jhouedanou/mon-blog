// Champs chargés par les listes d'articles. Ne jamais y mettre `body` : charger
// le corps de chaque billet pour une liste fait exploser le temps de rendu.
// `readingTime` est calculé au build (server/plugins/reading-time.ts).
export const ARTICLE_LIST_FIELDS = [
  '_path',
  'title',
  'description',
  'summary',
  'searchIntent',
  'image',
  'imagePosition',
  'createdAt',
  'updatedAt',
  'tags',
  'readingTime',
]
