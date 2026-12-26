<template>
    <div>
        <Head title="Tambah Jenis Surat" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Tambah Jenis Surat</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Tambahkan layanan surat baru beserta jenis form dan persyaratannya.</p>
            </template>

            <div class="mx-auto max-w-3xl">
                <div class="card-base p-6 sm:p-8">
                    <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-6">
                        <BaseInput
                            id="name"
                            name="name"
                            v-model="form.name"
                            label="Nama Jenis Surat"
                            placeholder="Contoh: Surat Keterangan Domisili"
                            required
                            autofocus
                            :has-error="Boolean(form.errors.name)"
                            :error-message="form.errors.name"
                        />

                        <div>
                            <label for="form_id" class="label-base">
                                Jenis Form <span class="ml-0.5 text-red-500">*</span>
                            </label>
                            <select
                                id="form_id"
                                name="form_id"
                                v-model="form.form_id"
                                required
                                class="input-base mt-1"
                                :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': Boolean(form.errors.form_id) }"
                            >
                                <option value="" disabled>Pilih jenis form</option>
                                <option v-for="formType in formTypes" :key="formType.id" :value="formType.id">
                                    {{ formType.name }}
                                </option>
                            </select>
                            <p v-if="formTypes.length === 0" class="mt-2 text-xs text-amber-700">
                                Belum ada jenis form.
                                <Link :href="route('jenis-forms.create')" class="font-semibold underline hover:text-amber-900">
                                    Tambah jenis form terlebih dahulu →
                                </Link>
                            </p>
                            <p v-if="form.errors.form_id" class="mt-1 text-xs text-red-600">
                                {{ form.errors.form_id }}
                            </p>
                        </div>

                        <div>
                            <span class="label-base">Persyaratan</span>
                            <div
                                v-if="requirements.length > 0"
                                class="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2"
                            >
                                <label
                                    v-for="requirement in requirements"
                                    :key="requirement.id"
                                    :for="`requirement-${requirement.id}`"
                                    class="flex cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-700 transition-colors hover:border-primary-300 hover:bg-primary-50/40"
                                    :class="{ 'border-primary-500 bg-primary-50/60 text-primary-900': form.persyaratan_ids.includes(requirement.id) }"
                                >
                                    <input
                                        :id="`requirement-${requirement.id}`"
                                        type="checkbox"
                                        :value="requirement.id"
                                        v-model="form.persyaratan_ids"
                                        class="h-4 w-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                                    />
                                    <span class="font-medium">{{ requirement.name }}</span>
                                </label>
                            </div>
                            <p v-else class="mt-1 text-sm text-neutral-500">
                                Belum ada data persyaratan yang tersedia.
                                <Link :href="route('persyaratan.create')" class="font-semibold text-primary-600 underline hover:text-primary-700">
                                    Tambah persyaratan →
                                </Link>
                            </p>
                            <p v-if="form.errors.persyaratan_ids" class="mt-1 text-xs text-red-600">
                                {{ form.errors.persyaratan_ids }}
                            </p>
                        </div>

                        <div class="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                            <Link :href="route('jenis-surats.index')" class="btn-secondary text-center">
                                Kembali
                            </Link>
                            <BaseButton
                                type="submit"
                                variant="primary"
                                :is-loading="form.processing"
                                :disabled="form.processing"
                            >
                                Simpan Jenis Surat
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
import { Head, Link, useForm, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';

interface OptionItem {
    id: number;
    name: string;
}

interface LetterTypesCreateProps {
    forms: OptionItem[];
    persyaratans: OptionItem[];
    [key: string]: unknown;
}

const page = usePage<LetterTypesCreateProps>();
const formTypes = computed(() => page.props.forms ?? []);
const requirements = computed(() => page.props.persyaratans ?? []);

const form = useForm({
    name: '',
    form_id: '' as string | number,
    persyaratan_ids: [] as number[],
});

const getFirstErrorMessage = (errors: Record<string, string | string[]>, fallback: string) => {
    const value = Object.values(errors)[0];
    if (Array.isArray(value)) return value[0] || fallback;
    return value || fallback;
};

const submit = () => {
    if (form.processing) return;

    form.post(route('jenis-surats.store'), {
        preserveScroll: true,
        onError: (errors) => {
            toast.error(getFirstErrorMessage(errors, 'Gagal menambahkan jenis surat. Periksa kembali data Anda.'));
        },
    });
};
</script>
