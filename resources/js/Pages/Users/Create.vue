<template>
    <div>
        <Head title="Tambah Pengguna" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Tambah Pengguna</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Tambahkan akun pengguna baru beserta data identitas dan perannya.</p>
            </template>

            <div class="mx-auto max-w-3xl">
                <div class="card-base p-6 sm:p-8">
                    <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-6">
                        <div class="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                            <BaseInput
                                id="name"
                                name="name"
                                v-model="form.name"
                                label="Nama Lengkap"
                                placeholder="Masukkan nama lengkap"
                                required
                                autocomplete="name"
                                :has-error="Boolean(form.errors.name)"
                                :error-message="form.errors.name"
                            />

                            <BaseInput
                                id="email"
                                name="email"
                                type="email"
                                v-model="form.email"
                                :label="isAdminRole ? 'Alamat Email' : 'Alamat Email (opsional)'"
                                :placeholder="isAdminRole ? 'nama@email.com' : 'nama@email.com (boleh dikosongkan)'"
                                :required="isAdminRole"
                                autocomplete="email"
                                :has-error="Boolean(form.errors.email)"
                                :error-message="form.errors.email"
                            />

                            <div class="mb-4">
                                <label for="role" class="label-base">
                                    Peran <span class="ml-0.5 text-red-500">*</span>
                                </label>
                                <select
                                    id="role"
                                    name="role"
                                    v-model="form.role"
                                    required
                                    class="input-base mt-1"
                                    :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': Boolean(form.errors.role) }"
                                >
                                    <option value="" disabled>Pilih peran pengguna</option>
                                    <option v-for="role in roles" :key="role.id" :value="role.name">
                                        {{ role.name }}
                                    </option>
                                </select>
                                <p v-if="form.errors.role" class="mt-1 text-xs text-red-600">
                                    {{ form.errors.role }}
                                </p>
                            </div>

                            <div class="mb-4">
                                <label for="jenis_kelamin" class="label-base">
                                    Jenis Kelamin <span v-if="!isAdminRole" class="ml-0.5 text-red-500">*</span>
                                </label>
                                <select
                                    id="jenis_kelamin"
                                    name="jenis_kelamin"
                                    v-model="form.jenis_kelamin"
                                    :required="!isAdminRole"
                                    class="input-base mt-1"
                                    :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': Boolean(form.errors.jenis_kelamin) }"
                                >
                                    <option value="" :disabled="!isAdminRole">Pilih jenis kelamin</option>
                                    <option value="L">Laki-laki</option>
                                    <option value="P">Perempuan</option>
                                </select>
                                <p v-if="form.errors.jenis_kelamin" class="mt-1 text-xs text-red-600">
                                    {{ form.errors.jenis_kelamin }}
                                </p>
                            </div>

                            <BaseInput
                                id="nik"
                                name="nik"
                                v-model="form.nik"
                                :label="isAdminRole ? 'NIK (opsional)' : 'NIK'"
                                placeholder="16 digit NIK"
                                :required="!isAdminRole"
                                inputmode="numeric"
                                maxlength="16"
                                :has-error="Boolean(form.errors.nik)"
                                :error-message="form.errors.nik"
                            >
                                <template #helper>Masukkan 16 digit angka sesuai KTP.</template>
                            </BaseInput>

                            <BaseInput
                                id="nokk"
                                name="nokk"
                                v-model="form.nokk"
                                :label="isAdminRole ? 'Nomor KK (opsional)' : 'Nomor KK'"
                                placeholder="16 digit nomor KK"
                                :required="!isAdminRole"
                                inputmode="numeric"
                                maxlength="16"
                                :has-error="Boolean(form.errors.nokk)"
                                :error-message="form.errors.nokk"
                            >
                                <template #helper>Masukkan 16 digit angka sesuai Kartu Keluarga.</template>
                            </BaseInput>

                            <BaseInput
                                id="tempat_lahir"
                                name="tempat_lahir"
                                v-model="form.tempat_lahir"
                                :label="isAdminRole ? 'Tempat Lahir (opsional)' : 'Tempat Lahir'"
                                placeholder="Masukkan tempat lahir"
                                :required="!isAdminRole"
                                :has-error="Boolean(form.errors.tempat_lahir)"
                                :error-message="form.errors.tempat_lahir"
                            />

                            <BaseInput
                                id="tanggal_lahir"
                                name="tanggal_lahir"
                                type="date"
                                v-model="form.tanggal_lahir"
                                :label="isAdminRole ? 'Tanggal Lahir (opsional)' : 'Tanggal Lahir'"
                                :required="!isAdminRole"
                                :max="todayIsoDate"
                                :has-error="Boolean(form.errors.tanggal_lahir)"
                                :error-message="form.errors.tanggal_lahir"
                            />

                            <div class="mb-4">
                                <label for="agama" class="label-base">
                                    {{ isAdminRole ? 'Agama (opsional)' : 'Agama' }}
                                    <span v-if="!isAdminRole" class="ml-0.5 text-red-500">*</span>
                                </label>
                                <select
                                    id="agama"
                                    name="agama"
                                    v-model="form.agama"
                                    :required="!isAdminRole"
                                    class="input-base mt-1"
                                    :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': Boolean(form.errors.agama) }"
                                >
                                    <option value="">Pilih agama</option>
                                    <option v-for="religion in religionOptions" :key="religion" :value="religion">
                                        {{ religion }}
                                    </option>
                                </select>
                                <p v-if="form.errors.agama" class="mt-1 text-xs text-red-600">
                                    {{ form.errors.agama }}
                                </p>
                            </div>

                            <BaseInput
                                id="pekerjaan"
                                name="pekerjaan"
                                v-model="form.pekerjaan"
                                :label="isAdminRole ? 'Pekerjaan (opsional)' : 'Pekerjaan'"
                                placeholder="Masukkan pekerjaan"
                                :required="!isAdminRole"
                                :has-error="Boolean(form.errors.pekerjaan)"
                                :error-message="form.errors.pekerjaan"
                            />

                            <BaseInput
                                id="password"
                                name="password"
                                type="password"
                                v-model="form.password"
                                label="Kata Sandi"
                                placeholder="Minimal 8 karakter"
                                required
                                autocomplete="new-password"
                                :has-error="Boolean(form.errors.password)"
                                :error-message="form.errors.password"
                            />

                            <BaseInput
                                id="password_confirmation"
                                name="password_confirmation"
                                type="password"
                                v-model="passwordConfirmation"
                                label="Konfirmasi Kata Sandi"
                                placeholder="Ulangi kata sandi"
                                required
                                autocomplete="new-password"
                                :has-error="Boolean(passwordConfirmationError)"
                                :error-message="passwordConfirmationError"
                            />
                        </div>

                        <div>
                            <label for="alamat" class="label-base">
                                Alamat <span v-if="!isAdminRole" class="ml-0.5 text-red-500">*</span>
                            </label>
                            <textarea
                                id="alamat"
                                name="alamat"
                                v-model="form.alamat"
                                rows="3"
                                :required="!isAdminRole"
                                placeholder="Masukkan alamat lengkap sesuai domisili"
                                class="input-base mt-1"
                                :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': Boolean(form.errors.alamat) }"
                            ></textarea>
                            <p v-if="form.errors.alamat" class="mt-1 text-xs text-red-600">
                                {{ form.errors.alamat }}
                            </p>
                        </div>

                        <div class="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                            <Link :href="route('users.index')" class="btn-secondary text-center">
                                Kembali
                            </Link>
                            <BaseButton
                                type="submit"
                                variant="primary"
                                :is-loading="form.processing"
                                :disabled="form.processing"
                            >
                                Simpan Pengguna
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
import { getTodayIsoDate, religionOptions } from '@/Pages/Pengajuan/presentation';
import { Head, Link, useForm, usePage } from '@inertiajs/vue3';
import { computed, nextTick, onMounted, ref } from 'vue';

interface RoleOption {
    id: number;
    name: string;
}

interface UsersCreateProps {
    roles: RoleOption[];
    [key: string]: unknown;
}

const page = usePage<UsersCreateProps>();
const roles = computed(() => page.props.roles ?? []);
const passwordConfirmation = ref('');
const passwordConfirmationError = ref('');
const todayIsoDate = ref<string | undefined>(undefined);

onMounted(() => {
    todayIsoDate.value = getTodayIsoDate();
});

const form = useForm({
    name: '',
    email: '',
    password: '',
    role: '',
    nik: '',
    nokk: '',
    alamat: '',
    jenis_kelamin: '',
    tempat_lahir: '',
    tanggal_lahir: '',
    agama: '',
    pekerjaan: '',
});

const isAdminRole = computed(() => form.role === 'admin');

const getFirstErrorMessage = (errors: Record<string, string | string[]>, fallback: string) => {
    const value = Object.values(errors)[0];
    if (Array.isArray(value)) return value[0] || fallback;
    return value || fallback;
};

const submit = () => {
    if (form.processing) return;

    passwordConfirmationError.value = '';
    if (form.password !== passwordConfirmation.value) {
        passwordConfirmationError.value = 'Konfirmasi kata sandi tidak cocok.';
        toast.error('Konfirmasi kata sandi tidak cocok.');
        nextTick(() => document.getElementById('password_confirmation')?.focus());
        return;
    }

    form.post(route('users.store'), {
        preserveScroll: true,
        onError: (errors) => {
            toast.error(getFirstErrorMessage(errors, 'Gagal menyimpan pengguna. Periksa kembali data Anda.'));
            nextTick(() => {
                const firstKey = Object.keys(errors)[0];
                if (firstKey) {
                    document.getElementById(firstKey)?.focus();
                }
            });
        },
    });
};
</script>
