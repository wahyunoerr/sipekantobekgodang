<template>
    <div>
        <Head title="Tentang Aplikasi" />

        <AuthenticatedLayout>
            <template #header>
                <div>
                    <p class="text-caption uppercase text-primary-600">Tentang Kelurahan</p>
                    <h1 class="mt-2 text-3xl font-bold tracking-tight text-neutral-900">Portal Tobek Godang</h1>
                </div>
            </template>

            <div class="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)]">
                <section class="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Portal resmi</p>
                    <h2 class="mt-3 text-2xl font-bold tracking-tight text-neutral-900">
                        Informasi dan layanan warga dalam satu tempat.
                    </h2>
                    <p class="mt-4 max-w-2xl text-sm leading-7 text-neutral-600">
                        Portal Kelurahan Tobek Godang menyediakan akses informasi kelurahan, kegiatan, dan layanan
                        pengajuan surat dengan alur yang jelas dan mudah diikuti.
                    </p>
                </section>

                <aside class="rounded-2xl bg-neutral-950 p-6 text-white shadow-sm sm:p-8">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-300">Layanan warga</p>
                    <ul class="mt-5 grid gap-4 text-sm text-neutral-200">
                        <li class="border-t border-white/10 pt-4">Profil dan informasi kelurahan</li>
                        <li class="border-t border-white/10 pt-4">Berita dan kegiatan warga</li>
                        <li class="border-t border-white/10 pt-4">Pengajuan serta pemantauan surat</li>
                    </ul>
                </aside>
            </div>
        </AuthenticatedLayout>
    </div>
</template>

<script setup lang="ts">
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.vue";
import { Head } from "@inertiajs/vue3";
</script>
