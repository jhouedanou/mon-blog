// Défilement lissé (Lenis) : la molette fait glisser la page, qui ralentit
// doucement, au lieu d'avancer par crans. Le défilement reste celui du
// navigateur (barre, clavier, ancres, position: sticky), Lenis ne fait que
// l'animer. Au doigt, sur téléphone, rien ne change.
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export default defineNuxtPlugin(() => {
  // Rien pour les lecteurs qui ont demandé moins d'animations à leur système.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const lenis = new Lenis({
    autoRaf: true,
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  })

  // Blogvision et VR pilotent déjà la molette : Lenis s'arrête sur ces pages.
  const router = useRouter()
  const sync = (route) => (route.meta.immersive ? lenis.stop() : lenis.start())
  router.afterEach((to) => {
    sync(to)
    // Nouvelle page : repartir du haut sans glissé résiduel.
    if (!to.hash) lenis.scrollTo(0, { immediate: true, force: true })
  })
  sync(router.currentRoute.value)

  return { provide: { lenis } }
})
