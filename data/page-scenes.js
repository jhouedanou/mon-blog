// Les scènes des pages fixes (components/PageScenes.vue), avec les mêmes règles que
// les blocs `::scene` des billets (skill scenes-billet) : phrases courtes, dessins de
// la bibliothèque, et rien qui ne soit pas dans la page.
// scripts/check-scenes.mjs vérifie leur forme.
import { THEME_DEFINITIONS, localizeTheme } from './editorial.js'

export const ABOUT_SCENES = [
  {
    draw: ['pin', 'Abidjan'],
    steps: ['Jean-Luc Houédanou.', 'Développeur web freelance à Abidjan.', 'Et administrateur systèmes.'],
  },
  {
    title: 'Qui suis-je ?',
    draw: ['number', 15, 'ans et plus'],
    steps: [
      'Un Master en gestion du commerce électronique.',
      "Un certificat en gestion de l'information et des systèmes.",
      "Les deux à l'Université de Sherbrooke, au Canada.",
      "Plus de 15 ans d'expérience dans le web.",
      'Et un blog sur la tech et le numérique en Afrique.',
    ],
  },
  {
    title: 'Compétences',
    draw: ['checklist', 'Développement web', 'Serveurs Linux', 'Blogging tech', 'Photo 360°'],
    steps: [
      'Développement web, avec Vue.js, Nuxt et Node.js.',
      'Administration de serveurs Linux et de VPS.',
      "Des articles sur l'innovation numérique.",
      'Des photos à 360° et des visites virtuelles.',
    ],
  },
  {
    title: 'Me retrouver',
    draw: ['phone', 'GitHub', 'LinkedIn', 'YouTube'],
    link: ['Voir le portfolio', 'https://portfolio.houedanou.com/'],
    steps: ['Je suis sur GitHub.', 'Sur LinkedIn.', 'Et sur YouTube.'],
  },
]

export const PRIVACY_SCENES = [
  {
    draw: ['search', 'vos données'],
    steps: ['Vous lisez ce blog.', 'Voici quelles données peuvent être collectées.'],
  },
  {
    title: 'Données collectées',
    draw: ['browser', 'houedanou.com'],
    steps: [
      "Pas de compte, pas de formulaire d'inscription.",
      'Votre navigateur peut transmettre des données techniques.',
      "Adresse IP, type d'appareil, pages consultées.",
      'Elles servent à mesurer la fréquentation et à sécuriser le site.',
    ],
  },
  {
    title: 'Services tiers',
    draw: ['checklist', 'Google Analytics', 'Infolinks', 'ShareThis', 'Disqus'],
    steps: [
      "Google Analytics 4 mesure l'audience.",
      'Infolinks peut afficher de la publicité.',
      'ShareThis fournit les boutons de partage.',
      'Disqus se charge seulement si vous affichez les commentaires.',
    ],
  },
  {
    title: 'Cookies et stockage local',
    draw: ['folder', 'Réglages'],
    steps: [
      'Votre thème, votre langue et votre affichage sont mémorisés.',
      'Ces réglages sont gardés sur votre appareil.',
      'Les services tiers peuvent utiliser leurs propres cookies.',
      'Vous pouvez les limiter dans votre navigateur.',
    ],
  },
  {
    title: 'Vos droits',
    draw: ['mail', 'Demande'],
    link: ['Écrire un mail', 'mailto:jeanluc@houedanou.com'],
    steps: [
      "Selon votre pays, vous pouvez demander l'accès à vos données.",
      "Les faire corriger, supprimer, ou en limiter l'utilisation.",
      "Il faut écrire un mail et préciser l'objet de la demande.",
    ],
  },
]

export const CV_SCENES = {
  fr: [
    {
      draw: ['laptop', 'VueJS', 'Full-stack'],
      steps: ['Jean-Luc Houédanou, développeur web.', 'Plus de 12 ans en développement full-stack.', 'Du design UI/UX et de la gestion de projets aussi.'],
    },
    {
      title: 'Expérience professionnelle',
      draw: ['flow', 'CERAP', 'WeDev Group', 'Big Five'],
      steps: [
        'Webmaster au CERAP, de 2013 à 2016.',
        'Head of Design chez WeDev Group, de 2017 à 2019.',
        'Directeur solutions digitales chez Big Five depuis 2019.',
        'Plus de 17 projets web majeurs, dont Vodacom et CIPREL.',
      ],
    },
    {
      title: 'Parcours académique',
      draw: ['book', 'Sherbrooke'],
      steps: [
        "Un baccalauréat en administration des affaires, en Côte d'Ivoire.",
        'Un Master en gestion du commerce électronique, au Canada.',
        "Et un certificat en gestion de l'information et des systèmes.",
      ],
    },
    {
      title: 'Compétences',
      draw: ['layers', 'Frontend', 'Backend', 'Design', 'DevOps', 'Projets'],
      steps: [
        'Frontend : VueJS, Angular et NuxtJS.',
        'Backend : PHP, Laravel et MySQL.',
        'Design : Figma, Adobe XD et UI/UX.',
        'DevOps : GitLab CI/CD et Docker.',
        'Gestion de projet : SCRUM, Kanban et Jira.',
      ],
    },
    {
      title: 'Projets clés',
      draw: ['tiles', 'SoboaFoot', 'Dinor App', 'Vodacom', 'CIPREL'],
      steps: [
        'SoboaFoot, les pronostics de la CAN 2025.',
        'Dinor App, des recettes et des astuces culinaires.',
        "Vodacom, une landing page pour l'Afrique du Sud.",
        'CIPREL, un site responsive optimisé.',
      ],
    },
    {
      title: 'Contact',
      draw: ['mail', 'Bonjour'],
      link: ['Écrire un mail', 'mailto:jeanluc@houedanou.com'],
      steps: ["Basé à Abidjan, Côte d'Ivoire.", 'Français langue maternelle, anglais courant.', 'Contact par mail ou par téléphone.'],
    },
  ],
  en: [
    {
      draw: ['laptop', 'VueJS', 'Full-stack'],
      steps: ['Jean-Luc Houédanou, web developer.', '12+ years in full-stack development.', 'UI/UX design and project management too.'],
    },
    {
      title: 'Professional experience',
      draw: ['flow', 'CERAP', 'WeDev Group', 'Big Five'],
      steps: [
        'Webmaster at CERAP, from 2013 to 2016.',
        'Head of Design at WeDev Group, from 2017 to 2019.',
        'Digital Solutions Director at Big Five since 2019.',
        '17+ major web projects, including Vodacom and CIPREL.',
      ],
    },
    {
      title: 'Education',
      draw: ['book', 'Sherbrooke'],
      steps: [
        "A bachelor's in business administration, in Côte d'Ivoire.",
        "A master's in e-commerce management, in Canada.",
        'And a certificate in information and systems management.',
      ],
    },
    {
      title: 'Skills',
      draw: ['layers', 'Frontend', 'Backend', 'Design', 'DevOps', 'Projects'],
      steps: [
        'Frontend: VueJS, Angular and NuxtJS.',
        'Backend: PHP, Laravel and MySQL.',
        'Design: Figma, Adobe XD and UI/UX.',
        'DevOps: GitLab CI/CD and Docker.',
        'Project management: SCRUM, Kanban and Jira.',
      ],
    },
    {
      title: 'Key projects',
      draw: ['tiles', 'SoboaFoot', 'Dinor App', 'Vodacom', 'CIPREL'],
      steps: [
        'SoboaFoot, a prediction platform for CAN 2025.',
        'Dinor App, recipes and cooking tips.',
        'Vodacom, a landing page for South Africa.',
        'CIPREL, an optimised responsive website.',
      ],
    },
    {
      title: 'Contact',
      draw: ['mail', 'Hello'],
      link: ['Send an email', 'mailto:jeanluc@houedanou.com'],
      steps: ["Based in Abidjan, Côte d'Ivoire.", 'Native French, fluent English.', 'Contact by email or by phone.'],
    },
  ],
}

// Le titre et le lien de chaque scène viennent du thème (data/editorial.js).
const THEMES = {
  fr: {
    intro: ['Les articles du blog, rangés par sujet.', 'Il y a cinq thématiques à explorer.'],
    link: 'Lire les articles',
    tutoriels: { draw: ['checklist', 'Installer', 'Migrer', 'Configurer', 'Dépanner'], steps: ['Des guides pour installer, migrer et configurer.', 'Et pour dépanner vos outils de tous les jours.'] },
    apple: { draw: ['sides', 'iPhone', 'Mac'], steps: ["L'iPhone, le Mac et l'iPad.", "Des analyses, des guides et des retours d'expérience."] },
    developpement: { draw: ['terminal', 'git push', 'yarn build'], steps: ['Développer, déployer et maintenir des projets web.', "Des méthodes, des outils et des retours d'expérience."] },
    'afrique-numerique': { draw: ['pin', 'Abidjan'], steps: ["Les usages numériques en Afrique de l'Ouest.", 'Les services et les infrastructures aussi.'] },
    opinions: { draw: ['megaphone', 'Opinions'], steps: ['Des chroniques personnelles sur la technologie.', 'Elles parlent aussi du travail et des réseaux sociaux.'] },
  },
  en: {
    intro: ['The blog posts, sorted by subject.', 'There are five themes to explore.'],
    link: 'Read the posts',
    tutoriels: { draw: ['checklist', 'Install', 'Migrate', 'Configure', 'Troubleshoot'], steps: ['Guides to install, migrate and configure.', 'And to troubleshoot the tools you use every day.'] },
    apple: { draw: ['sides', 'iPhone', 'Mac'], steps: ['The iPhone, the Mac and the iPad.', 'Analysis, guides and first-hand experience.'] },
    developpement: { draw: ['terminal', 'git push', 'yarn build'], steps: ['Building, deploying and maintaining web projects.', 'Methods, tools and lessons learned.'] },
    'afrique-numerique': { draw: ['pin', 'Abidjan'], steps: ['Digital habits in West Africa.', 'Services and infrastructure too.'] },
    opinions: { draw: ['megaphone', 'Opinions'], steps: ['Personal columns on technology.', 'They also cover work and social networks.'] },
  },
}

export function themeScenes(lang, localePath = (path) => path) {
  const t = THEMES[lang]
  const themes = THEME_DEFINITIONS.map((theme) => localizeTheme(theme, lang))
  return [
    { draw: ['feed', ...themes.map((theme) => theme.label)], steps: t.intro },
    ...themes.map((theme) => ({ title: theme.label, ...t[theme.slug], link: [t.link, localePath(`/themes/${theme.slug}`)] })),
  ]
}

/** Les étiquettes les plus utilisées : { tag, slug, count, last } où `last` est le dernier billet. */
export function tagScenes(lang, total, top, localePath = (path) => path) {
  const fr = lang === 'fr'
  return [
    {
      draw: ['number', total, fr ? 'sujets' : 'subjects'],
      steps: fr
        ? ['Les étiquettes regroupent les articles par sujet.', `Il y en a ${total} sur le blog.`, 'Voici les plus utilisées.']
        : ['Tags group the posts by subject.', `There are ${total} of them on the blog.`, 'Here are the most used ones.'],
    },
    ...top.map(({ tag, slug, count, last }) => ({
      title: `#${tag.toLowerCase()}`,
      draw: last.image ? ['photo', last.image] : ['number', count, 'articles'],
      steps: [fr ? `${count} articles sur ce sujet.` : `${count} posts on this subject.`, last.title],
      link: [THEMES[lang].link, localePath(`/tags/${slug}`)],
    })),
  ]
}
