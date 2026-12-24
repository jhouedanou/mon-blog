// Scènes d'un billet, faites avec ses propres mots : on choisit des phrases du
// texte, on n'en écrit aucune. Le dessin de chaque section vient de
// data/animatics/plans.js, ou de son contenu si le billet n'a pas de plan.

const MAX_SCENES = 6
const TONES = ['marine', 'creme', 'cuivre', 'nuit', 'peche']
const SKIPPED = /^(sources?|références|references|faq|liens|links|来源|來源|参考|參考|資料來源|资料来源)/i

const HAN = /[\u3400-\u9fff\u3000-\u303f\uff00-\uffef]/g
/** Longueur à l'écran : un signe chinois en vaut deux. */
const width = (text) => text.length + (text.match(HAN) || []).length

export function flatText(node) {
  if (!node) return ''
  if (typeof node.value === 'string') return node.value
  return (node.children || []).map(flatText).join('')
}
const clean = (text) => text.replace(/[ \t\n]+/g, ' ').trim()

function find(nodes, test) {
  for (const node of nodes || []) {
    if (test(node)) return node
    const inside = find(node.children, test)
    if (inside) return inside
  }
  return null
}
const isTag = (...tags) => (node) => tags.includes(node.tag)

function hash(text) {
  let h = 7
  for (const c of text) h = (h * 31 + c.codePointAt(0)) >>> 0
  return h
}

/** Fin de phrase qui n'en est pas une : « United States v. Anderegg », « John Z. Lee ». */
const ABBREVIATED = /(^|\s)(\p{Lu}|v|vs|M|Dr)\.$/u

function sentencesOf(text, locale) {
  const parts = Intl.Segmenter
    ? [...new Intl.Segmenter(locale, { granularity: 'sentence' }).segment(text)].map((part) => part.segment.trim())
    : text.split(/(?<=[.!?])\s+|(?<=[。！？])/)
  return parts.reduce((all, part) => {
    if (all.length && ABBREVIATED.test(all.at(-1))) all[all.length - 1] += ` ${part}`
    else all.push(part)
    return all
  }, [])
}

/** Une phrase qui renvoie à la précédente : elle ne tient pas seule à l'écran. */
const LEANS = /^(mais|et|donc|or|car|sauf|puis|alors|ensuite|du coup|bref|pourtant|cependant|toutefois|sinon|même|c'est|ce |cet |cette |ces |cela|ça|celui|celle|ceux|il|elle|ils|elles|on y|y |là|ici|leur|lui|son|sa|ses|le même|la même|les deux|but|and|so|or|then|yet|still|however|except|this|that|these|those|it|its|he|she|they|his|her|their|there|here|both|the same|otherwise|also|even)(?![\p{L}-])|^(但|而|所以|因此|然后|然後|不过|不過|可是|于是|於是|这|這|那|它|他|她|此|其|也|还|還|并|並|否则|否則|同样|同樣|两者|兩者)/iu
/** Crédits, notes de mise à jour, adresses, et détails de santé de personnes réelles. */
const UNFIT = /https?:|www\.|pexels|unsplash|photo de couverture|cover photo|封面|\bVIH\b|\bHIV\b|艾滋|愛滋|cancer|癌|→|\bcf\.|ci-dessous|ci-dessus|\bbelow\b|\babove\b|以下|下面|上面|voir plus|^jean-luc houédanou|^(correction|ajout de|captures?|screenshots?|illustration|si le lecteur|if the player)|^(mise à jour|update).*(correction|corrected|fixed)|更正|修正|勘误|勘誤|^(截图|截圖|插图|插圖|配图|配圖)/i

/** Une phrase entière, lisible à l'écran. */
function isReadable(sentence) {
  const size = width(sentence)
  if (size < 18 || size > 135 || UNFIT.test(sentence)) return false
  // Dialogue coupé.
  if (/^[»”」]/.test(sentence)) return false
  if (!/[.!?。！？][»”"」』)）]*$/.test(sentence)) return false
  // Coupée au milieu d'une citation ou d'une parenthèse.
  const count = (c) => sentence.split(c).length - 1
  return count('«') === count('»') && count('“') === count('”') && count('「') === count('」')
    && count('(') === count(')') && count('（') === count('）') && count('"') % 2 === 0
}

const NOT_A_QUANTITY = /^(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|january|february|march|april|may|june|july|august|september|october|november|december|h\b|er\b|st\b|nd\b|rd\b|th\b|am\b|pm\b|a\.m|p\.m|[年月日号號点點期])/i
const MONTH_BEFORE = /(january|february|march|april|may|june|july|august|september|october|november|december|n°|no\.|v|version|numéro|第|[a-z])\s?$/i

/** Le premier vrai chiffre d'une phrase (ni date, ni version, ni modèle). */
export function numberIn(sentence) {
  for (const match of sentence.matchAll(/\d{1,3}(?:[ \u00a0\u202f,.]\d{3})+(?:[.,]\d+)?|\d+(?:[.,]\d+)?/g)) {
    const before = sentence.slice(0, match.index)
    const after = sentence.slice(match.index + match[0].length)
    const next = after.replace(/^[ \u00a0\u202f]/, '')
    if (/[\w.,/:°-]$/.test(before) || /^[\w:/°-]/.test(after) || /^[.,]\d/.test(after)) continue
    if (MONTH_BEFORE.test(before) || NOT_A_QUANTITY.test(next)) continue
    const grouped = /^\d{1,3}(?:[ \u00a0\u202f,.]\d{3})+/.test(match[0])
    const value = grouped ? Number(match[0].replace(/[^\d]/g, '')) : Number(match[0].replace(',', '.'))
    const symbol = next.match(/^(%|€|\$|£)/)?.[0] || ''
    const money = before.match(/[$€£]$/)?.[0] || ''
    if (!symbol && !money && value >= 1900 && value < 2100) continue
    if (value < 5) continue
    const unit = symbol || next.match(/^\p{Script=Han}{1,2}|^[\p{L}’']+/u)?.[0] || ''
    return { value, unit: money + unit }
  }
  return null
}

/** Le nom d'une puce : son début en gras ou son lien, sinon ses premiers mots. */
function shortItem(li) {
  const lead = (li.children || []).find((n) => n.tag || clean(n.value || ''))
  const inner = lead?.tag === 'p' ? (lead.children || []).find((n) => n.tag || clean(n.value || '')) : lead
  if (['strong', 'a', 'code', 'code-inline'].includes(inner?.tag)) {
    const text = clean(flatText(inner)).replace(/\s*[:：]$/, '')
    if (text && width(text) <= 44) return text
  }
  const text = clean(flatText(li))
  if (width(text) <= 44) return text.replace(/[;；,，.。]$/, '')
  const start = text.split(/\s?[:：(（]|[,，;；.。]\s?/)[0]
  return width(start) <= 44 ? start : ''
}

function listOf(nodes) {
  const list = nodes.find(isTag('ul', 'ol'))
  if (!list) return null
  const items = list.children.filter(isTag('li')).map(shortItem)
  // Une puce trop longue pour l'écran : la liste serait fausse sans elle.
  if (items.length < 3 || items.length > 8 || items.some((item) => !item)) return null
  return items
}

function codeOf(nodes) {
  const pre = find(nodes, isTag('pre'))
  const code = pre && (pre.props?.code || flatText(pre))
  const lines = code?.replace(/\t/g, '  ').split('\n').map((line) => line.trimEnd()).filter(Boolean)
  return lines?.length ? lines.slice(0, 9) : null
}

function imageOf(nodes) {
  const image = find(nodes, (n) => ['img', 'prose-img'].includes(n.tag) && n.props?.src)
  return image?.props.src || null
}

/** Une ou deux phrases d'un passage : la première se comprend seule, la
    seconde aussi, ou alors elle suit directement la première. */
function pickSteps(paragraphs, locale) {
  const all = paragraphs.filter(isTag('p')).flatMap((p) => sentencesOf(clean(flatText(p)), locale))
  const first = all.findIndex((s) => isReadable(s) && !LEANS.test(s))
  if (first < 0) return []
  const next = all.findIndex((s, i) => i > first && isReadable(s) && (i === first + 1 || !LEANS.test(s)))
  return next < 0 ? [all[first]] : [all[first], all[next]]
}

/** Le dessin d'une section, d'après ce qu'elle contient. */
function drawingFor(nodes, steps) {
  const code = codeOf(nodes)
  if (code) return ['terminal', ...code]
  const image = imageOf(nodes)
  if (image) return ['photo', image]
  const list = listOf(nodes)
  if (list) return ['checklist', ...list]
  const number = steps.map(numberIn).find(Boolean)
  return number ? ['number', number.value, number.unit] : null
}

/** Le dessin choisi dans data/animatics/plans.js, complété par la section. */
function planned([name, ...args], nodes, locale) {
  if (name === 'photo') return ['photo', imageOf(nodes)]
  if (name === 'terminal' && !args.length) return ['terminal', ...(codeOf(nodes) || [])]
  if (name === 'checklist' && !args.length) return ['checklist', ...(listOf(nodes) || [])]
  return [name, ...args.map((arg) => (arg?.fr ? arg[locale] || arg.zh : arg))]
}

/**
 * Les scènes d'un billet, dans l'ordre du texte.
 *
 * `plan` associe un intertitre à un dessin. Un billet publié sans plan reçoit
 * des scènes choisies d'après son contenu, en attendant qu'on le compose.
 */
export function buildScenes(article, locale = 'fr', plan = null) {
  const sections = [{ title: '', nodes: [] }]
  for (const node of article.body?.children || []) {
    if (node.tag === 'h2') sections.push({ title: clean(flatText(node)), nodes: [] })
    else sections.at(-1).nodes.push(node)
  }

  let scenes = sections.map(({ title, nodes }, index) => {
    const steps = pickSteps(nodes, locale)
    // Introduction sans phrase qui tienne seule : la description du billet.
    if (!index) return { index, title, steps: steps.length ? steps : [article.description].filter(Boolean), drawing: plan?.[0] ? planned(plan[0], nodes, locale) : article.image && ['photo', article.image] }
    if (plan) return { index, title, steps, drawing: plan[index] && planned(plan[index], nodes, locale) }
    return { index, title, steps, drawing: SKIPPED.test(title) ? null : drawingFor(nodes, steps) }
  }).filter((scene) => (scene.index ? scene.drawing || (!plan && scene.steps.length && !SKIPPED.test(scene.title)) : scene.steps.length))

  // Sans plan et trop de sections : celles qui ont un dessin passent d'abord.
  if (!plan && scenes.length > MAX_SCENES) {
    const kept = new Set([...scenes].sort((x, y) => !x.index - !y.index || Boolean(y.drawing) - Boolean(x.drawing)).reverse().slice(0, MAX_SCENES).map((scene) => scene.index))
    scenes = scenes.filter((scene) => kept.has(scene.index))
  }

  const seed = hash(article._path.split('/').pop())
  const stride = seed % 2 ? 1 : 2
  return scenes.map((scene, i) => ({
    // Sans phrase qui tienne seule, l'intertitre prend toute la place.
    title: scene.steps.length ? scene.title : '',
    steps: scene.steps.length ? scene.steps : [scene.title],
    drawing: scene.drawing || null,
    tone: TONES[(seed + i * stride) % TONES.length],
    flip: Boolean((seed + i) % 2),
  }))
}
