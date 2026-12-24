import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"

// https://astro.build/config
export default defineConfig({
  site: "https://shinzato-dev.vercel.app",
  // O padrão ("jsx") apaga o espaço entre um texto e um link quando há quebra de linha entre eles
  compressHTML: true,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
})
