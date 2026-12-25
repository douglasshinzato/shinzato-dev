import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"

// https://astro.build/config
export default defineConfig({
  site: "https://shinzato.dev",
  // O padrão ("jsx") apaga o espaço entre um texto e um link quando há quebra de linha entre eles
  compressHTML: true,
  integrations: [sitemap({ i18n: { defaultLocale: "pt", locales: { pt: "pt-BR", en: "en" } } })],
  vite: {
    plugins: [tailwindcss()],
  },
})
