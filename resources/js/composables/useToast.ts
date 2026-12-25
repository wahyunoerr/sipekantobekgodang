import type { App } from "vue";
import Swal from "sweetalert2";

export interface ToastOptions {
    title?: string;
    text?: string;
    icon?: "success" | "error" | "warning" | "info" | "question";
    timer?: number;
    timerProgressBar?: boolean;
    showConfirmButton?: boolean;
    position?:
        | "top"
        | "top-start"
        | "top-end"
        | "center"
        | "center-start"
        | "center-end"
        | "bottom"
        | "bottom-start"
        | "bottom-end";
    toast?: boolean;
}

export interface ConfirmOptions {
    title: string;
    text?: string;
    confirmButtonText?: string;
    cancelButtonText?: string;
    icon?: "warning" | "question" | "error";
}

const defaultOptions: ToastOptions = {
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
};

export function useToast() {
    function show(options: ToastOptions) {
        return Swal.fire({
            ...defaultOptions,
            ...options,
        });
    }

    function success(text: string, title = "Berhasil") {
        return show({ icon: "success", title, text });
    }

    function error(text: string, title = "Terjadi kesalahan") {
        return show({ icon: "error", title, text, timer: 5000 });
    }

    function warning(text: string, title = "Peringatan") {
        return show({ icon: "warning", title, text, timer: 4000 });
    }

    function info(text: string, title = "Informasi") {
        return show({ icon: "info", title, text });
    }

    function confirm(options: ConfirmOptions) {
        return Swal.fire({
            title: options.title,
            text: options.text,
            icon: options.icon ?? "question",
            showCancelButton: true,
            confirmButtonText: options.confirmButtonText ?? "Ya",
            cancelButtonText: options.cancelButtonText ?? "Batal",
            confirmButtonColor: "#4f46e5",
            cancelButtonColor: "#6b7280",
            reverseButtons: true,
        });
    }

    function loading(title = "Memproses...") {
        Swal.fire({
            title,
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading(),
        });
    }

    function close() {
        Swal.close();
    }

    return {
        show,
        success,
        error,
        warning,
        info,
        confirm,
        loading,
        close,
    };
}

export const toast = useToast();

export default {
    install(app: App) {
        app.config.globalProperties.$toast = toast;
    },
};
