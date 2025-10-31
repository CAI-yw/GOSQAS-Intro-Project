// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL || "http://localhost:3000", // Public runtime config
    },
    privateKey: process.env.PRIVATE_KEY, // Private runtime config (only available on the server)
  },
});
