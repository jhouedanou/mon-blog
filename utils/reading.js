// Temps de lecture : la seule implémentation du site.
const WORDS_PER_MINUTE = 200
// Le chinois ne sépare pas les mots par des espaces : on compte les caractères.
const HAN_PER_MINUTE = 400

/** Aplatit l'AST de @nuxt/content en texte brut. */
export function extractText(node) {
  if (!node) return ''
  if (typeof node === 'string') return node
  if (node.value) return node.value
  if (Array.isArray(node.children)) return node.children.map(extractText).join(' ')
  return ''
}

/** Retourne { words, minutes } — jamais 0 minute pour un article non vide. */
export function getReadingStats(body) {
  const text = extractText(body)
  const han = (text.match(/\p{Script=Han}/gu) || []).length
  const others = text.replace(/[\p{Script=Han}，。、：；？！「」“”《》（）]/gu, ' ').split(/\s+/).filter(Boolean).length
  const words = han ? han + others : text.split(/\s+/).filter(Boolean).length
  const minutes = han ? han / HAN_PER_MINUTE + others / WORDS_PER_MINUTE : words / WORDS_PER_MINUTE
  return { words, minutes: words ? Math.max(1, Math.ceil(minutes)) : 0 }
}
