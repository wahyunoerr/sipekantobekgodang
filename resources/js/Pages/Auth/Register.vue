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
                            id="email"
                            name="email"
                            type="email"
                            v-model="form.email"
                            label="Alamat Email"
                            placeholder="nama@email.com"
                            required
                            autocomplete="username"
                            :has-error="Boolean(form.errors.email)"
                            :error-message="form.errors.email"
                        />
                        <BaseInput
                            id="password"
                            name="password"
                            type="password"
                            v-model="form.password"
                            label="Kata Sandi"
                            placeholder="Buat kata sandi"
                            required
                            autocomplete="new-password"
                            :has-error="Boolean(form.errors.password)"
                            :error-message="form.errors.password"
                        />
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
import { Head, Link, useForm } from '@inertiajs/vue3';
import { nextTick } from 'vue';

const form = useForm({
    name: '',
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
