<template>
    <div>
        <Head title="Ubah Pengguna" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Ubah Pengguna</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Perbarui informasi akun, data identitas, atau peran pengguna.</p>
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
                                :label="isAdminRole ? 'Alamat Email' : 'Email (opsional bila NIK diisi)'"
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
                                <label for="jenis_kelamin" class="label-base">Jenis Kelamin</label>
                                <select
                                    id="jenis_kelamin"
                                    name="jenis_kelamin"
                                    v-model="form.jenis_kelamin"
                                    class="input-base mt-1"
                                    :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': Boolean(form.errors.jenis_kelamin) }"
                                >
                                    <option value="">Pilih jenis kelamin</option>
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
                                label="NIK"
                                placeholder="16 digit NIK"
                                :required="!isAdminRole && !form.email.trim()"
                                inputmode="numeric"
                                maxlength="16"
                                :has-error="Boolean(form.errors.nik)"
                                :error-message="form.errors.nik"
                            />

                            <BaseInput
                                id="nokk"
                                name="nokk"
                                v-model="form.nokk"
                                label="Nomor KK"
                                placeholder="16 digit nomor KK"
                                inputmode="numeric"
                                maxlength="16"
                                :has-error="Boolean(form.errors.nokk)"
                                :error-message="form.errors.nokk"
                            />

                            <BaseInput
                                id="tempat_lahir"
                                name="tempat_lahir"
                                v-model="form.tempat_lahir"
                                label="Tempat Lahir"
                                placeholder="Masukkan tempat lahir"
                                :has-error="Boolean(form.errors.tempat_lahir)"
                                :error-message="form.errors.tempat_lahir"
                            />

                            <BaseInput
                                id="tanggal_lahir"
                                name="tanggal_lahir"
                                type="date"
                                v-model="form.tanggal_lahir"
                                label="Tanggal Lahir"
                                :max="todayIsoDate"
                                :has-error="Boolean(form.errors.tanggal_lahir)"
                                :error-message="form.errors.tanggal_lahir"
                            />

                            <div class="mb-4">
                                <label for="agama" class="label-base">Agama</label>
                                <select
                                    id="agama"
                                    name="agama"
                                    v-model="form.agama"
                                    class="input-base mt-1"
                                    :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': Boolean(form.errors.agama) }"
                                >
                                    <option value="">Pilih agama</option>
                                    <option v-for="religion in availableReligionOptions" :key="religion" :value="religion">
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
                                label="Pekerjaan"
                                placeholder="Masukkan pekerjaan"
                                :has-error="Boolean(form.errors.pekerjaan)"
                                :error-message="form.errors.pekerjaan"
                            />

                            <BaseInput
                                id="password"
                                name="password"
                                type="password"
                                v-model="form.password"
                                label="Kata Sandi Baru"
                                placeholder="Kosongkan jika tidak diubah"
                                autocomplete="new-password"
                                :has-error="Boolean(form.errors.password)"
                                :error-message="form.errors.password"
                            >
                                <template #helper>Kosongkan jika tidak ingin mengubah kata sandi akun.</template>
                            </BaseInput>

                            <BaseInput
                                id="password_confirmation"
                                name="password_confirmation"
                                type="password"
                                v-model="passwordConfirmation"
                                label="Konfirmasi Kata Sandi Baru"
                                placeholder="Ulangi kata sandi baru"
                                autocomplete="new-password"
                                :has-error="Boolean(passwordConfirmationError)"
                                :error-message="passwordConfirmationError"
                            />
                        </div>

                        <div>
                            <label for="alamat" class="label-base">Alamat</label>
                            <textarea
                                id="alamat"
                                name="alamat"
                                v-model="form.alamat"
                                rows="3"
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
import { getTodayIsoDate, religionOptions } from '@/Pages/Pengajuan/presentation';
import { Head, Link, useForm, usePage } from '@inertiajs/vue3';
import { computed, nextTick, onMounted, ref } from 'vue';

interface RoleOption {
    id: number;
    name: string;
}

interface EditableUser {
    id: number;
    uuid: string;
    name: string;
    email: string | null;
    nik?: string | null;
    nokk?: string | null;
    alamat?: string | null;
    jenis_kelamin?: string | null;
    tempat_lahir?: string | null;
    tanggal_lahir?: string | null;
    agama?: string | null;
    pekerjaan?: string | null;
    roles?: RoleOption[];
}

interface UsersEditProps {
    user: EditableUser;
    roles: RoleOption[];
    [key: string]: unknown;
}

const page = usePage<UsersEditProps>();
const user = computed(() => page.props.user);
const roles = computed(() => page.props.roles ?? []);
const passwordConfirmation = ref('');
const passwordConfirmationError = ref('');
const todayIsoDate = ref<string | undefined>(undefined);

onMounted(() => {
    todayIsoDate.value = getTodayIsoDate();
});

const normalizeDateInput = (value?: string | null) => {
    return value ? String(value).slice(0, 10) : '';
};

const form = useForm({
    name: user.value?.name ?? '',
    email: user.value?.email ?? '',
    password: '',
    role: user.value?.roles && user.value.roles.length > 0 ? user.value.roles[0].name : '',
    nik: user.value?.nik ?? '',
    nokk: user.value?.nokk ?? '',
    alamat: user.value?.alamat ?? '',
    jenis_kelamin: user.value?.jenis_kelamin ?? '',
    tempat_lahir: user.value?.tempat_lahir ?? '',
    tanggal_lahir: normalizeDateInput(user.value?.tanggal_lahir),
    agama: user.value?.agama ?? '',
    pekerjaan: user.value?.pekerjaan ?? '',
});

const availableReligionOptions = computed(() => {
    if (form.agama && !religionOptions.includes(form.agama)) {
        return [...religionOptions, form.agama];
    }
    return religionOptions;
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
    if (form.password && form.password !== passwordConfirmation.value) {
        passwordConfirmationError.value = 'Konfirmasi kata sandi tidak cocok.';
        toast.error('Konfirmasi kata sandi tidak cocok.');
        nextTick(() => document.getElementById('password_confirmation')?.focus());
        return;
    }

    form.put(route('users.update', user.value.uuid), {
        preserveScroll: true,
        onError: (errors) => {
            toast.error(getFirstErrorMessage(errors, 'Gagal memperbarui pengguna. Periksa kembali data Anda.'));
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
