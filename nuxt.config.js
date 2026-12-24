// https://nuxt.com/docs/api/configuration/nuxt-config
import { SITE_URL, SITE_NAME } from './utils/site.js'
import { buildRedirectRouteRules } from './redirects.js'
import { readdirSync } from 'node:fs'
import { CHINESE_LOCALES, ENTRY_REFERRER_KEY } from './utils/i18n.js'

// Billets pas encore traduits en chinois, sous la forme de leur URL.
// scripts/check-og-cards.mjs vérifie qu'un billet traduit existe dans les trois
// variantes : comparer avec un seul dossier suffit donc.
const slugsOf = (lang) => readdirSync(new URL(`./content/${lang}`, import.meta.url))
  .filter((name) => name.endsWith('.md'))
  .map((name) => name.replace(/\.md$/, '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, '-'))
const chineseSlugs = new Set(slugsOf('zh-cn'))
const untranslatedSlugs = slugsOf('fr').filter((slug) => !chineseSlugs.has(slug))

export default defineNuxtConfig({
  target: 'static',

  devtools: { enabled: false },
  appConfig: { untranslatedSlugs },
  modules: [
    '@nuxt/content', 
    '@nuxt/image',
    '@nuxtjs/sitemap',
    '@nuxtjs/i18n',
], 
i18n: {
  locales: [
    { code: 'fr', name: 'Français', language: 'fr-FR', file: 'fr-FR.js' },
    { code: 'en', name: 'English', language: 'en-US', file: 'en-US.js' },
    // Mandarin simplifié, mandarin traditionnel, cantonais écrit.
    { code: 'zh-cn', name: '简体中文', language: 'zh-CN', file: 'zh-CN.js' },
    { code: 'zh-tw', name: '繁體中文', language: 'zh-TW', file: 'zh-TW.js' },
    { code: 'zh-hk', name: '粵語', language: 'zh-HK', file: 'zh-HK.js' },
  ],
  defaultLocale: 'fr',
  lazy: true,
  langDir: 'lang/',
  // Le français reste à la racine (/, /fr/<slug>) ; l'anglais vit sous /en.
  // Les articles anglais sont dans content/en et leur _path (/en/<slug>)
  // correspond directement à l'URL, sans passer par localePath.
  strategy: 'prefix_except_default',
  detectBrowserLanguage: false,
}, 
  sitemap: {
    sources: ['/api/_sitemap-urls'],
    // Les articles viennent déjà de /api/_sitemap-urls avec leur lastmod ;
    // la source document-driven les ajouterait une seconde fois sans date.
    excludeAppSources: ['@nuxt/content:document-driven'],
    // /vr et /blogvision : vues alternatives des mêmes articles, en noindex.
    exclude: ['/api/**', '/_content/**', '/manifest.json', '/vr', '/blogvision', '/en/vr', '/en/blogvision',
      ...CHINESE_LOCALES.flatMap((code) => [`/${code}/vr`, `/${code}/blogvision`])],
    xsl: false,
    credits: false,
  },
  site: {
    url: SITE_URL,
    name: SITE_NAME,
  },  
  image: {
    quality: 80,
    format: ['webp', 'jpg']
  },
  ssr: true,
  nitro: {
    preset: 'cloudflare-pages-static',
    prerender: {
      crawlLinks: true,
      failOnError: false,
      routes: [
        '/',
        '/tags',
        '/themes',
        '/themes/tutoriels',
        '/themes/apple',
        '/themes/developpement',
        '/themes/afrique-numerique',
        '/themes/opinions',
        '/a-propos',
        '/cv',
        '/vr',
        '/blogvision',
        '/en/vr',
        '/en/blogvision',
        '/confidentialite',
        '/en',
        // Toutes les pages existent en chinois, y compris celles sans lien interne.
        ...CHINESE_LOCALES.flatMap((code) => ['', '/tags', '/themes', '/themes/tutoriels', '/themes/apple', '/themes/developpement', '/themes/afrique-numerique', '/themes/opinions', '/a-propos', '/cv', '/confidentialite', '/vr', '/blogvision'].map((page) => `/${code}${page}`)),
        '/en/tags',
        '/en/themes',
        '/en/themes/tutoriels',
        '/en/themes/apple',
        '/en/themes/developpement',
        '/en/themes/afrique-numerique',
        '/en/themes/opinions',
        '/sitemap.xml',
        '/feed.xml',
        '/robots.txt',
      ],
    },
  },  
  content: {
    // Mode « document driven » : Nuxt Content sert chaque fichier Markdown
    // à l'URL de son chemin (content/fr/x.md → /fr/x).
    documentDriven: true,
    navigation: {
      fields: ['title', 'description', '_path']
    }
  },
  css: [
    '@/assets/custom.scss',
  ],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      script: [
        {
          src: `https://www.googletagmanager.com/gtag/js?id=G-5DSHDPMFNP`,
          async: true
        },
        {
          children: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            (function(){
              // Page quittée tout de suite pour une autre langue : rien à mesurer.
              if (window.__langRedirect) return;
              var options = {};
              try {
                var referrer = sessionStorage.getItem('${ENTRY_REFERRER_KEY}');
                if (referrer) { options.page_referrer = referrer; sessionStorage.removeItem('${ENTRY_REFERRER_KEY}'); }
              } catch (e) {}
              gtag('config', 'G-5DSHDPMFNP', options);
            })();
          `
        },
        {
          children: `var infolinks_pid = 3444616; var infolinks_wsid = 0;`
        },
        {
          src: '//resources.infolinks.com/js/infolinks_main.js',
          async: true
        }
      ],
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        // Polices du portfolio : Fraunces fin (titres, avec son italique),
        // Figtree (texte, labels, boutons), JetBrains Mono (code des billets).
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400..900;1,400..700&family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300&family=JetBrains+Mono:wght@400&display=swap'
        },
        // Icônes : sous-ensemble de Material Symbols, limité aux glyphes
        // affichés (liste triée par ordre alphabétique, exigé par Google).
        // Ajouter ici le nom de toute nouvelle icône utilisée dans un template.
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0&icon_names=360,alternate_email,arrow_back,arrow_forward,arrow_upward,article,call,close,code,comment,dark_mode,dns,download,edit,forum,groups,home,language,light_mode,location_on,mail,north_east,photo_camera,place,play_arrow,play_circle,print,rss_feed,search,slideshow,smart_display,toc,work,zoom_in&display=block'
        },
        { rel: 'apple-touch-icon', sizes: '57x57', href: '/apple-icon-57x57.png' },
        { rel: 'apple-touch-icon', sizes: '60x60', href: '/apple-icon-60x60.png' },
        { rel: 'apple-touch-icon', sizes: '72x72', href: '/apple-icon-72x72.png' },
        { rel: 'apple-touch-icon', sizes: '76x76', href: '/apple-icon-76x76.png' },
        { rel: 'apple-touch-icon', sizes: '114x114', href: '/apple-icon-114x114.png' },
        { rel: 'apple-touch-icon', sizes: '120x120', href: '/apple-icon-120x120.png' },
        { rel: 'apple-touch-icon', sizes: '144x144', href: '/apple-icon-144x144.png' },
        { rel: 'apple-touch-icon', sizes: '152x152', href: '/apple-icon-152x152.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-icon-180x180.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/android-icon-192x192.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'manifest', href: '/manifest.json' },
        // Le <link rel="alternate" rss> est émis une seule fois, dans app.vue.
      ],
      meta: [
        { name: 'msapplication-TileColor', content: '#111522' },
        { name: 'msapplication-TileImage', content: '/ms-icon-144x144.png' },
        // theme-color (clair et sombre) est posé dans app.vue.
      ]
    }
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules') && !id.includes('nitropack') && !id.includes('sitemap')) {
              return 'vendor';
            }
          }
        }
      }
    }
  },
  routeRules: {
    // Anti-clickjacking : seul houedanou.com peut embarquer houedanou.com.
    // Nitro (preset cloudflare-pages-static) transforme cette règle en `dist/_headers`.
    '/**': {
      headers: {
        'Content-Security-Policy': "frame-ancestors 'self';",
      },
    },
    '/': { prerender: true },
    '/fr/**': { prerender: true },
    // Symétrique de /fr/** : fige les articles anglais même si les liens entre
    // articles changent.
    '/en/**': { prerender: true },
    ...Object.fromEntries(CHINESE_LOCALES.map((code) => [`/${code}/**`, { prerender: true }])),
    '/tags/**': { prerender: true },
    '/themes/**': { prerender: true },
    '/a-propos': { prerender: true },
    '/cv': { prerender: true },
    '/confidentialite': { prerender: true },
    '/api/_content/**': { robots: false },
    // Asset statique de public/ : le crawler de prerender le prenait pour une route.
    '/manifest.json': { prerender: false },
    // En dernier : garantit qu'aucune règle de prerender n'écrase une redirection.
    ...buildRedirectRouteRules(301),
  },
  hooks: {
    // « Voir en animé » : sans ça, Nuxt précharge le lecteur et tous les dessins
    // sur chaque billet, alors qu'ils ne servent qu'au clic.
    'build:manifest'(manifest) {
      const animatics = /components\/(AnimaticPlayer|animatics\/)/
      for (const chunk of Object.values(manifest)) {
        chunk.dynamicImports = chunk.dynamicImports?.filter((id) => !animatics.test(id))
      }
    },
  },
  compatibilityDate: '2024-10-10'
})
