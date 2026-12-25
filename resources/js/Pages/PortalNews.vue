<script setup lang="ts">
import { Head } from "@inertiajs/vue3";
import SiteHeader from "@/Components/landing/SiteHeader.vue";
import SiteFooter from "@/Components/landing/SiteFooter.vue";

interface NewsItem {
    title: string;
    category: string;
    excerpt: string;
    date: string;
}

const newsItems: NewsItem[] = [
    {
        title: "Informasi Pelayanan Administrasi Kelurahan",
        category: "Pengumuman",
        excerpt: "Ringkasan kebutuhan dan tahapan untuk berbagai layanan administrasi yang tersedia di portal.",
        date: "Informasi portal",
    },
];
</script>

<template>
    <div class="min-h-screen bg-surface-50">
        <Head title="Berita Kelurahan" />
        <SiteHeader />
        <main class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Berita &amp; Informasi</p>
            <h1 class="mt-3 text-4xl font-bold tracking-tight">Berita Kelurahan</h1>
            <div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                <article
                    v-for="item in newsItems"
                    :key="item.title"
                    class="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
                >
                    <span class="text-xs font-bold uppercase text-primary-600">{{ item.category }}</span>
                    <h2 class="mt-3 text-xl font-bold">{{ item.title }}</h2>
                    <p class="mt-3 text-sm leading-7 text-neutral-600">{{ item.excerpt }}</p>
                    <p class="mt-5 text-xs text-neutral-400">{{ item.date }}</p>
                </article>
            </div>
        </main>
        <SiteFooter />
    </div>
</template>
