<template>
    <div>
        <Head title="Notifikasi" />

        <component :is="layoutComponent">
            <template v-if="isAdmin" #header>
                <h1 class="section-title">Notifikasi</h1>
            </template>
            <template v-if="isAdmin" #description>
                <p class="section-subtitle">Kelola notifikasi pengajuan surat</p>
            </template>

            <div class="mx-auto max-w-4xl">
                <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div v-if="!isAdmin">
                        <h1 class="text-2xl font-bold text-neutral-900">Notifikasi</h1>
                        <p class="mt-1 text-sm text-neutral-500">Kelola notifikasi pengajuan surat Anda</p>
                    </div>
                    <p v-else class="text-sm text-neutral-500">
                        {{ unreadCount > 0 ? `${unreadCount} notifikasi belum dibaca` : "Semua notifikasi telah dibaca" }}
                    </p>
                    <button
                        v-if="unreadCount > 0"
                        type="button"
                        class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                        @click="markAllAsRead"
                    >
                        Tandai semua dibaca
                    </button>
                </div>

                <div class="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
                    <div v-if="notifications.data.length === 0" class="px-6 py-12 text-center">
                        <svg class="mx-auto h-12 w-12 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        <h2 class="mt-2 text-lg font-medium text-neutral-900">Tidak ada notifikasi</h2>
                        <p class="mt-1 text-sm text-neutral-500">Anda belum memiliki notifikasi saat ini.</p>
                    </div>

                    <div v-else class="divide-y divide-neutral-100">
                        <div
                            v-for="notification in notifications.data"
                            :key="notification.id"
                            :class="['px-5 py-4 transition-colors hover:bg-neutral-50 sm:px-6', { 'bg-primary-50/40': !notification.read_at }]"
                        >
                            <div class="flex items-start gap-4">
                                <div
                                    :class="[
                                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
                                        getNotificationIconClass(notification.type),
                                    ]"
                                >
                                    <svg
                                        v-if="notification.type === 'pengajuan_status_changed'"
                                        class="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <svg
                                        v-else-if="notification.type === 'pengajuan_submitted'"
                                        class="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                    </svg>
                                    <svg
                                        v-else
                                        class="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div class="min-w-0 flex-1">
                                    <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                        <div class="min-w-0">
                                            <p
                                                class="text-sm text-neutral-900"
                                                :class="notification.read_at ? 'font-medium' : 'font-semibold'"
                                            >
                                                {{ getNotificationTitle(notification) }}
                                            </p>
                                            <p class="mt-1 text-sm text-neutral-600">
                                                {{ getNotificationMessage(notification) }}
                                            </p>
                                            <p class="mt-2 text-xs text-neutral-400">
                                                {{ formatRelativeDate(notification.created_at) }}
                                            </p>
                                        </div>
                                        <div class="flex shrink-0 flex-wrap items-center gap-3">
                                            <Link
                                                v-if="getNotificationUrl(notification)"
                                                :href="getNotificationUrl(notification)!"
                                                class="text-sm font-medium text-primary-600 hover:text-primary-700"
                                            >
                                                Lihat detail
                                            </Link>
                                            <button
                                                v-if="!notification.read_at"
                                                type="button"
                                                class="text-sm font-medium text-neutral-600 hover:text-neutral-900"
                                                @click="markAsRead(notification)"
                                            >
                                                Tandai dibaca
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    v-if="!notification.read_at"
                                    class="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary-500"
                                    aria-label="Belum dibaca"
                                />
                            </div>
                        </div>
                    </div>

                    <div v-if="notifications.last_page > 1" class="border-t border-neutral-100 px-4 py-4">
                        <nav class="flex items-center justify-center gap-3" aria-label="Navigasi halaman notifikasi">
                            <button
                                type="button"
                                :disabled="notifications.current_page <= 1"
                                class="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50"
                                @click="goToPreviousPage"
                            >
                                Sebelumnya
                            </button>
                            <span class="px-2 text-sm text-neutral-600">
                                Halaman {{ notifications.current_page }} dari {{ notifications.last_page }}
                            </span>
                            <button
                                type="button"
                                :disabled="notifications.current_page >= notifications.last_page"
                                class="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50"
                                @click="goToNextPage"
                            >
                                Selanjutnya
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </component>
    </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { Head, Link, router, usePage } from "@inertiajs/vue3";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.vue";
import PortalLayout from "@/Layouts/PortalLayout.vue";

interface NotificationItem {
    id: number;
    type: string;
    title?: string | null;
    message?: string | null;
    data: Record<string, unknown>;
    read_at: string | null;
    created_at: string;
}

interface NotificationPaginator {
    data: NotificationItem[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

interface AuthUser {
    roles?: string[];
    unread_notifications_count?: number;
}

const statusLabels: Record<string, string> = {
    draft: "Draf",
    submitted: "Dikirim",
    processing: "Diproses",
    approved: "Disetujui",
    rejected: "Ditolak",
};

const page = usePage<{
    notifications: NotificationPaginator;
    auth: { user: AuthUser | null };
}>();

const authUser = computed(() => page.props.auth?.user ?? null);
const isAdmin = computed(() => authUser.value?.roles?.includes("admin") ?? false);
const layoutComponent = computed(() => (isAdmin.value ? AuthenticatedLayout : PortalLayout));
const notifications = computed(() => page.props.notifications);
const unreadCount = computed(() => {
    if (typeof authUser.value?.unread_notifications_count === "number") {
        return authUser.value.unread_notifications_count;
    }

    return notifications.value.data.filter((item) => !item.read_at).length;
});

const markAsRead = (notification: NotificationItem) => {
    if (notification.read_at) {
        return;
    }

    router.post(
        route("notifications.mark-read", notification.id),
        {},
        {
            preserveScroll: true,
        },
    );
};

const markAllAsRead = () => {
    router.post(
        route("notifications.mark-all-read"),
        {},
        {
            preserveScroll: true,
        },
    );
};

const goToPreviousPage = () => {
    if (notifications.value.current_page > 1) {
        router.get(
            route("notifications.index"),
            { page: notifications.value.current_page - 1 },
            { preserveScroll: true },
        );
    }
};

const goToNextPage = () => {
    if (notifications.value.current_page < notifications.value.last_page) {
        router.get(
            route("notifications.index"),
            { page: notifications.value.current_page + 1 },
            { preserveScroll: true },
        );
    }
};

const getNotificationUrl = (notification: NotificationItem): string | null => {
    const applicationId = notification.data?.pengajuan_id;
    if (applicationId) {
        return route("pengajuan.show", applicationId as number | string);
    }

    return null;
};

const getNotificationIconClass = (type: string): string => {
    switch (type) {
        case "pengajuan_status_changed":
            return "bg-primary-100 text-primary-600";
        case "pengajuan_submitted":
            return "bg-emerald-100 text-emerald-600";
        case "pengajuan_data_corrected":
            return "bg-amber-100 text-amber-700";
        default:
            return "bg-neutral-100 text-neutral-600";
    }
};

const getNotificationTitle = (notification: NotificationItem): string => {
    if (notification.title) {
        return notification.title;
    }

    if (notification.type === "pengajuan_status_changed") {
        const rawStatus = String(notification.data?.new_status ?? "");
        const statusLabel = statusLabels[rawStatus] ?? rawStatus;
        const letterTypeName = String(notification.data?.jenis_surat ?? "surat");
        return `Pengajuan ${letterTypeName} ${statusLabel}`.trim();
    }

    return "Notifikasi baru";
};

const getNotificationMessage = (notification: NotificationItem): string => {
    if (notification.message) {
        return notification.message;
    }

    if (notification.type === "pengajuan_status_changed") {
        const adminNote = notification.data?.catatan_admin;
        if (adminNote) {
            return `Catatan: ${String(adminNote)}`;
        }

        const oldStatusRaw = String(notification.data?.old_status ?? "");
        const newStatusRaw = String(notification.data?.new_status ?? "");
        const oldStatusLabel = statusLabels[oldStatusRaw] ?? oldStatusRaw;
        const newStatusLabel = statusLabels[newStatusRaw] ?? newStatusRaw;
        return `Status berubah dari ${oldStatusLabel} ke ${newStatusLabel}`;
    }

    if (typeof notification.data?.message === "string" && notification.data.message) {
        return notification.data.message;
    }

    return "Anda memiliki notifikasi baru";
};

const formatRelativeDate = (dateString: string): string => {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) {
        return "";
    }

    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMinutes < 1) return "Baru saja";
    if (diffMinutes < 60) return `${diffMinutes} menit yang lalu`;
    if (diffHours < 24) return `${diffHours} jam yang lalu`;
    if (diffDays < 7) return `${diffDays} hari yang lalu`;

    return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};
</script>
