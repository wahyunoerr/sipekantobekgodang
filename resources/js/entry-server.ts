import { createSSRApp, h } from "vue";
import { renderToString } from "@vue/server-renderer";
import { createInertiaApp } from "@inertiajs/vue3";
import createServer from "@inertiajs/vue3/server";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { ZiggyVue } from "../../vendor/tightenco/ziggy";

const appName = import.meta.env.VITE_APP_NAME || "Laravel";

interface ZiggyPageConfig {
    location?: string;
    [key: string]: unknown;
}

createServer((page) =>
    createInertiaApp({
        page,
        title: (title) => `${title} - ${appName}`,
        resolve: async (name) =>
            (await resolvePageComponent(
                `./Pages/${name}.vue`,
                import.meta.glob("./Pages/**/*.vue"),
            )) as never,
        setup({ App, props, plugin }) {
            const app = createSSRApp({ render: () => h(App, props) }).use(plugin);
            const ziggyConfig = (
                props.initialPage.props as { ziggy?: ZiggyPageConfig } | undefined
            )?.ziggy;

            if (ziggyConfig && typeof ziggyConfig.location === "string") {
                app.use(ZiggyVue, {
                    ...ziggyConfig,
                    location: new URL(ziggyConfig.location),
                } as never);
            } else {
                app.use(ZiggyVue);
            }

            return app;
        },
        render: renderToString,
    }),
);
