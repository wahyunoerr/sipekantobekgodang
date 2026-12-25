<template>
    <div>
        <Head title="Detail Persyaratan" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Detail Persyaratan</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Informasi dokumen persyaratan beserta jenis surat yang menggunakannya.</p>
            </template>

            <div class="mx-auto max-w-2xl">
                <div class="card-base p-6 sm:p-8">
                    <dl class="space-y-6">
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Nama Persyaratan</dt>
                            <dd class="mt-2 text-2xl font-bold text-neutral-900">{{ requirement.name }}</dd>
                        </div>

                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                Digunakan oleh Jenis Surat ({{ relatedLetterTypes.length }})
                            </dt>
                            <dd class="mt-2">
                                <ul v-if="relatedLetterTypes.length > 0" class="flex flex-wrap gap-2">
                                    <li v-for="letterType in relatedLetterTypes" :key="letterType.id">
                                        <Link
                                            :href="route('jenis-surats.show', letterType.id)"
                                            class="badge-primary hover:bg-primary-200"
                                        >
                                            {{ letterType.name }}
                                        </Link>
                                    </li>
                                </ul>
                                <p v-else class="text-sm text-neutral-500">
                                    Persyaratan ini belum digunakan oleh jenis surat mana pun.
                                </p>
                            </dd>
                        </div>
                    </dl>

                    <div class="mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                        <Link :href="route('persyaratan.index')" class="btn-secondary text-center">
                            Kembali
                        </Link>
                        <Link :href="route('persyaratan.edit', requirement.id)" class="btn-primary text-center">
                            Ubah Persyaratan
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

interface LetterTypeSummary {
    id: number;
    name: string;
}

interface RequirementDetail {
    id: number;
    name: string;
    jenis_surats?: LetterTypeSummary[];
}

interface RequirementsShowProps {
    persyaratan: RequirementDetail;
    [key: string]: unknown;
}

const page = usePage<RequirementsShowProps>();
const requirement = computed(() => page.props.persyaratan);
const relatedLetterTypes = computed(() => requirement.value?.jenis_surats ?? []);
</script>
