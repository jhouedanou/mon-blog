<template>
    <Transition name="fade">
        <button
            v-if="isVisible"
            class="scroll-to-top"
            @click="scrollToTop"
            :aria-label="$t('scrollToTop')"
        >
            <i class="material-icons">arrow_upward</i>
        </button>
    </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(false)

function onScroll() {
    isVisible.value = window.scrollY > 400
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'auto' })
}

onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
})
</script>

<style lang="scss" scoped>
.scroll-to-top {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 48px;
    height: 48px;
    border-radius: 4px;
    border: 0;
    background: var(--bg-card);
    color: var(--accent);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 90;

    .material-icons {
        font-size: 1.3rem;
    }

    &:hover {
        background: var(--accent-fill);
        color: var(--accent-contrast);
    }
}

.fade-enter-active,
.fade-leave-active {
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translateY(10px);
}
</style>
