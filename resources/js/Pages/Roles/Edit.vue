<template>
    <div>
        <Head title="Ubah Role" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Ubah Role</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Perbarui nama peran pengguna di sistem.</p>
            </template>

            <div class="mx-auto max-w-2xl">
                <div class="card-base p-6 sm:p-8">
                    <div
                        v-if="isCoreRole"
                        role="alert"
                        class="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
                    >
                        Role inti sistem (admin/warga) tidak dapat diubah namanya untuk menjaga keamanan akses aplikasi.
                    </div>
                    <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-6">
                        <BaseInput
                            id="name"
                            name="name"
                            v-model="form.name"
                            label="Nama Role"
                            placeholder="Masukkan nama role"
                            required
                            autofocus
                            :disabled="isCoreRole"
                            :has-error="Boolean(form.errors.name)"
                            :error-message="form.errors.name"
                        />

                        <div class="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                            <Link :href="route('roles.index')" class="btn-secondary text-center">
                                Kembali
                            </Link>
                            <BaseButton
                                v-if="!isCoreRole"
                                type="submit"
                                variant="primary"
                                :is-loading="form.processing"
                                :disabled="form.processing"
                            >
                                Simpan Perubahan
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

interface RoleDetail {
    id: number;
    name: string;
}

interface RolesEditProps {
    role: RoleDetail;
    [key: string]: unknown;
}

const coreRoleNames = ['admin', 'warga'];

const page = usePage<RolesEditProps>();
const role = computed(() => page.props.role);
const isCoreRole = computed(() => coreRoleNames.includes((role.value?.name ?? '').toLowerCase()));

const form = useForm({
    name: role.value?.name ?? '',
});

const getFirstErrorMessage = (errors: Record<string, string | string[]>, fallback: string) => {
    const value = errors.name ?? Object.values(errors)[0];
    if (Array.isArray(value)) return value[0] || fallback;
    return value || fallback;
};

const submit = () => {
    if (form.processing) return;

    form.put(route('roles.update', role.value.id), {
        preserveScroll: true,
        onSuccess: () => {
            toast.success('Role berhasil diperbarui.');
        },
        onError: (errors) => {
            toast.error(getFirstErrorMessage(errors, 'Gagal memperbarui role. Periksa kembali data Anda.'));
        },
    });
};
</script>
