// Tuiles de l'accueil : pour chaque couverture, une miniature de 800 px dans
// public/images/tiles/ et un fond dans data/cover-tones.json. Le fond suit l'image :
// image claire sur crème, image chaude sur cuivre ou pêche, image sombre ou
// froide sur nuit ou marine. À relancer après l'ajout d'une couverture (compris
// dans `yarn og:cards`).
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
import { tileImage } from '../utils/tile-image.js'

async function tone(path) {
  const pixels = await sharp(path).flatten({ background: '#fff' }).resize(32, 24, { fit: 'cover' }).raw().toBuffer()
  const count = pixels.length / 3
  let light = 0
  let warm = 0
  for (let i = 0; i < pixels.length; i += 3) {
    const [r, g, b] = pixels.subarray(i, i + 3)
    light += (0.299 * r + 0.587 * g + 0.114 * b) / 255
    if (r > 60 && r > g && r - b > 25) warm++
  }
  light /= count
  warm /= count
  if (light > 0.72) return 'creme'
  if (warm > 0.4) return light > 0.45 ? 'peche' : 'cuivre'
  return light < 0.2 ? 'nuit' : 'marine'
}

const tones = {}
mkdirSync('public/images/tiles', { recursive: true })
for (const file of readdirSync('content/fr').filter((name) => name.endsWith('.md'))) {
  const image = readFileSync(`content/fr/${file}`, 'utf8').match(/^image:\s*"?([^"\n]+)/m)?.[1].trim()
  if (!image || tones[image] || !existsSync(`public${image}`)) continue
  tones[image] = await tone(`public${image}`)
  await sharp(`public${image}`).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 68 }).toFile(`public${tileImage(image)}`)
}
writeFileSync('data/cover-tones.json', `${JSON.stringify(tones, null, 2)}\n`)
console.log(`${Object.keys(tones).length} couvertures`, Object.values(tones).reduce((all, name) => ({ ...all, [name]: (all[name] || 0) + 1 }), {}))
