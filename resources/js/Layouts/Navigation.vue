<template>
    <div class="print:hidden">
        <button
            v-if="mobileOpen"
            type="button"
            aria-label="Tutup menu"
            class="fixed inset-0 z-40 bg-neutral-950/30 lg:hidden"
            @click="emit('close')"
        />
        <aside
            :inert="!mobileOpen && !isDesktop ? true : undefined"
            :aria-hidden="!mobileOpen && !isDesktop ? 'true' : undefined"
            :class="[
                mobileOpen ? 'translate-x-0' : '-translate-x-full',
                'fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto border-r border-neutral-200 bg-white shadow-xl transition-transform duration-200 lg:translate-x-0 lg:shadow-sm',
            ]"
        >
            <div class="flex h-16 items-center justify-between border-b border-neutral-100 px-5">
                <Link :href="route('home')" class="flex items-center gap-3" @click="handleNavClick">
                    <div class="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1 shadow-sm">
                        <img src="/tobekgodang.png" alt="Logo Kelurahan Tobek Godang" class="h-full w-full object-contain" />
                    </div>
                    <span class="text-sm font-bold text-neutral-900">Tobek Godang</span>
                </Link>
                <button
                    type="button"
                    class="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 lg:hidden"
                    aria-label="Tutup menu"
                    @click="emit('close')"
                >
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <nav class="mt-6 space-y-1 px-3" aria-label="Navigasi samping">
                <template v-if="isAdmin">
                    <NavLink
                        :href="route('dashboard')"
                        :active="currentPath === '/dashboard'"
                        icon="dashboard"
                        @click="handleNavClick"
                    >
                        Dashboard
                    </NavLink>
                    <NavLink
                        :href="route('users.index')"
                        :active="currentPath.startsWith('/users')"
                        icon="users"
                        @click="handleNavClick"
                    >
                        Pengguna
                    </NavLink>
                    <NavLink
                        :href="route('roles.index')"
                        :active="currentPath.startsWith('/roles')"
                        icon="roles"
                        @click="handleNavClick"
                    >
                        Peran
                    </NavLink>
                    <NavLink
                        :href="route('notifications.index')"
                        :active="currentPath.startsWith('/notifications')"
                        icon="notifications"
                        @click="handleNavClick"
                    >
                        Notifikasi
                        <span
                            v-if="unreadCount > 0"
                            class="ml-1.5 inline-flex rounded-full bg-red-100 px-1.5 py-0.5 text-[11px] font-semibold text-red-700"
                        >
                            {{ unreadCount > 9 ? "9+" : unreadCount }}
                        </span>
                    </NavLink>

                    <div class="mt-4 border-t border-neutral-100 pt-4">
                        <div class="mb-2 flex items-center px-3">
                            <span class="rounded bg-surface-100 px-2 py-1 text-xs font-semibold uppercase text-neutral-600">
                                Layanan Surat
                            </span>
                        </div>
                        <NavLink
                            :href="route('jenis-forms.index')"
                            :active="currentPath.startsWith('/jenis-forms')"
                            icon="jenis-forms"
                            size="sm"
                            @click="handleNavClick"
                        >
                            Jenis Form
                        </NavLink>
                        <NavLink
                            :href="route('persyaratan.index')"
                            :active="currentPath.startsWith('/persyaratan')"
                            icon="persyaratan"
                            size="sm"
                            @click="handleNavClick"
                        >
                            Persyaratan
                        </NavLink>
                        <NavLink
                            :href="route('jenis-surats.index')"
                            :active="currentPath.startsWith('/jenis-surats')"
                            icon="jenis-surats"
                            size="sm"
                            @click="handleNavClick"
                        >
                            Jenis Surat
                        </NavLink>
                        <NavLink
                            :href="route('admin.pengajuan.index')"
                            :active="currentPath.startsWith('/admin/pengajuan')"
                            icon="pengajuan"
                            size="sm"
                            @click="handleNavClick"
                        >
                            Pengajuan Masuk
                        </NavLink>
                    </div>
                </template>
                <template v-else>
                    <NavLink
                        :href="route('home')"
                        :active="currentPath === '/'"
                        icon="dashboard"
                        @click="handleNavClick"
                    >
                        Beranda Portal
                    </NavLink>
                    <NavLink
                        :href="route('pengajuan.riwayat')"
                        :active="currentPath.startsWith('/pengajuan/riwayat')"
                        icon="pengajuan"
                        @click="handleNavClick"
                    >
                        Riwayat Pengajuan
                    </NavLink>
                    <NavLink
                        :href="route('notifications.index')"
                        :active="currentPath.startsWith('/notifications')"
                        icon="notifications"
                        @click="handleNavClick"
                    >
                        Notifikasi
                        <span
                            v-if="unreadCount > 0"
                            class="ml-1.5 inline-flex rounded-full bg-red-100 px-1.5 py-0.5 text-[11px] font-semibold text-red-700"
                        >
                            {{ unreadCount > 9 ? "9+" : unreadCount }}
                        </span>
                    </NavLink>
                    <NavLink
                        :href="route('profile.edit')"
                        :active="currentPath.startsWith('/profile')"
                        icon="profile"
                        @click="handleNavClick"
                    >
                        Profil Saya
                    </NavLink>
                </template>
            </nav>
        </aside>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { Link, usePage } from "@inertiajs/vue3";
import NavLink from "@/Components/ui/NavLink.vue";

const props = defineProps<{ mobileOpen: boolean }>();
const emit = defineEmits<{ close: [] }>();

const page = usePage<{
    auth: {
        user: {
            roles: string[];
            unread_notifications_count?: number;
        } | null;
    };
}>();

const isAdmin = computed(() => page.props.auth?.user?.roles?.includes("admin") ?? false);
const unreadCount = computed(() => page.props.auth?.user?.unread_notifications_count ?? 0);
const currentPath = computed(() => page.url.split("?")[0].split("#")[0] || "/");

const isDesktop = ref(false);
let desktopMediaQuery: MediaQueryList | null = null;
let previousBodyOverflow = "";
let hasLockedBody = false;

const lockBodyScroll = () => {
    if (typeof document === "undefined" || hasLockedBody) {
        return;
    }
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    hasLockedBody = true;
};

const unlockBodyScroll = () => {
    if (typeof document === "undefined" || !hasLockedBody) {
        return;
    }
    document.body.style.overflow = previousBodyOverflow;
    hasLockedBody = false;
};

const handleViewportChange = (event: MediaQueryListEvent) => {
    isDesktop.value = event.matches;
    if (event.matches) {
        unlockBodyScroll();
    } else if (props.mobileOpen) {
        lockBodyScroll();
    }
};

const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && props.mobileOpen) {
        emit("close");
    }
};

watch(
    () => props.mobileOpen,
    (isOpen) => {
        if (isOpen && !isDesktop.value) {
            lockBodyScroll();
        } else {
            unlockBodyScroll();
        }
    },
    { immediate: true },
);

onMounted(() => {
    if (typeof window !== "undefined") {
        desktopMediaQuery = window.matchMedia("(min-width: 1024px)");
        isDesktop.value = desktopMediaQuery.matches;
        if (isDesktop.value) {
            unlockBodyScroll();
        }
        desktopMediaQuery.addEventListener("change", handleViewportChange);
    }
    document.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
    desktopMediaQuery?.removeEventListener("change", handleViewportChange);
    desktopMediaQuery = null;
    document.removeEventListener("keydown", handleKeydown);
    unlockBodyScroll();
});

const handleNavClick = () => {
    emit("close");
};
</script>
