<template>
    <div>
        <Head title="Tambah Persyaratan" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Tambah Persyaratan</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Tambahkan dokumen persyaratan baru untuk pengajuan surat.</p>
            </template>

            <div class="mx-auto max-w-2xl">
                <div class="card-base p-6 sm:p-8">
                    <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-6">
                        <BaseInput
                            id="name"
                            name="name"
                            v-model="form.name"
                            label="Nama Persyaratan"
                            placeholder="Contoh: Fotokopi KTP"
                            required
                            autofocus
                            :has-error="Boolean(form.errors.name)"
                            :error-message="form.errors.name"
                        />

                        <div class="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                            <Link :href="route('persyaratan.index')" class="btn-secondary text-center">
                                Kembali
                            </Link>
                            <BaseButton
                                type="submit"
                                variant="primary"
                                :is-loading="form.processing"
                                :disabled="form.processing"
                            >
                                Simpan Persyaratan
                            </BaseButton>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    </div>
</template>

<script setup lang="ts">
import BaseButton from '@/Components/ui/BaseButton.vue';
import BaseInput from '@/Components/ui/BaseInput.vue';
import { toast } from '@/composables/useToast';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, useForm } from '@inertiajs/vue3';

const form = useForm({
    name: '',
});

const getFirstErrorMessage = (errors: Record<string, string | string[]>, fallback: string) => {
    const value = errors.name ?? Object.values(errors)[0];
    if (Array.isArray(value)) return value[0] || fallback;
    return value || fallback;
};

const submit = () => {
    if (form.processing) return;

    form.post(route('persyaratan.store'), {
        preserveScroll: true,
        onSuccess: () => {
            toast.success('Persyaratan berhasil ditambahkan.');
        },
        onError: (errors) => {
            toast.error(getFirstErrorMessage(errors, 'Gagal menambahkan persyaratan. Periksa kembali data Anda.'));
        },
    });
};
</script>
