<template>
  <!-- Liens de partage en texte : pas de script tiers, pas d'icônes de
       couleur, pas d'animation (règles anti-slop, DESIGN.md). -->
  <nav class="share-links" :aria-label="$t('share')">
    <span class="share-links__label">{{ $t('share') }}</span>
    <a
      v-for="link in links"
      :key="link.name"
      :href="link.href"
      class="share-links__link"
      target="_blank"
      rel="noopener"
    >{{ link.name }}</a>
  </nav>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  url: { type: String, required: true },
  title: { type: String, required: true },
})

const links = computed(() => {
  const url = encodeURIComponent(props.url)
  const title = encodeURIComponent(props.title)
  return [
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { name: 'X', href: `https://twitter.com/intent/tweet?url=${url}&text=${title}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { name: 'WhatsApp', href: `https://wa.me/?text=${title}%20${url}` },
    { name: 'E-mail', href: `mailto:?subject=${title}&body=${url}` },
  ]
})
</script>

<style lang="scss" scoped>
.share-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 0.75rem;
}

.share-links__label {
  font-size: var(--fs-1);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.share-links__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  font-size: var(--fs-1);
  font-weight: 700;
  color: var(--accent);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 0.25em;

  &:hover {
    text-decoration-color: currentColor;
  }
}
</style>
