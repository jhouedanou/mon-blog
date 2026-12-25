// Billets dessinés entièrement à la main. Les autres passent par AutoAnimatic,
// avec les dessins choisis pour chacun dans plans.js.
const SCENES = {
  '20261222-akai-mpk-mini-reglages-velocite': () => import('~/components/animatics/MpkMini.vue'),
  '20261224-personnalite-tech-2026-jensen-huang': () => import('~/components/animatics/JensenHuang.vue'),
  '20261224-xkcd-internet-friends-peanut-butter-jelly-time': () => import('~/components/animatics/InternetFriends.vue'),
}

// Billets qui portent leurs scènes dans leur texte : la rétrospective (WrappedScene)
// et ceux qui suivent le modèle (blocs `::scene`, skill scenes-billet).
const ANIMATED_IN_TEXT = [
  '20261222-retrospective-2026-wrapped-vue-mastery-en-panne',
  '20261224-mariage-ia-openai-pas-mignon',
]

export const isAnimatedInText = (path) => ANIMATED_IN_TEXT.includes(path.replace(/\/+$/, '').split('/').pop())

export const loadAnimatic = (slug) => (SCENES[slug] || (() => import('~/components/animatics/AutoAnimatic.vue')))()
