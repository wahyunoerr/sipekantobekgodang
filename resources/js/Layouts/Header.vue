<template>
    <header class="fixed top-0 left-0 right-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md lg:left-64">
        <div class="mx-auto flex h-16 items-center justify-between px-3 sm:px-6 lg:px-8">
            <div class="flex items-center gap-2">
                <button type="button" class="rounded-lg p-2 text-neutral-600 hover:bg-neutral-100 lg:hidden" aria-label="Buka navigasi" @click="$emit('toggle-navigation')">
                    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                </button>
                <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1 shadow-sm lg:hidden">
                    <img src="/tobekgodang.png" alt="Logo TobekGodang" class="h-full w-full object-contain" />
                </div>
            </div>

            <!-- User Profile Dropdown & Notifications -->
            <div class="flex items-center gap-4">
                <!-- Notification Bell -->
                <div class="relative" v-if="user">
                    <button
                        @click="toggleNotificationMenu"
                        class="relative w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                        aria-label="Notifikasi"
                    >
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        <span v-if="unreadCount > 0" class="absolute -top-1 -right-1 h-5 w-5 min-w-[18px] rounded-full bg-red-500 text-white text-xs font-medium flex items-center justify-center">
                            {{ unreadCount > 9 ? '9+' : unreadCount }}
                        </span>
                    </button>

                    <div
                        v-if="notificationMenuOpen"
                        class="absolute right-0 mt-2 w-80 rounded-lg border border-neutral-200 bg-white shadow-lg z-50 animate-[fade-in_0.2s_ease-out]"
                    >
                        <div class="px-4 py-3 border-b border-neutral-100 flex items-center justify-between">
                            <h3 class="text-sm font-semibold text-neutral-900">Notifikasi</h3>
                            <button
                                @click="markAllAsRead"
                                v-if="unreadCount > 0"
                                class="text-xs text-primary-600 hover:text-primary-700 font-medium"
                            >
                                Tandai semua dibaca
                            </button>
                        </div>

                        <div class="max-h-96 overflow-y-auto">
                            <div v-if="notifications.length === 0" class="px-4 py-8 text-center text-neutral-500 text-sm">
                                Tidak ada notifikasi
                            </div>
                            <div v-else class="divide-y divide-neutral-100">
                                <a
                                    v-for="notification in notifications"
                                    :key="notification.id"
                                    :href="getNotificationUrl(notification)"
                                    @click="markAsRead(notification)"
                                    class="block px-4 py-3 hover:bg-neutral-50 transition-colors"
                                >
                                    <div class="flex items-start gap-3">
                                        <div :class="['w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0', getNotificationIconClass(notification.type)]">
                                            <component :is="getNotificationIcon(notification.type)" class="w-4 h-4" />
                                        </div>
                                        <div class="flex-1 min-w-0">
                                            <p class="text-sm text-neutral-900" :class="{ 'font-medium': !notification.read_at }">
                                                {{ getNotificationTitle(notification) }}
                                            </p>
                                            <p class="text-xs text-neutral-500 mt-0.5 truncate">
                                                {{ getNotificationMessage(notification) }}
                                            </p>
                                            <p class="text-xs text-neutral-400 mt-1">
                                                {{ formatDate(notification.created_at) }}
                                            </p>
                                        </div>
                                        <div v-if="!notification.read_at" class="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0 mt-2" />
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div class="px-4 py-3 border-t border-neutral-100">
                            <Link
                                :href="route('notifications.index')"
                                class="block text-center text-sm text-primary-600 hover:text-primary-700 font-medium"
                            >
                                Lihat semua notifikasi
                            </Link>
                        </div>
                    </div>
                </div>

                <!-- User Profile Dropdown -->
                <div class="relative">
                    <button
                        @click="toggleUserMenu"
                        class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        aria-label="User menu"
                    >
                        {{ userInitial }}
                    </button>

                    <div
                        v-if="userMenuOpen"
                        class="absolute right-0 mt-2 w-48 rounded-lg border border-neutral-200 bg-white shadow-lg z-50 animate-[fade-in_0.2s_ease-out]"
                    >
                        <div class="px-4 py-2 border-b border-neutral-100">
                            <p class="text-sm font-medium text-neutral-900">{{ userName }}</p>
                            <p class="text-xs text-neutral-500">{{ userEmail }}</p>
                        </div>
                        <div class="py-1">
                            <button
                                @click="goToProfile"
                                class="w-full flex items-center gap-3 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-primary-600 transition-colors focus:outline-none focus:bg-neutral-50 focus:text-primary-600"
                            >
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                                Profile
                            </button>
                            <Link
                                :href="route('logout')"
                                method="post"
                                as="button"
                                @click="userMenuOpen = false"
                                class="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors focus:outline-none focus:bg-red-50 focus:text-red-700"
                            >
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                                </svg>
                                Keluar
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { Link, router, usePage } from "@inertiajs/vue3";

defineEmits<{ 'toggle-navigation': [] }>()

const page = usePage<{
    auth: {
        user: {
            name: string
            email: string
            unread_notifications_count: number
            notifications: Array<{
                id: number
                type: string
                data: Record<string, any>
                read_at: string | null
                created_at: string
            }>
        } | null
    }
}>();

const userMenuOpen = ref(false);
const notificationMenuOpen = ref(false);

const user = computed(() => page.props.auth?.user ?? null);
const userName = computed(() => user.value?.name ?? "User");
const userEmail = computed(() => user.value?.email ?? "user@example.com");
const userInitial = computed(() => {
    const name = userName.value;
    return name ? name.charAt(0).toUpperCase() : "U";
});
const unreadCount = computed(() => user.value?.unread_notifications_count ?? 0);
const notifications = computed(() => user.value?.notifications ?? []);

const toggleUserMenu = () => {
    userMenuOpen.value = !userMenuOpen.value;
    if (userMenuOpen.value) {
        notificationMenuOpen.value = false;
    }
};

const toggleNotificationMenu = () => {
    notificationMenuOpen.value = !notificationMenuOpen.value;
    if (notificationMenuOpen.value) {
        userMenuOpen.value = false;
    }
};

const goToProfile = () => {
    userMenuOpen.value = false;
    router.get('/profile');
};

const markAsRead = (notification: { id: number; read_at: string | null }) => {
    if (!notification.read_at) {
        router.post(route('notifications.mark-read', notification.id), {
            preserveScroll: true,
            onSuccess: () => {
                // Update local state
            }
        });
    }
};

const markAllAsRead = () => {
    router.post(route('notifications.mark-all-read'), {
        preserveScroll: true,
    });
    notificationMenuOpen.value = false;
};

const getNotificationUrl = (notification: { data: Record<string, any> }): string => {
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

const getNotificationTitle = (notification: { type: string; data: Record<string, any> }): string => {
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

const getNotificationMessage = (notification: { type: string; data: Record<string, any> }): string => {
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

// Close dropdowns when clicking outside
onMounted(() => {
    const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as HTMLElement;
        if (!target.closest('.relative')) {
            userMenuOpen.value = false;
            notificationMenuOpen.value = false;
        }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
/* Fade in animation */
@keyframes fade-in {
    from {
        opacity: 0;
        transform: translateY(-8px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-\[fade-in_0\.2s_ease-out\] {
    animation: fade-in 0.2s ease-out;
}
</style>
