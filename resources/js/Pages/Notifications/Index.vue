<template>
    <div class="min-h-screen bg-neutral-50">
        <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <!-- Header -->
            <div class="mb-8">
                <div class="flex items-center justify-between">
                    <div>
                        <h1 class="text-2xl font-bold text-neutral-900">Notifikasi</h1>
                        <p class="text-neutral-500 mt-1">Kelola notifikasi pengajuan surat Anda</p>
                    </div>
                    <button
                        v-if="unreadCount > 0"
                        @click="markAllAsRead"
                        class="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                    >
                        Tandai semua dibaca
                    </button>
                </div>
            </div>

            <!-- Notifications List -->
            <div class="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">
                <div v-if="notifications.data.length === 0" class="px-6 py-12 text-center">
                    <svg class="mx-auto h-12 w-12 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    <h3 class="mt-2 text-lg font-medium text-neutral-900">Tidak ada notifikasi</h3>
                    <p class="mt-1 text-neutral-500">Anda belum memiliki notifikasi apapun.</p>
                </div>

                <div v-else class="divide-y divide-neutral-100">
                    <div
                        v-for="notification in notifications.data"
                        :key="notification.id"
                        :class="['px-6 py-4 hover:bg-neutral-50 transition-colors', { 'bg-primary-50/50': !notification.read_at }]"
                    >
                        <div class="flex items-start gap-4">
                            <div :class="['w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0', getNotificationIconClass(notification.type)]">
                                <component :is="getNotificationIcon(notification.type)" class="w-5 h-5" />
                            </div>
                            <div class="flex-1 min-w-0">
                                <div class="flex items-start justify-between gap-4">
                                    <div>
                                        <p class="text-sm font-medium text-neutral-900" :class="{ 'font-semibold': !notification.read_at }">
                                            {{ getNotificationTitle(notification) }}
                                        </p>
                                        <p class="text-sm text-neutral-600 mt-1">
                                            {{ getNotificationMessage(notification) }}
                                        </p>
                                        <p class="text-xs text-neutral-400 mt-2">
                                            {{ formatDate(notification.created_at) }}
                                        </p>
                                    </div>
                                    <div class="flex items-center gap-2 flex-shrink-0">
                                        <Link
                                            v-if="getNotificationUrl(notification) !== '#'"
                                            :href="getNotificationUrl(notification)"
                                            class="text-sm text-primary-600 hover:text-primary-700 font-medium"
                                        >
                                            Lihat detail
                                        </Link>
                                        <button
                                            v-if="!notification.read_at"
                                            @click="markAsRead(notification)"
                                            class="text-sm text-neutral-500 hover:text-neutral-700 font-medium"
                                        >
                                            Tandai dibaca
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div v-if="!notification.read_at" class="w-2.5 h-2.5 rounded-full bg-primary-500 flex-shrink-0 mt-1.5" />
                        </div>
                    </div>
                </div>

                <!-- Pagination -->
                <div v-if="notifications.last_page > 1" class="px-4 py-4 border-t border-neutral-100">
                    <nav class="flex items-center justify-center gap-2" aria-label="Pagination">
                        <button
                            @click="previousPage"
                            :disabled="notifications.current_page <= 1"
                            class="px-3 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Sebelumnya
                        </button>
                        <span class="px-3 py-2 text-sm text-neutral-500">
                            Halaman {{ notifications.current_page }} dari {{ notifications.last_page }}
                        </span>
                        <button
                            @click="nextPage"
                            :disabled="notifications.current_page >= notifications.last_page"
                            class="px-3 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            Selanjutnya
                        </button>
                    </nav>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { router, usePage } from "@inertiajs/vue3";
import type { PageProps } from "@/types";

interface Notification {
    id: number;
    type: string;
    data: Record<string, any>;
    read_at: string | null;
    created_at: string;
}

interface NotificationsPageProps extends PageProps {
    notifications: {
        data: Notification[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

const page = usePage<NotificationsPageProps>();

const notifications = computed(() => page.props.notifications);
const unreadCount = computed(() => notifications.value.data.filter(n => !n.read_at).length);

const markAsRead = (notification: Notification) => {
    if (!notification.read_at) {
        router.post(route('notifications.mark-read', notification.id), {
            preserveScroll: true,
            onSuccess: () => {
                // Inertia will handle the prop update
            }
        });
    }
};

const markAllAsRead = () => {
    router.post(route('notifications.mark-all-read'), {
        preserveScroll: true,
    });
};

const previousPage = () => {
    if (notifications.value.current_page > 1) {
        router.get(route('notifications.index', { page: notifications.value.current_page - 1 }), {
            preserveScroll: true,
        });
    }
};

const nextPage = () => {
    if (notifications.value.current_page < notifications.value.last_page) {
        router.get(route('notifications.index', { page: notifications.value.current_page + 1 }), {
            preserveScroll: true,
        });
    }
};

const getNotificationUrl = (notification: Notification): string => {
    const pengajuanId = notification.data.pengajuan_id;
    if (pengajuanId) {
        return route('pengajuan.show', pengajuanId);
    }
    return '#';
};

const getNotificationIcon = (type: string) => {
    switch (type) {
        case 'pengajuan_status_changed':
            return {
                template: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>'
            };
        default:
            return {
                template: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>'
            };
    }
};

const getNotificationIconClass = (type: string): string => {
    switch (type) {
        case 'pengajuan_status_changed':
            return 'bg-primary-100 text-primary-600';
        default:
            return 'bg-neutral-100 text-neutral-600';
    }
};

const getNotificationTitle = (notification: Notification): string => {
    switch (notification.type) {
        case 'pengajuan_status_changed':
            const statusLabels: Record<string, string> = {
                processing: 'Diproses',
                approved: 'Disetujui',
                rejected: 'Ditolak',
            };
            const status = statusLabels[notification.data.new_status] ?? notification.data.new_status;
            return `Pengajuan ${notification.data.jenis_surat} ${status}`;
        default:
            return 'Notifikasi baru';
    }
};

const getNotificationMessage = (notification: Notification): string => {
    switch (notification.type) {
        case 'pengajuan_status_changed':
            return notification.data.catatan_admin
                ? `Catatan: ${notification.data.catatan_admin}`
                : `Status berubah dari ${notification.data.old_status} ke ${notification.data.new_status}`;
        default:
            return 'Anda memiliki notifikasi baru';
    }
};

const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Baru saja';
    if (diffMins < 60) return `${diffMins} menit yang lalu`;
    if (diffHours < 24) return `${diffHours} jam yang lalu`;
    if (diffDays < 7) return `${diffDays} hari yang lalu`;

    return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
};
</script>

<style scoped></style>