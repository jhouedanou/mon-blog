// Vérifie que l'image de chaque billet (front matter `image:`, dans toutes
// les langues) a sa carte sociale JPEG dans data/og-cards.js. Sans carte, la
// page déclare la carte par défaut en og:image, et le partage sur X, LinkedIn
// ou WhatsApp n'affiche pas l'image du billet.
// Lancé avant `nuxt generate` par `yarn build`. Correction : `yarn og:cards`,
// puis committer public/og/ et data/og-cards.js.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { OG_CARDS } from '../data/og-cards.js'

const missing = []
for (const lang of ['fr', 'en', 'zh-cn', 'zh-tw', 'zh-hk']) {
  const dir = join('content', lang)
  for (const name of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const fm = readFileSync(join(dir, name), 'utf8').match(/^---\n([\s\S]*?)\n---/)
    const image = fm?.[1].match(/^image:\s*["']?([^"'\n]+)["']?\s*$/m)?.[1].trim()
    if (image && !OG_CARDS[image] && !OG_CARDS[image.replace(/^\//, '')]) {
      missing.push(`${image}  (content/${lang}/${name})`)
    }
  }
}

// Un billet traduit en chinois doit l'être dans les trois variantes, et exister
// en français et en anglais : hreflang et le sélecteur de langue en dépendent.
const posts = (lang) => readdirSync(join('content', lang)).filter((f) => f.endsWith('.md'))
const chinese = ['zh-cn', 'zh-tw', 'zh-hk']
const incomplete = [...new Set(chinese.flatMap(posts))].flatMap((name) =>
  ['fr', 'en', ...chinese].filter((lang) => !posts(lang).includes(name)).map((lang) => `content/${lang}/${name}`))
if (incomplete.length) {
  console.error('Versions manquantes pour des billets traduits en chinois :')
  for (const line of incomplete) console.error(`  ${line}`)
  process.exit(1)
}

if (missing.length) {
  console.error('Images de billets sans carte Open Graph (data/og-cards.js) :')
  for (const line of missing) console.error(`  ${line}`)
  console.error('Lancez `yarn og:cards`, puis committez public/og/ et data/og-cards.js.')
  process.exit(1)
}
