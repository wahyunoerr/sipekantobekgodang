<template>
    <div>
        <Head title="Daftar Akun" />

        <GuestLayout>
            <div>
                <div class="mb-7">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Pendaftaran Warga</p>
                    <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">Buat akun baru</h1>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">Daftar untuk mengajukan surat dan memantau prosesnya.</p>
                </div>

                <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-4">
                    <div class="space-y-1">
                        <BaseInput
                            id="name"
                            name="name"
                            v-model="form.name"
                            label="Nama Lengkap"
                            placeholder="Nama sesuai identitas"
                            required
                            autofocus
                            autocomplete="name"
                            :has-error="Boolean(form.errors.name)"
                            :error-message="form.errors.name"
                        />
                        <BaseInput
                            id="nik"
                            name="nik"
                            type="text"
                            v-model="form.nik"
                            label="Nomor KTP (16 Digit)"
                            placeholder="Masukkan 16 digit NIK"
                            inputmode="numeric"
                            maxlength="16"
                            pattern="[0-9]{16}"
                            required
                            autocomplete="off"
                            :has-error="Boolean(form.errors.nik)"
                            :error-message="form.errors.nik"
                        >
                            <template #helper>Masukkan 16 digit angka sesuai KTP.</template>
                        </BaseInput>
                        <BaseInput
                            id="nokk"
                            name="nokk"
                            type="text"
                            v-model="form.nokk"
                            label="Nomor KK (Kartu Keluarga)"
                            placeholder="Masukkan 16 digit Nomor KK"
                            inputmode="numeric"
                            maxlength="16"
                            pattern="[0-9]{16}"
                            required
                            autocomplete="off"
                            :has-error="Boolean(form.errors.nokk)"
                            :error-message="form.errors.nokk"
                        >
                            <template #helper>Masukkan 16 digit angka Nomor KK (Kartu Keluarga).</template>
                        </BaseInput>
                        <BaseInput
                            id="email"
                            name="email"
                            type="email"
                            v-model="form.email"
                            label="Alamat Email (opsional)"
                            placeholder="nama@email.com (boleh dikosongkan)"
                            autocomplete="username"
                            :has-error="Boolean(form.errors.email)"
                            :error-message="form.errors.email"
                        >
                            <template #helper>Opsional. Jika dikosongkan, masuk cukup menggunakan NIK dan kata sandi.</template>
                        </BaseInput>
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
                        >
                            <template #helper>Minimal 8 karakter.</template>
                        </BaseInput>
                        <BaseInput
                            id="password_confirmation"
                            name="password_confirmation"
                            type="password"
                            v-model="form.password_confirmation"
                            label="Ulangi Kata Sandi"
                            placeholder="Masukkan kembali kata sandi"
                            required
                            autocomplete="new-password"
                            :has-error="Boolean(form.errors.password_confirmation)"
                            :error-message="form.errors.password_confirmation"
                        />
                    </div>

                    <BaseButton
                        type="submit"
                        variant="primary"
                        size="lg"
                        class="w-full"
                        :is-loading="form.processing"
                        :disabled="form.processing"
                    >
                        {{ form.processing ? 'Sedang mendaftar...' : 'Buat akun' }}
                    </BaseButton>

                    <div
                        v-if="hasKelurahanContact"
                        class="rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600"
                    >
                        <p class="font-semibold text-neutral-800">Butuh bantuan pendaftaran?</p>
                        <p v-if="kelurahan.address?.trim()">{{ kelurahan.address }}</p>
                        <p v-if="kelurahan.hours?.trim()">Jam layanan: {{ kelurahan.hours }}</p>
                        <p v-if="kelurahan.phone?.trim()">Telp: {{ kelurahan.phone }}</p>
                        <p v-if="kelurahan.email?.trim()" class="break-all">Email: {{ kelurahan.email }}</p>
                    </div>

                    <div class="border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600">
                        Sudah punya akun?
                        <Link :href="route('login')" class="font-semibold text-primary-600 transition-colors hover:text-primary-700">
                            Masuk
                        </Link>
                    </div>
                </form>
            </div>
        </GuestLayout>
    </div>
</template>

<script setup lang="ts">
import BaseButton from '@/Components/ui/BaseButton.vue';
import BaseInput from '@/Components/ui/BaseInput.vue';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import type { KelurahanContact } from '@/Pages/Pengajuan/presentation';
import { Head, Link, useForm, usePage } from '@inertiajs/vue3';
import { computed, nextTick } from 'vue';

const page = usePage();
const kelurahan = computed<KelurahanContact>(() => {
    return (page.props.kelurahan as KelurahanContact | undefined) ?? {};
});
const hasKelurahanContact = computed(() => {
    return Boolean(
        kelurahan.value.address?.trim() ||
            kelurahan.value.hours?.trim() ||
            kelurahan.value.phone?.trim() ||
            kelurahan.value.email?.trim(),
    );
});

const form = useForm({
    name: '',
    nik: '',
    nokk: '',
    email: '',
    password: '',
    password_confirmation: '',
});

const submit = () => {
    if (form.processing) return;

    form.post(route('register'), {
        onError: () => nextTick(() => {
            const firstErrorField = Object.keys(form.errors)[0];
            if (firstErrorField) {
                document.getElementById(firstErrorField)?.focus();
            }
        }),
        onFinish: () => form.reset('password', 'password_confirmation'),
    });
};
</script>
