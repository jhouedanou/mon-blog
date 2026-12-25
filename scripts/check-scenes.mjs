// Vérifie les blocs `::scene` des billets (skill scenes-billet) : une scène
// d'ouverture en tête du texte puis une scène juste avant chaque intertitre,
// 2 à 5 phrases de 75 caractères au plus, même découpage en français et en
// anglais, dessin connu avec les mots qu'il exige, image présente, et rien
// d'inventé : chaque nombre et chaque lien d'une scène doit se trouver dans le
// texte du billet.
// Les scènes des pages fixes (data/page-scenes.js) passent les mêmes contrôles de forme.
// Lancé avant `nuxt generate` par `yarn build`.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { ABOUT_SCENES, CV_SCENES, PRIVACY_SCENES, tagScenes, themeScenes } from '../data/page-scenes.js'

const MAX = 75
const TONES = ['marine', 'creme', 'cuivre', 'nuit', 'peche']
const library = [...readFileSync('components/animatics/drawings/AnimaticDrawing.vue', 'utf8').matchAll(/\[Draw\w+, '([a-z ]+)'\]/g)].flatMap((m) => m[1].split(' '))
const custom = [...readFileSync('components/content/Scene.vue', 'utf8').match(/const CUSTOM = \{([\s\S]*?)\n\}/)[1].matchAll(/^\s*(\w+):/gm)].map((m) => m[1])
const errors = []

// Ce qu'un dessin exige pour ne pas écrire « undefined » ou « NaN »
// (voir .claude/skills/scenes-billet/dessins.md).
const twoNumbers = (a) => typeof a[0] === 'number' && typeof a[1] === 'number'
const REQUIRED = {
  browser: [(a) => typeof a[0] === 'string' && a[0], "l'adresse du site"],
  search: [(a) => typeof a[0] === 'string' && a[0], 'la requête'],
  cable: [twoNumbers, 'deux nombres sans guillemets'],
  stars: [twoNumbers, 'deux nombres sans guillemets'],
  calendar: [(a) => a.length >= 2 && a.slice(0, 2).every((n) => /^\d+$/.test(String(n))), 'deux nombres'],
  parcel: [(a) => a.length >= 2, 'deux étapes au moins'],
  bars: [(a) => a.length && a.every((bar) => Array.isArray(bar) && typeof bar[1] === 'number'), 'des barres [nom, nombre, unité]'],
  terminal: [(a) => a.length, 'une ligne au moins'],
  checklist: [(a) => a.length, 'une ligne au moins'],
}
const flat = (list) => list.flatMap((item) => (Array.isArray(item) ? flat(item) : [item]))

// « 17 600 », « 17,600 » et « 17600 » sont le même nombre.
const numbers = (text) => (text.match(/\d{1,3}(?:[\s.,\u00a0\u202f]\d{3})+|\d+(?:[.,]\d+)?/g) || []).map((n) => n.replace(/\D/g, ''))

/** Phrases, dessin et nombres d'une scène. `known` : les nombres de son texte. */
function checkScene(scene, at, known, fail) {
  if (scene.steps.length < 2 || scene.steps.length > 5) fail(`${at} : ${scene.steps.length} phrase(s), il en faut 2 à 5`)
  for (const step of scene.steps) {
    if (step.length > MAX) fail(`${at} : ${step.length} caractères, ${MAX} au plus : ${step}`)
    if (/[—–]/.test(step)) fail(`${at} : tiret long : ${step}`)
    for (const n of numbers(step)) if (!known.has(n)) fail(`${at} : le nombre ${n} n'est pas dans le texte : ${step}`)
  }
  const [name, ...args] = scene.draw
  const [image] = args
  if (name && name !== 'photo' && !library.includes(name) && !custom.includes(name)) fail(`${at} : dessin inconnu « ${name} »`)
  if (name === 'photo' && image && !existsSync(join('public', image))) fail(`${at} : image absente : ${image}`)
  if (REQUIRED[name] && !REQUIRED[name][0](args)) fail(`${at} : le dessin « ${name} » demande ${REQUIRED[name][1]}`)
  // Les mots d'un dessin suivent la règle des phrases : rien d'inventé.
  if (name !== 'photo') {
    for (const word of flat(args)) {
      if (/[—–]/.test(String(word))) fail(`${at} : tiret long dans le dessin : ${word}`)
      for (const n of numbers(String(word))) if (!known.has(n)) fail(`${at} : le nombre ${n} du dessin n'est pas dans le texte`)
    }
  }
}

/** Même découpage dans les deux langues. */
function compare(name, a, b) {
  if (a.length !== b.length) return errors.push(`${name} : ${a.length} scènes en français, ${b.length} en anglais`)
  a.forEach((scene, i) => {
    if (scene.steps.length !== b[i].steps.length) errors.push(`${name} : scène ${i + 1}, pas le même nombre de phrases en français et en anglais`)
    if (scene.draw[0] !== b[i].draw[0]) errors.push(`${name} : scène ${i + 1}, pas le même dessin en français et en anglais`)
  })
}

function parse(path) {
  const source = readFileSync(path, 'utf8')
  const fail = (message) => errors.push(`${path} : ${message}`)
  const scenes = []
  const text = source.replace(/^::scene\n---\n([\s\S]*?)\n---\n::$/gm, (_, yaml) => {
    const scene = { steps: [], draw: [], link: [] }
    for (const line of yaml.split('\n')) {
      try {
        const [, key, value] = line.match(/^(draw|link|tone|flip|steps):\s*(.*)$/) || []
        if (key === 'steps' && !value) continue
        if (key === 'tone') scene.tone = value
        else if (key === 'flip') { if (!['true', 'false'].includes(value)) throw new Error('flip') }
        else if (key) scene[key] = JSON.parse(value)
        else if (line.startsWith('  - ')) scene.steps.push(JSON.parse(line.slice(4)))
        else throw new Error('ligne inconnue')
      } catch {
        fail(`ligne de scène illisible (phrases et listes entre guillemets doubles) : ${line}`)
      }
    }
    scenes.push(scene)
    return '\u0000'
  })
  if (/^::scene/m.test(text)) fail('bloc ::scene mal fermé (---, puis :: seul sur sa ligne)')
  const known = new Set(numbers(text))
  scenes.forEach((scene, i) => {
    const at = `scène ${i + 1}`
    checkScene(scene, at, known, fail)
    const [name, image] = scene.draw
    // La miniature est déjà sur le premier écran, à côté du titre.
    if (name === 'photo' && !image && i === 0) fail(`${at} : pas la miniature en ouverture, elle est déjà à côté du titre`)
    if (scene.tone && !TONES.includes(scene.tone)) fail(`${at} : fond inconnu « ${scene.tone} »`)
    if (scene.link.length && (scene.link.length !== 2 || ![')', ' "'].some((end) => text.includes(`(${scene.link[1]}${end}`)))) fail(`${at} : le lien doit être [libellé, adresse], avec une adresse citée dans le billet`)
  })
  // La scène d'ouverture en tête du texte, puis une scène juste avant chaque
  // intertitre : c'est lui qui donne son titre à la scène. Pas de scène pour
  // les sources ni pour la FAQ.
  const body = text.replace(/^---\n[\s\S]*?\n---\n/, '')
  if (!/^\s*\u0000/.test(body)) fail("pas de scène d'ouverture en tête du texte")
  const placed = 1 + (body.match(/\u0000\s*\n## /g) || []).length
  if (placed !== scenes.length) fail(`${scenes.length - placed} scène(s) mal placée(s) : une en tête du texte, les autres juste avant un intertitre (##)`)
  for (const [, before, title] of body.matchAll(/(\S)\s*\n## (.*)/g)) {
    const skipped = /^(sources?|faq|questions? fréquentes?|frequently asked)/i.test(title)
    if (!skipped && before !== '\u0000') fail(`pas de scène avant la partie « ${title} »`)
    if (skipped && before === '\u0000') fail(`pas de scène pour la partie « ${title} »`)
  }
  return scenes
}

// `node scripts/check-scenes.mjs <bout de nom>...` ne vérifie que ces billets.
const only = process.argv.slice(2)
let count = 0
for (const file of readdirSync('content/fr')) {
  if (only.length && !only.some((part) => file.includes(part))) continue
  const fr = join('content/fr', file)
  const en = join('content/en', file)
  const [inFr, inEn] = [fr, en].map((path) => existsSync(path) && readFileSync(path, 'utf8').includes('::scene'))
  if (!inFr && !inEn) continue
  count++
  if (!inFr || !inEn) {
    errors.push(`${file} : des scènes dans une seule langue`)
    continue
  }
  compare(file, parse(fr), parse(en))
}

// Les étiquettes viennent des billets : un exemple suffit pour vérifier la forme.
const tags = (lang) => tagScenes(lang, 10, [{ tag: 'tech', slug: 'tech', count: 10, last: { title: 'Un billet' } }])
const PAGES = [
  ['pages/a-propos.vue', ABOUT_SCENES],
  ['pages/confidentialite.vue', PRIVACY_SCENES],
  ['data/cv.js', CV_SCENES.fr, CV_SCENES.en],
  ['data/editorial.js', themeScenes('fr'), themeScenes('en')],
  ['pages/tags/index.vue', tags('fr'), tags('en'), '10'],
]
for (const [source, fr, en, extra = ''] of only.length ? [] : PAGES) {
  const text = readFileSync(source, 'utf8') + extra
  for (const scenes of [fr, en]) {
    scenes?.forEach((scene, i) => {
      const fail = (message) => errors.push(`data/page-scenes.js (${source}) : ${message}`)
      checkScene(scene, `scène ${i + 1}`, new Set(numbers(text)), fail)
      if (Boolean(scene.title) !== i > 0) fail(`scène ${i + 1} : un titre à chaque partie, aucun à l'ouverture`)
    })
  }
  if (en) compare(source, fr, en)
}

if (errors.length) {
  console.error('Scènes à corriger :')
  for (const error of errors) console.error(`  ${error}`)
  process.exit(1)
}
console.log(`Scènes : ${count} billet(s) vérifié(s).`)
