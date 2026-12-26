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
                        :disabled="isMarkingAll"
                        class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                        @click="markAllAsRead"
                    >
                        {{ isMarkingAll ? "Memproses..." : "Tandai semua dibaca" }}
                    </button>
                </div>

                <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div class="inline-flex rounded-xl border border-neutral-200 bg-white p-1" role="tablist" aria-label="Filter notifikasi">
                        <button
                            type="button"
                            role="tab"
                            :aria-selected="activeFilter === 'all'"
                            :class="[
                                'rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors',
                                activeFilter === 'all'
                                    ? 'bg-primary-600 text-white'
                                    : 'text-neutral-600 hover:text-neutral-900',
                            ]"
                            @click="activeFilter = 'all'"
                        >
                            Semua ({{ notifications.data.length }})
                        </button>
                        <button
                            type="button"
                            role="tab"
                            :aria-selected="activeFilter === 'unread'"
                            :class="[
                                'rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors',
                                activeFilter === 'unread'
                                    ? 'bg-primary-600 text-white'
                                    : 'text-neutral-600 hover:text-neutral-900',
                            ]"
                            @click="activeFilter = 'unread'"
                        >
                            Belum dibaca ({{ pageUnreadCount }})
                        </button>
                    </div>
                    <p v-if="notifications.last_page > 1 && activeFilter === 'unread'" class="text-xs text-neutral-500">
                        Menampilkan notifikasi belum dibaca pada halaman ini.
                    </p>
                </div>

                <div class="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
                    <div v-if="filteredNotifications.length === 0" class="px-6 py-12 text-center">
                        <svg class="mx-auto h-12 w-12 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        <h2 class="mt-2 text-lg font-medium text-neutral-900">
                            {{ activeFilter === "unread" ? "Tidak ada notifikasi belum dibaca" : "Tidak ada notifikasi" }}
                        </h2>
                        <p class="mt-1 text-sm text-neutral-500">
                            {{
                                activeFilter === "unread"
                                    ? "Semua notifikasi pada halaman ini sudah Anda baca."
                                    : "Anda belum memiliki notifikasi saat ini."
                            }}
                        </p>
                    </div>

                    <div v-else class="divide-y divide-neutral-100">
                        <div
                            v-for="notification in filteredNotifications"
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
                                        v-else-if="notification.type === 'pengajuan_submitted' || notification.type === 'pengajuan_submitted_admin'"
                                        class="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                    </svg>
                                    <svg
                                        v-else-if="notification.type === 'pengajuan_data_corrected'"
                                        class="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z" />
                                    </svg>
                                    <svg
                                        v-else-if="notification.type === 'pengajuan_result_uploaded'"
                                        class="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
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
                                            <button
                                                v-if="getNotificationUrl(notification)"
                                                type="button"
                                                :disabled="markingId === notification.id"
                                                class="text-sm font-medium text-primary-600 hover:text-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
                                                @click="openNotificationDetail(notification)"
                                            >
                                                {{ markingId === notification.id ? "Membuka..." : "Lihat detail" }}
                                            </button>
                                            <button
                                                v-if="!notification.read_at"
                                                type="button"
                                                :disabled="markingId === notification.id || isMarkingAll"
                                                class="text-sm font-medium text-neutral-600 hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-60"
                                                @click="markAsRead(notification)"
                                            >
                                                {{ markingId === notification.id ? "Menyimpan..." : "Tandai dibaca" }}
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

                    <div
                        v-if="paginationLinks.length > 3"
                        class="flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-4 py-4 sm:flex-row sm:px-6"
                    >
                        <p class="text-sm text-neutral-500">
                            Halaman {{ notifications.current_page }} dari {{ notifications.last_page }} ({{ notifications.total }} notifikasi)
                        </p>
                        <Pagination :links="paginationLinks" />
                    </div>
                </div>
            </div>
        </component>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { Head, router, usePage } from "@inertiajs/vue3";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.vue";
import PortalLayout from "@/Layouts/PortalLayout.vue";
import Pagination from "@/Components/Pagination.vue";
import {
    formatRelativeDate,
    getNotificationIconClass,
    getNotificationMessage,
    getNotificationTitle,
    getNotificationUrl,
    type NotificationItem,
} from "@/utils/notifications";

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface NotificationPaginator {
    data: NotificationItem[];
    links?: PaginationLink[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

interface AuthUser {
    roles?: string[];
    unread_notifications_count?: number;
}

const page = usePage<{
    notifications: NotificationPaginator;
    auth: { user: AuthUser | null };
}>();

const authUser = computed(() => page.props.auth?.user ?? null);
const isAdmin = computed(() => authUser.value?.roles?.includes("admin") ?? false);
const layoutComponent = computed(() => (isAdmin.value ? AuthenticatedLayout : PortalLayout));
const notifications = computed(() => page.props.notifications);
const paginationLinks = computed(() => notifications.value?.links ?? []);
const pageUnreadCount = computed(() => notifications.value.data.filter((item) => !item.read_at).length);
const unreadCount = computed(() => {
    if (typeof authUser.value?.unread_notifications_count === "number") {
        return authUser.value.unread_notifications_count;
    }

    return pageUnreadCount.value;
});

const activeFilter = ref<"all" | "unread">("all");
const markingId = ref<number | null>(null);
const isMarkingAll = ref(false);

const filteredNotifications = computed(() => {
    if (activeFilter.value === "unread") {
        return notifications.value.data.filter((item) => !item.read_at);
    }

    return notifications.value.data;
});

const markAsRead = (notification: NotificationItem) => {
    if (notification.read_at || markingId.value !== null || isMarkingAll.value) {
        return;
    }

    markingId.value = notification.id;
    router.post(
        route("notifications.mark-read", notification.id),
        {},
        {
            preserveScroll: true,
            onFinish: () => {
                markingId.value = null;
            },
        },
    );
};

const openNotificationDetail = (notification: NotificationItem) => {
    const targetUrl = getNotificationUrl(notification);
    if (!targetUrl || markingId.value !== null) {
        return;
    }

    if (!notification.read_at) {
        markingId.value = notification.id;
        router.post(
            route("notifications.mark-read", notification.id),
            { silent: true },
            {
                preserveScroll: true,
                onSuccess: () => {
                    router.visit(targetUrl);
                },
                onError: () => {
                    router.visit(targetUrl);
                },
                onFinish: () => {
                    markingId.value = null;
                },
            },
        );
        return;
    }

    router.visit(targetUrl);
};

const markAllAsRead = () => {
    if (isMarkingAll.value || markingId.value !== null) {
        return;
    }

    isMarkingAll.value = true;
    router.post(
        route("notifications.mark-all-read"),
        {},
        {
            preserveScroll: true,
            onFinish: () => {
                isMarkingAll.value = false;
            },
        },
    );
};
</script>
