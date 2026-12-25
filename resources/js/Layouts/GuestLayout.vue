<template>
    <div class="relative min-h-screen animate-fade-in overflow-hidden bg-neutral-950 px-4 py-6 sm:px-6 sm:py-10 lg:flex lg:items-center lg:justify-center lg:px-8">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(99,102,241,.22),transparent_28%),radial-gradient(circle_at_85%_80%,rgba(16,185,129,.10),transparent_24%)]" />
        <div class="relative mx-auto w-full max-w-lg animate-slide-up overflow-hidden rounded-3xl border border-white/10 bg-white shadow-[0_32px_90px_rgba(0,0,0,.38)] lg:grid lg:max-w-5xl lg:grid-cols-[.82fr_1.18fr]">
            <aside class="hidden min-h-[620px] flex-col justify-between gap-12 bg-neutral-950 p-10 text-white lg:flex">
                <div>
                    <p class="text-xs font-bold uppercase tracking-[0.22em] text-primary-300">Portal Warga</p>
                    <h2 class="mt-4 text-4xl font-bold leading-tight">Tobek Godang lebih dekat.</h2>
                    <p class="mt-4 max-w-sm text-sm leading-7 text-neutral-300">
                        Akses layanan informasi dan pengajuan surat dalam satu akun warga.
                    </p>
                </div>
                <div class="space-y-4">
                    <p class="text-sm leading-6 text-neutral-300">
                        Ajukan surat dan pantau statusnya melalui portal warga.
                    </p>
                    <p class="border-t border-white/10 pt-4 text-xs text-neutral-400">Kelurahan Tobek Godang</p>
                </div>
            </aside>

            <div class="min-w-0 bg-white">
                <div class="px-5 py-7 sm:px-9 sm:py-9 lg:px-12 lg:py-10">
                    <div class="mb-8 flex items-center justify-between gap-4">
                        <Link :href="route('home')" aria-label="Beranda Kelurahan Tobek Godang" class="inline-flex shrink-0 rounded-lg">
                            <ApplicationLogo class="h-auto w-36 sm:w-44" />
                        </Link>
                        <Link :href="route('home')" class="rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700">
                            Beranda
                        </Link>
                    </div>
                    <Transition name="page" mode="out-in">
                        <div :key="page.url">
                            <slot />
                        </div>
                    </Transition>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import ApplicationLogo from "@/Components/ApplicationLogo.vue";
import { Link, usePage } from "@inertiajs/vue3";

const page = usePage();
</script>
