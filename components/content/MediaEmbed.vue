<template>
    <figure class="embed" :style="figureStyle">
        <div class="embed__frame" :style="frameStyle">
            <button
                v-if="!isActive"
                type="button"
                class="embed__poster"
                :class="{ 'embed__poster--image': poster }"
                :aria-label="`Lire ${title || 'le média'}`"
                @click="activate"
            >
                <img v-if="poster" class="thumb-img" :src="poster" :alt="imgText(title)" :title="imgText(title)" loading="lazy" decoding="async" />
                <span v-if="poster" class="embed__veil" aria-hidden="true"></span>
                <span class="embed__play" aria-hidden="true">
                    <i class="material-icons">play_arrow</i>
                </span>
                <span class="embed__label">{{ title || 'Lancer le lecteur' }}</span>
            </button>

            <iframe
                v-else
                :src="frameSrc"
                :title="title || 'Lecteur intégré'"
                frameborder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture; web-share"
                allowfullscreen
                referrerpolicy="strict-origin-when-cross-origin"
            ></iframe>
        </div>
    </figure>
</template>

<script setup>
import { computed } from 'vue'
import { useImageText } from '~/composables/useImageText.js'

const imgText = useImageText()

const props = defineProps({
    src: { type: String, required: true },
    title: { type: String, default: '' },
    /** Hauteur fixe en pixels (lecteurs audio). Sinon, ratio 16/9. */
    height: { type: [String, Number], default: null },
    /** Ratio personnalisé, ex. « 9 / 16 » pour une capture verticale. */
    ratio: { type: String, default: '' },
    /** Largeur maximale, utile pour ne pas étirer une vidéo verticale. */
    maxWidth: { type: [String, Number], default: null },
    /** Image d'affiche affichée avant le chargement du lecteur. */
    poster: { type: String, default: '' },
})

const { activeEmbedSrc } = useEmbedPlayer()

const isActive = computed(() => activeEmbedSrc.value === props.src)

function activate() {
    activeEmbedSrc.value = props.src
}

// Beaucoup de fournisseurs acceptent `autoplay=1` ; ceux qui l'ignorent
// affichent simplement leur propre bouton de lecture.
const frameSrc = computed(() =>
    props.src + (props.src.includes('?') ? '&' : '?') + 'autoplay=1'
)

const frameStyle = computed(() => {
    if (props.height) return { height: `${parseInt(props.height, 10)}px` }
    return { aspectRatio: props.ratio || '16 / 9' }
})

const figureStyle = computed(() =>
    props.maxWidth
        ? { maxWidth: `${parseInt(props.maxWidth, 10)}px`, marginInline: 'auto' }
        : {}
)

</script>

<style lang="scss" scoped>
.embed {
    margin: 2.75rem 0;
}

.embed__frame {
    position: relative;
    width: 100%;
    border-radius: var(--radius);
    overflow: hidden;
    background: var(--bg-secondary);
}

.embed__frame iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
}

.embed__poster {
    position: absolute;
    inset: 0;
    overflow: hidden;
    isolation: isolate;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    background-color: var(--bg-secondary);
    background-size: cover;
    background-position: center;
    border: 1px solid var(--border-color);
    border-radius: var(--radius);
    cursor: pointer;
    font-family: var(--font-sans);

    &:hover {
        border-color: var(--accent);

        .embed__play {
            background: var(--accent-fill);
            color: var(--accent-contrast);
            border-color: var(--accent-fill);
        }
    }

    /* Avec une affiche, le texte passe en blanc sur voile sombre. */
    &--image {
        .embed__play {
            border-color: var(--c-ink);
            background: transparent;
            color: var(--c-ink);
        }

        .embed__label {
            color: var(--c-ink);
        }
    }

    /* L'affiche (.thumb-img) reste en absolu, sous le voile et le bouton. */
    > *:not(.thumb-img) {
        position: relative;
    }
}

.embed__veil {
    position: absolute;
    inset: 0;
    background: color-mix(in srgb, var(--c-bg) 55%, transparent);
}

.embed__play {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 1px solid var(--border-strong);
    color: var(--text-primary);

    .material-icons {
        font-size: 1.7rem;
    }
}

.embed__label {
    font-size: var(--fs-2);
    font-weight: 700;
    color: var(--text-primary);
}
</style>
