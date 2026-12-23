// Génère les cartes sociales JPEG 1200x630 hors ligne :
//   - public/og/default.jpg          : carte par défaut (pages sans image)
//   - public/og/<base>.jpg           : une carte par image d'article
//   - data/og-cards.js               : manifeste image d'article -> carte
//
// X et LinkedIn ne rendent pas le WebP (40 des 42 images d'articles). Exécution
// locale et sortie committée : zéro coût de build ou de runtime sur Cloudflare.
//
//   yarn og:cards
import { readdir, readFile, writeFile, mkdir, stat } from 'node:fs/promises'
import { existsSync, writeFileSync, mkdtempSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const ROOT = path.resolve(new URL('..', import.meta.url).pathname)

// Polices du site (Fraunces Light pour les titres, Figtree pour le reste),
// livrées dans scripts/fonts sous licence OFL. sharp rend le SVG avec
// fontconfig : on lui donne une configuration qui pointe vers ce dossier AVANT
// de le charger, pour que les cartes aient la même typographie partout.
const FONTS_DIR = path.join(ROOT, 'scripts', 'fonts')
const fcDir = mkdtempSync(path.join(os.tmpdir(), 'og-fonts-'))
const fcFile = path.join(fcDir, 'fonts.conf')
writeFileSync(fcFile, `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig><dir>${FONTS_DIR}</dir><include ignore_missing="yes">/etc/fonts/fonts.conf</include><cachedir>${fcDir}</cachedir></fontconfig>`)
process.env.FONTCONFIG_FILE = fcFile
const { default: sharp } = await import('sharp')

const CONTENT_DIRS = ['fr', 'en', 'zh-cn', 'zh-tw', 'zh-hk'].map((lang) => path.join(ROOT, 'content', lang))
const PUBLIC_DIR = path.join(ROOT, 'public')
const OUT_DIR = path.join(PUBLIC_DIR, 'og')
const MANIFEST = path.join(ROOT, 'data', 'og-cards.js')

const WIDTH = 1200
const HEIGHT = 630
const JPEG = { quality: 82, mozjpeg: true, chromaSubsampling: '4:2:0' }

// Couleurs du site (DESIGN.md) : presque noir, crème et cuivre, comme le portfolio.
const BG = '#0b0e18'
const INK = '#f3eee5'
const MUTED = '#a8adbb'
const COPPER = '#e0a083'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Label du site : un point cuivre, puis un mot.
function label(x, y, size, text) {
  const r = Math.round(size * 0.22)
  return `<circle cx="${x + r}" cy="${y - size * 0.33}" r="${r}" fill="${COPPER}"/>
  <text x="${x + r * 2 + size * 0.5}" y="${y}" font-family="Figtree" font-size="${size}" fill="${MUTED}">${esc(text)}</text>`
}

// Carte par défaut : label « Le blog », titre en Fraunces fin avec une
// deuxième ligne en italique cuivre, adresse du site en pied.
function defaultCardSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <rect width="100%" height="100%" fill="${BG}"/>
  ${label(96, 150, 30, 'Le blog')}
  <text x="92" y="290" font-family="Fraunces" font-weight="300" font-size="88" letter-spacing="-1.5" fill="${INK}">Jean-Luc Houédanou,</text>
  <text x="92" y="380" font-family="Fraunces" font-style="italic" font-weight="300" font-size="62" letter-spacing="-1" fill="${COPPER}">développeur web freelance à Abidjan.</text>
  <rect x="96" y="478" width="1008" height="1" fill="rgba(243,238,229,0.16)"/>
  <text x="96" y="545" font-family="Figtree" font-size="30" fill="${MUTED}">houedanou.com</text>
  <text x="${WIDTH - 96}" y="545" text-anchor="end" font-family="Figtree" font-size="30" fill="${MUTED}">Tech, web et culture numérique</text>
</svg>`
}

// Bandeau de marque en pied de carte d'article : presque noir, label à point
// cuivre, nom en Fraunces fin, adresse en cuivre.
function brandBandSvg() {
  const h = 88
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${h}">
  <rect width="100%" height="100%" fill="${BG}" fill-opacity="0.95"/>
  ${label(48, 54, 22, 'Le blog')}
  <text x="190" y="57" font-family="Fraunces" font-weight="300" font-size="34" letter-spacing="-0.5" fill="${INK}">Jean-Luc Houédanou</text>
  <text x="${WIDTH - 48}" y="56" text-anchor="end" font-family="Figtree" font-size="26" fill="${COPPER}">houedanou.com</text>
</svg>`
}

// Nom dérivé du chemin complet (sans /images/articles/) : `bescherelle/01.webp`
// et `dev/01.webp` ne doivent pas s'écraser.
function slugBase(imagePath) {
  const base = imagePath
    .replace(/^\/?images\/(articles\/)?/, '')
    .replace(/\.[^.]+$/, '')
  return base
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

async function readFrontMatterImages() {
  const images = new Set()
  for (const dir of CONTENT_DIRS) {
    const files = (await readdir(dir)).filter((f) => f.endsWith('.md'))
    for (const f of files) {
      const src = await readFile(path.join(dir, f), 'utf8')
      const fm = src.match(/^---\n([\s\S]*?)\n---/)
      if (!fm) continue
      const m = fm[1].match(/^image:\s*["']?([^"'\n]+)["']?\s*$/m)
      if (m) images.add(m[1].trim())
    }
  }
  return [...images].sort()
}

async function buildDefault() {
  const out = path.join(OUT_DIR, 'default.jpg')
  await sharp(Buffer.from(defaultCardSvg())).jpeg(JPEG).toFile(out)
  return out
}

async function buildCard(imagePath) {
  const rel = imagePath.replace(/^\//, '')
  const src = path.join(PUBLIC_DIR, rel)
  if (!existsSync(src)) {
    console.warn(`  ⚠ absent : ${imagePath}`)
    return null
  }
  const name = `${slugBase(imagePath)}.jpg`
  const out = path.join(OUT_DIR, name)
  const band = Buffer.from(brandBandSvg())
  await sharp(src)
    .rotate() // respecte l'EXIF (photos de téléphone)
    .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'attention' })
    .flatten({ background: BG })
    .composite([{ input: band, gravity: 'south' }])
    .jpeg(JPEG)
    .toFile(out)
  const size = (await stat(out)).size
  console.log(`  ✓ ${imagePath} → /og/${name} (${Math.round(size / 1024)} Ko)`)
  return `/og/${name}`
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })
  console.log('Carte par défaut…')
  await buildDefault()

  const images = await readFrontMatterImages()
  console.log(`${images.length} images d'articles…`)
  const manifest = {}
  for (const img of images) {
    const card = await buildCard(img)
    if (card) manifest[img] = card
  }

  const body = [
    '// Manifeste généré par `yarn og:cards` (scripts/build-og-cards.mjs) — ne pas éditer à la main.',
    '// Clé : chemin de l\'image d\'article tel qu\'écrit dans le front matter.',
    '// Valeur : carte JPEG 1200x630 correspondante dans /public/og/.',
    `export const OG_CARDS = ${JSON.stringify(manifest, null, 2)}`,
    '',
  ].join('\n')
  await writeFile(MANIFEST, body)
  console.log(`Manifeste : ${Object.keys(manifest).length} entrées → data/og-cards.js`)
}

main().catch((err) => { console.error(err); process.exit(1) })
