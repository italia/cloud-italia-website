import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import { defineConfig } from "astro/config";
import { resolve } from "path";

// https://astro.build/config
// graph-italia-components default-imports these CJS packages: bundle them so Vite
// handles the interop (in Node the default import would be the whole module object)
const ssrNoExternal = [
  "graph-italia-components",
  "echarts-for-react",
  "react-data-table-component",
  "styled-components",
];

export default defineConfig({
  site: process.env.SITE_URL,
  i18n: {
    defaultLocale: "it",
    locales: ["it", "en"],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes("component-inventory") &&
        !page.includes("/search") &&
        !page.includes("/ricerca"),
      i18n: {
        defaultLocale: "it",
        locales: {
          it: "it",
          en: "en",
        },
      },
    }),
    react(),
  ],
  adapter: vercel(),
  redirects: {
    "/": {
      status: 301,
      destination: "/it",
    },
  },
  vite: {
    ssr: {
      noExternal: ssrNoExternal,
    },
    // Astro 7 prerenders in its own Vite environment, which doesn't inherit `ssr.noExternal`
    environments: {
      prerender: {
        resolve: {
          noExternal: ssrNoExternal,
        },
      },
    },
    resolve: {
      alias: {
        // Sass imports don't go through tsconfig `paths` (Vite's resolve.tsconfigPaths)
        "@styles": resolve("./src/styles"),
        "@splidejs/splide/src/css/core/index": resolve(
          "node_modules/@splidejs/splide/src/css/core/index.scss",
        ),
        "@bootstrap-src": "/node_modules/bootstrap-italia/src",
      },
    },
  },
  build: {
    inlineStylesheets: "always",
  },
});
