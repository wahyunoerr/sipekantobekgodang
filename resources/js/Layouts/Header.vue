<template>
    <header class="fixed left-0 right-0 top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md lg:left-64">
        <div class="mx-auto flex h-16 items-center justify-between px-3 sm:px-6 lg:px-8">
            <div class="flex items-center gap-2">
                <button
                    type="button"
                    class="rounded-lg p-2 text-neutral-600 hover:bg-neutral-100 lg:hidden"
                    aria-label="Buka navigasi"
                    @click="emit('toggle-navigation')"
                >
                    <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1 shadow-sm lg:hidden">
                    <img src="/tobekgodang.png" alt="Logo Tobek Godang" class="h-full w-full object-contain" />
                </div>
            </div>

            <div ref="headerActionsRef" class="flex items-center gap-3">
                <div v-if="currentUser" class="relative">
                    <button
                        type="button"
                        class="relative flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        aria-label="Notifikasi"
                        :aria-expanded="isNotificationMenuOpen"
                        @click="toggleNotificationMenu"
                    >
                        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        <span
                            v-if="unreadCount > 0"
                            class="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-xs font-medium text-white"
                        >
                            {{ unreadCount > 9 ? "9+" : unreadCount }}
                        </span>
                    </button>

                    <div
                        v-if="isNotificationMenuOpen"
                        class="absolute right-0 z-50 mt-2 w-80 rounded-lg border border-neutral-200 bg-white shadow-lg animate-[fade-in_0.2s_ease-out]"
                    >
                        <div class="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
                            <h3 class="text-sm font-semibold text-neutral-900">Notifikasi</h3>
                            <button
                                v-if="unreadCount > 0"
                                type="button"
                                class="text-xs font-medium text-primary-600 hover:text-primary-700"
                                @click="markAllAsRead"
                            >
                                Tandai semua dibaca
                            </button>
                        </div>

                        <div class="max-h-96 overflow-y-auto">
                            <div v-if="notifications.length === 0" class="px-4 py-8 text-center text-sm text-neutral-500">
                                Tidak ada notifikasi
                            </div>
                            <div v-else class="divide-y divide-neutral-100">
                                <button
                                    v-for="notification in notifications"
                                    :key="notification.id"
                                    type="button"
                                    class="block w-full px-4 py-3 text-left transition-colors hover:bg-neutral-50"
                                    @click="handleNotificationClick(notification)"
                                >
                                    <div class="flex items-start gap-3">
                                        <div
                                            :class="[
                                                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                                                getNotificationIconClass(notification.type),
                                            ]"
                                        >
                                            <svg
                                                v-if="notification.type === 'pengajuan_status_changed'"
                                                class="h-4 w-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                            >
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <svg
                                                v-else-if="notification.type === 'pengajuan_submitted'"
                                                class="h-4 w-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                            >
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                            </svg>
                                            <svg
                                                v-else
                                                class="h-4 w-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                aria-hidden="true"
                                            >
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div class="min-w-0 flex-1">
                                            <p
                                                class="text-sm text-neutral-900"
                                                :class="{ 'font-semibold': !notification.read_at }"
                                            >
                                                {{ getNotificationTitle(notification) }}
                                            </p>
                                            <p class="mt-0.5 truncate text-xs text-neutral-500">
                                                {{ getNotificationMessage(notification) }}
                                            </p>
                                            <p class="mt-1 text-xs text-neutral-400">
                                                {{ formatRelativeDate(notification.created_at) }}
                                            </p>
                                        </div>
                                        <div
                                            v-if="!notification.read_at"
                                            class="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary-500"
                                            aria-label="Belum dibaca"
                                        />
                                    </div>
                                </button>
                            </div>
                        </div>

                        <div class="border-t border-neutral-100 px-4 py-3">
                            <Link
                                :href="route('notifications.index')"
                                class="block text-center text-sm font-medium text-primary-600 hover:text-primary-700"
                                @click="isNotificationMenuOpen = false"
                            >
                                Lihat semua notifikasi
                            </Link>
                        </div>
                    </div>
                </div>

                <div class="relative">
                    <button
                        type="button"
                        class="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        aria-label="Menu pengguna"
                        :aria-expanded="isUserMenuOpen"
                        @click="toggleUserMenu"
                    >
                        {{ userInitial }}
                    </button>

                    <div
                        v-if="isUserMenuOpen"
                        class="absolute right-0 z-50 mt-2 w-52 rounded-lg border border-neutral-200 bg-white shadow-lg animate-[fade-in_0.2s_ease-out]"
                    >
                        <div class="border-b border-neutral-100 px-4 py-2.5">
                            <p class="truncate text-sm font-medium text-neutral-900">{{ userName }}</p>
                            <p class="truncate text-xs text-neutral-500">{{ userEmail }}</p>
                        </div>
                        <div class="py-1">
                            <button
                                type="button"
                                class="flex w-full items-center gap-3 px-4 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-primary-600 focus:bg-neutral-50 focus:text-primary-600 focus:outline-none"
                                @click="goToProfile"
                            >
                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                Profil
                            </button>
                            <Link
                                :href="route('logout')"
                                method="post"
                                as="button"
                                class="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 transition-colors hover:bg-red-50 hover:text-red-700 focus:bg-red-50 focus:text-red-700 focus:outline-none"
                                @click="isUserMenuOpen = false"
                            >
                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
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
import { computed, onMounted, onUnmounted, ref } from "vue";
import { Link, router, usePage } from "@inertiajs/vue3";

interface NotificationItem {
    id: number;
    type: string;
    title?: string | null;
    message?: string | null;
    data: Record<string, unknown>;
    read_at: string | null;
    created_at: string;
}

interface AuthUser {
    name: string;
    email: string | null;
    unread_notifications_count: number;
    notifications: NotificationItem[];
}

const emit = defineEmits<{ "toggle-navigation": [] }>();

const page = usePage<{
    auth: {
        user: AuthUser | null;
    };
}>();

const statusLabels: Record<string, string> = {
    draft: "Draf",
    submitted: "Dikirim",
    processing: "Diproses",
    approved: "Disetujui",
    rejected: "Ditolak",
};

const headerActionsRef = ref<HTMLElement | null>(null);
const isUserMenuOpen = ref(false);
const isNotificationMenuOpen = ref(false);

const currentUser = computed(() => page.props.auth?.user ?? null);
const userName = computed(() => currentUser.value?.name ?? "Pengguna");
const userEmail = computed(() => currentUser.value?.email?.trim() || "Akun Warga");
const userInitial = computed(() => {
    const trimmedName = userName.value.trim();
    return trimmedName ? trimmedName.charAt(0).toUpperCase() : "P";
});
const unreadCount = computed(() => currentUser.value?.unread_notifications_count ?? 0);
const notifications = computed(() => currentUser.value?.notifications ?? []);

const toggleUserMenu = () => {
    isUserMenuOpen.value = !isUserMenuOpen.value;
    if (isUserMenuOpen.value) {
        isNotificationMenuOpen.value = false;
    }
};

const toggleNotificationMenu = () => {
    isNotificationMenuOpen.value = !isNotificationMenuOpen.value;
    if (isNotificationMenuOpen.value) {
        isUserMenuOpen.value = false;
    }
};

const goToProfile = () => {
    isUserMenuOpen.value = false;
    router.get(route("profile.edit"));
};

const getNotificationUrl = (notification: NotificationItem): string | null => {
    const applicationId = notification.data?.pengajuan_id;
    if (applicationId) {
        return route("pengajuan.show", applicationId as number | string);
    }

    return null;
};

const handleNotificationClick = (notification: NotificationItem) => {
    const targetUrl = getNotificationUrl(notification);
    isNotificationMenuOpen.value = false;

    if (!notification.read_at) {
        router.post(
            route("notifications.mark-read", notification.id),
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    if (targetUrl) {
                        router.visit(targetUrl);
                    }
                },
            },
        );
        return;
    }

    if (targetUrl) {
        router.visit(targetUrl);
    }
};

const markAllAsRead = () => {
    isNotificationMenuOpen.value = false;
    router.post(
        route("notifications.mark-all-read"),
        {},
        {
            preserveScroll: true,
        },
    );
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

const handleClickOutside = (event: MouseEvent) => {
    if (headerActionsRef.value && !headerActionsRef.value.contains(event.target as Node)) {
        isUserMenuOpen.value = false;
        isNotificationMenuOpen.value = false;
    }
};

const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
        isUserMenuOpen.value = false;
        isNotificationMenuOpen.value = false;
    }
};

onMounted(() => {
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
    document.removeEventListener("click", handleClickOutside);
    document.removeEventListener("keydown", handleKeydown);
});
</script>

<style scoped>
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
