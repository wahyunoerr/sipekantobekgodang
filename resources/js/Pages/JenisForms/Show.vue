<script setup lang="ts">
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue'
import { Head, usePage, Link } from '@inertiajs/vue3'

const jenisForm = (usePage().props as any).jenisForm
</script>

<template>
    <Head title="Detail Jenis Form" />
    <AuthenticatedLayout>
        <template #header>Detail Jenis Form</template>
        <div class="card-base p-6">
            <p class="text-xs font-bold uppercase text-neutral-500">Nama</p>
            <h1 class="mt-2 text-2xl font-bold text-neutral-950">{{ jenisForm.name }}</h1>
            <Link href="/jenis-forms" class="btn-secondary mt-6 inline-flex">Kembali</Link>
        </div>
    </AuthenticatedLayout>
</template>
