// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["./app/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  modules: ["@vueuse/nuxt", "@nuxtjs/i18n", "nuxt-swiper"],

  i18n: {
    // strategy: "prefix_except_default",
    defaultLocale: "ru",
    // detectBrowserLanguage: false,
    locales: [
      { code: "ru", iso: "ru-RU", name: "Русский", file: "ru.json" },
      { code: "en", iso: "en-US", name: "English", file: "en.json" },
      { code: "kk", iso: "kk-KK", name: "Қазақша", file: "kk.json" },
    ],
    langDir: "locales/",
  },
});
