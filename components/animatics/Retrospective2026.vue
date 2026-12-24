<template>
  <!-- Les quatre scènes déjà placées dans le billet. -->
  <div>
    <WrappedScene v-for="scene in ['months', 'tags', 'record', 'words']" :key="scene" :scene="scene" />
  </div>
</template>

<script setup>
import WrappedScene from '~/components/content/WrappedScene.vue'
</script>
