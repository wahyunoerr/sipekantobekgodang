import type axios from "axios";

declare module "*.vue" {
    import type { DefineComponent } from "vue";
    const component: DefineComponent<{}, {}, any>;
    export default component;
}

declare global {
    interface Window {
        Echo: any;
        Pusher: any;
        axios: typeof axios;
    }

    function route(...args: any[]): any;
}

export {};
