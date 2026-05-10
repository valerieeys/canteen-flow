<template>
  <div class="font-jakarta antialiased selection:bg-tangerine/30">
    <NuxtPage />
  </div>
</template>

<style>
/* Reset & Font Smoothing */
body {
  @apply bg-[#F9FAFB] text-gray-900;
  /* Kunci biar font nggak blur: */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

/* Scrollbar halus (opsional) */
::-webkit-scrollbar {
  width: 0px;
}
</style>