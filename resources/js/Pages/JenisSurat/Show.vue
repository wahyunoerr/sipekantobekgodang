<template>
    <div>
        <Head title="Detail Jenis Surat" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Detail Jenis Surat</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Informasi lengkap jenis layanan surat dan persyaratannya.</p>
            </template>

            <div class="mx-auto max-w-2xl">
                <div class="card-base p-6 sm:p-8">
                    <dl class="space-y-6">
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Nama Jenis Surat</dt>
                            <dd class="mt-2 text-2xl font-bold text-neutral-900">{{ letterType.name }}</dd>
                        </div>

                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Jenis Form</dt>
                            <dd class="mt-1 text-sm font-medium text-neutral-900">
                                {{ letterType.form?.name || '-' }}
                            </dd>
                        </div>

                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Daftar Persyaratan</dt>
                            <dd class="mt-2">
                                <ul v-if="attachedRequirements.length > 0" class="flex flex-wrap gap-2">
                                    <li
                                        v-for="requirement in attachedRequirements"
                                        :key="requirement.id"
                                        class="badge-primary"
                                    >
                                        {{ requirement.name }}
                                    </li>
                                </ul>
                                <p v-else class="text-sm text-neutral-500">Belum ada persyaratan yang ditautkan.</p>
                            </dd>
                        </div>
                    </dl>

                    <div class="mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                        <Link :href="route('jenis-surats.index')" class="btn-secondary text-center">
                            Kembali
                        </Link>
                        <Link :href="route('jenis-surats.edit', letterType.id)" class="btn-primary text-center">
                            Ubah Jenis Surat
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    </div>
</template>

<script setup lang="ts">
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';

interface RequirementSummary {
    id: number;
    name: string;
}

interface LetterTypeDetail {
    id: number;
    name: string;
    form?: {
        id: number;
        name: string;
    } | null;
    persyaratans?: RequirementSummary[];
}

interface LetterTypesShowProps {
    jenisSurat: LetterTypeDetail;
    [key: string]: unknown;
}

const page = usePage<LetterTypesShowProps>();
const letterType = computed(() => page.props.jenisSurat);
const attachedRequirements = computed(() => letterType.value?.persyaratans ?? []);
</script>
