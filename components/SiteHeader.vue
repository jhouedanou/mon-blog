<template>
  <header class="site-header" @keydown.esc="closeMenu">
    <!-- Barre du haut, comme sur le portfolio : heure d'Abidjan, disponibilité, langue. -->
    <div class="site-header__top">
      <div class="site-header__top-inner">
        <p class="site-header__status">
          <span :title="$t('abidjanTime')">Abidjan <strong v-if="clock">{{ clock }}</strong> GMT</span>
          <span class="label site-header__available">{{ $t('available') }}<span class="site-header__available-long">{{ $t('availableLong') }}</span></span>
        </p>
        <LanguageSwitcher />
      </div>
    </div>

    <div class="site-header__inner">
      <NuxtLink :to="localePath('/')" class="site-header__brand" :aria-label="`${$t('home')} - ${$t('blogName')}`">
        <img class="site-header__mark" src="/favicon-96x96.png" :alt="imgText($t('logoAlt'))" :title="imgText($t('logoAlt'))" width="28" height="28" />
        <span class="site-header__name">Jean-Luc Houédanou<span class="visually-hidden">, {{ $t('jobTitle') }}</span></span>
      </NuxtLink>

      <nav id="nav-menu" class="site-header__nav" :class="{ 'is-open': mobileMenuOpen }" :aria-label="$t('mainNav')">
        <NuxtLink :to="localePath('/')" class="site-header__nav-link" :class="{ 'is-current': isHome }" @click="closeMenu">{{ $t('home') }}</NuxtLink>
        <NuxtLink :to="localePath('/tags')" class="site-header__nav-link" @click="closeMenu">{{ $t('tags') }}</NuxtLink>
        <NuxtLink :to="localePath('/themes')" class="site-header__nav-link" @click="closeMenu">{{ $t('themes') }}</NuxtLink>
        <NuxtLink :to="servicePath('/a-propos', locale)" class="site-header__nav-link" @click="closeMenu">{{ $t('about') }}</NuxtLink>
        <!-- Liens présents seulement dans le menu mobile : sur ordinateur,
             ils vivent dans les actions de l'en-tête et le pied de page. -->
        <a href="/feed.xml" class="site-header__nav-link site-header__nav-link--mobile" @click="closeMenu">{{ $t('rssFeed') }}</a>
        <NuxtLink :to="localePath('/vr')" class="site-header__nav-link site-header__nav-link--mobile" @click="closeMenu">{{ $t('vrMode') }}</NuxtLink>
        <ViewModeToggle v-if="hasModes" class="site-header__nav-link site-header__nav-link--mobile" @click="closeMenu" />
        <a :href="CV_URL" class="site-header__nav-link site-header__nav-link--mobile site-header__nav-link--external" target="_blank" rel="noopener" :aria-label="$t('cvLabel')" @click="closeMenu">{{ $t('cv') }}</a>
      </nav>

      <div class="site-header__actions">
        <NuxtLink :to="localePath('/vr')" class="site-header__mode" :aria-label="$t('vrModeLabel')">{{ $t('vrMode') }}</NuxtLink>
        <ViewModeToggle v-if="hasModes" class="site-header__mode" />
        <button
          type="button"
          class="site-header__icon-btn"
          @click="toggleDarkMode"
          :aria-label="isDark ? $t('lightMode') : $t('darkMode')"
          :title="isDark ? $t('lightMode') : $t('darkMode')"
        >
          <i class="material-icons" aria-hidden="true">{{ isDark ? 'light_mode' : 'dark_mode' }}</i>
        </button>
        <a
          :href="CV_URL"
          class="btn btn--secondary site-header__cta"
          target="_blank"
          rel="noopener"
          :aria-label="$t('cvLabel')"
        >{{ $t('cv') }} <i class="material-icons" aria-hidden="true">north_east</i></a>
        <button
          type="button"
          class="site-header__burger"
          :class="{ 'is-active': mobileMenuOpen }"
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-expanded="mobileMenuOpen ? 'true' : 'false'"
          :aria-label="$t('menuLabel')"
          aria-controls="nav-menu"
        >
          <span aria-hidden="true"></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useImageText } from '~/composables/useImageText.js'

const imgText = useImageText()
// En-tête partagé par app.vue et error.vue : la page d'erreur remplace
// app.vue entièrement et perdait sinon toute navigation.
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useLocalePath } from '#i18n'
import { servicePath } from '~/utils/i18n.js'
import LanguageSwitcher from '~/components/LanguageSwitcher.vue'
import ViewModeToggle from '~/components/ViewModeToggle.vue'
import { CV_URL } from '~/utils/site.js'
import { THEME_OVERRIDE_KEY } from '~/utils/theme.js'

const localePath = useLocalePath()
const { locale } = useI18n()
const route = useRoute()
const isHome = computed(() => /^\/((en|zh-cn|zh-tw|zh-hk)\/?)?$/.test(route.path))
// Le mode animé ou classique concerne l'accueil et les billets qui portent leurs
// scènes dans leur texte (pages/[...slug].vue le signale).
// L'en-tête est rendu avant la page : sur un billet, le bouton n'arrive qu'après le montage.
const articleScenes = useState('article-scenes', () => false)
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const hasModes = computed(() => isHome.value || (mounted.value && articleScenes.value && /\/\d{8}-[^/]+\/?$/.test(route.path)))


const isDark = ref(true)
const mobileMenuOpen = ref(false)

function closeMenu() {
  mobileMenuOpen.value = false
}

// Le menu mobile se referme à chaque changement de page.
watch(() => route.path, closeMenu)

function applyTheme(dark) {
  isDark.value = dark
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
}

function currentThemeIsDark() {
  try {
    return sessionStorage.getItem(THEME_OVERRIDE_KEY) !== 'light'
  } catch {
    return true
  }
}

function toggleDarkMode() {
  const next = !isDark.value
  applyTheme(next)
  try {
    // Revenir au sombre, c'est revenir au défaut : on efface le choix.
    if (next) sessionStorage.removeItem(THEME_OVERRIDE_KEY)
    else sessionStorage.setItem(THEME_OVERRIDE_KEY, 'light')
  } catch {}
}

// Heure d'Abidjan (GMT), calculée seulement dans le navigateur : la page
// prérendue n'affiche pas d'heure figée au moment du build.
const clock = ref('')
let clockTimer = null
const clockFormat = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Abidjan' })
function tick() {
  clock.value = clockFormat.format(new Date())
}

onMounted(() => {
  try { localStorage.removeItem('theme') } catch {}
  applyTheme(currentThemeIsDark())
  tick()
  clockTimer = setInterval(tick, 30000)
})

onUnmounted(() => clearInterval(clockTimer))
</script>

<style lang="scss">
/* En-tête : celui du portfolio. Barre du haut fine, puis le nom, les liens
   au centre et un seul bouton en pilule. L'en-tête défile avec la page. */
.site-header {
  position: relative;
  z-index: 100;
  background: var(--bg-primary);
}

.site-header__top {
  border-bottom: 1px solid var(--border-color);
  font-size: 0.875rem;
  color: var(--text-muted);
}

.site-header__top-inner {
  max-width: var(--wrap);
  margin: 0 auto;
  padding: 0 var(--gutter);
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.site-header__status {
  display: flex;
  align-items: center;
  gap: 1.75rem;
  margin: 0;

  strong {
    color: var(--text-primary);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
}

.site-header__inner {
  max-width: var(--wrap);
  margin: 0 auto;
  padding: 0 var(--gutter);
  height: 88px;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.site-header__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  min-height: 44px;
  text-decoration: none;
  color: var(--text-primary);
  flex-shrink: 0;
  min-width: 0;
}

.site-header__mark {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: block;
}

.site-header__name {
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
}

.site-header__nav {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin: 0 auto;
}

.site-header__nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 0.25rem;
  font-family: var(--font-sans);
  font-size: 0.94rem;
  font-weight: 400;
  color: var(--text-primary);
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover,
  &.router-link-active,
  &.is-current {
    color: var(--accent);
  }

  &--mobile {
    display: none;
  }
}

.site-header__actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.site-header__mode {
  padding: 0;
  border: 0;
  background: none;
  font-family: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 0.94rem;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: var(--accent);
  }
}

.site-header__icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border-color);
  background: transparent;
  color: var(--text-primary);
  border-radius: 50%;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;

  .material-icons {
    font-size: 1.2rem;
  }

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
}

.site-header__cta .material-icons {
  font-size: 1.05rem;
}

/* Menu mobile */
.site-header__burger {
  display: none;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  background: transparent;
  color: var(--text-primary);
  cursor: pointer;

  span,
  span::before,
  span::after {
    display: block;
    width: 16px;
    height: 1.5px;
    border-radius: 2px;
    background: currentColor;
    transition: transform 0.2s ease, background-color 0.2s ease;
  }

  span {
    position: relative;
  }

  span::before,
  span::after {
    content: '';
    position: absolute;
    left: 0;
  }

  span::before { top: -5px; }
  span::after { top: 5px; }

  &.is-active span { background: transparent; }
  &.is-active span::before { transform: translateY(5px) rotate(45deg); }
  &.is-active span::after { transform: translateY(-5px) rotate(-45deg); }
}

@media screen and (max-width: 1160px) {
  .site-header__cta,
  .site-header__mode {
    display: none;
  }

  .site-header__inner {
    height: 72px;
    gap: 0.75rem;
  }

  .site-header__burger {
    display: grid;
  }

  .site-header__actions {
    margin-left: auto;
    gap: 0.5rem;
  }

  .site-header__nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    max-height: calc(100dvh - 116px);
    overflow-y: auto;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    margin: 0;
    padding: 0.5rem var(--gutter) 1.5rem;
    background: var(--bg-primary);
    border-bottom: 1px solid var(--border-color);

    &.is-open {
      display: flex;
    }
  }

  .site-header__nav-link,
  .site-header__nav-link--mobile {
    display: flex;
    justify-content: space-between;
    min-height: 56px;
    padding: 0;
    font-family: var(--font-display);
    font-size: 1.6rem;
    font-weight: 300;

    &::after {
      content: '→';
      font-family: var(--font-sans);
      font-size: 1rem;
      color: var(--accent);
    }
  }

  .site-header__nav-link--external::after {
    content: '↗';
  }
}

/* Le .label espace ses enfants de 0.6rem : la suite du texte s'accole
   au mot « Disponible », l'espace vient de la traduction. */
.site-header__available-long {
  margin-left: -0.6rem;
  white-space: pre;
}

@media screen and (max-width: 640px) {
  .site-header__available-long {
    display: none;
  }

  .site-header__status {
    gap: 1rem;
    white-space: nowrap;
  }

  /* Avec les versions chinoises, cinq langues : le statut n'a plus la place. */
  .site-header__top-inner:has(.language-switcher__link:nth-child(3)) .site-header__available {
    display: none;
  }
}
</style>
