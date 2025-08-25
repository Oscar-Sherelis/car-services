import { defineNuxtConfig } from "nuxt/config";
import viteTsconfigPaths from "vite-tsconfig-paths";

export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    "@nuxtjs/tailwindcss",
    "@pinia/nuxt",
    "@vueuse/nuxt",
    "@pinia/nuxt",
    "@nuxt/image",
  ],

  css: [
    "vuetify/lib/styles/main.sass",
    "@mdi/font/css/materialdesignicons.min.css",
    "@/assets/css/main.css",
  ],

  runtimeConfig: {
    public: {
      apiBase: process.env.API_BASE_URL || "http://localhost:8000/api",
    },
  },

  // Build configuration
  build: {
    transpile: ["vuetify"],
  },

  ssr: true,

  app: {
    head: {
      title: "Car Service Platform",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content: "Professional car service management platform",
        },
      ],
    },
  },

  vite: {
    plugins: [viteTsconfigPaths()],
    define: {
      "process.env.DEBUG": true,
    },
    ssr: {
      noExternal: ["vuetify"],
    },
  },
});
