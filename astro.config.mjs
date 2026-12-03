import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.hemettowing.com",
  trailingSlash: "never",
  integrations: [
    sitemap({
      serialize(item) {
        return { ...item, lastmod: new Date().toISOString().slice(0, 10) };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
