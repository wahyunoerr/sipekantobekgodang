<script setup lang="ts">
import { Link, usePage } from "@inertiajs/vue3";
import { computed, onUnmounted, ref, watch } from "vue";

interface NavigationItem {
    label: string;
    href: string;
    matchPath: string;
}

interface AuthUser {
    name?: string;
    roles?: string[];
    unread_notifications_count?: number;
}

const isMobileMenuOpen = ref(false);
const page = usePage();

const authUser = computed<AuthUser | null>(() => {
    return (page.props.auth as { user?: AuthUser | null } | undefined)?.user ?? null;
});

const isAdmin = computed(() => authUser.value?.roles?.includes("admin") ?? false);
const unreadNotificationsCount = computed(() => authUser.value?.unread_notifications_count ?? 0);
const currentPath = computed(() => page.url.split("?")[0].split("#")[0] || "/");

watch(
    () => page.url,
    () => {
        isMobileMenuOpen.value = false;
    },
);

const navigationItems = computed<NavigationItem[]>(() => [
    { label: "Beranda", href: route("home"), matchPath: "/" },
    { label: "Profil", href: route("public.profile"), matchPath: "/profil-kelurahan" },
    { label: "Pelayanan", href: `${route("home")}#pelayanan`, matchPath: "/#pelayanan" },
    { label: "Formulir", href: route("public.formulir-pengantar"), matchPath: "/formulir-pengantar" },
    { label: "Berita", href: route("public.news"), matchPath: "/berita" },
    { label: "Kegiatan", href: route("public.activities"), matchPath: "/kegiatan" },
]);

const isNavItemActive = (item: NavigationItem): boolean => {
    if (item.matchPath === "/#pelayanan") {
        return page.url.includes("#pelayanan");
    }

    if (item.matchPath === "/") {
        return currentPath.value === "/" && !page.url.includes("#pelayanan");
    }

    return currentPath.value.startsWith(item.matchPath);
};

const closeMobileMenu = () => {
    isMobileMenuOpen.value = false;
};

const handleEscapeKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
        closeMobileMenu();
    }
};

watch(isMobileMenuOpen, (isOpen) => {
    if (typeof document === "undefined") {
        return;
    }

    if (isOpen) {
        document.addEventListener("keydown", handleEscapeKey);
    } else {
        document.removeEventListener("keydown", handleEscapeKey);
    }
});

onUnmounted(() => {
    if (typeof document !== "undefined") {
        document.removeEventListener("keydown", handleEscapeKey);
    }
});
</script>

<template>
    <header class="print:hidden sticky top-0 z-50 border-b border-neutral-200 bg-white/95 text-neutral-950 backdrop-blur-xl">
        <Teleport to="body">
            <button
                v-if="isMobileMenuOpen"
                type="button"
                aria-label="Tutup menu"
                class="fixed inset-0 z-40 bg-neutral-950/30 lg:hidden"
                @click="closeMobileMenu"
            />
        </Teleport>
        <div class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[88px] lg:px-8">
            <Link :href="route('home')" aria-label="Beranda Kelurahan Tobekgodang" class="flex shrink-0 items-center gap-3">
                <img src="/tobekgodang.png" alt="Logo Kelurahan Tobekgodang" class="h-auto w-28 object-contain sm:w-32" />
            </Link>

            <nav class="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
                <Link
                    v-for="item in navigationItems"
                    :key="item.matchPath"
                    :href="item.href"
                    :aria-current="isNavItemActive(item) ? 'page' : undefined"
                    :class="[
                        'rounded-full px-4 py-2 text-sm font-semibold transition',
                        isNavItemActive(item)
                            ? 'bg-primary-50 text-primary-700'
                            : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950',
                    ]"
                >
                    {{ item.label }}
                </Link>
            </nav>

            <div class="hidden items-center gap-2 lg:flex">
                <template v-if="authUser">
                    <Link
                        :href="route('notifications.index')"
                        class="relative flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 transition hover:bg-neutral-100 hover:text-primary-700"
                        :aria-label="
                            unreadNotificationsCount > 0
                                ? `Notifikasi (${unreadNotificationsCount} belum dibaca)`
                                : 'Notifikasi'
                        "
                    >
                        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        <span
                            v-if="unreadNotificationsCount > 0"
                            class="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white"
                        >
                            {{ unreadNotificationsCount > 9 ? "9+" : unreadNotificationsCount }}
                        </span>
                    </Link>
                    <Link
                        :href="route('pengajuan.riwayat')"
                        class="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:border-neutral-400"
                    >
                        Riwayat
                    </Link>
                    <Link
                        :href="route('profile.edit')"
                        class="rounded-full px-3 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950"
                    >
                        Profil
                    </Link>
                    <Link
                        v-if="isAdmin"
                        :href="route('dashboard')"
                        class="rounded-full bg-neutral-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-neutral-800"
                    >
                        Dashboard
                    </Link>
                    <Link
                        :href="route('logout')"
                        method="post"
                        as="button"
                        class="rounded-full px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 hover:text-red-700"
                    >
                        Keluar
                    </Link>
                </template>
                <template v-else>
                    <Link
                        :href="route('login')"
                        class="rounded-full px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950"
                    >
                        Masuk
                    </Link>
                    <Link
                        :href="route('register')"
                        class="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:border-neutral-400"
                    >
                        Buat Akun
                    </Link>
                    <Link
                        :href="`${route('home')}#pelayanan`"
                        class="rounded-full bg-primary-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-primary-700"
                    >
                        Layanan Surat
                    </Link>
                </template>
            </div>

            <div class="flex items-center gap-2 lg:hidden">
                <Link
                    v-if="authUser"
                    :href="route('notifications.index')"
                    class="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-300 text-neutral-800"
                    :aria-label="
                        unreadNotificationsCount > 0
                            ? `Notifikasi (${unreadNotificationsCount} belum dibaca)`
                            : 'Notifikasi'
                    "
                >
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    <span
                        v-if="unreadNotificationsCount > 0"
                        class="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white"
                    >
                        {{ unreadNotificationsCount > 9 ? "9+" : unreadNotificationsCount }}
                    </span>
                </Link>
                <button
                    type="button"
                    class="shrink-0 rounded-xl border border-neutral-300 p-3 text-neutral-800"
                    :aria-expanded="isMobileMenuOpen"
                    aria-controls="mobile-navigation"
                    :aria-label="isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'"
                    @click="isMobileMenuOpen = !isMobileMenuOpen"
                >
                    <svg aria-hidden="true" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            :d="isMobileMenuOpen ? 'M6 6l12 12M6 18L18 6' : 'M4 6h16M4 12h16M4 18h16'"
                        />
                    </svg>
                </button>
            </div>
        </div>

        <div v-if="isMobileMenuOpen" id="mobile-navigation" class="border-t border-neutral-200 bg-white px-4 pb-5 pt-3 lg:hidden">
            <nav class="mx-auto grid max-w-7xl gap-1" aria-label="Navigasi mobile">
                <Link
                    v-for="item in navigationItems"
                    :key="item.matchPath"
                    :href="item.href"
                    :aria-current="isNavItemActive(item) ? 'page' : undefined"
                    :class="[
                        'rounded-xl px-4 py-3 text-sm font-semibold transition',
                        isNavItemActive(item) ? 'bg-primary-50 text-primary-700' : 'text-neutral-700 hover:bg-neutral-100',
                    ]"
                    @click="closeMobileMenu"
                >
                    {{ item.label }}
                </Link>
                <div class="mt-2 grid gap-2 border-t border-neutral-200 pt-4">
                    <template v-if="authUser">
                        <Link
                            v-if="isAdmin"
                            :href="route('dashboard')"
                            class="rounded-xl bg-neutral-950 px-4 py-3 text-center text-sm font-bold text-white"
                            @click="closeMobileMenu"
                        >
                            Dashboard
                        </Link>
                        <Link
                            :href="route('pengajuan.riwayat')"
                            class="rounded-xl bg-primary-600 px-4 py-3 text-center text-sm font-bold text-white"
                            @click="closeMobileMenu"
                        >
                            Riwayat Surat
                        </Link>
                        <Link
                            :href="route('notifications.index')"
                            class="flex items-center justify-center gap-2 rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800"
                            @click="closeMobileMenu"
                        >
                            <span>Notifikasi</span>
                            <span
                                v-if="unreadNotificationsCount > 0"
                                class="inline-flex rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white"
                            >
                                {{ unreadNotificationsCount > 9 ? "9+" : unreadNotificationsCount }}
                            </span>
                        </Link>
                        <div class="grid grid-cols-2 gap-2">
                            <Link
                                :href="route('profile.edit')"
                                class="rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800"
                                @click="closeMobileMenu"
                            >
                                Profil
                            </Link>
                            <Link
                                :href="route('logout')"
                                method="post"
                                as="button"
                                class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-700"
                                @click="closeMobileMenu"
                            >
                                Keluar
                            </Link>
                        </div>
                    </template>
                    <template v-else>
                        <div class="grid grid-cols-2 gap-2">
                            <Link
                                :href="route('login')"
                                class="rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800"
                                @click="closeMobileMenu"
                            >
                                Masuk
                            </Link>
                            <Link
                                :href="route('register')"
                                class="rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800"
                                @click="closeMobileMenu"
                            >
                                Buat Akun
                            </Link>
                        </div>
                        <Link
                            :href="`${route('home')}#pelayanan`"
                            class="rounded-xl bg-primary-600 px-4 py-3 text-center text-sm font-bold text-white"
                            @click="closeMobileMenu"
                        >
                            Layanan Surat
                        </Link>
                    </template>
                </div>
            </nav>
        </div>
    </header>
</template>
