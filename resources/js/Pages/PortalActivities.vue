<script setup lang="ts">
import { Head } from "@inertiajs/vue3";
import PortalLayout from "@/Layouts/PortalLayout.vue";

interface ActivityItem {
    title: string;
    description: string;
}

const activityItems: ActivityItem[] = [
    {
        title: "Pelayanan Administrasi Warga",
        description: "Aktivitas layanan administrasi yang dapat diakses melalui portal pengajuan surat.",
    },
    {
        title: "Informasi dan Edukasi Publik",
        description: "Aktivitas komunikasi kelurahan untuk penyampaian informasi dan pengumuman kepada warga.",
    },
];
</script>

<template>
    <div class="bg-white">
        <Head title="Kegiatan Kelurahan" />

        <PortalLayout full-bleed>
            <div class="bg-white">
                <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Aktivitas Kelurahan</p>
                    <h1 class="mt-3 text-4xl font-bold tracking-tight">Kegiatan Pelayanan</h1>
                    <div class="mt-8 grid gap-5 md:grid-cols-2">
                        <article
                            v-for="item in activityItems"
                            :key="item.title"
                            class="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8"
                        >
                            <h2 class="text-xl font-bold">{{ item.title }}</h2>
                            <p class="mt-3 leading-7 text-neutral-600">{{ item.description }}</p>
                        </article>
                    </div>
                </div>
            </div>
        </PortalLayout>
    </div>
</template>
