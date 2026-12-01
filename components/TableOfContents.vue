<template>
    <aside v-if="links && links.length >= 2" class="toc">
        <button class="toc__mobile-toggle" @click="isOpen = !isOpen" :aria-expanded="isOpen" :aria-label="$t('tableOfContents')">
            <i class="material-icons">toc</i>
        </button>
        <nav class="toc__nav" :class="{ 'toc__nav--open': isOpen }" :aria-label="$t('tableOfContents')">
            <p class="toc__heading">{{ $t('tableOfContents') }}</p>
            <ul class="toc__list">
                <li
                    v-for="link in links"
                    :key="link.id"
                    class="toc__item"
                    :class="{
                        'toc__item--active': activeId === link.id,
                        [`toc__item--depth-${link.depth}`]: true
                    }"
                >
                    <a
                        :href="`#${link.id}`"
                        class="toc__link"
                        @click.prevent="scrollToSection(link.id)"
                    >
                        {{ link.text }}
                    </a>
                </li>
            </ul>
        </nav>
    </aside>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
    links: {
        type: Array,
        default: () => []
    }
})

const activeId = ref('')
const isOpen = ref(false)
let observer = null

function scrollToSection(id) {
    const el = document.getElementById(id)
    if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' })
        isOpen.value = false
    }
}

onMounted(() => {
    if (!props.links || props.links.length < 2) return

    const ids = props.links.map(l => l.id)
    observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    activeId.value = entry.target.id
                    break
                }
            }
        },
        { rootMargin: '-80px 0px -60% 0px', threshold: 0 }
    )

    ids.forEach(id => {
        const el = document.getElementById(id)
        if (el) observer.observe(el)
    })
})

onUnmounted(() => {
    observer?.disconnect()
})
</script>

<style lang="scss" scoped>
/* Colonne gauche : la TOC suit le défilement (sticky sous le header).
   Sous 1150px, plus la place : bascule en bouton + panneau flottant. */
.toc {
    position: sticky;
    top: calc(var(--header-h) + 2rem);
    align-self: start;
    max-height: calc(100dvh - 130px);
}

.toc__mobile-toggle {
    display: none;
    position: fixed;
    bottom: 5rem;
    right: 2rem;
    width: 48px;
    height: 48px;
    border-radius: var(--radius);
    border: 1px solid var(--border-strong);
    background: var(--bg-card);
    color: var(--text-primary);
    cursor: pointer;
    align-items: center;
    justify-content: center;
    z-index: 89;

    &:hover {
        border-color: var(--accent-2-line);
        color: var(--accent-2-text);
    }

    .material-icons {
        font-size: 1.4rem;
    }
}

.toc__nav {
    position: static;
    max-height: calc(100dvh - 104px);
    overflow-y: auto;
    padding: 1.1rem 0 0.9rem;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: var(--radius);
    scrollbar-width: thin;
    scrollbar-color: var(--border-strong) transparent;
}

.toc__heading {
    font-family: var(--font-body);
    font-size: var(--fs-1);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--accent-2-text);
    margin: 0 0 0.6rem 0;
    padding-left: 1rem;
}

.toc__list {
    list-style: none;
    margin: 0;
    padding: 0;
}

.toc__item {
    margin: 0;

    &--depth-3 {
        .toc__link {
            padding-left: 2rem;
            font-size: var(--fs-1);
        }
    }

    /* Section lue : en cuivre et en gras, sans pastille. */
    &--active > .toc__link {
        color: var(--accent);
        font-weight: 700;
    }
}

.toc__link {
    display: block;
    padding: 0.45rem 1rem;
    font-family: var(--font-sans);
    font-size: var(--fs-1);
    font-weight: 400;
    color: var(--text-muted);
    text-decoration: none;
    line-height: 1.45;
    text-wrap: pretty;

    &:hover {
        color: var(--text-primary);
    }
}

@media screen and (max-width: 1150px) {
    .toc {
        position: relative;
        top: auto;
        max-height: none;
    }

    .toc__mobile-toggle {
        display: flex;
    }

    .toc__nav {
        display: none;
        position: fixed;
        bottom: 6.5rem;
        right: 2rem;
        width: 280px;
        max-height: 50vh;
        background: var(--bg-card);
        border: 1px solid var(--border-strong);
        border-radius: var(--radius);
        padding: 1rem 0;
        z-index: 88;

        &--open {
            display: block;
        }
    }
}
</style>
