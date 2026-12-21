<script setup lang="ts">
import { Link, usePage } from '@inertiajs/vue3'
import { computed, ref, watch } from 'vue'

const open = ref(false)
const page = usePage()
const authUser = computed(() => (page.props.auth as { user?: { roles?: string[] } } | undefined)?.user)
const isAdmin = computed(() => authUser.value?.roles?.includes('admin') ?? false)

watch(() => page.url, () => { open.value = false })

const navigation = [
    { label: 'Beranda', href: '/' },
    { label: 'Profil', href: '/profil-kelurahan' },
    { label: 'Pelayanan', href: '/#pelayanan' },
    { label: 'Berita', href: '/berita' },
    { label: 'Kegiatan', href: '/kegiatan' },
]
</script>

<template>
    <header class="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 text-neutral-950 backdrop-blur-xl" @keydown.esc="open = false">
        <div class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[88px] lg:px-8">
            <Link href="/" aria-label="Beranda Kelurahan Tobek Godang" class="flex items-center gap-3">
                <img src="/tobekgodang.png" alt="Logo Kelurahan Tobek Godang" class="h-auto w-28 object-contain sm:w-32" />
            </Link>

            <nav class="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
                <Link v-for="item in navigation" :key="item.href" :href="item.href" class="rounded-full px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950">
                    {{ item.label }}
                </Link>
            </nav>

            <div class="hidden items-center gap-2 lg:flex">
                <template v-if="authUser">
                    <Link href="/pengajuan/riwayat" class="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800 hover:border-neutral-400">Riwayat</Link>
                    <Link v-if="isAdmin" :href="route('dashboard')" class="rounded-full bg-neutral-950 px-4 py-2 text-sm font-bold text-white">Dashboard</Link>
                </template>
                <template v-else>
                    <Link href="/login" class="rounded-full px-4 py-2 text-sm font-semibold text-neutral-700 hover:text-neutral-950">Masuk</Link>
                    <Link href="/pengajuan/riwayat" class="rounded-full bg-primary-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm">Layanan Surat</Link>
                </template>
            </div>

            <button type="button" class="shrink-0 rounded-xl border border-neutral-300 p-3 text-neutral-800 lg:hidden" :aria-expanded="open" aria-controls="mobile-navigation" :aria-label="open ? 'Tutup menu' : 'Buka menu'" @click="open = !open">
                <svg aria-hidden="true" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="open ? 'M6 6l12 12M6 18L18 6' : 'M4 6h16M4 12h16M4 18h16'" /></svg>
            </button>
        </div>

        <div v-if="open" id="mobile-navigation" class="border-t border-neutral-200 bg-white px-4 pb-5 pt-3 lg:hidden">
            <nav class="mx-auto grid max-w-7xl gap-1" aria-label="Navigasi mobile">
                <Link v-for="item in navigation" :key="item.href" :href="item.href" class="rounded-xl px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-neutral-100" @click="open = false">{{ item.label }}</Link>
                <div class="mt-2 grid gap-2 border-t border-neutral-200 pt-4">
                    <template v-if="authUser">
                        <Link v-if="isAdmin" :href="route('dashboard')" class="rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800">Dashboard</Link>
                    </template>
                    <div v-else class="grid grid-cols-2 gap-2">
                        <Link :href="route('login')" class="rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800">Masuk</Link>
                        <Link :href="route('register')" class="rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800">Buat akun</Link>
                    </div>
                    <Link :href="route('pengajuan.riwayat')" class="rounded-xl bg-primary-600 px-4 py-3 text-center text-sm font-bold text-white">{{ authUser ? 'Riwayat surat' : 'Layanan Surat' }}</Link>
                </div>
            </nav>
        </div>
    </header>
</template>
