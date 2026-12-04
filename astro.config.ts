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
      alias: [
        // Sass imports don't go through tsconfig `paths` (Vite's resolve.tsconfigPaths)
        { find: "@styles", replacement: resolve("./src/styles") },
        {
          find: "@splidejs/splide/src/css/core/index",
          replacement: resolve(
            "node_modules/@splidejs/splide/src/css/core/index.scss",
          ),
        },
        {
          find: "@bootstrap-src",
          replacement: "/node_modules/bootstrap-italia/src",
        },
        // graph-italia-components ("type": "module") default-imports these CJS
        // packages. Vite 8 applies Node's interop there, so the default import
        // is the whole module object and React fails (minified error #130).
        // Point them to their ESM builds instead.
        {
          find: /^echarts-for-react$/,
          replacement: resolve("node_modules/echarts-for-react/esm/index.js"),
        },
        {
          find: /^react-data-table-component$/,
          replacement: resolve(
            "node_modules/react-data-table-component/dist/index.es.js",
          ),
        },
      ],
    },
  },
  build: {
    inlineStylesheets: "always",
  },
});
