<template>
    <div class="video-container">
        <div class="video-wrapper" @click="showVideo = true">
            <img :src="`https://img.youtube.com/vi/${video}/sddefault.jpg`" :alt="imgText(title || $t('youtubeThumbAlt'))" :title="imgText(title || $t('youtubeThumbAlt'))">
            <div class="play-overlay">
                <span class="material-icons">play_circle</span>
            </div>
        </div>

        <Teleport to="body" v-if="showVideo">
            <div class="modal" @click.self="showVideo = false">
                <div class="modal-content">
                    <iframe :src="`https://www.youtube.com/embed/${video}?autoplay=1`" frameborder="0"
                        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen></iframe>
                </div>
            </div>
        </Teleport>
    </div>
</template>

<script setup>
import { useImageText } from '~/composables/useImageText.js'

const imgText = useImageText()
const props = defineProps({
    video: String,
    title: String
})

const showVideo = ref(false);
</script>

<style scoped>
.video-container {
    position: relative;
    width: 100%;
    margin: 2em 0;
}

.video-wrapper {
    position: relative;
    cursor: pointer;
}

.video-wrapper img {
    width: 100%;
    height: auto;
}

.play-overlay {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.play-overlay .material-icons {
    font-size: 64px;
    color: white;
    opacity: 0.9;
}

.modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: color-mix(in srgb, var(--c-bg) 80%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.modal-content {
    width: 80%;
    height: 80%;
}

.modal-content iframe {
    width: 100%;
    height: 100%;
}
</style>
