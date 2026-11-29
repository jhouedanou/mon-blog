<template>
  <!-- Petite feuille en bas de page qui signale le mode Blogvision. Non
       modale : elle ne bloque ni la lecture ni le défilement, et ne revient
       plus une fois fermée ou suivie. -->
  <Transition name="bv-sheet">
    <aside v-if="open" class="bv-sheet" :aria-label="$t('blogvisionSheetLabel')">
      <div class="bv-sheet__copy">
        <p class="bv-sheet__label">{{ $t('blogvisionSheetLabel') }}</p>
        <p class="bv-sheet__text">{{ $t('blogvisionSheetText') }}</p>
      </div>
      <NuxtLink :to="localePath('/blogvision')" class="btn bv-sheet__cta" @click="dismiss">
        {{ $t('blogvisionSheetCta') }} <i class="material-icons" aria-hidden="true">arrow_forward</i>
      </NuxtLink>
      <button type="button" class="bv-sheet__close" :aria-label="$t('close')" :title="$t('close')" @click="dismiss">
        <i class="material-icons" aria-hidden="true">close</i>
      </button>
    </aside>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useLocalePath } from '#i18n'

const STORAGE_KEY = 'blogvision-sheet-dismissed'
const DELAY_MS = 8000

const localePath = useLocalePath()
const open = ref(false)
let timer = null

function alreadyDismissed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    // Stockage indisponible (navigation privée, cookies bloqués) : on ne
    // montre rien plutôt que de réafficher la feuille à chaque page.
    return true
  }
}

function show() {
  cleanup()
  open.value = true
}

function dismiss() {
  open.value = false
  cleanup()
  try { localStorage.setItem(STORAGE_KEY, '1') } catch {}
}

function onKey(event) {
  if (event.key === 'Escape' && open.value) dismiss()
}

function cleanup() {
  if (timer) clearTimeout(timer)
  timer = null
  window.removeEventListener('scroll', show)
}

onMounted(() => {
  if (alreadyDismissed()) return
  // Après 8 secondes, ou au premier défilement si le lecteur s'y met avant.
  timer = setTimeout(show, DELAY_MS)
  window.addEventListener('scroll', show, { once: true, passive: true })
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  cleanup()
  window.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
.bv-sheet {
  position: fixed;
  left: 2rem;
  bottom: 2rem;
  z-index: 90;
  display: flex;
  align-items: center;
  gap: 1rem;
  max-width: 26rem;
  padding: 0.85rem 2.6rem 0.85rem 1rem;
  background: var(--bg-elevated);
  border: 1px solid var(--accent-2-line);
  border-radius: var(--radius);
  box-shadow: var(--card-shadow);
  font-family: var(--font-body);
}

.bv-sheet__copy {
  min-width: 0;
}

.bv-sheet__label {
  margin: 0 0 0.2rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent-2-text);
}

.bv-sheet__text {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.45;
  color: var(--text-secondary);
}

.bv-sheet__cta {
  flex-shrink: 0;
  border-color: var(--accent-2-line);
  color: var(--accent-2-text);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.bv-sheet__cta:hover {
  background: var(--accent-2);
  border-color: var(--accent-2);
  color: var(--bg-primary);
}

.bv-sheet__cta .material-icons {
  font-size: 1rem;
}

.bv-sheet__close {
  position: absolute;
  top: 0.35rem;
  right: 0.35rem;
  display: grid;
  place-items: center;
  width: 1.8rem;
  height: 1.8rem;
  padding: 0;
  background: none;
  border: 0;
  border-radius: var(--radius);
  color: var(--text-muted);
  cursor: pointer;
}

.bv-sheet__close:hover,
.bv-sheet__close:focus-visible {
  color: var(--text-primary);
  background: var(--accent-2-soft);
}

.bv-sheet__close .material-icons {
  font-size: 1.1rem;
}

/* Mobile : toute la largeur, sauf la place du bouton « haut de page »
   (48 px à 2 rem du bord droit). */
@media (max-width: 640px) {
  .bv-sheet {
    left: 0.75rem;
    right: calc(2rem + 48px + 0.5rem);
    bottom: 0.75rem;
    max-width: none;
    flex-wrap: wrap;
    gap: 0.6rem;
  }
}

.bv-sheet-enter-active,
.bv-sheet-leave-active {
  transition: transform 0.35s ease, opacity 0.35s ease;
}

.bv-sheet-enter-from,
.bv-sheet-leave-to {
  transform: translateY(1.5rem);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .bv-sheet-enter-active,
  .bv-sheet-leave-active {
    transition: none;
  }
}
</style>
