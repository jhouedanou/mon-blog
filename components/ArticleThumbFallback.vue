<template>
  <!-- Vignette de repli : la surface unie et le logo du blog, sans dessin
       au trait ni dégradé (règles anti-slop, DESIGN.md). -->
  <svg
    class="thumb-fallback"
    :viewBox="`0 0 ${width} ${height}`"
    preserveAspectRatio="xMidYMid slice"
    role="presentation"
    aria-hidden="true"
    focusable="false"
  >
    <rect width="100%" height="100%" fill="var(--bg-card)" />
    <image href="/favicon-96x96.png" :x="width / 2 - 32" :y="height / 2 - 32" width="64" height="64" />
  </svg>
</template>

<script setup>
defineProps({
  // Gardé pour les appels existants ; la vignette ne varie plus.
  seed: { type: [Number, String], default: 0 },
  width: { type: Number, default: 640 },
  height: { type: Number, default: 360 },
})
</script>

<style lang="scss" scoped>
.thumb-fallback {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
