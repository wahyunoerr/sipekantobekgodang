<script setup lang="ts">
import { Link } from "@inertiajs/vue3";

const currentYear = new Date().getFullYear();
</script>

<template>
    <footer class="border-t border-white/10 bg-neutral-950 text-white">
        <div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-16">
            <div>
                <div class="flex flex-wrap items-center gap-4">
                    <Link
                        :href="route('home')"
                        aria-label="Beranda Kelurahan Tobek Godang"
                        class="inline-flex rounded-xl border border-neutral-200 bg-white px-3 py-2 shadow-sm"
                    >
                        <img src="/tobekgodang.png" alt="Logo Tobek Godang" class="h-auto w-40 object-contain" />
                    </Link>
                    <div>
                        <p class="text-xs uppercase tracking-[0.2em] text-primary-300">Portal Resmi</p>
                        <p class="mt-1 font-bold">Kelurahan Tobek Godang</p>
                    </div>
                </div>
                <p class="mt-5 max-w-md text-sm leading-7 text-neutral-400">
                    Portal informasi, pelayanan, dan pengajuan surat Kelurahan Tobek Godang yang mudah diakses warga.
                </p>
            </div>
            <div>
                <p class="text-sm font-bold">Navigasi</p>
                <div class="mt-4 grid gap-3 text-sm text-neutral-400">
                    <Link :href="route('public.profile')" class="hover:text-white">Profil Kelurahan</Link>
                    <Link :href="route('public.news')" class="hover:text-white">Berita</Link>
                    <Link :href="route('public.activities')" class="hover:text-white">Kegiatan</Link>
                </div>
            </div>
            <div>
                <p class="text-sm font-bold">Layanan</p>
                <div class="mt-4 grid gap-3 text-sm text-neutral-400">
                    <Link :href="`${route('home')}#pelayanan`" class="hover:text-white">Jenis Pelayanan</Link>
                    <Link :href="route('login')" class="hover:text-white">Masuk Warga</Link>
                    <Link :href="route('register')" class="hover:text-white">Daftar Akun</Link>
                </div>
            </div>
        </div>
        <div class="border-t border-white/10">
            <div class="mx-auto max-w-7xl px-4 py-5 text-xs text-neutral-500 sm:px-6 lg:px-8">
                © {{ currentYear }} Kelurahan Tobek Godang
            </div>
        </div>
    </footer>
</template>
