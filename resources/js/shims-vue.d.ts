import type axios from "axios";

declare module "vue" {
    interface ComponentCustomProperties {
        route: (...args: any[]) => any;
    }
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
