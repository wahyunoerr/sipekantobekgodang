<script setup lang="ts">
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue'
import { Head, usePage, Link } from '@inertiajs/vue3'

const jenisSurat = (usePage().props as any).jenisSurat
</script>

<template>
    <Head title="Detail Jenis Surat" />
    <AuthenticatedLayout>
        <template #header>Detail Jenis Surat</template>
        <div class="card-base p-6">
            <p class="text-xs font-bold uppercase text-neutral-500">Jenis Surat</p>
            <h1 class="mt-2 text-2xl font-bold text-neutral-950">{{ jenisSurat.name }}</h1>
            <p class="mt-3 text-sm text-neutral-600">Form: {{ jenisSurat.form?.name || '-' }}</p>
            <Link href="/jenis-surats" class="btn-secondary mt-6 inline-flex">Kembali</Link>
        </div>
    </AuthenticatedLayout>
</template>
