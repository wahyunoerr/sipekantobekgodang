import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
    css: {
        postcss: "./postcss.config.cjs",
    },
    plugins: [
        laravel({
            input: "resources/js/app.ts",
            ssr: "resources/js/entry-server.ts",
            refresh: true,
        }),
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),
    ],
});
