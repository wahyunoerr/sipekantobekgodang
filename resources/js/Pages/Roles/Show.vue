<script setup lang="ts">
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue'
import { Head, usePage, Link } from '@inertiajs/vue3'

const role = (usePage().props as any).role
</script>

<template>
    <Head title="Detail Role" />
    <AuthenticatedLayout>
        <template #header>Detail Role</template>
        <div class="card-base p-6">
            <p class="text-xs font-bold uppercase text-neutral-500">Nama Role</p>
            <h1 class="mt-2 text-2xl font-bold text-neutral-950">{{ role.name }}</h1>
            <Link href="/roles" class="btn-secondary mt-6 inline-flex">Kembali</Link>
        </div>
    </AuthenticatedLayout>
</template>
