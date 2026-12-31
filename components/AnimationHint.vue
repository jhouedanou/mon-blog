<template>
  <!-- Propose l'animation à qui lit le texte, sans bloquer la page. Un lecteur qui
       refuse, ou qui continue sa lecture, ne revoit plus le bandeau. -->
  <Transition name="hint">
    <aside v-if="shown" class="animation-hint" :aria-label="$t('animationHint')">
      <p class="animation-hint__text">{{ $t('animationHint') }}</p>
      <div class="animation-hint__actions">
        <button type="button" class="animation-hint__btn animation-hint__btn--go" @click="accept">{{ $t('animaticOpen') }}</button>
        <button type="button" class="animation-hint__btn" @click="refuse">{{ $t('animationHintNo') }}</button>
      </div>
    </aside>
  </Transition>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useReadingView } from '~/composables/useReadingView.js'

const HINT_KEY = 'animation-hint'

const { view, choose } = useReadingView()
const shown = ref(false)
let timer = 0
let from = 0

function wanted() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { return localStorage.getItem(HINT_KEY) !== 'non' } catch { return true }
}

function forget() {
  shown.value = false
  try { localStorage.setItem(HINT_KEY, 'non') } catch {}
}

/** Le bandeau part avec le bouton cliqué : le focus revient au billet. */
const toArticle = () => document.querySelector('.article-container')?.focus({ preventScroll: true })

function refuse() {
  forget()
  toArticle()
}

async function accept() {
  // Avant le premier intertitre, on ouvre la première scène ; après, la partie en cours.
  const first = document.querySelector('.scene-slot')?.nextElementSibling
  const before = !first || first.getBoundingClientRect().top > window.innerHeight / 2
  await choose('animation', before ? 0 : undefined)
  toArticle()
}

/** Un écran plus bas, le lecteur a choisi le texte. */
function onScroll() {
  if (shown.value && Math.abs(window.scrollY - from) > window.innerHeight) forget()
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  // `view` est connu un peu après le montage (plugins/view-mode.client.js).
  watch(view, (value) => {
    clearTimeout(timer)
    shown.value = false
    if (value !== 'texte' || !wanted()) return
    timer = setTimeout(() => {
      from = window.scrollY
      shown.value = true
    }, 1200)
  }, { immediate: true })
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  window.removeEventListener('scroll', onScroll)
})
</script>

<style lang="scss" scoped>
.animation-hint {
  position: fixed;
  inset: auto 0 1.5rem;
  z-index: 95; /* au-dessus des boutons flottants, sous la barre de lecture */
  width: max-content;
  max-width: calc(100vw - 2rem);
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 0.9rem 0.9rem 0.9rem 1.5rem;
  border-radius: var(--radius-lg);
  background: #192236;
  color: #f3eee5;
  font-family: var(--font-sans);
}

.animation-hint__text {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
}

.animation-hint__actions { display: flex; gap: 0.5rem; }

.animation-hint__btn {
  min-height: 48px;
  padding: 0 1.2rem;
  border: 0;
  border-radius: 999px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 1rem;
  white-space: nowrap;
  cursor: pointer;

  &:hover { color: #e0a083; }
  &:focus-visible { outline: 3px solid #e0a083; outline-offset: 2px; }
}

.animation-hint .animation-hint__btn--go {
  background: #e0a083;
  color: #1b1420;
  font-weight: 700;
}

/* Téléphone : une feuille collée au bas de l'écran. */
@media (max-width: 700px) {
  .animation-hint {
    inset: auto 0 0;
    width: auto;
    max-width: none;
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
    padding: 1.25rem 1rem calc(1rem + env(safe-area-inset-bottom));
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  }

  .animation-hint__btn { flex: 1; padding: 0 0.6rem; }
}

.hint-enter-active { transition: opacity 0.35s, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
.hint-leave-active { transition: opacity 0.15s; }
.hint-enter-from { opacity: 0; transform: translateY(100%); }
.hint-leave-to { opacity: 0; }

@media print { .animation-hint { display: none; } }
</style>

<style lang="scss">
/* Les boutons flottants (sommaire, retour en haut) dépasseraient derrière le bandeau. */
body:has(.animation-hint) :is(.toc__mobile-toggle, .scroll-to-top) { visibility: hidden; }
</style>
