/** Miniature d'une couverture pour l'accueil, écrite par scripts/build-home-tiles.mjs. */
export const tileImage = (image) => `/images/tiles/${image.replace(/^\/images\/(articles\/)?/, '').replace(/\.\w+$/, '').replace(/[^\w-]+/g, '-')}.webp`
