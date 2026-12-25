<template>
  <!-- Un tableau large défile dans son propre cadre. La colonne de lecture, elle,
       ne doit jamais défiler de côté : une scène épinglée (bloc ::scene) ne
       tiendrait plus en place. -->
  <div class="table-wrapper"><table><slot /></table></div>
</template>
