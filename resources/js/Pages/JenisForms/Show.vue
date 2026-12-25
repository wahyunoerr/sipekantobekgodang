<template>
    <div>
        <Head title="Detail Jenis Form" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Detail Jenis Form</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Informasi lengkap kategori formulir layanan surat.</p>
            </template>

            <div class="mx-auto max-w-2xl">
                <div class="card-base p-6 sm:p-8">
                    <dl class="space-y-4">
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Nama Jenis Form</dt>
                            <dd class="mt-2 text-2xl font-bold text-neutral-900">{{ formType.name }}</dd>
                        </div>
                        <div v-if="typeof formType.jenis_surats_count === 'number'">
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Jumlah Jenis Surat</dt>
                            <dd class="mt-1">
                                <span class="badge-neutral">{{ formType.jenis_surats_count }} jenis surat</span>
                            </dd>
                        </div>
                    </dl>

                    <div class="mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                        <Link :href="route('jenis-forms.index')" class="btn-secondary text-center">
                            Kembali
                        </Link>
                        <Link :href="route('jenis-forms.edit', formType.id)" class="btn-primary text-center">
                            Ubah Jenis Form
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

interface FormTypeDetail {
    id: number;
    name: string;
    jenis_surats_count?: number;
}

interface FormTypesShowProps {
    jenisForm: FormTypeDetail;
    [key: string]: unknown;
}

const page = usePage<FormTypesShowProps>();
const formType = computed(() => page.props.jenisForm);
</script>
