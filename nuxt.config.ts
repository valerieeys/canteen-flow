// nuxt.config.ts
export default defineNuxtConfig({
  // Daftarkan module yang tadi diinstal
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/supabase',
    '@pinia/nuxt',
    '@nuxtjs/google-fonts'
  ],

  googleFonts: {
    families: {
      'Plus Jakarta Sans': [400, 500, 600, 700, 800], 
    }, 
    display: 'swap',
  },

  // Konfigurasi Supabase agar tidak auto-redirect ke login
  supabase: {
    redirect: false
  },

  // (Opsional) Supaya kodingan lo lebih rapi dengan auto-import
  imports: {
    dirs: ['stores']
  },

  devtools: { enabled: true }
})